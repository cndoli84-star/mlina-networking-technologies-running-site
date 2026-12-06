# MLINA Technology Ecosystem image library

This directory is the working library for the homepage Technology Ecosystem section and related technology imagery. The imported archive is retained separately in `source-logos/` and is not directly wired into the live page.

## Asset policy
- Combine genuine manufacturer logos with relevant product/system photographs.
- Use only assets with clear provenance and publication rights (manufacturer media/press assets with permitted use, licensed stock, or MLINA-owned project photographs).
- Never imply authorised partnership, certification or reseller status from displaying a logo.
- Do not publish unidentified source artwork (currently `logo14.png` and `logo20.png`).
- Preferred photo format: WebP; target 800–1200 px wide, usually 60–180 KB while retaining useful detail.
- Use lowercase, descriptive, hyphen-separated filenames. Keep each image focused on one service/product.
- Use accurate alt text that describes the visible subject naturally; do not keyword-stuff.
- In HTML, specify intrinsic width/height, `loading="lazy"` and `decoding="async"` for below-the-fold imagery. Do not lazy-load the hero/LCP image.

## Category folders

| Folder | Content |
|---|---|
| `networking/` | Routers, switches, racks and enterprise LAN infrastructure |
| `wireless/` | Enterprise access points, campus Wi-Fi and wireless management |
| `cybersecurity/` | Firewalls, security gateways and endpoint protection |
| `surveillance/` | IP cameras, NVRs and CCTV monitoring |
| `access-control/` | Biometric terminals, RFID readers and door hardware |
| `fibre-optics/` | Fusion splicing, OTDR testing, fibre panels and structured cabling |
| `communications/` | IP PBX, VoIP gateways and business IP phones |
| `power-backup/` | UPS units and battery systems |
| `computing/` | Servers, business computers and IT support |
| `intruder-alarms/` | Alarm panels, keypads and motion detectors |

Each category README lists the recommended filenames, image subjects and proposed alt text. These are asset specifications, not claims that the photographs already exist.

## Existing brand archive
See `source-logos/README.md` for the 36 imported original files and preliminary visual identifications. Prefer existing MLINA vector logos in `assets/brands/` when suitable.

## Current integration status
The homepage Technology Ecosystem section is intentionally unchanged in this preparation step. Its existing seven cards, expand/collapse control and CSS/JavaScript behaviour remain intact until the final assets have been reviewed and replacement paths are confirmed.
