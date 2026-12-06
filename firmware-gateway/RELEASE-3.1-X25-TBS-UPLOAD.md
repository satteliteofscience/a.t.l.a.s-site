# A.T.L.A.S. 3.1 — CUAV X25 MEGA + TBS Lucid H7 Wing 12S

The two board cards and protected-catalogue support are in the website repository. **The HEX files are NOT in GitHub.** The private R2 bucket and PIN gateway must be used for actual publication. This procedure never asks for or prints the release PIN or API token.

## Verified input files (2026-12-06)

| Board | Local HEX | Size | SHA-256 | R2 object |
| --- | --- | ---: | --- | --- |
| CUAV X25 MEGA | `CUAV-X25-Mega.hex` | 4,886,344 | `647aae74265120ae2fd3d65bb1556eaf89e9cee36987b9ae52eadc85845a39f3` | `release/cuav-x25-mega-release-3-1.hex` |
| TBS Lucid H7 Wing 12S | `TBS_LUCID_H7_WING.hex` | 4,772,104 | `b5e64e2ae28d70c33a5345d82777243ee2d9a5886c85edf454332232dad03986` | `release/tbs-lucid-h7-wing-release-3-1.hex` |

Both uploaded files passed Intel HEX line checksums, EOF, contiguous `0x08000000` images, 2 MiB flash bounds and embedded target-marker checks. That does not certify compatibility with a physical hardware revision or flight readiness.

## Protected publication using Windows PowerShell

From the repository root, after `npx wrangler login` to the authorized Cloudflare account:

1. Keep the local HEX files outside the public repository. Substitute their real filesystem paths:
   
   ```powershell
   node tools/r2_publish_release.cjs prepare --version 3.1 --x25 "D:\private\CUAV-X25-Mega.hex" --tbs "D:\private\TBS_LUCID_H7_WING.hex" --out "D:\private\atlas-3.1-ready"
   ```
   
   This independently validates the files again and writes the additions and an upload script with `published:false`.

2. Run `D:\private\atlas-3.1-ready\r2-upload-3.1.ps1`. It uploads both HEX files to the **private** `atlas-firmware-private` bucket, downloads the current private `_internal/firmware-index.json`, backs it up to `current-index.json`, and merges without replacing existing releases. The new entries are still unpublished.

3. Read both R2 objects back into separate private files and compare file size and SHA-256 with the table above before enabling publication:

   ```powershell
   npx wrangler r2 object get atlas-firmware-private/release/cuav-x25-mega-release-3-1.hex --file "D:\private\x25-verify.hex" --remote
   npx wrangler r2 object get atlas-firmware-private/release/tbs-lucid-h7-wing-release-3-1.hex --file "D:\private\tbs-verify.hex" --remote
   Get-FileHash "D:\private\x25-verify.hex" -Algorithm SHA256
   Get-FileHash "D:\private\tbs-verify.hex" -Algorithm SHA256
   ```

4. Only after both digests match, merge again with `--publish`, using **the previously merged current index**, not the stale `firmware-gateway/firmware-index.json` example:

   ```powershell
   node tools/r2_publish_release.cjs merge --index "D:\private\atlas-3.1-ready\merged-index.json" --additions "D:\private\atlas-3.1-ready\release-3.1-index-additions.json" --out "D:\private\atlas-3.1-ready\published-index.json" --publish
   npx wrangler r2 object put atlas-firmware-private/_internal/firmware-index.json --file "D:\private\atlas-3.1-ready\published-index.json" --content-type application/json --remote
   ```

5. The Worker catalogue allowlist now includes the two boards. **Redeploy the updated Worker** once, with existing secrets and R2 bindings kept intact:

   ```powershell
   cd firmware-gateway
   npx wrangler deploy
   cd ..
   ```

6. Verify the site and configurator list both published 3.1 builds, old versions still work, wrong PIN is rejected, and authenticated downloads match the SHA-256 shown above. Do not enable public bucket access or put the HEX files in the public repository. For full DFU erase the exact board model and a recovery path must be confirmed; use standard bootloader/APJ loading when appropriate.

The metadata-only reference `release-3.1-x25-tbs-index-additions.json` in this directory intentionally remains `published:false`. It is **not** the live private index.
