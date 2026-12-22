<div align="center">

![A.T.L.A.S. Control Center — EKF3 • NOAID](assets/github-social-preview.jpg)

# A.T.L.A.S. — Control Center

**Release 4.1 · A.T.L.A.S-G.L.O.B.A.L · Based on ArduPlane 4.7.3**

![Status](https://img.shields.io/badge/CHANNEL-RELEASE%204.1-86ac64?style=flat-square&labelColor=152010)
![Base](https://img.shields.io/badge/ARDUPLANE-4.7.3-b7c56b?style=flat-square&labelColor=152010)
![Languages](https://img.shields.io/badge/LANG-RU%20%7C%20UA%20%7C%20EN-dbc980?style=flat-square&labelColor=152010)
![License](https://img.shields.io/badge/FIRMWARE-GPLv3--or--later-90ac64?style=flat-square&labelColor=152010)

**[Website](https://satteliteofscience.github.io/a.t.l.a.s-site/) · [Configurator](https://satteliteofscience.github.io/a.t.l.a.s-site/configurator.html) · [Firmware catalog](https://satteliteofscience.github.io/a.t.l.a.s-site/#downloads) · [SkyLine LRS](https://satteliteofscience.github.io/a.t.l.a.s-site/#api-panel) · [FAQ](https://satteliteofscience.github.io/a.t.l.a.s-site/faq.html) · [Changelog](https://satteliteofscience.github.io/a.t.l.a.s-site/changelog.html) · [Support](https://satteliteofscience.github.io/a.t.l.a.s-site/#support)**

</div>

> [!IMPORTANT]
> **Release 4.1 covers six boards** — Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA, TBS Lucid H7 Wing 12S and Holybro Pixhawk 6X Pro (a board card stays "coming soon" until its build is published). Select the exact hardware revision, back up existing parameters and remove the propeller for bench configuration. GPS-denied navigation can accumulate position drift. Verify sensor health, failsafes and aircraft-specific settings before flight.

## What is A.T.L.A.S.?

A.T.L.A.S. is an independent project based on ArduPlane 4.7.3. Control Center brings the browser configurator, firmware catalog and documentation together in Ukrainian, English and Russian. The [release notes](https://satteliteofscience.github.io/a.t.l.a.s-site/changelog.html#release-4-1) describe the changes in 4.1 — the inertial system protection in flight without GPS — and their limitations; before the release many SITL tests were run in different conditions, more than 3000 hours in total, together with the Astra 6.3 research. The [SITL replay](https://satteliteofscience.github.io/a.t.l.a.s-site/sitl-demo-41.html) shows recorded simulator data.

This repository hosts the public website, documentation and downloadable tools. For firmware distribution and corresponding source requirements, see [Firmware releases and source compliance](#firmware-releases-and-source-compliance).

### Key areas

| System | Included capability |
| :--- | :--- |
| Flight data | Attitude readout, MAVLink telemetry, simulated aircraft |
| Settings | Full parameter list, Basic Tuning, Flight Modes, Servo Output, EKF3 G.L.O.B.A.L. activation profile, radio-failsafe and log presets |
| Calibration | Accelerometer, compass, INS temperature compensation, radio, analog battery monitor |
| Video | Onboard OSD layout editor, gimbal configuration |
| Firmware | PIN-protected Intel HEX catalog (any number of versions per board), SHA-256 verification, web-DFU loading and a Windows installer for the STM32 DFU driver |
| Desktop tools | [SkyLine LRS panel and simulator](https://satteliteofscience.github.io/a.t.l.a.s-site/#api-panel) with installation guides and release information |
| Documentation | FAQ, parameter reference and release notes in three languages |
| Community | Voluntary monobank Jar donations and Tally Early Tester applications |

### Website languages

**Русский · Українська · English.** Technical parameter names follow ArduPilot naming.

## Hardware-tested configurator

The project maintainer has **bench-tested A.T.L.A.S. Control Center on a real flight controller**, including the core USB/MAVLink connection, guided Quick Setup, parameter loading and the successful compass-calibration and completion workflow. These are real-device observations, not only synthetic tests. Automated GitHub Actions regression suites also cover parameter validation, MAVLink framing and the UI.

**Scope matters:** this hardware verification does not mean every supported controller, DFU firmware/erase path, local UDP/TCP bridge, analog multimeter voltage adjustment or the complete INS temperature-learning warmup cycle was individually verified. Those workflows remain subject to independent board-specific bench testing with the propeller removed. A successful wizard is not flight clearance.

## Deploying the public site

1. Upload the **contents** of this repository to your public GitHub Pages repository.
2. GitHub → **Settings → Pages → Deploy from a branch**, select `main`, `/(root)`.
3. Open the HTTPS site and review its flight-control disclaimers and firmware links.
4. For another build, upload the HEX privately to Cloudflare R2, update its private firmware index and the site's public *metadata-only* catalogs. See [docs/RELEASE-DEPLOYMENT.md](docs/RELEASE-DEPLOYMENT.md).

The static GitHub Pages site prompts for a PIN, but **server-side Cloudflare Worker** verifies the code and streams the encrypted-at-rest private R2 object. Do not commit raw HEX files into this public repository. Legacy GitHub Actions public firmware publishing is disabled.

## Receive updates and donate

Visitors can support A.T.L.A.S. using the public **[monobank Jar](https://send.monobank.ua/jar/7jkKfdWREX)** named `A.T.L.A.S. — Підтримка розробки`. The link is configured in `data/support.json`; the earlier IBAN is intentionally hidden. Donations are **voluntary**, independent from newsletter registration and do not buy early-test access. The website never handles card details or verifies transfer settlement: visitors choose the amount and supported methods directly on monobank.

Early Tester applications now use the public [Tally form](https://tally.so/r/ArKQJl) linked from the Support section. Submissions are stored in the owner's **private Google Sheets**; the public site never stores email addresses or subscriber data. Applicants give explicit consent, and the maintainer manually reviews requests, verifies email and optionally checks donations before granting private test access. Donation is not a requirement and does not imply approval. This integration does **not** automatically send newsletters or verify email ownership.

## Firmware releases and source compliance

Firmware binaries are now downloaded through a private Cloudflare R2 bucket and server-side PIN-checking Worker. GitHub Pages contains catalog metadata only. The ordinary release uses a shared PIN; Early Tester firmware uses individual revocable keys. **Already-public Git history and redistributed binaries cannot be made private retroactively.**

**Corresponding Source** — A.T.L.A.S. is derived from ArduPlane under GNU GPLv3-or-later. Recipients must have access to the corresponding source and retain their GPL redistribution rights. Verify the exact source and required notices for each distributed build.

The repository cover under `assets/github-social-preview.jpg` may be uploaded in **Settings → Social preview**. The public repository should not contain private API credentials, bank API tokens, subscriber databases, SMTP credentials or server passwords.

## Repository resources

- [FAQ](https://satteliteofscience.github.io/a.t.l.a.s-site/faq.html) — modified flight modes and minimum NOAID sensor requirements.
- [Post-hardware configurator audit](docs/POST-HARDWARE-AUDIT-2026-11-09.md) — actual real-FC checks, MAVLink hardening and software regression coverage.
- [Changelog](https://satteliteofscience.github.io/a.t.l.a.s-site/changelog.html) — Release 4.1 (A.T.L.A.S-G.L.O.B.A.L) and earlier updates.
- [Release process](docs/RELEASE-DEPLOYMENT.md) — private R2 uploads, version catalog, keys and matching GPL source.
- [Archived deployment example for 2.2](firmware-gateway/RELEASE-2.2-UPLOAD.md) — historical reference for that release.
- [Suggested commits](docs/GITHUB-COMMITS.md) — ready-to-use commit titles and short descriptions.
- [History](docs/LEGACY-README.md) — archived development documentation.
- [Release 4.1 simulation](https://satteliteofscience.github.io/a.t.l.a.s-site/sitl-demo-41.html), [Release 4.0 simulation](https://satteliteofscience.github.io/a.t.l.a.s-site/sitl-demo-40.html) and [earlier replays](https://satteliteofscience.github.io/a.t.l.a.s-site/changelog.html) use recorded data. Map views may request tiles from external services.

## Repository layout

Public pages stay in the repository root so their URLs do not change; everything else is grouped by purpose.

| Folder | Contents |
|---|---|
| `/` | `index.html`, `configurator.html`, `changelog.html`, `faq.html`, `privacy.html`, `sitl-demo.html`, `sitl-demo-72.html`, `sitl-demo-stress.html`, `sitl-demo-global.html`, diagnostic pages |
| `css/` | page stylesheets (`styles.css` is shared) |
| `js/site/` | scripts of the public site: homepage, translations, changelog, FAQ, support, firmware access, SITL replay |
| `js/configurator/` | web configurator: MAVLink, parameters, Quick Setup, calibration, DFU, OSD, O.R.D.E.R. |
| `data/` | release catalog, changelog, parameter metadata, recorded SITL data (`data/sitl/`) |
| `assets/` | icons, social preview, headline images |
| `docs/` | deployment, audit and status documents |
| `drivers/` | the unmodified, Microsoft-signed STMicroelectronics STM32 DFU driver package (WinUSB) with its licence and checksums; installed by `tools/A.T.L.A.S.-USB-Drivers.cmd` |
| `tools/` | regression checks (`node tools/check_*.cjs`), release tooling and the local MAVLink bridge |
| `firmware-gateway/` | Cloudflare Worker that serves private firmware |
| `Firmware/`, `deploy/` | board manifests and server examples |

## Acknowledgements and licensing

**A.T.L.A.S.** is an independent project developed by Oleksandr with AI-assisted tooling, built on top of the ArduPilot ecosystem. This is **not an official ArduPilot release**. Keep the upstream copyright notices and license conditions. Firmware modifications derived from ArduPilot remain subject to applicable **GNU GPLv3-or-later** obligations.

<div align="center"><sub>A.T.L.A.S. Control Center • Release 4.1 • A.T.L.A.S-G.L.O.B.A.L</sub></div>
