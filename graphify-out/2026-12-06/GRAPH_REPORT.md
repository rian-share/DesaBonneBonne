# Graph Report - DesaBonneBonne  (2026-12-06)

## Corpus Check
- 417 files · ~135,519 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1644 nodes · 4366 edges · 113 communities (55 shown, 58 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- formatAngka
- home.jsx
- 2026_12_02_093506_create_potensi_desas_table.php
- LoadingSubmit
- subPageStunting.jsx
- README.md
- Illuminate\Database\Eloquent\Model
- NotificationOverlay.jsx
- mainLayout.jsx
- App\Models\PengajuanSurat
- IndeksDesaController.php
- IndeksDesaController.php
- react
- App\Http\Controllers\ApbsDesa
- Laravel Application
- dependencies
- UserFactory.php
- whoZscors
- apbsDesa.jsx
- previewDocumentParaf.jsx
- lucide-react
- Layanan/ppid.jsx
- Laravel Application
- .claude/CLAUDE.md
- package.json
- Controller
- Illuminate\Database\Seeder
- managementPenyuratan.jsx
- composer.json
- Composer Scripts
- UI Atoms
- PenyuratanController
- Composer Require
- Composer Require-dev
- addDataPosyandu.jsx
- DashboardAdmin
- User
- Apbs_Kelompok
- AppServiceProvider
- App\Http\Controllers\IndeksDesaController
- config
- kelolaPotensi.jsx
- BansosTest
- Illuminate\Http\Request
- managementUserOperator.jsx
- psr-4
- ExampleTest
- autoload-dev
- extra
- addKategori.jsx
- listings.jsx
- kelolaBerita.jsx
- searchkategori.jsx
- App\Http\Controllers\PengaduanController
- TemplateForm
- managementPengaduan.jsx
- SdgsDesaTest
- Infografis.php
- bootstrap/app.php
- 2026_12_02_091809_add_dusun_to_penduduks_table.php
- Illuminate\Database\Schema\Blueprint
- Illuminate\Support\Facades\Schema
- 2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php
- IndeksDesaTest
- Illuminate\Support\Facades\Schema
- adminLayout.jsx
- Ppid_documents
- 0001_01_01_000002_create_jobs_table.php
- TestCase
- 0001_01_01_000001_create_cache_table.php
- 2026_10_07_104418_penduduk_bonne_bonne.php
- 2026_10_11_142123_bansos.php
- 2026_10_27_110038_listings.php
- 2026_11_01_164937_apbs.php
- 2026_11_05_150712_ppid.php
- 2026_11_12_133926_penyuraratan.php
- 2026_11_25_162636_media.php
- 2026_12_01_201043_add_email_notifikasi_to_pengaduan.php
- .rekapPublik
- scripts
- 2026_10_20_194604_gizi_dan_stunting.php
- penduduk.jsx
- Infografis
- loadingSubmit.jsx
- kelolaGaleri.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 143 edges
2. `lucide-react` - 130 edges
3. `@inertiajs/react` - 113 edges
4. `framer-motion` - 71 edges
5. `ziggy-js` - 69 edges
6. `LoadingSubmit()` - 65 edges
7. `TemplateForm()` - 54 edges
8. `ErrorLabels()` - 52 edges
9. `Alert` - 38 edges
10. `formatAngka()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `{closure#2}()` --calls--> `notificationKades`  [EXTRACTED]
  database/seeders/NotificationSeeder.php → app/Notifications/notificationKades.php
- `{closure#2}()` --calls--> `notificationSekdes`  [EXTRACTED]
  database/seeders/NotificationSeeder.php → app/Notifications/notificationSekdes.php
- `{closure#2}()` --calls--> `notifKasiPelayanan`  [EXTRACTED]
  database/seeders/NotificationSeeder.php → app/Notifications/notifKasiPelayanan.php
- `SdgsDesaController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/SdgsDesaController.php → app/Http/Controllers/Controller.php
- `IndeksDesaController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/IndeksDesaController.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 2-file cycle: `resources/js/features/pengaduan/components/cardPengaduan.jsx -> resources/js/features/pengaduan/components/statusEmailPengaduan.jsx -> resources/js/features/pengaduan/components/cardPengaduan.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (113 total, 58 thin omitted)

### Community 0 - "formatAngka"
Cohesion: 0.05
Nodes (74): DimensiRadarChart(), FormIndeksDesa(), HeaderIndeks(), KartuGrafik(), KosongIndeks(), Kartu(), RingkasanIndeks(), Blok() (+66 more)

### Community 1 - "home.jsx"
Cohesion: 0.08
Nodes (40): MediaPreview(), isTautan(), KATEGORI_OPTIONS, youtubeId(), useIndicator(), Home(), AdministrasiPenduduk(), beritaDesa() (+32 more)

### Community 3 - "LoadingSubmit"
Cohesion: 0.05
Nodes (73): CopyButton(), salinTeks(), TAMPILAN, ErrorLabels(), LoadingSubmit(), ProgresUpload(), SelectedropDown(), AddKelompok() (+65 more)

### Community 4 - "subPageStunting.jsx"
Cohesion: 0.14
Nodes (17): SubNavKependudukan(), LoadingSearch(), NoDataState(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos(), PenerimaBansosTable, ProgramsTable (+9 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.07
Nodes (10): Bansos_Programs, CategoryListings, Galeri, IndeksDimensi, Listing, Penduduk, PendudukMutations, PenerimaBansos (+2 more)

### Community 7 - "NotificationOverlay.jsx"
Cohesion: 0.31
Nodes (9): TopBar(), Grup(), inisial(), LABEL_TAHAP, NotificationItem(), NotificationOverlay(), TAHAP, Tahap() (+1 more)

### Community 8 - "mainLayout.jsx"
Cohesion: 0.06
Nodes (40): Footer(), Heading(), navLinks, socials, Pagination(), ButtonBuatPengaduan(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat() (+32 more)

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.09
Nodes (5): PengajuanSurat, notificationKades, notificationSekdes, notifKasiPelayanan, sendEmailToMasyarakat

### Community 11 - "IndeksDesaController.php"
Cohesion: 0.11
Nodes (5): {closure#1}(), {closure#6}(), IndeksDesaController, {closure#17}(), IndeksDesa

### Community 12 - "react"
Cohesion: 0.17
Nodes (6): @inertiajs/react, react, ziggy-js, useAddProfilKepdes(), useFilterData(), Alert

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, dayjs@^1.11.23, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4 (+17 more)

### Community 19 - "apbsDesa.jsx"
Cohesion: 0.17
Nodes (13): ActionKelompok(), ActionUraian(), AddRincian(), DanaUi, SkeletonDua(), SkeletonApbsDesa(), TableKelompok, UIKelompok (+5 more)

### Community 20 - "previewDocumentParaf.jsx"
Cohesion: 0.80
Nodes (3): PreviewDokumenParaf(), accParaf(), ttdKades()

### Community 21 - "lucide-react"
Cohesion: 0.23
Nodes (7): framer-motion, lucide-react, react-dom, isDeleteConfirm(), LoadingDelete(), GALERI_PROPS, TandaTangan()

### Community 22 - "Layanan/ppid.jsx"
Cohesion: 0.20
Nodes (12): ShowDocumentPdf(), ActionDocument(), ActionSubKategori(), addSubKategori(), CardTable, MatriksPerbandinganUi, SkeletonPpid(), useAddSubKategori() (+4 more)

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "package.json"
Cohesion: 0.14
Nodes (19): devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^8.0.0, @vitejs/plugin-react@^6.1.1, optionalDependencies (+11 more)

### Community 26 - "Controller"
Cohesion: 0.08
Nodes (5): AuthenticationController, Controller, Listings, PpidController, UserManagementController

### Community 27 - "Illuminate\Database\Seeder"
Cohesion: 0.09
Nodes (9): ArtikelSeeder, BansosSeeder, DatabaseSeeder, IndeksDesaSeeder, JenisSuratSeeder, PotensiDesaSeeder, ProfilDesaSeeder, SdgsDesaSeeder (+1 more)

### Community 28 - "managementPenyuratan.jsx"
Cohesion: 0.17
Nodes (13): CardPengajuanSurat, ItemSelected, PreviewGambar(), SkeletonManagementPenyuratan(), VerifikasiSurat(), useSendEmailToMasyarakat(), useVerifikasi_Pelayanan(), useCountPengajuan() (+5 more)

### Community 29 - "composer.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 30 - "Composer Scripts"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 33 - "Composer Require"
Cohesion: 0.25
Nodes (8): require, barryvdh/laravel-dompdf, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, simplesoftwareio/simple-qrcode, tightenco/ziggy

### Community 34 - "Composer Require-dev"
Cohesion: 0.25
Nodes (8): require-dev, fakerphp/faker, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision, phpunit/phpunit

### Community 35 - "addDataPosyandu.jsx"
Cohesion: 0.29
Nodes (9): PredikShareUi(), EmptyProgramsBansos(), UsulBansosModal(), useAddUsulanBansos(), FormMutasiPenduduk(), useUpdateMutasi(), AddDataPosyandu(), useAddDataPosyandu() (+1 more)

### Community 36 - "DashboardAdmin"
Cohesion: 0.11
Nodes (3): Index, Artikel, PotensiDesa

### Community 37 - "User"
Cohesion: 0.11
Nodes (6): JenisSurat, User, penyuratanPolicy, {closure#1}(), {closure#2}(), NotificationSeeder

### Community 38 - "Apbs_Kelompok"
Cohesion: 0.25
Nodes (3): Apbs_Items, Apbs_Kelompok, ApbsDesaSeeder

### Community 40 - "App\Http\Controllers\IndeksDesaController"
Cohesion: 0.12
Nodes (3): IndeksStatus, IndeksSubDimensi, IndeksDesaDummySeeder

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "kelolaPotensi.jsx"
Cohesion: 0.42
Nodes (7): ActionPotensi(), FormPotensi(), KATEGORI_POTENSI, POTENSI_PROPS, useFormPotensi(), DaftarPotensi(), FILTER

### Community 44 - "BansosTest"
Cohesion: 0.21
Nodes (3): {closure#15}(), {closure#9}(), BansosTest

### Community 47 - "managementUserOperator.jsx"
Cohesion: 0.24
Nodes (10): ActionManagementUser(), AddAparaturUser(), MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, useAddAparaturUser(), useFilterUser() (+2 more)

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 68 - "addKategori.jsx"
Cohesion: 0.22
Nodes (7): leaflet, ActionManagement(), AddKategori(), ManagementKategori(), useAddKategori(), Daftar_kategori, iconMarker

### Community 72 - "listings.jsx"
Cohesion: 0.20
Nodes (12): react-leaflet, marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings(), DaftarListings(), Maps() (+4 more)

### Community 73 - "kelolaBerita.jsx"
Cohesion: 0.30
Nodes (10): ActionArtikel(), SkeletonKelolaBerita(), ARTIKEL_PROPS, DaftarBerita(), EmptyArtikel(), formatTanggal(), KelolaBerita(), StatusBadge() (+2 more)

### Community 74 - "searchkategori.jsx"
Cohesion: 0.60
Nodes (3): InputSearchCostome(), SearchKategori, requestFilter()

### Community 75 - "App\Http\Controllers\PengaduanController"
Cohesion: 0.13
Nodes (4): {closure#2}(), PengaduanController, Pengaduan, notifStatusPengaduan

### Community 76 - "TemplateForm"
Cohesion: 0.33
Nodes (5): Navbar(), TemplateForm(), ActionStunting(), SkeletonStunting(), useKalkulasiData()

### Community 77 - "managementPengaduan.jsx"
Cohesion: 0.20
Nodes (17): badgeStatus(), CardPengaduan(), formatTanggal(), Baris(), DetailPengaduan(), HasilCekPengaduan(), tanggal(), SkeletonManagementPengaduan() (+9 more)

### Community 80 - "Infografis.php"
Cohesion: 0.12
Nodes (3): {closure#20}(), {closure#3}(), {closure#6}()

### Community 81 - "bootstrap/app.php"
Cohesion: 0.10
Nodes (9): Authenticated, GuestTicated, HandleInertiaRequests, notifUser, PendudukBonneBonne, PengajuanSurat, {closure#1}(), {closure#2}() (+1 more)

### Community 83 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.21
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 86 - "2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php"
Cohesion: 0.47
Nodes (5): {closure#1}(), {closure#2}(), down(), ubahEnum(), up()

### Community 89 - "adminLayout.jsx"
Cohesion: 0.43
Nodes (4): sweetalert2, NavBar(), NavItem(), NavSection()

### Community 91 - "0001_01_01_000002_create_jobs_table.php"
Cohesion: 0.33
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 104 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, dev

### Community 109 - "penduduk.jsx"
Cohesion: 0.06
Nodes (79): react-chartjs-2, navigationInfografis(), angka(), Bagian(), DaftarBatang(), persen(), rupiah(), rupiahSingkat() (+71 more)

### Community 113 - "loadingSubmit.jsx"
Cohesion: 0.24
Nodes (9): ActionKependudukan(), SkeletonKependudukan(), TambahKependudukan(), useAddPenduduk(), useKalkulasiPenduduk(), useSearchKependudukan(), TambahPenduduk(), SubPageKependudukan (+1 more)

### Community 118 - "kelolaGaleri.jsx"
Cohesion: 0.17
Nodes (15): LoadingSearchCard(), Toast(), VARIANTS, ActionMedia(), BENTO_SPAN, SkeletonKelolaGaleri(), useCariGaleri(), CekStatusPengajuan() (+7 more)

## Knowledge Gaps
- **58 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@inertiajs/react` connect `react` to `formatAngka`, `home.jsx`, `LoadingSubmit`, `subPageStunting.jsx`, `NotificationOverlay.jsx`, `mainLayout.jsx`, `dependencies`, `apbsDesa.jsx`, `previewDocumentParaf.jsx`, `lucide-react`, `Layanan/ppid.jsx`, `package.json`, `managementPenyuratan.jsx`, `addDataPosyandu.jsx`, `kelolaPotensi.jsx`, `managementUserOperator.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `searchkategori.jsx`, `TemplateForm`, `managementPengaduan.jsx`, `adminLayout.jsx`, `deleterKependudukan.js`, `penduduk.jsx`, `loadingSubmit.jsx`, `kelolaGaleri.jsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `formatAngka` be split into smaller, more focused modules?**
  _Cohesion score 0.05357142857142857 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `formatAngka`, `home.jsx`, `LoadingSubmit`, `subPageStunting.jsx`, `NotificationOverlay.jsx`, `mainLayout.jsx`, `dependencies`, `apbsDesa.jsx`, `previewDocumentParaf.jsx`, `lucide-react`, `Layanan/ppid.jsx`, `package.json`, `managementPenyuratan.jsx`, `UI Atoms`, `addDataPosyandu.jsx`, `kelolaPotensi.jsx`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `searchkategori.jsx`, `TemplateForm`, `managementPengaduan.jsx`, `adminLayout.jsx`, `penduduk.jsx`, `loadingSubmit.jsx`, `kelolaGaleri.jsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08270676691729323 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `formatAngka`, `home.jsx`, `LoadingSubmit`, `subPageStunting.jsx`, `NotificationOverlay.jsx`, `mainLayout.jsx`, `react`, `dependencies`, `apbsDesa.jsx`, `previewDocumentParaf.jsx`, `Layanan/ppid.jsx`, `package.json`, `managementPenyuratan.jsx`, `addDataPosyandu.jsx`, `kelolaPotensi.jsx`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `searchkategori.jsx`, `TemplateForm`, `managementPengaduan.jsx`, `adminLayout.jsx`, `loadingSubmit.jsx`, `kelolaGaleri.jsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `LoadingSubmit` be split into smaller, more focused modules?**
  _Cohesion score 0.05219538000352671 - nodes in this community are weakly interconnected._
- **Should `subPageStunting.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._