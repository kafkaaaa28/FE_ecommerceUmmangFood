# Frontend Structure Guide

Panduan ini dipakai agar penambahan feature baru tidak lagi menumpuk helper, state, query, dan UI dalam satu file.

## Prinsip utama

1. Pisahkan `logic`, `view`, `helper`, dan `type`.
2. Hindari mengulang ekspresi bisnis yang sama di banyak file.
3. Komponen page/client sebaiknya tipis: fokus pada layout dan composition.
4. Semua formatter dan helper umum harus dipakai ulang, jangan didefinisikan ulang lokal bila sudah ada padanannya.

## Struktur folder per feature

Gunakan struktur berikut bila feature memiliki state dan UI yang cukup besar:

```text
features/<feature-name>/
  components/
  controllers/
  hooks/
  lib/
  types/
```

## Tanggung jawab folder

- `components/`
  Berisi komponen presentasional. Tidak boleh menyimpan helper bisnis yang besar atau query data yang kompleks.

- `controllers/`
  Berisi hook komposisi untuk state lokal, derivation data, event handler, dan orchestration antar hook/query.

- `hooks/`
  Berisi hook reusable yang memang fokus ke satu concern, misalnya auth session, query API, atau shared interaction state.

- `lib/`
  Berisi helper murni, formatter, mapper, parser, normalizer, dan fungsi utilitas feature.

- `types/`
  Berisi type feature yang dipakai lintas component/controller/helper.

## Aturan implementasi

1. Jangan taruh helper parsing/formatting di dalam page component.
2. Jangan ulangi pengecekan sesi seperti:

```ts
status === 'authenticated' && Boolean(session?.user) && session?.error !== 'SessionExpired'
```

Gunakan `useAuthSession()` dari `features/auth/hooks/use-auth-session.ts`.

3. Jangan buat formatter mata uang/berat baru bila sudah ada di `lib/utils/format.ts`.
4. Bila satu komponen mulai menangani lebih dari satu section besar, pecah per section.
5. Bila state turunan mulai banyak, pindahkan ke `controllers/`.

## Checklist sebelum merge

1. Apakah page/component utama masih tipis?
2. Apakah helper murni sudah pindah ke `lib/`?
3. Apakah type lintas file sudah pindah ke `types/`?
4. Apakah ada ekspresi bisnis yang masih copy-paste?
5. Apakah formatters memakai helper bersama?
