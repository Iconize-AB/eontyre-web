import {createReadStream, existsSync} from 'node:fs'
import path from 'node:path'

import type {SanityClient} from 'next-sanity'

/**
 * Uploads images from the captured Framer site (SNAPSHOT_IMAGES_DIR, the folder
 * "site/assets/framerusercontent.com/images") and returns their asset ids.
 * Sanity de-duplicates by content, so running this again reuses the same assets.
 */
export async function uploadSnapshotImages(client: SanityClient, files: string[]) {
  const dir = process.env.SNAPSHOT_IMAGES_DIR
  const ids = new Map<string, string>()
  for (const file of [...new Set(files)]) {
    const full = dir && path.join(dir, file)
    if (!full || !existsSync(full)) {
      throw new Error(`Image "${file}" not found. Set SNAPSHOT_IMAGES_DIR to the snapshot's images folder.`)
    }
    const asset = await client.assets.upload('image', createReadStream(full), {filename: file})
    ids.set(file, asset._id)
  }
  return ids
}
