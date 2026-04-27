# CI/CD GitHub Actions ke cPanel

Panduan ini untuk auto deploy project `spentika-codex` setiap ada push ke branch `main`.

## 1) Siapkan cPanel

1. Buat folder backend, contoh:
   - `/home/USERNAME/apps/spentika-api`
2. Siapkan Node.js App di cPanel (`Setup Node.js App`) dan arahkan ke folder backend tersebut.
3. Buat file `.env` langsung di server backend (jangan disimpan di GitHub).
4. Siapkan database MySQL dan import [db/schema.sql](/Users/ahmadmunif/Documents/Codex/2026-04-27/buatkan-sebuah-website-sekolah-berbasis-fullstack/db/schema.sql).
5. Tentukan folder frontend publish, contoh:
   - `/home/USERNAME/public_html`

## 2) Generate SSH Key untuk GitHub Actions

Di komputer lokal:

```bash
ssh-keygen -t ed25519 -C "github-actions-cpanel" -f ./github_actions_cpanel
```

Hasil:
- `github_actions_cpanel` (private key) -> masuk GitHub Secret
- `github_actions_cpanel.pub` (public key) -> tambahkan ke `~/.ssh/authorized_keys` user cPanel

## 3) Tambahkan GitHub Secrets

Masuk `Repository -> Settings -> Secrets and variables -> Actions`, lalu tambah:

- `CPANEL_SSH_HOST`: host SSH cPanel (contoh `srv123.hosting.com`)
- `CPANEL_SSH_PORT`: port SSH (contoh `22`)
- `CPANEL_SSH_USER`: username cPanel
- `CPANEL_SSH_PRIVATE_KEY`: isi private key lengkap (`-----BEGIN OPENSSH PRIVATE KEY----- ...`)
- `CPANEL_PUBLIC_HTML_PATH`: path frontend publish (contoh `/home/USERNAME/public_html`)
- `CPANEL_BACKEND_PATH`: path backend app (contoh `/home/USERNAME/apps/spentika-api`)
- `VITE_API_URL`: URL API publik backend (contoh `https://api.domainkamu.com/api`)

## 4) Workflow yang Sudah Dibuat

File workflow:
- [.github/workflows/deploy-cpanel.yml](/Users/ahmadmunif/Documents/Codex/2026-04-27/buatkan-sebuah-website-sekolah-berbasis-fullstack/.github/workflows/deploy-cpanel.yml)

Yang dilakukan workflow:
1. Checkout kode
2. Build frontend React (`client`)
3. Deploy `client/dist` ke `public_html`
4. Sync source backend ke folder backend cPanel
5. Jalankan `npm ci --omit=dev` di server
6. Restart app Node.js via `touch tmp/restart.txt`

## 5) Trigger Deploy

Deploy otomatis jalan saat:
- push ke `main`, atau
- manual dari tab `Actions` (`workflow_dispatch`)

## 6) Catatan Penting

- File `.env` backend tidak ikut deploy, jadi harus ada di server.
- Folder `uploads` tidak dihapus saat deploy, jadi file upload tetap aman.
- Jika hosting mewajibkan restart via panel, lakukan restart tambahan di cPanel setelah deploy.
