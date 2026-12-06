/** Returns the Sanity asset id of a snapshot image, by its file name (e.g. "gmMxNJQ1bCtzzIhleD6GZWBRaU0.png"). */
export type AssetFn = (file: string) => string

/** What each file in scripts/seed-new/ exports. */
export interface SeedModule {
  /** Snapshot image file names this module uses. They are uploaded (or looked up) before `build` runs. */
  assetFiles: string[]
  /** English documents, with base ids (the seed adds "-sv", "-en"… per language). */
  build: (asset: AssetFn) => object[]
}
