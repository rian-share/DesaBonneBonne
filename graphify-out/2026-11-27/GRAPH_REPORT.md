# Graph Report - DesaBonneBonne  (2026-11-27)

## Corpus Check
- 329 files · ~98,235 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1072 nodes · 2479 edges · 79 communities (39 shown, 40 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- HandleInertiaRequests
- DB Migrations
- managementUserOperator.jsx
- subPageStunting.jsx
- README.md
- TemplateForm
- addMedia.jsx
- notifKasiPelayanan
- lucide-react
- Controller
- @inertiajs/react
- Dashboard & Index Controllers
- Laravel Application
- package.json
- managementPenyuratan.jsx
- UserFactory.php
- Infografis & SDGs Score
- react
- PenyuratanController
- Auth Middleware
- home.jsx
- Laravel Application
- .claude/CLAUDE.md
- App\Http\Controllers\ApbsDesa
- tambahPenduduk.jsx
- Stunting WHO Z-score
- Illuminate\Http\Request
- composer.json
- Composer Scripts
- UI Atoms
- Composer Require
- Composer Require-dev
- Illuminate\Database\Eloquent\Model
- ppid.jsx
- User
- apbsDesa.jsx
- Listings
- config
- penduduk.jsx
- AppServiceProvider
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- belanjaDesa.jsx
- App\Models\PengajuanSurat
- LoadingSubmit
- keuanganDesa.jsx
- listings.jsx
- PengajuanSurat
- apbs.jsx
- informasiTambahan.jsx
- kelolaBerita.jsx
- chart.js
- pendapatanTahunKeTahun.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 129 edges
2. `lucide-react` - 103 edges
3. `@inertiajs/react` - 86 edges
4. `framer-motion` - 49 edges
5. `ziggy-js` - 48 edges
6. `TemplateForm()` - 38 edges
7. `LoadingSubmit()` - 28 edges
8. `ErrorLabels()` - 19 edges
9. `Alert` - 18 edges
10. `DashboardAdmin` - 15 edges

## Surprising Connections (you probably didn't know these)
- `AddKelompok()` --calls--> `useAddKelompok()`  [EXTRACTED]
  resources/js/features/apbs/components/addKelompok.jsx → resources/js/features/apbs/hooks/useAddKelompok.js
- `AddRincian()` --calls--> `useAddRincian()`  [EXTRACTED]
  resources/js/features/apbs/components/addRincian.jsx → resources/js/features/apbs/hooks/useAddRincian.js
- `LoginForm()` --calls--> `useLogin()`  [EXTRACTED]
  resources/js/features/authentication/components/loginForm.jsx → resources/js/features/authentication/hooks/useLogin.js
- `FormTambahProgramsBansos()` --calls--> `useAddPrograms()`  [EXTRACTED]
  resources/js/features/bansos/components/formTambahProgramsBansos.jsx → resources/js/features/bansos/hooks/useAddPrograms.js
- `FormArtikel()` --calls--> `useFormArtikel()`  [EXTRACTED]
  resources/js/features/cms/berita/components/formArtikel.jsx → resources/js/features/cms/berita/hooks/useFormArtikel.js

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (79 total, 40 thin omitted)

### Community 2 - "DB Migrations"
Cohesion: 0.05
Nodes (25): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+17 more)

### Community 3 - "managementUserOperator.jsx"
Cohesion: 0.27
Nodes (8): ActionManagementUser(), MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, useFilterUser(), ROLE_OPTIONS, ManagementUserOperator()

### Community 4 - "subPageStunting.jsx"
Cohesion: 0.07
Nodes (33): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), PredikShareUi(), ChangePenetapanUi(), CostomeFilterPenerimaProgram() (+25 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "TemplateForm"
Cohesion: 0.21
Nodes (10): isDeleteConfirm(), LoadingDelete(), Navbar(), TemplateForm(), ActionKelompok(), ActionUraian(), TableKelompok, ActionArtikel() (+2 more)

### Community 8 - "addMedia.jsx"
Cohesion: 0.43
Nodes (4): ProgresUpload(), ActionMedia(), AddMedia(), useAddMedia()

### Community 10 - "lucide-react"
Cohesion: 0.23
Nodes (4): lucide-react, Toast(), VARIANTS, TandaTangan()

### Community 11 - "Controller"
Cohesion: 0.12
Nodes (3): Controller, PpidController, UserManagementController

### Community 12 - "@inertiajs/react"
Cohesion: 0.07
Nodes (33): @inertiajs/react, ziggy-js, useAddKelompok(), useAddRincian(), useLogin(), useAddPrograms(), useFormArtikel(), GALERI_PROPS (+25 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (41): dependencies, boxicons@^2.1.4, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0, react@^19.2.8 (+33 more)

### Community 16 - "managementPenyuratan.jsx"
Cohesion: 0.06
Nodes (38): react-pdf@^11.0.0, react-pdf, SelectedropDown(), AddPengikutSuratPindah(), AddPermintaanSurat(), AlertSuccessPermintaan(), CardPengajuanSurat, ItemSelected (+30 more)

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.15
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 19 - "react"
Cohesion: 0.22
Nodes (3): react, AddListings(), useFilterInputan()

### Community 21 - "Auth Middleware"
Cohesion: 0.16
Nodes (6): Authenticated, GuestTicated, PendudukBonneBonne, {closure#1}(), {closure#2}(), {closure#3}()

### Community 22 - "home.jsx"
Cohesion: 0.06
Nodes (29): Footer(), Heading(), navLinks, socials, navigationInfografis(), SdgsElement(), skeletonSdgs(), ButtonCariAntrianSurat() (+21 more)

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 26 - "tambahPenduduk.jsx"
Cohesion: 0.52
Nodes (4): ActionKependudukan(), FormMutasiPenduduk(), TambahKependudukan(), TambahPenduduk()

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

### Community 35 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.06
Nodes (17): Apbs_Items, Apbs_Kelompok, Artikel, Bansos_Programs, CategoryListings, Galeri, JenisSurat, Listing (+9 more)

### Community 36 - "ppid.jsx"
Cohesion: 0.18
Nodes (13): framer-motion, ShowDocumentPdf(), ActionDocument(), ActionSubKategori(), AddDokumenPpid(), addSubKategori(), CardTable, MatriksPerbandinganUi (+5 more)

### Community 39 - "apbsDesa.jsx"
Cohesion: 0.21
Nodes (9): DanaUi, SkeletonDua(), SkeletonApbsDesa(), UIKelompok, useFilterKelompoks(), usePecahTahun(), sisaAnggaran(), ApbsDesa() (+1 more)

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "penduduk.jsx"
Cohesion: 0.21
Nodes (7): useKupyramid(), berPekerjaan(), daftarPekerjaan, ringkasanPekerjaan, InfografiPenduduk(), jumlahPenduduk(), kelompokUmur()

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 68 - "belanjaDesa.jsx"
Cohesion: 0.17
Nodes (3): useKeuanganDesa1(), useKeuanganDesa2(), belanjaDesa()

### Community 73 - "LoadingSubmit"
Cohesion: 0.26
Nodes (11): react-dom, ErrorLabels(), LoadingSubmit(), AddKelompok(), AddRincian(), LoginForm(), FormTambahProgramsBansos(), FormArtikel() (+3 more)

### Community 74 - "keuanganDesa.jsx"
Cohesion: 0.29
Nodes (3): useKeuangan(), usePembiayaanDesa(), keuanganDesa()

### Community 75 - "listings.jsx"
Cohesion: 0.13
Nodes (17): leaflet, react-leaflet, marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings(), DaftarListings() (+9 more)

### Community 78 - "apbs.jsx"
Cohesion: 0.39
Nodes (3): useDanaDesaNow(), danaDesa(), pendapatanDesaTahunIni()

### Community 79 - "informasiTambahan.jsx"
Cohesion: 0.36
Nodes (4): informasiTambahan(), pendapatanAsliDesa(), pendapatanLainLain(), pendapatanTransfer()

### Community 80 - "kelolaBerita.jsx"
Cohesion: 0.08
Nodes (27): NavBar(), NavItem(), NavSection(), TopBar(), LoadingSearchCard(), SkeletonKelolaBerita(), ARTIKEL_PROPS, BENTO_SPAN (+19 more)

### Community 83 - "chart.js"
Cohesion: 0.43
Nodes (5): chart.js@^4.5.1, chart.js, useDusunPie(), usePendidikanBar(), dusunPendidikan()

### Community 87 - "pendapatanTahunKeTahun.jsx"
Cohesion: 0.39
Nodes (5): react-chartjs-2@^5.3.1, react-chartjs-2, usePendapatanAreaChart(), usePendapatanBartChart(), pendapatanDariTahun()

## Knowledge Gaps
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `managementUserOperator.jsx`, `subPageStunting.jsx`, `TemplateForm`, `addMedia.jsx`, `lucide-react`, `@inertiajs/react`, `package.json`, `managementPenyuratan.jsx`, `home.jsx`, `tambahPenduduk.jsx`, `UI Atoms`, `ppid.jsx`, `apbsDesa.jsx`, `belanjaDesa.jsx`, `LoadingSubmit`, `keuanganDesa.jsx`, `listings.jsx`, `informasiTambahan.jsx`, `kelolaBerita.jsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `App\Http\Controllers\LayananAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `@inertiajs/react` to `managementUserOperator.jsx`, `subPageStunting.jsx`, `ppid.jsx`, `TemplateForm`, `apbsDesa.jsx`, `lucide-react`, `listings.jsx`, `package.json`, `kelolaBerita.jsx`, `managementPenyuratan.jsx`, `react`, `home.jsx`, `tambahPenduduk.jsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05201266395296246 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `managementUserOperator.jsx`, `subPageStunting.jsx`, `ppid.jsx`, `TemplateForm`, `apbsDesa.jsx`, `addMedia.jsx`, `LoadingSubmit`, `listings.jsx`, `@inertiajs/react`, `penduduk.jsx`, `package.json`, `kelolaBerita.jsx`, `managementPenyuratan.jsx`, `react`, `home.jsx`, `tambahPenduduk.jsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `subPageStunting.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06715063520871144 - nodes in this community are weakly interconnected._
- **Should `Controller` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._