/**
 * Seeds the site content of the new design (scripts/seed-new/): Site settings, every page,
 * the integration connections and the blog posts, once for each language (sv, en, nb, fi).
 * English is the source; the other languages come from scripts/translations/*.json.
 * Safe to re-run: documents use fixed IDs and are replaced, so edits made in the
 * Studio to these documents are overwritten.
 *
 *   npm run seed
 *   npm run seed -- --extract    writes scripts/translations/source.json and exits
 *   npm run seed -- --dry-run    builds everything and prints what would be written
 *   SNAPSHOT_IMAGES_DIR=path/to/site/assets/framerusercontent.com/images npm run seed
 *
 * Images come from the captured Framer site (SNAPSHOT_IMAGES_DIR); Sanity de-duplicates
 * uploads. Needs SANITY_API_WRITE_TOKEN (an Editor token) in .env.local.
 */
import {writeFileSync} from 'node:fs'

import {createClient} from 'next-sanity'

import {key} from './seed-helpers'
import {assetFiles, redesignDocuments} from './seed-new'
import {uploadSnapshotImages} from './seed-new/assets'
import type {AssetFn} from './seed-new/types'
import {collectStrings, idInLanguage, LANGS, localize, type Lang} from './seed-i18n'

const extractOnly = process.argv.includes('--extract')
const dryRun = process.argv.includes('--dry-run')

const token = process.env.SANITY_API_WRITE_TOKEN
if (!token && !extractOnly && !dryRun) throw new Error('Missing SANITY_API_WRITE_TOKEN in .env.local')

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2026-10-01',
  token,
  useCdn: false,
})

/** Links the language versions of a document, for the Studio's translation tools and the language switcher. */
function metadataDocument(baseId: string, type: string) {
  const isDraftOnly = baseId.startsWith('drafts.')
  const publishedBase = baseId.replace(/^drafts\./, '')
  return {
    _id: `translation.metadata.${publishedBase}`,
    _type: 'translation.metadata',
    schemaTypes: [type],
    translations: LANGS.map((lang) => ({
      _key: key(),
      _type: 'internationalizedArrayReferenceValue',
      language: lang,
      value: {
        _type: 'reference',
        _ref: idInLanguage(publishedBase, lang),
        // Drafts have no published document yet, so the reference is weak until they are published.
        ...(isDraftOnly && {_weak: true, _strengthenOnPublish: {type}}),
      },
    })),
  }
}

/** The English documents, with image ids looked up in Sanity (or made up when no upload is needed). */
async function englishDocuments() {
  const fake = extractOnly || dryRun
  const ids = fake
    ? new Map(assetFiles.map((file) => [file, `image-${file.replace(/\W/g, '')}-1x1-png`]))
    : await uploadSnapshotImages(client, assetFiles)
  const asset: AssetFn = (file) => {
    const id = ids.get(file)
    if (!id) throw new Error(`Image "${file}" was not listed in the module's assetFiles.`)
    return id
  }
  return redesignDocuments(asset)
}

async function seed() {
  const english = await englishDocuments()

  if (extractOnly) {
    const sources = collectStrings(english)
    writeFileSync('scripts/translations/source.json', JSON.stringify(sources, null, 2) + '\n')
    console.log(`Wrote ${sources.length} strings to scripts/translations/source.json`)
    return
  }

  const reports = Object.fromEntries(LANGS.map((lang) => [lang, {missing: new Set<string>()}])) as Record<
    Lang,
    {missing: Set<string>}
  >
  const docs = LANGS.flatMap((lang) => english.map((doc) => localize(doc, lang, reports[lang])))

  if (dryRun) {
    const types = new Map<string, number>()
    for (const doc of english) types.set((doc as {_type: string})._type, (types.get((doc as {_type: string})._type) ?? 0) + 1)
    console.log(`Would write ${docs.length} documents (${english.length} per language):`, Object.fromEntries(types))
    for (const lang of LANGS) {
      const missing = reports[lang].missing.size
      if (missing) console.log(`  ${lang}: ${missing} strings without a translation (left in English)`)
    }
    return
  }

  console.log(`Seeding ${client.config().projectId}/${client.config().dataset}`)
  const tx = client.transaction()
  for (const doc of docs) tx.createOrReplace(doc as never)
  for (const doc of english) {
    const {_id, _type} = doc as {_id: string; _type: string}
    tx.createOrReplace(metadataDocument(_id, _type) as never)
    // Documents from before the languages were added have no language suffix; the "-en" ones replace them.
    tx.delete(_id)
  }
  await tx.commit()

  console.log(`Done: ${english.length} documents in each of ${LANGS.join(', ')}.`)
  for (const lang of LANGS) {
    const missing = reports[lang].missing.size
    if (missing) console.log(`  ${lang}: ${missing} strings without a translation (left in English)`)
  }
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
