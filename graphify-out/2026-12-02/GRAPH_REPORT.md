# Graph Report - DesaBonneBonne  (2026-12-02)

## Corpus Check
- 389 files · ~123,037 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1456 nodes · 3508 edges · 109 communities (55 shown, 54 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- usulanBansos.jsx
- home.jsx
- Illuminate\Database\Migrations\Migration
- framer-motion
- handle_management_penyuratan.js
- README.md
- indeks_desa.jsx
- bansos.jsx
- mainLayout.jsx
- App\Models\PengajuanSurat
- App\Http\Controllers\ApbsDesa
- kelolaGaleri.jsx
- @inertiajs/react
- Illuminate\Http\Request
- Laravel Application
- dependencies
- subPageKependudukan.jsx
- UserFactory.php
- Infografis.php
- managementPenyuratan.jsx
- baganDesa.jsx
- managementPenyuratan.jsx
- Laravel Application
- .claude/CLAUDE.md
- package.json
- Apbs_Kelompok.php
- Illuminate\Database\Seeder
- subPageStunting.jsx
- composer.json
- Composer Scripts
- UI Atoms
- PenyuratanController
- Composer Require
- Composer Require-dev
- App\Http\Controllers\LayananAdmin
- daftarBerita.jsx
- User
- DashboardAdmin
- AppServiceProvider
- IndeksDesaTest.php
- App\Http\Controllers\IndeksDesaController
- config
- previewDocumentParaf.jsx
- formatTanggal
- Illuminate\Support\Facades\Auth
- apbsDesa.jsx
- psr-4
- ExampleTest
- autoload-dev
- extra
- loadingSubmit.jsx
- listings.jsx
- detailPotensi.jsx
- PengaduanController.php
- Illuminate\Database\Eloquent\Model
- KependudukanSeeder.php
- Penduduk
- galeri.jsx
- Closure
- 2026_12_02_091809_add_dusun_to_penduduks_table.php
- Illuminate\Database\Schema\Blueprint
- 2026_11_19_170019_create_notifications_table.php
- actionArtikel.jsx
- sendEmailToMasyarakat
- Illuminate\Support\Facades\Schema
- kelolaBerita.jsx
- addSubKategori.jsx
- 0001_01_01_000002_create_jobs_table.php
- PengajuanSurat
- 0001_01_01_000001_create_cache_table.php
- 2026_10_07_104418_penduduk_bonne_bonne.php
- 2026_10_11_142123_bansos.php
- 2026_10_27_110038_listings.php
- 2026_11_01_164937_apbs.php
- 2026_11_05_150712_ppid.php
- 2026_11_12_133926_penyuraratan.php
- 2026_11_25_162636_media.php
- 2026_12_01_201043_add_email_notifikasi_to_pengaduan.php
- mediaPreview.jsx
- Footer.jsx
- listings/maps.jsx
- kalkulasiPenduduk.js
- partials/skeletonPpid.jsx
- penduduk.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 138 edges
2. `lucide-react` - 126 edges
3. `@inertiajs/react` - 107 edges
4. `ziggy-js` - 66 edges
5. `framer-motion` - 60 edges
6. `TemplateForm()` - 40 edges
7. `LoadingSubmit()` - 33 edges
8. `ErrorLabels()` - 25 edges
9. `MainLayout()` - 19 edges
10. `DashboardAdmin` - 18 edges

## Surprising Connections (you probably didn't know these)
- `ApbsDesa` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/ApbsDesa.php → app/Http/Controllers/Controller.php
- `Infografis` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Infografis.php → app/Http/Controllers/Controller.php
- `PenyuratanController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/PenyuratanController.php → app/Http/Controllers/Controller.php
- `AuthenticationController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/AuthenticationController.php → app/Http/Controllers/Controller.php
- `DashboardAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/DashboardAdmin.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 2-file cycle: `resources/js/features/pengaduan/components/cardPengaduan.jsx -> resources/js/features/pengaduan/components/statusEmailPengaduan.jsx -> resources/js/features/pengaduan/components/cardPengaduan.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (109 total, 54 thin omitted)

### Community 0 - "usulanBansos.jsx"
Cohesion: 0.22
Nodes (9): react-dom, EmptyProgramsBansos(), FormTambahProgramsBansos(), UpdatePenerimaBansos(), UsulBansosModal(), useAddPrograms(), useAddUsulanBansos(), FormBansos() (+1 more)

### Community 1 - "home.jsx"
Cohesion: 0.10
Nodes (34): Home(), AdministrasiPenduduk(), ApbDesa(), rupiah(), GaleriDesa(), Header(), Option(), Peta() (+26 more)

### Community 3 - "framer-motion"
Cohesion: 0.11
Nodes (22): framer-motion, lucide-react, isDeleteConfirm(), LoadingDelete(), Navbar(), ShowDocumentPdf(), TemplateForm(), ActionKelompok() (+14 more)

### Community 4 - "handle_management_penyuratan.js"
Cohesion: 0.27
Nodes (6): CardPengajuanSurat, VerifikasiSurat(), useSendEmailToMasyarakat(), useVerifikasi_Pelayanan(), useNotificationWa(), STATUS_CONFIG

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "indeks_desa.jsx"
Cohesion: 0.11
Nodes (29): DimensiRadarChart(), FormIndeksDesa(), HeaderIndeks(), KartuGrafik(), KosongIndeks(), Kartu(), RingkasanIndeks(), Blok() (+21 more)

### Community 7 - "bansos.jsx"
Cohesion: 0.15
Nodes (10): navigationInfografis(), SdgsElement(), skeletonSdgs(), secondLayout(), cekPenerimaBansos(), jumlahPenerimaBansos(), ContainerUtama(), sdgsError() (+2 more)

### Community 8 - "mainLayout.jsx"
Cohesion: 0.19
Nodes (5): ButtonBuatPengaduan(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat(), useDragable(), MainLayout()

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.16
Nodes (3): notificationKades, notificationSekdes, notifKasiPelayanan

### Community 11 - "kelolaGaleri.jsx"
Cohesion: 0.23
Nodes (8): ProgresUpload(), ActionMedia(), AddMedia(), GALERI_PROPS, useAddMedia(), useCariGaleri(), BENTO_SPAN, DaftarGaleri()

### Community 12 - "@inertiajs/react"
Cohesion: 0.13
Nodes (8): @inertiajs/react, react, ziggy-js, ImgHome(), ProfilKepdes(), useAddImgDasboard(), useAddProfilKepdes(), Alert

### Community 13 - "Illuminate\Http\Request"
Cohesion: 0.08
Nodes (6): Controller, LayananAdmin, Listings, PengaduanController, PpidController, UserManagementController

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0, react@^19.2.8, react-chartjs-2@^5.3.1 (+11 more)

### Community 16 - "subPageKependudukan.jsx"
Cohesion: 0.25
Nodes (9): ActionKependudukan(), FormMutasiPenduduk(), SkeletonKependudukan(), TambahKependudukan(), useAddPenduduk(), useSearchKependudukan(), useUpdateMutasi(), TambahPenduduk() (+1 more)

### Community 18 - "Infografis.php"
Cohesion: 0.06
Nodes (10): {closure#7}(), {closure#1}(), {closure#14}(), {closure#15}(), {closure#3}(), {closure#6}(), Infografis, scoreSdgsApi (+2 more)

### Community 19 - "managementPenyuratan.jsx"
Cohesion: 0.07
Nodes (43): CopyButton(), salinTeks(), TAMPILAN, LoadingSearchCard(), SelectedropDown(), AddPengaduan(), AlertSuccessPengaduan(), badgeStatus() (+35 more)

### Community 21 - "baganDesa.jsx"
Cohesion: 0.20
Nodes (7): AddListings(), useAddListings(), useFilterInputan(), BAGAN, BaganDesa(), FormBagan(), useAddBaganDesa()

### Community 22 - "managementPenyuratan.jsx"
Cohesion: 0.30
Nodes (7): ItemSelected, SkeletonManagementPenyuratan(), useCountPengajuan(), useFilterJenisSurat(), useFilterPengajuan(), useScrollToItemAkses(), ManagementPenyuratan()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "package.json"
Cohesion: 0.10
Nodes (26): boxicons@^2.1.4, chart.js@^4.5.1, devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^8.0.0 (+18 more)

### Community 27 - "Illuminate\Database\Seeder"
Cohesion: 0.11
Nodes (8): PotensiDesa, ApbsDesaSeeder, ArtikelSeeder, DatabaseSeeder, IndeksDesaSeeder, JenisSuratSeeder, PotensiDesaSeeder, ProfilDesaSeeder

### Community 28 - "subPageStunting.jsx"
Cohesion: 0.09
Nodes (22): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), PredikShareUi(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos() (+14 more)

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

### Community 36 - "daftarBerita.jsx"
Cohesion: 0.39
Nodes (9): DaftarBerita(), KartuBerita(), DetailBerita(), IsiBerita(), Garis(), KartuBerita(), SkeletonDaftarBerita(), SkeletonDetailBerita() (+1 more)

### Community 40 - "IndeksDesaTest.php"
Cohesion: 0.18
Nodes (3): ExampleTest, IndeksDesaTest, TestCase

### Community 41 - "App\Http\Controllers\IndeksDesaController"
Cohesion: 0.10
Nodes (3): IndeksDesaController, IndeksDesa, IndeksStatus

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "previewDocumentParaf.jsx"
Cohesion: 0.35
Nodes (7): ActionListings(), DaftarListings(), PreviewDokumenParaf(), accParaf(), ttdKades(), ContextMap, delay()

### Community 44 - "formatTanggal"
Cohesion: 0.27
Nodes (9): formatTanggal(), useIndicator(), beritaDesa(), Organisasi(), DASAR_HUKUM, Dokumen(), InformasiPublik(), KartuSamping() (+1 more)

### Community 45 - "Illuminate\Support\Facades\Auth"
Cohesion: 0.14
Nodes (6): HandleInertiaRequests, PengajuanSurat, JenisSurat, {closure#1}(), {closure#2}(), {closure#3}()

### Community 47 - "apbsDesa.jsx"
Cohesion: 0.08
Nodes (23): NavBar(), NavItem(), NavSection(), TopBar(), DanaUi, SkeletonDua(), SkeletonApbsDesa(), TableKelompok (+15 more)

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 68 - "loadingSubmit.jsx"
Cohesion: 0.09
Nodes (27): ErrorLabels(), LoadingSubmit(), Toast(), VARIANTS, AddKelompok(), useAddKelompok(), LoginForm(), useLogin() (+19 more)

### Community 72 - "listings.jsx"
Cohesion: 0.23
Nodes (8): TemplateModalManagement(), ManagementKategori(), SearchKategori, SkeletonListings(), ListingPetaPage(), requestFilter(), Daftar_kategori, iconMarker

### Community 74 - "detailPotensi.jsx"
Cohesion: 0.35
Nodes (7): DaftarPotensi(), DetailPotensi(), IsiPotensi(), Garis(), KartuPotensi(), SkeletonDaftarPotensi(), SkeletonDetailPotensi()

### Community 75 - "PengaduanController.php"
Cohesion: 0.21
Nodes (3): {closure#2}(), Pengaduan, notifStatusPengaduan

### Community 77 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.11
Nodes (10): Artikel, CategoryListings, Galeri, IndeksDimensi, IndeksSubDimensi, Listing, PendudukMutations, Ppid_documents (+2 more)

### Community 80 - "galeri.jsx"
Cohesion: 0.39
Nodes (7): Pagination(), Galeri(), Lightbox(), TIPE, tombolFilter(), SkeletonDaftarGaleri(), SkeletonKategoriGaleri()

### Community 81 - "Closure"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 83 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.21
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 86 - "actionArtikel.jsx"
Cohesion: 0.48
Nodes (4): ActionArtikel(), FormArtikel(), ARTIKEL_PROPS, useFormArtikel()

### Community 89 - "kelolaBerita.jsx"
Cohesion: 0.09
Nodes (29): SkeletonKelolaBerita(), BENTO_SPAN, SkeletonKelolaGaleri(), ActionPotensi(), FormPotensi(), KATEGORI_POTENSI, POTENSI_PROPS, useFormPotensi() (+21 more)

### Community 90 - "addSubKategori.jsx"
Cohesion: 0.60
Nodes (3): addSubKategori(), useAddSubKategori(), KATEGORI_OPTIONS

### Community 91 - "0001_01_01_000002_create_jobs_table.php"
Cohesion: 0.33
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 102 - "mediaPreview.jsx"
Cohesion: 0.60
Nodes (4): MediaPreview(), isTautan(), KATEGORI_OPTIONS, youtubeId()

### Community 103 - "Footer.jsx"
Cohesion: 0.50
Nodes (4): Footer(), Heading(), navLinks, socials

### Community 104 - "listings/maps.jsx"
Cohesion: 0.29
Nodes (7): react-leaflet@^5.0.0, leaflet, react-leaflet, marker(), Mapss(), PopupListing(), Maps()

### Community 107 - "partials/skeletonPpid.jsx"
Cohesion: 1.00
Nodes (3): Garis(), KartuSamping(), SkeletonPpid()

### Community 109 - "penduduk.jsx"
Cohesion: 0.10
Nodes (48): react-chartjs-2, angka(), Bagian(), DaftarBatang(), persen(), rupiah(), rupiahSingkat(), WARNA (+40 more)

## Knowledge Gaps
- **54 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@inertiajs/react` connect `@inertiajs/react` to `usulanBansos.jsx`, `home.jsx`, `framer-motion`, `handle_management_penyuratan.js`, `indeks_desa.jsx`, `bansos.jsx`, `kelolaGaleri.jsx`, `dependencies`, `subPageKependudukan.jsx`, `managementPenyuratan.jsx`, `baganDesa.jsx`, `managementPenyuratan.jsx`, `package.json`, `subPageStunting.jsx`, `daftarBerita.jsx`, `previewDocumentParaf.jsx`, `formatTanggal`, `apbsDesa.jsx`, `loadingSubmit.jsx`, `listings.jsx`, `app.jsx`, `detailPotensi.jsx`, `galeri.jsx`, `actionArtikel.jsx`, `kelolaBerita.jsx`, `addSubKategori.jsx`, `Footer.jsx`, `listings/maps.jsx`, `penduduk.jsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10303030303030303 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@inertiajs/react` to `usulanBansos.jsx`, `home.jsx`, `framer-motion`, `handle_management_penyuratan.js`, `indeks_desa.jsx`, `bansos.jsx`, `mainLayout.jsx`, `kelolaGaleri.jsx`, `dependencies`, `subPageKependudukan.jsx`, `managementPenyuratan.jsx`, `baganDesa.jsx`, `managementPenyuratan.jsx`, `package.json`, `subPageStunting.jsx`, `UI Atoms`, `daftarBerita.jsx`, `previewDocumentParaf.jsx`, `formatTanggal`, `apbsDesa.jsx`, `loadingSubmit.jsx`, `listings.jsx`, `galeri.jsx`, `actionArtikel.jsx`, `kelolaBerita.jsx`, `addSubKategori.jsx`, `listings/maps.jsx`, `kalkulasiPenduduk.js`, `penduduk.jsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `framer-motion` be split into smaller, more focused modules?**
  _Cohesion score 0.10726950354609929 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `framer-motion` to `usulanBansos.jsx`, `handle_management_penyuratan.js`, `indeks_desa.jsx`, `mainLayout.jsx`, `kelolaGaleri.jsx`, `@inertiajs/react`, `dependencies`, `subPageKependudukan.jsx`, `managementPenyuratan.jsx`, `baganDesa.jsx`, `managementPenyuratan.jsx`, `package.json`, `subPageStunting.jsx`, `previewDocumentParaf.jsx`, `apbsDesa.jsx`, `loadingSubmit.jsx`, `listings.jsx`, `actionArtikel.jsx`, `kelolaBerita.jsx`, `addSubKategori.jsx`, `mediaPreview.jsx`, `listings/maps.jsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `indeks_desa.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11219512195121951 - nodes in this community are weakly interconnected._
- **Should `bansos.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._