# Graph Report - DesaBonneBonne  (2026-12-07)

## Corpus Check
- 418 files · ~135,591 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1643 nodes · 4363 edges · 109 communities (57 shown, 52 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- indeks_desa.jsx
- home.jsx
- 2026_12_02_093506_create_potensi_desas_table.php
- addPermintaanSurat.jsx
- subPageStunting.jsx
- README.md
- Illuminate\Database\Eloquent\Model
- indeksDesa.jsx
- mainLayout.jsx
- App\Models\PengajuanSurat
- IndeksDesaController.php
- IndeksDesaController.php
- @inertiajs/react
- App\Http\Controllers\ApbsDesa
- Laravel Application
- dependencies
- UserFactory.php
- whoZscors
- apbsDesa.jsx
- LoadingSubmit
- react
- Layanan/ppid.jsx
- Laravel Application
- .claude/CLAUDE.md
- SkeletonProfilBeranda
- Controller
- Illuminate\Database\Seeder
- cardPengajuanSurat.jsx
- composer.json
- Composer Scripts
- UI Atoms
- PenyuratanController
- Composer Require
- Composer Require-dev
- sdgs_desa.jsx
- formatAngka
- User
- Apbs_Kelompok.php
- App\Http\Controllers\PenyuratanController
- formatTanggal
- config
- package.json
- BansosTest.php
- Illuminate\Http\Request
- managementUserOperator.jsx
- psr-4
- ExampleTest
- autoload-dev
- extra
- addKategori.jsx
- listings.jsx
- kelolaBerita.jsx
- devDependencies
- App\Http\Controllers\PengaduanController
- Index
- managementPengaduan.jsx
- indeksDesa.js
- SdgsDesaTest
- Infografis.php
- bootstrap/app.php
- 2026_12_02_091809_add_dusun_to_penduduks_table.php
- Illuminate\Database\Schema\Blueprint
- Illuminate\Support\Facades\Schema
- Index.php
- 2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php
- IndeksDesaTest.php
- Illuminate\Support\Facades\Schema
- BansosTest
- heroIndeks.jsx
- 0001_01_01_000002_create_jobs_table.php
- SkeletonIndeks
- 0001_01_01_000001_create_cache_table.php
- 2026_10_07_104418_penduduk_bonne_bonne.php
- 2026_10_11_142123_bansos.php
- 2026_10_27_110038_listings.php
- 2026_11_01_164937_apbs.php
- 2026_11_05_150712_ppid.php
- 2026_11_12_133926_penyuraratan.php
- 2026_11_25_162636_media.php
- 2026_12_01_201043_add_email_notifikasi_to_pengaduan.php
- sweetalert2-react-content
- UserManagementController
- NotificationSeeder.php
- 2026_10_20_194604_gizi_dan_stunting.php
- penduduk.jsx
- Infografis

## God Nodes (most connected - your core abstractions)
1. `react` - 145 edges
2. `lucide-react` - 130 edges
3. `@inertiajs/react` - 114 edges
4. `framer-motion` - 71 edges
5. `ziggy-js` - 70 edges
6. `LoadingSubmit()` - 65 edges
7. `TemplateForm()` - 53 edges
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
- `DashboardAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/DashboardAdmin.php → app/Http/Controllers/Controller.php
- `ManagementPenyuratan()` --calls--> `TemplateForm()`  [EXTRACTED]
  resources/js/Pages/admin/Layanan/managementPenyuratan.jsx → resources/js/components/templateForm.jsx

## Import Cycles
- 2-file cycle: `resources/js/features/pengaduan/components/cardPengaduan.jsx -> resources/js/features/pengaduan/components/statusEmailPengaduan.jsx -> resources/js/features/pengaduan/components/cardPengaduan.jsx`
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (109 total, 52 thin omitted)

### Community 0 - "indeks_desa.jsx"
Cohesion: 0.18
Nodes (17): DimensiRadarChart(), KartuGrafik(), KosongIndeks(), Blok(), Kartu(), SkeletonIndeksDesa(), SubDimensiBarChart(), BarCapaian() (+9 more)

### Community 1 - "home.jsx"
Cohesion: 0.09
Nodes (33): MediaPreview(), isTautan(), KATEGORI_OPTIONS, youtubeId(), useIndicator(), Galeri(), Lightbox(), TIPE (+25 more)

### Community 3 - "addPermintaanSurat.jsx"
Cohesion: 0.11
Nodes (28): ProgresUpload(), SelectedropDown(), AddMedia(), useAddMedia(), AddPengaduan(), SkeletonManagementPengaduan(), TanggapiPengaduan(), useAddPengaduan() (+20 more)

### Community 4 - "subPageStunting.jsx"
Cohesion: 0.07
Nodes (41): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), PredikShareUi(), ChangePenetapanUi(), CostomeFilterPenerimaProgram() (+33 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.10
Nodes (10): CategoryListings, Galeri, IndeksDimensi, IndeksSubDimensi, Listing, PendudukMutations, Ppid_documents, Ppid_subkategori (+2 more)

### Community 7 - "indeksDesa.jsx"
Cohesion: 0.24
Nodes (18): labelBaris(), IndeksDesa(), IsiIndeks(), Sorotan(), Kartu(), KomposisiIndeks(), pitaStatus(), RadarDimensi() (+10 more)

### Community 8 - "mainLayout.jsx"
Cohesion: 0.07
Nodes (40): Footer(), Heading(), navLinks, socials, Navbar(), ButtonBuatPengaduan(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat() (+32 more)

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.12
Nodes (4): PengajuanSurat, notificationKades, notificationSekdes, sendEmailToMasyarakat

### Community 11 - "IndeksDesaController.php"
Cohesion: 0.12
Nodes (5): {closure#1}(), {closure#6}(), IndeksDesaController, {closure#17}(), IndeksDesa

### Community 12 - "@inertiajs/react"
Cohesion: 0.07
Nodes (27): @inertiajs/react, ziggy-js, GALERI_PROPS, ActionListings(), DaftarListings(), Grup(), inisial(), NotificationItem() (+19 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, lucide-react@^1.48.0, react@^19.2.8, react-chartjs-2@^5.3.1 (+10 more)

### Community 19 - "apbsDesa.jsx"
Cohesion: 0.25
Nodes (8): DanaUi, SkeletonDua(), SkeletonApbsDesa(), UIKelompok, useFilterKelompoks(), usePecahTahun(), sisaAnggaran(), ApbsDesa()

### Community 20 - "LoadingSubmit"
Cohesion: 0.08
Nodes (44): ErrorLabels(), LoadingSubmit(), AddKelompok(), AddRincian(), useAddKelompok(), useAddRincian(), LoginForm(), useLogin() (+36 more)

### Community 21 - "react"
Cohesion: 0.14
Nodes (19): framer-motion, lucide-react, react, react-dom, isDeleteConfirm(), LoadingDelete(), ShowDocumentPdf(), TemplateForm() (+11 more)

### Community 22 - "Layanan/ppid.jsx"
Cohesion: 0.28
Nodes (8): addSubKategori(), MatriksPerbandinganUi, SkeletonPpid(), useAddSubKategori(), useCariMatriks(), useFilterDocumentPpid(), KATEGORI_OPTIONS, PpidManagementUi()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "SkeletonProfilBeranda"
Cohesion: 0.70
Nodes (4): Card(), Field(), SkeletonProfilBeranda(), Tombol()

### Community 26 - "Controller"
Cohesion: 0.13
Nodes (3): Controller, Listings, PpidController

### Community 27 - "Illuminate\Database\Seeder"
Cohesion: 0.11
Nodes (7): ArtikelSeeder, DatabaseSeeder, IndeksDesaSeeder, JenisSuratSeeder, PotensiDesaSeeder, SdgsDesaSeeder, UserSeeder

### Community 28 - "cardPengajuanSurat.jsx"
Cohesion: 0.53
Nodes (4): CardPengajuanSurat, useSendEmailToMasyarakat(), useNotificationWa(), STATUS_CONFIG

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

### Community 35 - "sdgs_desa.jsx"
Cohesion: 0.16
Nodes (11): NavBar(), NavItem(), NavSection(), TopBar(), HeaderIndeks(), Blok(), Kartu(), SkeletonSdgsDesa() (+3 more)

### Community 36 - "formatAngka"
Cohesion: 0.25
Nodes (16): formatAngka(), DaftarTujuan(), Kartu(), RingkasanSdgs(), TujuanUnggul(), gambarTujuan(), gayaSelisih(), rataRata() (+8 more)

### Community 38 - "Apbs_Kelompok.php"
Cohesion: 0.13
Nodes (3): Apbs_Items, Apbs_Kelompok, ApbsDesaSeeder

### Community 40 - "formatTanggal"
Cohesion: 0.30
Nodes (10): formatTanggal(), DaftarBerita(), KartuBerita(), DetailBerita(), IsiBerita(), Garis(), KartuBerita(), SkeletonDaftarBerita() (+2 more)

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "package.json"
Cohesion: 0.15
Nodes (13): dayjs@^1.11.23, @fontsource/inter@^5.3.0, optionalDependencies, @laravel/multiplex@^0.4.1, private, $schema, scripts, build (+5 more)

### Community 44 - "BansosTest.php"
Cohesion: 0.08
Nodes (4): Bansos_Programs, Penduduk, PenerimaBansos, BansosSeeder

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
Cohesion: 0.26
Nodes (8): leaflet@^1.9.4, react-leaflet@^5.0.0, leaflet, react-leaflet, marker(), Mapss(), PopupListing(), Maps()

### Community 72 - "listings.jsx"
Cohesion: 0.17
Nodes (12): TemplateModalManagement(), ActionManagement(), AddKategori(), AddListings(), ManagementKategori(), SkeletonListings(), useAddKategori(), useAddListings() (+4 more)

### Community 73 - "kelolaBerita.jsx"
Cohesion: 0.14
Nodes (19): ActionArtikel(), SkeletonKelolaBerita(), ARTIKEL_PROPS, ActionMedia(), BENTO_SPAN, SkeletonKelolaGaleri(), useCariGaleri(), CMS() (+11 more)

### Community 74 - "devDependencies"
Cohesion: 0.18
Nodes (13): devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^8.0.0, @vitejs/plugin-react@^6.1.1, concurrently (+5 more)

### Community 75 - "App\Http\Controllers\PengaduanController"
Cohesion: 0.13
Nodes (4): {closure#2}(), PengaduanController, Pengaduan, notifStatusPengaduan

### Community 76 - "Index"
Cohesion: 0.15
Nodes (3): Index, Artikel, PotensiDesa

### Community 77 - "managementPengaduan.jsx"
Cohesion: 0.14
Nodes (22): CopyButton(), salinTeks(), TAMPILAN, LoadingSearchCard(), Toast(), AlertSuccessPengaduan(), badgeStatus(), CardPengaduan() (+14 more)

### Community 78 - "indeksDesa.js"
Cohesion: 0.32
Nodes (9): FormIndeksDesa(), Kartu(), RingkasanIndeks(), useFormIndeksDesa(), cariStatus(), GAYA_STATUS, gayaStatus(), hitungNilai() (+1 more)

### Community 79 - "SdgsDesaTest"
Cohesion: 0.16
Nodes (3): ExampleTest, SdgsDesaTest, TestCase

### Community 80 - "Infografis.php"
Cohesion: 0.09
Nodes (6): {closure#14}(), {closure#20}(), {closure#3}(), {closure#6}(), SdgsDesaController, SdgsDesa

### Community 81 - "bootstrap/app.php"
Cohesion: 0.10
Nodes (9): Authenticated, GuestTicated, HandleInertiaRequests, notifUser, PendudukBonneBonne, PengajuanSurat, {closure#1}(), {closure#2}() (+1 more)

### Community 83 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.21
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 86 - "2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php"
Cohesion: 0.47
Nodes (5): {closure#1}(), {closure#2}(), down(), ubahEnum(), up()

### Community 87 - "IndeksDesaTest.php"
Cohesion: 0.11
Nodes (3): IndeksStatus, IndeksDesaDummySeeder, IndeksDesaTest

### Community 89 - "BansosTest"
Cohesion: 0.21
Nodes (3): {closure#15}(), {closure#9}(), BansosTest

### Community 90 - "heroIndeks.jsx"
Cohesion: 0.48
Nodes (4): PilihTahun(), Gauge(), HeroIndeks(), IDENTITAS

### Community 91 - "0001_01_01_000002_create_jobs_table.php"
Cohesion: 0.33
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 92 - "SkeletonIndeks"
Cohesion: 0.80
Nodes (4): Garis(), Judul(), Kartu(), SkeletonIndeks()

### Community 104 - "NotificationSeeder.php"
Cohesion: 0.19
Nodes (4): notifKasiPelayanan, {closure#1}(), {closure#2}(), NotificationSeeder

### Community 109 - "penduduk.jsx"
Cohesion: 0.06
Nodes (75): react-chartjs-2, navigationInfografis(), angka(), Bagian(), DaftarBatang(), persen(), rupiah(), rupiahSingkat() (+67 more)

## Knowledge Gaps
- **52 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `indeks_desa.jsx`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `indeksDesa.jsx`, `mainLayout.jsx`, `@inertiajs/react`, `dependencies`, `apbsDesa.jsx`, `LoadingSubmit`, `Layanan/ppid.jsx`, `cardPengajuanSurat.jsx`, `UI Atoms`, `sdgs_desa.jsx`, `formatAngka`, `formatTanggal`, `package.json`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `managementPengaduan.jsx`, `heroIndeks.jsx`, `penduduk.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09176470588235294 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `@inertiajs/react` to `indeks_desa.jsx`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `indeksDesa.jsx`, `mainLayout.jsx`, `dependencies`, `apbsDesa.jsx`, `LoadingSubmit`, `react`, `Layanan/ppid.jsx`, `cardPengajuanSurat.jsx`, `sdgs_desa.jsx`, `formatAngka`, `formatTanggal`, `package.json`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `managementPengaduan.jsx`, `indeksDesa.js`, `penduduk.jsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `addPermintaanSurat.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10569105691056911 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `indeks_desa.jsx`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `mainLayout.jsx`, `@inertiajs/react`, `dependencies`, `apbsDesa.jsx`, `LoadingSubmit`, `Layanan/ppid.jsx`, `cardPengajuanSurat.jsx`, `sdgs_desa.jsx`, `formatAngka`, `package.json`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `managementPengaduan.jsx`, `indeksDesa.js`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `subPageStunting.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06811263318112633 - nodes in this community are weakly interconnected._
- **Should `Illuminate\Database\Eloquent\Model` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._