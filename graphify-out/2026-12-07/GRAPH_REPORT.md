# Graph Report - DesaBonneBonne  (2026-12-06)

## Corpus Check
- 417 files · ~135,436 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1640 nodes · 4360 edges · 112 communities (52 shown, 60 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- formatAngka
- home.jsx
- 2026_12_02_093506_create_potensi_desas_table.php
- addPermintaanSurat.jsx
- subPageStunting.jsx
- README.md
- Illuminate\Database\Eloquent\Model
- react-dom
- mainLayout.jsx
- App\Models\PengajuanSurat
- IndeksDesaController.php
- IndeksDesaController.php
- @inertiajs/react
- App\Http\Controllers\ApbsDesa
- Laravel Application
- package.json
- App\Http\Controllers\DashboardAdmin
- UserFactory.php
- whoZscors
- apbsDesa.jsx
- LoadingSubmit
- framer-motion
- Layanan/ppid.jsx
- Laravel Application
- .claude/CLAUDE.md
- profilBeranda.jsx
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
- profil.jsx
- User
- Apbs_Kelompok.php
- AppServiceProvider
- IndeksDesaTest.php
- config
- kelolaPotensi.jsx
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
- addPengaduan.jsx
- App\Http\Controllers\PengaduanController
- Closure
- managementPengaduan.jsx
- addMedia.jsx
- SdgsDesaTest
- Infografis.php
- bootstrap/app.php
- 2026_12_02_091809_add_dusun_to_penduduks_table.php
- Illuminate\Database\Schema\Blueprint
- Illuminate\Support\Facades\Schema
- 2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php
- IndeksDesaTest
- Illuminate\Support\Facades\Schema
- .saveIndeksDesa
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
- PpidController
- UserManagementController
- NotificationSeeder.php
- 2026_10_20_194604_gizi_dan_stunting.php
- IndeksDesaDummySeeder.php
- penduduk.jsx
- Infografis
- lucide-react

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
- `TopBar()` --calls--> `NotificationOverlay()`  [EXTRACTED]
  resources/js/components/admin/topBar.jsx → resources/js/features/notification/components/NotificationOverlay.jsx
- `IndeksDesaController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/IndeksDesaController.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 2-file cycle: `resources/js/features/pengaduan/components/cardPengaduan.jsx -> resources/js/features/pengaduan/components/statusEmailPengaduan.jsx -> resources/js/features/pengaduan/components/cardPengaduan.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (112 total, 60 thin omitted)

### Community 0 - "formatAngka"
Cohesion: 0.05
Nodes (75): DimensiRadarChart(), FormIndeksDesa(), HeaderIndeks(), KartuGrafik(), KosongIndeks(), Kartu(), RingkasanIndeks(), Blok() (+67 more)

### Community 1 - "home.jsx"
Cohesion: 0.09
Nodes (33): MediaPreview(), isTautan(), KATEGORI_OPTIONS, youtubeId(), useIndicator(), Galeri(), Lightbox(), TIPE (+25 more)

### Community 3 - "addPermintaanSurat.jsx"
Cohesion: 0.14
Nodes (18): SelectedropDown(), TanggapiPengaduan(), useTanggapiPengaduan(), AddPengikutSuratPindah(), AddPermintaanSurat(), PilihSurat(), TtdPerwakilan(), useAddPermintaanSurat() (+10 more)

### Community 4 - "subPageStunting.jsx"
Cohesion: 0.08
Nodes (30): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos() (+22 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.08
Nodes (10): CategoryListings, Galeri, IndeksDimensi, JenisSurat, Listing, Penduduk, PendudukMutations, PenerimaBansos (+2 more)

### Community 7 - "react-dom"
Cohesion: 0.43
Nodes (6): react-dom@^19.2.8, react-dom, Grup(), inisial(), NotificationItem(), NotificationOverlay()

### Community 8 - "mainLayout.jsx"
Cohesion: 0.08
Nodes (35): Footer(), Heading(), navLinks, socials, Navbar(), ButtonBuatPengaduan(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat() (+27 more)

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.09
Nodes (5): PengajuanSurat, notificationKades, notificationSekdes, notifKasiPelayanan, sendEmailToMasyarakat

### Community 11 - "IndeksDesaController.php"
Cohesion: 0.14
Nodes (5): {closure#1}(), {closure#6}(), IndeksDesaController, {closure#17}(), IndeksDesa

### Community 12 - "@inertiajs/react"
Cohesion: 0.12
Nodes (14): @inertiajs/react, sweetalert2, ziggy-js, NavBar(), NavItem(), NavSection(), TopBar(), LoadingDelete() (+6 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (44): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, dayjs@^1.11.23, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, lucide-react@^1.48.0 (+36 more)

### Community 19 - "apbsDesa.jsx"
Cohesion: 0.25
Nodes (8): DanaUi, SkeletonDua(), SkeletonApbsDesa(), UIKelompok, useFilterKelompoks(), usePecahTahun(), sisaAnggaran(), ApbsDesa()

### Community 20 - "LoadingSubmit"
Cohesion: 0.13
Nodes (22): ErrorLabels(), LoadingSubmit(), AddKelompok(), AddRincian(), useAddKelompok(), useAddRincian(), FormTambahProgramsBansos(), useAddPrograms() (+14 more)

### Community 21 - "framer-motion"
Cohesion: 0.21
Nodes (15): framer-motion, isDeleteConfirm(), ShowDocumentPdf(), TemplateForm(), ActionKelompok(), ActionUraian(), TableKelompok, ActionMedia() (+7 more)

### Community 22 - "Layanan/ppid.jsx"
Cohesion: 0.47
Nodes (5): MatriksPerbandinganUi, SkeletonPpid(), useCariMatriks(), useFilterDocumentPpid(), PpidManagementUi()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "profilBeranda.jsx"
Cohesion: 0.12
Nodes (18): ImgHome(), HARI, JamPelayanan(), ProfilKepdes(), Card(), Field(), SkeletonProfilBeranda(), Tombol() (+10 more)

### Community 26 - "Controller"
Cohesion: 0.11
Nodes (5): Controller, Index, Listings, SdgsDesaController, SdgsDesa

### Community 27 - "Illuminate\Database\Seeder"
Cohesion: 0.10
Nodes (8): ArtikelSeeder, DatabaseSeeder, IndeksDesaSeeder, JenisSuratSeeder, PotensiDesaSeeder, ProfilDesaSeeder, SdgsDesaSeeder, UserSeeder

### Community 28 - "managementPenyuratan.jsx"
Cohesion: 0.15
Nodes (14): TandaTangan(), CardPengajuanSurat, ItemSelected, PreviewGambar(), SkeletonManagementPenyuratan(), VerifikasiSurat(), useSendEmailToMasyarakat(), useVerifikasi_Pelayanan() (+6 more)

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
Cohesion: 0.24
Nodes (9): PredikShareUi(), EmptyProgramsBansos(), UsulBansosModal(), useAddUsulanBansos(), FormMutasiPenduduk(), useUpdateMutasi(), AddDataPosyandu(), useAddDataPosyandu() (+1 more)

### Community 36 - "profil.jsx"
Cohesion: 0.22
Nodes (15): PETA_DESA_SRC, Garis(), Kerangka(), SkeletonBagan(), SkeletonPetaLokasi(), SkeletonVisiMisi(), angka(), BAGAN (+7 more)

### Community 38 - "Apbs_Kelompok.php"
Cohesion: 0.10
Nodes (5): {closure#7}(), {closure#14}(), Apbs_Items, Apbs_Kelompok, ApbsDesaSeeder

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "kelolaPotensi.jsx"
Cohesion: 0.22
Nodes (11): BENTO_SPAN, SkeletonKelolaGaleri(), ActionPotensi(), KATEGORI_POTENSI, POTENSI_PROPS, CMS(), KelolaBerita(), KelolaGaleri() (+3 more)

### Community 44 - "BansosTest.php"
Cohesion: 0.08
Nodes (5): {closure#15}(), {closure#9}(), Bansos_Programs, BansosSeeder, BansosTest

### Community 47 - "managementUserOperator.jsx"
Cohesion: 0.22
Nodes (11): react, ActionManagementUser(), AddAparaturUser(), MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, useAddAparaturUser() (+3 more)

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
Cohesion: 0.15
Nodes (11): leaflet@^1.9.4, react-leaflet@^5.0.0, leaflet, react-leaflet, marker(), Mapss(), PopupListing(), ActionManagement() (+3 more)

### Community 72 - "listings.jsx"
Cohesion: 0.27
Nodes (8): TemplateModalManagement(), ActionListings(), DaftarListings(), Maps(), SkeletonListings(), ContextMap, ListingPetaPage(), delay()

### Community 73 - "kelolaBerita.jsx"
Cohesion: 0.30
Nodes (9): ActionArtikel(), SkeletonKelolaBerita(), ARTIKEL_PROPS, DaftarBerita(), EmptyArtikel(), formatTanggal(), StatusBadge(), storageUrl() (+1 more)

### Community 74 - "addPengaduan.jsx"
Cohesion: 0.19
Nodes (10): AddListings(), useAddListings(), useFilterInputan(), AddPengaduan(), useAddPengaduan(), BAGAN, BaganDesa(), FormBagan() (+2 more)

### Community 75 - "App\Http\Controllers\PengaduanController"
Cohesion: 0.13
Nodes (4): {closure#2}(), PengaduanController, Pengaduan, notifStatusPengaduan

### Community 76 - "Closure"
Cohesion: 0.29
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 77 - "managementPengaduan.jsx"
Cohesion: 0.11
Nodes (28): CopyButton(), salinTeks(), TAMPILAN, LoadingSearchCard(), Toast(), VARIANTS, AlertSuccessPengaduan(), badgeStatus() (+20 more)

### Community 78 - "addMedia.jsx"
Cohesion: 0.38
Nodes (5): ProgresUpload(), AddMedia(), useAddMedia(), AddDokumenPpid(), useAddDocumentsPpid()

### Community 80 - "Infografis.php"
Cohesion: 0.10
Nodes (3): {closure#20}(), {closure#3}(), {closure#6}()

### Community 81 - "bootstrap/app.php"
Cohesion: 0.13
Nodes (6): HandleInertiaRequests, notifUser, PengajuanSurat, {closure#1}(), {closure#2}(), {closure#3}()

### Community 83 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.21
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 86 - "2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php"
Cohesion: 0.47
Nodes (5): {closure#1}(), {closure#2}(), down(), ubahEnum(), up()

### Community 91 - "0001_01_01_000002_create_jobs_table.php"
Cohesion: 0.33
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 104 - "NotificationSeeder.php"
Cohesion: 0.38
Nodes (3): {closure#1}(), {closure#2}(), NotificationSeeder

### Community 109 - "penduduk.jsx"
Cohesion: 0.06
Nodes (75): react-chartjs-2, navigationInfografis(), angka(), Bagian(), DaftarBatang(), persen(), rupiah(), rupiahSingkat() (+67 more)

### Community 113 - "lucide-react"
Cohesion: 0.23
Nodes (8): lucide-react, ActionKependudukan(), TambahKependudukan(), useAddPenduduk(), TambahPenduduk(), addSubKategori(), useAddSubKategori(), KATEGORI_OPTIONS

## Knowledge Gaps
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `managementUserOperator.jsx` to `formatAngka`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `mainLayout.jsx`, `@inertiajs/react`, `package.json`, `apbsDesa.jsx`, `LoadingSubmit`, `framer-motion`, `Layanan/ppid.jsx`, `profilBeranda.jsx`, `managementPenyuratan.jsx`, `UI Atoms`, `addDataPosyandu.jsx`, `profil.jsx`, `kelolaPotensi.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `addPengaduan.jsx`, `managementPengaduan.jsx`, `addMedia.jsx`, `penduduk.jsx`, `lucide-react`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `formatAngka` be split into smaller, more focused modules?**
  _Cohesion score 0.05276705276705277 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `@inertiajs/react` to `formatAngka`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `mainLayout.jsx`, `package.json`, `apbsDesa.jsx`, `LoadingSubmit`, `framer-motion`, `Layanan/ppid.jsx`, `profilBeranda.jsx`, `managementPenyuratan.jsx`, `addDataPosyandu.jsx`, `profil.jsx`, `kelolaPotensi.jsx`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `addPengaduan.jsx`, `managementPengaduan.jsx`, `addMedia.jsx`, `penduduk.jsx`, `lucide-react`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09387755102040816 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `formatAngka`, `home.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `react-dom`, `mainLayout.jsx`, `@inertiajs/react`, `package.json`, `apbsDesa.jsx`, `LoadingSubmit`, `framer-motion`, `Layanan/ppid.jsx`, `profilBeranda.jsx`, `managementPenyuratan.jsx`, `addDataPosyandu.jsx`, `kelolaPotensi.jsx`, `managementUserOperator.jsx`, `addKategori.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `addPengaduan.jsx`, `managementPengaduan.jsx`, `addMedia.jsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `addPermintaanSurat.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._
- **Should `subPageStunting.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08458646616541353 - nodes in this community are weakly interconnected._