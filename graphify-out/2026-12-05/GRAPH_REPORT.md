# Graph Report - DesaBonneBonne  (2026-12-03)

## Corpus Check
- 413 files · ~134,063 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1621 nodes · 4009 edges · 119 communities (55 shown, 64 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- galeri.jsx
- home.jsx
- 2026_12_02_093506_create_potensi_desas_table.php
- TemplateForm
- lucide-react
- README.md
- apbsDesa.jsx
- mainLayout.jsx
- App\Models\PengajuanSurat
- adminLayout.jsx
- kelolaPotensi.jsx
- react
- App\Http\Controllers\ApbsDesa
- Laravel Application
- dependencies
- penerimaBansosTable.jsx
- UserFactory.php
- whoZscors
- usulanBansos.jsx
- framer-motion
- managementPenyuratan.jsx
- Laravel Application
- .claude/CLAUDE.md
- devDependencies
- BansosTest
- Illuminate\Database\Seeder
- formatAngka
- composer.json
- Composer Scripts
- UI Atoms
- PenyuratanController
- Composer Require
- Composer Require-dev
- previewDocumentParaf.jsx
- kelolaGaleri.jsx
- User
- IndeksDesaTest
- AppServiceProvider
- App\Http\Controllers\IndeksDesaController
- App\Http\Controllers\IndeksDesaController
- config
- Illuminate\Http\Request
- managementUserOperator.jsx
- psr-4
- ExampleTest
- autoload-dev
- extra
- loadingSubmit.jsx
- react
- App\Http\Controllers\PengaduanController
- managementPengaduan.jsx
- Illuminate\Support\Str
- SdgsDesaTest
- Infografis.php
- bootstrap/app.php
- 2026_12_02_091809_add_dusun_to_penduduks_table.php
- Illuminate\Database\Schema\Blueprint
- Illuminate\Support\Facades\Schema
- Index.php
- 2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php
- kelolaBerita.jsx
- Illuminate\Support\Facades\Schema
- navBar.jsx
- DashboardAdmin
- 0001_01_01_000002_create_jobs_table.php
- app.jsx
- 0001_01_01_000001_create_cache_table.php
- 2026_10_07_104418_penduduk_bonne_bonne.php
- 2026_10_11_142123_bansos.php
- 2026_10_27_110038_listings.php
- 2026_11_01_164937_apbs.php
- 2026_11_05_150712_ppid.php
- 2026_11_12_133926_penyuraratan.php
- 2026_11_25_162636_media.php
- 2026_12_01_201043_add_email_notifikasi_to_pengaduan.php
- IndeksDesaTest.php
- maps.js
- listings/maps.jsx
- 2026_10_20_194604_gizi_dan_stunting.php
- scripts
- BansosTest.php
- penduduk.jsx
- Illuminate\Database\Eloquent\Model
- Infografis
- skeletonPenduduk.jsx
- kalkulasiPenduduk.js
- handle_management_penyuratan.js
- kontakDesa.jsx
- profilKepdes.jsx
- profilBeranda.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 142 edges
2. `lucide-react` - 129 edges
3. `@inertiajs/react` - 112 edges
4. `ziggy-js` - 69 edges
5. `framer-motion` - 69 edges
6. `TemplateForm()` - 41 edges
7. `formatAngka()` - 37 edges
8. `LoadingSubmit()` - 34 edges
9. `ErrorLabels()` - 26 edges
10. `angka()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `FormMutasiPenduduk()` --calls--> `useUpdateMutasi()`  [EXTRACTED]
  resources/js/features/kependudukan/components/formMutasiPenduduk.jsx → resources/js/features/kependudukan/hooks/updateMutasi.js
- `TambahKependudukan()` --calls--> `useAddPenduduk()`  [EXTRACTED]
  resources/js/features/kependudukan/components/tambahKependudukan.jsx → resources/js/features/kependudukan/hooks/addPenduduk.js
- `SubPageKependudukan` --calls--> `useSearchKependudukan()`  [EXTRACTED]
  resources/js/Pages/admin/Layanan/Kependudukan/partials/subPageKependudukan.jsx → resources/js/features/kependudukan/hooks/searchKependudkan.js
- `AddRincian()` --calls--> `useAddRincian()`  [EXTRACTED]
  resources/js/features/apbs/components/addRincian.jsx → resources/js/features/apbs/hooks/useAddRincian.js
- `AddDokumenPpid()` --calls--> `useAddDocumentsPpid()`  [EXTRACTED]
  resources/js/features/ppid/components/addDocumentsPpid.jsx → resources/js/features/ppid/hooks/useAddDocumentsPpid.js

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 2-file cycle: `resources/js/features/pengaduan/components/cardPengaduan.jsx -> resources/js/features/pengaduan/components/statusEmailPengaduan.jsx -> resources/js/features/pengaduan/components/cardPengaduan.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (119 total, 64 thin omitted)

### Community 0 - "galeri.jsx"
Cohesion: 0.21
Nodes (11): MediaPreview(), isTautan(), KATEGORI_OPTIONS, youtubeId(), Galeri(), Lightbox(), TIPE, tombolFilter() (+3 more)

### Community 1 - "home.jsx"
Cohesion: 0.09
Nodes (35): useIndicator(), Home(), AdministrasiPenduduk(), ApbDesa(), rupiah(), Header(), Option(), Organisasi() (+27 more)

### Community 3 - "TemplateForm"
Cohesion: 0.18
Nodes (11): Navbar(), TemplateForm(), CardPengajuanSurat, useSendEmailToMasyarakat(), useNotificationWa(), STATUS_CONFIG, ActionStunting(), AddDataPosyandu() (+3 more)

### Community 4 - "lucide-react"
Cohesion: 0.10
Nodes (15): lucide-react, SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), ChangePenetapanUi(), CostomeFilterPenerimaProgram() (+7 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 7 - "apbsDesa.jsx"
Cohesion: 0.13
Nodes (14): ActionKelompok(), ActionUraian(), AddKelompok(), AddRincian(), DanaUi, SkeletonDua(), SkeletonApbsDesa(), TableKelompok (+6 more)

### Community 8 - "mainLayout.jsx"
Cohesion: 0.07
Nodes (36): Footer(), Heading(), navLinks, socials, ButtonBuatPengaduan(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat(), useDragable() (+28 more)

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.09
Nodes (5): PengajuanSurat, notificationKades, notificationSekdes, notifKasiPelayanan, sendEmailToMasyarakat

### Community 10 - "adminLayout.jsx"
Cohesion: 0.24
Nodes (3): TopBar(), AdminLayout(), DashboardPage()

### Community 11 - "kelolaPotensi.jsx"
Cohesion: 0.24
Nodes (11): BENTO_SPAN, SkeletonKelolaGaleri(), ActionPotensi(), FormPotensi(), KATEGORI_POTENSI, POTENSI_PROPS, useFormPotensi(), CMS() (+3 more)

### Community 12 - "react"
Cohesion: 0.09
Nodes (21): @inertiajs/react, ziggy-js, useAddKelompok(), useAddRincian(), useSearchPenerimaBansos(), useAddPrograms(), useAddUsulanBansos(), GALERI_PROPS (+13 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, lucide-react@^1.48.0, react@^19.2.8, react-chartjs-2@^5.3.1 (+10 more)

### Community 16 - "penerimaBansosTable.jsx"
Cohesion: 0.26
Nodes (8): react-dom, isDeleteConfirm(), LoadingDelete(), ActionKependudukan(), SkeletonKependudukan(), TambahKependudukan(), TambahPenduduk(), SubPageKependudukan

### Community 19 - "usulanBansos.jsx"
Cohesion: 0.23
Nodes (8): PredikShareUi(), EmptyProgramsBansos(), FormTambahProgramsBansos(), UpdatePenerimaBansos(), UsulBansosModal(), FormBansos(), FormMutasiPenduduk(), usePredikShare()

### Community 21 - "framer-motion"
Cohesion: 0.15
Nodes (15): framer-motion, ProgresUpload(), ShowDocumentPdf(), AddPermintaanSurat(), PilihSurat(), ActionDocument(), ActionSubKategori(), AddDokumenPpid() (+7 more)

### Community 22 - "managementPenyuratan.jsx"
Cohesion: 0.30
Nodes (7): ItemSelected, SkeletonManagementPenyuratan(), useCountPengajuan(), useFilterJenisSurat(), useFilterPengajuan(), useScrollToItemAkses(), ManagementPenyuratan()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "devDependencies"
Cohesion: 0.14
Nodes (19): devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^8.0.0, @vitejs/plugin-react@^6.1.1, optionalDependencies (+11 more)

### Community 26 - "BansosTest"
Cohesion: 0.21
Nodes (3): {closure#15}(), {closure#9}(), BansosTest

### Community 27 - "Illuminate\Database\Seeder"
Cohesion: 0.12
Nodes (7): ApbsDesaSeeder, ArtikelSeeder, BansosSeeder, DatabaseSeeder, JenisSuratSeeder, ProfilDesaSeeder, SdgsDesaSeeder

### Community 28 - "formatAngka"
Cohesion: 0.05
Nodes (75): DimensiRadarChart(), FormIndeksDesa(), HeaderIndeks(), KartuGrafik(), KosongIndeks(), Kartu(), RingkasanIndeks(), Blok() (+67 more)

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

### Community 35 - "previewDocumentParaf.jsx"
Cohesion: 0.57
Nodes (4): PreviewDokumenParaf(), accParaf(), ttdKades(), delay()

### Community 36 - "kelolaGaleri.jsx"
Cohesion: 0.24
Nodes (8): LoadingSearchCard(), ActionMedia(), AddMedia(), useAddMedia(), useCariGaleri(), BENTO_SPAN, DaftarGaleri(), KelolaGaleri()

### Community 38 - "IndeksDesaTest"
Cohesion: 0.22
Nodes (3): ExampleTest, IndeksDesaTest, TestCase

### Community 40 - "App\Http\Controllers\IndeksDesaController"
Cohesion: 0.08
Nodes (8): {closure#1}(), {closure#6}(), IndeksDesaController, {closure#17}(), IndeksDesa, IndeksStatus, IndeksSubDimensi, IndeksDesaDummySeeder

### Community 41 - "App\Http\Controllers\IndeksDesaController"
Cohesion: 0.12
Nodes (3): AuthenticationController, SdgsDesaController, SdgsDesa

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 45 - "Illuminate\Http\Request"
Cohesion: 0.09
Nodes (5): Controller, LayananAdmin, Listings, PpidController, UserManagementController

### Community 47 - "managementUserOperator.jsx"
Cohesion: 0.30
Nodes (7): MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, useFilterUser(), ROLE_OPTIONS, ManagementUserOperator()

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
Cohesion: 0.12
Nodes (20): ErrorLabels(), LoadingSubmit(), Toast(), VARIANTS, LoginForm(), useLogin(), ActionArtikel(), FormArtikel() (+12 more)

### Community 72 - "react"
Cohesion: 0.15
Nodes (14): react, TemplateModalManagement(), ActionListings(), ActionManagement(), AddKategori(), AddListings(), DaftarListings(), ManagementKategori() (+6 more)

### Community 75 - "App\Http\Controllers\PengaduanController"
Cohesion: 0.13
Nodes (4): {closure#2}(), PengaduanController, Pengaduan, notifStatusPengaduan

### Community 77 - "managementPengaduan.jsx"
Cohesion: 0.08
Nodes (41): CopyButton(), salinTeks(), TAMPILAN, SelectedropDown(), AddPengaduan(), AlertSuccessPengaduan(), badgeStatus(), CardPengaduan() (+33 more)

### Community 80 - "Infografis.php"
Cohesion: 0.09
Nodes (5): {closure#7}(), {closure#14}(), {closure#20}(), {closure#3}(), {closure#6}()

### Community 81 - "bootstrap/app.php"
Cohesion: 0.10
Nodes (9): Authenticated, GuestTicated, HandleInertiaRequests, PendudukBonneBonne, PengajuanSurat, JenisSurat, {closure#1}(), {closure#2}() (+1 more)

### Community 83 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.21
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 86 - "2026_12_03_100000_perbaiki_dusun_lampa_pada_penduduks.php"
Cohesion: 0.47
Nodes (5): {closure#1}(), {closure#2}(), down(), ubahEnum(), up()

### Community 87 - "kelolaBerita.jsx"
Cohesion: 0.26
Nodes (10): SkeletonKelolaBerita(), ARTIKEL_PROPS, useFormArtikel(), DaftarBerita(), EmptyArtikel(), formatTanggal(), KelolaBerita(), StatusBadge() (+2 more)

### Community 89 - "navBar.jsx"
Cohesion: 0.38
Nodes (5): sweetalert2@^11.26.25, sweetalert2, NavBar(), NavItem(), NavSection()

### Community 91 - "0001_01_01_000002_create_jobs_table.php"
Cohesion: 0.33
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 103 - "maps.js"
Cohesion: 0.38
Nodes (4): leaflet@^1.9.4, leaflet, Daftar_kategori, iconMarker

### Community 104 - "listings/maps.jsx"
Cohesion: 0.33
Nodes (6): react-leaflet@^5.0.0, react-leaflet, marker(), Mapss(), PopupListing(), Maps()

### Community 107 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, dev

### Community 109 - "penduduk.jsx"
Cohesion: 0.07
Nodes (69): react-chartjs-2, navigationInfografis(), angka(), Bagian(), DaftarBatang(), persen(), rupiah(), rupiahSingkat() (+61 more)

### Community 110 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.09
Nodes (11): Artikel, CategoryListings, Galeri, IndeksDimensi, Listing, Penduduk, PendudukMutations, Ppid_documents (+3 more)

### Community 112 - "skeletonPenduduk.jsx"
Cohesion: 0.80
Nodes (5): Batang(), Garis(), Judul(), KartuBagian(), SkeletonPenduduk()

### Community 118 - "profilBeranda.jsx"
Cohesion: 0.16
Nodes (14): ImgHome(), HARI, JamPelayanan(), Card(), Field(), SkeletonProfilBeranda(), Tombol(), BATAS (+6 more)

## Knowledge Gaps
- **64 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `galeri.jsx`, `home.jsx`, `TemplateForm`, `lucide-react`, `apbsDesa.jsx`, `mainLayout.jsx`, `adminLayout.jsx`, `kelolaPotensi.jsx`, `react`, `dependencies`, `penerimaBansosTable.jsx`, `usulanBansos.jsx`, `framer-motion`, `managementPenyuratan.jsx`, `devDependencies`, `formatAngka`, `UI Atoms`, `previewDocumentParaf.jsx`, `kelolaGaleri.jsx`, `managementUserOperator.jsx`, `loadingSubmit.jsx`, `managementPengaduan.jsx`, `kelolaBerita.jsx`, `listings/maps.jsx`, `penduduk.jsx`, `kalkulasiPenduduk.js`, `kontakDesa.jsx`, `profilKepdes.jsx`, `profilBeranda.jsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09397163120567376 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `react` to `galeri.jsx`, `home.jsx`, `TemplateForm`, `lucide-react`, `apbsDesa.jsx`, `mainLayout.jsx`, `adminLayout.jsx`, `kelolaPotensi.jsx`, `dependencies`, `penerimaBansosTable.jsx`, `usulanBansos.jsx`, `framer-motion`, `managementPenyuratan.jsx`, `devDependencies`, `formatAngka`, `previewDocumentParaf.jsx`, `kelolaGaleri.jsx`, `managementUserOperator.jsx`, `loadingSubmit.jsx`, `react`, `managementPengaduan.jsx`, `kelolaBerita.jsx`, `navBar.jsx`, `app.jsx`, `listings/maps.jsx`, `penduduk.jsx`, `handle_management_penyuratan.js`, `kontakDesa.jsx`, `profilKepdes.jsx`, `deleterKependudukan.js`, `profilBeranda.jsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `galeri.jsx`, `TemplateForm`, `apbsDesa.jsx`, `mainLayout.jsx`, `adminLayout.jsx`, `kelolaPotensi.jsx`, `dependencies`, `penerimaBansosTable.jsx`, `usulanBansos.jsx`, `framer-motion`, `managementPenyuratan.jsx`, `devDependencies`, `formatAngka`, `previewDocumentParaf.jsx`, `kelolaGaleri.jsx`, `managementUserOperator.jsx`, `loadingSubmit.jsx`, `react`, `managementPengaduan.jsx`, `kelolaBerita.jsx`, `navBar.jsx`, `maps.js`, `listings/maps.jsx`, `handle_management_penyuratan.js`, `kontakDesa.jsx`, `profilKepdes.jsx`, `profilBeranda.jsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `apbsDesa.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Should `mainLayout.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06838106370543542 - nodes in this community are weakly interconnected._