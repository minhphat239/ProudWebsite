# Proud — Website (landing page)

- **Live (GitHub Pages):** https://minhphat239.github.io/ProudWebsite/
- **Download (hosted on site):** https://minhphat239.github.io/ProudWebsite/download/RealCrack_Setup.exe (v2.2.1, 65,537,024 bytes, SHA256 `69DF2F1B59E5A1CD7FDD565D80CE73F1A09B8FEF21FB93E115063D8403174872`)
- Repo: `minhphat239/ProudWebsite` (public) — branch `main` = source; branch `gh-pages` = built site (`index.html`, `images/`, `favicon.ico`, `.nojekyll`) + `download/RealCrack_Setup.exe`.

## Build / deploy

```powershell
cd D:\RealCrack\website
& "C:\Program Files\nodejs\npm.cmd" ci
& "C:\Program Files\nodejs\npm.cmd" run build      # -> dist\index.html + dist\images\ + dist\favicon.ico
# Deploy: copy dist\* + .nojekyll + download\RealCrack_Setup.exe vao nhanh gh-pages roi push.
```

- `src/config.ts`: `DOWNLOAD_URL = "download/RealCrack_Setup.exe"` (tuong doi, chay dung o /ProudWebsite/ va domain rieng), `DOWNLOAD_URL_DRIVE` (du phong), `DISCORD_URL`, `FACEBOOK_URL`, `APP_VERSION`, `TRIAL_DAYS`, `LICENSE_MAX_DAYS`.
- Giao dien: thuong hieu **Proud**, logo/favicon tu `proud_avatar.png`, anh chup that `proud-main.jpg` / `proud-editor.jpg` / `proud-inject.jpg`.
