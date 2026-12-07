# Graph Report - DesaBonneBonne  (2026-11-24)

## Corpus Check
- 304 files · ~89,715 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 966 nodes · 2282 edges · 72 communities (36 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- react
- LoadingSubmit
- DB Migrations
- Kependudukan Admin UI
- NPM Dependencies
- README.md
- listings.jsx
- sdgsMain.jsx
- @inertiajs/react
- PengajuanSurat Model & Notif
- penduduk.jsx
- LayananAdmin Actions
- DashboardAdmin
- Dashboard & Index Controllers
- Laravel Application
- belanjaDesa.jsx
- Illuminate\Database\Eloquent\Model
- User
- Infografis & SDGs Score
- apbsDesa.jsx
- PenyuratanController
- Auth Middleware
- bansos.jsx
- Laravel Application
- .claude/CLAUDE.md
- ApbsDesa Controller
- Stunting WHO Z-score
- keuanganDesa.jsx
- composer.json
- Composer Scripts
- UI Atoms
- react-chartjs-2
- Composer Require
- Composer Require-dev
- apbs.jsx
- informasiTambahan.jsx
- Listings.php
- bootstrap/app.php
- ApbsDesa
- Controller
- PpidController
- config
- chart.js
- Ppid_documents
- Penduduk
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- PenerimaBansos

## God Nodes (most connected - your core abstractions)
1. `react` - 119 edges
2. `lucide-react` - 88 edges
3. `@inertiajs/react` - 73 edges
4. `framer-motion` - 45 edges
5. `LoadingSubmit()` - 42 edges
6. `ziggy-js` - 39 edges
7. `TemplateForm()` - 35 edges
8. `ErrorLabels()` - 27 edges
9. `Alert` - 22 edges
10. `PengajuanSurat` - 16 edges

## Surprising Connections (you probably didn't know these)
- `PenyuratanController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/PenyuratanController.php → app/Http/Controllers/Controller.php
- `AddPermintaanSurat()` --calls--> `ErrorLabels()`  [EXTRACTED]
  resources/js/features/penyuratan/components/addPermintaanSurat.jsx → resources/js/components/errorLabels.jsx
- `AddPermintaanSurat()` --calls--> `LoadingSubmit()`  [EXTRACTED]
  resources/js/features/penyuratan/components/addPermintaanSurat.jsx → resources/js/components/loadingSubmit.jsx
- `AddPermintaanSurat()` --calls--> `ProgresUpload()`  [EXTRACTED]
  resources/js/features/penyuratan/components/addPermintaanSurat.jsx → resources/js/components/progresUpload.jsx
- `AddPermintaanSurat()` --calls--> `AlertSuccessPermintaan()`  [EXTRACTED]
  resources/js/features/penyuratan/components/addPermintaanSurat.jsx → resources/js/features/penyuratan/components/alertSuccesPermintaan.jsx

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (72 total, 36 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (49): framer-motion, lucide-react, react, react-dom, isDeleteConfirm(), LoadingDelete(), ShowDocumentPdf(), TemplateForm() (+41 more)

### Community 1 - "LoadingSubmit"
Cohesion: 0.09
Nodes (32): ErrorLabels(), LoadingSubmit(), ProgresUpload(), AddKelompok(), AddRincian(), useAddKelompok(), useAddRincian(), LoginForm() (+24 more)

### Community 2 - "DB Migrations"
Cohesion: 0.06
Nodes (23): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+15 more)

### Community 3 - "Kependudukan Admin UI"
Cohesion: 0.08
Nodes (31): ziggy-js, SubNavKependudukan(), LoadingSearch(), NoDataState(), Pagination(), PredikShareUi(), ChangePenetapanUi(), CostomeFilterPenerimaProgram() (+23 more)

### Community 4 - "NPM Dependencies"
Cohesion: 0.06
Nodes (44): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0 (+36 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "listings.jsx"
Cohesion: 0.11
Nodes (21): leaflet, react-leaflet, InputSearchCostome(), marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings() (+13 more)

### Community 7 - "sdgsMain.jsx"
Cohesion: 0.29
Nodes (6): SdgsElement(), skeletonSdgs(), ContainerUtama(), sdgsError(), SdgsMain(), sdgs()

### Community 8 - "@inertiajs/react"
Cohesion: 0.06
Nodes (30): @inertiajs/react, Footer(), Navbar(), SelectedropDown(), ButtonShowPengajuanSurat(), useDragable(), AddPermintaanSurat(), PilihSurat() (+22 more)

### Community 9 - "PengajuanSurat Model & Notif"
Cohesion: 0.12
Nodes (3): PengajuanSurat, notifKasiPelayanan, sendEmailToMasyarakat

### Community 10 - "penduduk.jsx"
Cohesion: 0.21
Nodes (7): useKupyramid(), berPekerjaan(), daftarPekerjaan, ringkasanPekerjaan, InfografiPenduduk(), jumlahPenduduk(), kelompokUmur()

### Community 11 - "LayananAdmin Actions"
Cohesion: 0.16
Nodes (3): LayananAdmin, HandleInertiaRequests, PengajuanSurat

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "belanjaDesa.jsx"
Cohesion: 0.17
Nodes (3): useKeuanganDesa1(), useKeuanganDesa2(), belanjaDesa()

### Community 16 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.26
Nodes (4): JenisSurat, PendudukMutations, Profil_Desa, StuntingGizi

### Community 17 - "User"
Cohesion: 0.06
Nodes (6): User, penyuratanPolicy, AppServiceProvider, UserFactory, DatabaseSeeder, JenisSuratSeeder

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.16
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 19 - "apbsDesa.jsx"
Cohesion: 0.09
Nodes (23): NavBar(), ImgHome(), ProfilKepdes(), VisiMisi, TopBar(), DanaUi, SkeletonDua(), SkeletonApbsDesa() (+15 more)

### Community 21 - "Auth Middleware"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 22 - "bansos.jsx"
Cohesion: 0.29
Nodes (4): navigationInfografis(), secondLayout(), cekPenerimaBansos(), jumlahPenerimaBansos()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 28 - "keuanganDesa.jsx"
Cohesion: 0.29
Nodes (3): useKeuangan(), usePembiayaanDesa(), keuanganDesa()

### Community 29 - "composer.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 30 - "Composer Scripts"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 32 - "react-chartjs-2"
Cohesion: 0.39
Nodes (5): react-chartjs-2@^5.3.1, react-chartjs-2, usePendapatanAreaChart(), usePendapatanBartChart(), pendapatanDariTahun()

### Community 33 - "Composer Require"
Cohesion: 0.25
Nodes (8): require, barryvdh/laravel-dompdf, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, simplesoftwareio/simple-qrcode, tightenco/ziggy

### Community 34 - "Composer Require-dev"
Cohesion: 0.25
Nodes (8): require-dev, fakerphp/faker, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision, phpunit/phpunit

### Community 35 - "apbs.jsx"
Cohesion: 0.39
Nodes (3): useDanaDesaNow(), danaDesa(), pendapatanDesaTahunIni()

### Community 36 - "informasiTambahan.jsx"
Cohesion: 0.36
Nodes (4): informasiTambahan(), pendapatanAsliDesa(), pendapatanLainLain(), pendapatanTransfer()

### Community 38 - "bootstrap/app.php"
Cohesion: 0.32
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 40 - "Controller"
Cohesion: 0.13
Nodes (3): Controller, Listings, UserManagementController

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "chart.js"
Cohesion: 0.52
Nodes (4): chart.js, useDusunPie(), usePendidikanBar(), dusunPendidikan()

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

## Knowledge Gaps
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `LoadingSubmit`, `Kependudukan Admin UI`, `NPM Dependencies`, `informasiTambahan.jsx`, `listings.jsx`, `sdgsMain.jsx`, `@inertiajs/react`, `belanjaDesa.jsx`, `apbsDesa.jsx`, `keuanganDesa.jsx`, `UI Atoms`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06117216117216117 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `@inertiajs/react` to `react`, `LoadingSubmit`, `Kependudukan Admin UI`, `NPM Dependencies`, `listings.jsx`, `sdgsMain.jsx`, `apbsDesa.jsx`, `bansos.jsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `LoadingSubmit` be split into smaller, more focused modules?**
  _Cohesion score 0.0890937019969278 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `LoadingSubmit`, `Kependudukan Admin UI`, `NPM Dependencies`, `listings.jsx`, `@inertiajs/react`, `penduduk.jsx`, `apbsDesa.jsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05605499735589635 - nodes in this community are weakly interconnected._
- **Should `Kependudukan Admin UI` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._