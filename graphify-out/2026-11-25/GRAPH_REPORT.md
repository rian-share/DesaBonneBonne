# Graph Report - DesaBonneBonne  (2026-11-25)

## Corpus Check
- 305 files · ~90,519 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 975 nodes · 2279 edges · 75 communities (36 shown, 39 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- penerimaBansosTable.jsx
- react
- DB Migrations
- Illuminate\Database\Eloquent\Model
- package.json
- README.md
- addPermintaanSurat.jsx
- penduduk.jsx
- home.jsx
- notifKasiPelayanan
- Penduduk
- Illuminate\Http\Request
- LoadingSubmit
- Dashboard & Index Controllers
- Laravel Application
- belanjaDesa.jsx
- keuanganDesa.jsx
- UserFactory.php
- Infografis & SDGs Score
- @inertiajs/react
- PenyuratanController
- Auth Middleware
- managementUserOperator.jsx
- Laravel Application
- .claude/CLAUDE.md
- Stunting WHO Z-score
- bootstrap/app.php
- composer.json
- Composer Scripts
- UI Atoms
- apbs.jsx
- Composer Require
- Composer Require-dev
- informasiTambahan.jsx
- ApbsDesa
- User
- bootstrap/app.php
- Controller
- DatabaseSeeder.php
- config
- PpidController
- PenerimaBansos
- AppServiceProvider
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- chart.js
- Ppid_documents
- react-chartjs-2
- pendapatanTahunKeTahun.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 119 edges
2. `lucide-react` - 89 edges
3. `@inertiajs/react` - 73 edges
4. `framer-motion` - 45 edges
5. `LoadingSubmit()` - 40 edges
6. `ziggy-js` - 39 edges
7. `TemplateForm()` - 31 edges
8. `ErrorLabels()` - 27 edges
9. `Alert` - 21 edges
10. `PengajuanSurat` - 18 edges

## Surprising Connections (you probably didn't know these)
- `PenyuratanController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/PenyuratanController.php → app/Http/Controllers/Controller.php
- `CardPengajuanSurat` --calls--> `TemplateForm()`  [EXTRACTED]
  resources/js/features/penyuratan/components/cardPengajuanSurat.jsx → resources/js/components/templateForm.jsx
- `CardPengajuanSurat` --calls--> `useNotificationWa()`  [EXTRACTED]
  resources/js/features/penyuratan/components/cardPengajuanSurat.jsx → resources/js/features/penyuratan/hooks/sendNotificationWa.js
- `PreviewDokumenParaf()` --calls--> `LoadingSubmit()`  [EXTRACTED]
  resources/js/features/penyuratan/components/previewDocumentParaf.jsx → resources/js/components/loadingSubmit.jsx
- `LayananAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/LayananAdmin.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (75 total, 39 thin omitted)

### Community 0 - "penerimaBansosTable.jsx"
Cohesion: 0.09
Nodes (28): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos() (+20 more)

### Community 1 - "react"
Cohesion: 0.06
Nodes (52): framer-motion, leaflet, lucide-react, react, react-dom, react-leaflet, isDeleteConfirm(), marker() (+44 more)

### Community 2 - "DB Migrations"
Cohesion: 0.06
Nodes (23): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+15 more)

### Community 3 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.22
Nodes (5): Apbs_Items, Apbs_Kelompok, CategoryListings, Listing, Profil_Desa

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0 (+34 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "addPermintaanSurat.jsx"
Cohesion: 0.07
Nodes (32): react-pdf@^11.0.0, react-pdf, SelectedropDown(), AddPengikutSuratPindah(), AddPermintaanSurat(), AlertSuccessPermintaan(), CardPengajuanSurat, ItemSelected (+24 more)

### Community 7 - "penduduk.jsx"
Cohesion: 0.21
Nodes (7): useKupyramid(), berPekerjaan(), daftarPekerjaan, ringkasanPekerjaan, InfografiPenduduk(), jumlahPenduduk(), kelompokUmur()

### Community 8 - "home.jsx"
Cohesion: 0.07
Nodes (24): Footer(), SdgsElement(), skeletonSdgs(), ButtonCariAntrianSurat(), ButtonShowPengajuanSurat(), useDragable(), useIndicator(), MainLayout() (+16 more)

### Community 9 - "notifKasiPelayanan"
Cohesion: 0.14
Nodes (3): PengajuanSurat, notifKasiPelayanan, sendEmailToMasyarakat

### Community 10 - "Penduduk"
Cohesion: 0.20
Nodes (3): Penduduk, PendudukMutations, StuntingGizi

### Community 12 - "LoadingSubmit"
Cohesion: 0.07
Nodes (41): @inertiajs/react, ziggy-js, ErrorLabels(), LoadingSubmit(), PredikShareUi(), ProgresUpload(), Toast(), AddKelompok() (+33 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "belanjaDesa.jsx"
Cohesion: 0.17
Nodes (3): useKeuanganDesa1(), useKeuanganDesa2(), belanjaDesa()

### Community 16 - "keuanganDesa.jsx"
Cohesion: 0.29
Nodes (3): useKeuangan(), usePembiayaanDesa(), keuanganDesa()

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.15
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 19 - "@inertiajs/react"
Cohesion: 0.12
Nodes (17): NavBar(), NavItem(), NavSection(), ImgHome(), ProfilKepdes(), VisiMisi, TopBar(), useAddImgDasboard() (+9 more)

### Community 21 - "Auth Middleware"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 22 - "managementUserOperator.jsx"
Cohesion: 0.29
Nodes (8): ActionManagementUser(), MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, useFilterUser(), ROLE_OPTIONS, ManagementUserOperator()

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 28 - "bootstrap/app.php"
Cohesion: 0.32
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 29 - "composer.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 30 - "Composer Scripts"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 32 - "apbs.jsx"
Cohesion: 0.36
Nodes (3): navigationInfografis(), secondLayout(), danaDesa()

### Community 33 - "Composer Require"
Cohesion: 0.25
Nodes (8): require, barryvdh/laravel-dompdf, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, simplesoftwareio/simple-qrcode, tightenco/ziggy

### Community 34 - "Composer Require-dev"
Cohesion: 0.25
Nodes (8): require-dev, fakerphp/faker, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision, phpunit/phpunit

### Community 35 - "informasiTambahan.jsx"
Cohesion: 0.36
Nodes (4): informasiTambahan(), pendapatanAsliDesa(), pendapatanLainLain(), pendapatanTransfer()

### Community 38 - "bootstrap/app.php"
Cohesion: 0.22
Nodes (3): HandleInertiaRequests, PengajuanSurat, JenisSurat

### Community 40 - "Controller"
Cohesion: 0.14
Nodes (3): Controller, DashboardAdmin, UserManagementController

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 68 - "chart.js"
Cohesion: 0.52
Nodes (4): chart.js, useDusunPie(), usePendidikanBar(), dusunPendidikan()

### Community 73 - "react-chartjs-2"
Cohesion: 0.47
Nodes (4): react-chartjs-2@^5.3.1, react-chartjs-2, useDanaDesaNow(), pendapatanDesaTahunIni()

### Community 74 - "pendapatanTahunKeTahun.jsx"
Cohesion: 0.60
Nodes (3): usePendapatanAreaChart(), usePendapatanBartChart(), pendapatanDariTahun()

## Knowledge Gaps
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `penerimaBansosTable.jsx`, `informasiTambahan.jsx`, `package.json`, `addPermintaanSurat.jsx`, `home.jsx`, `LoadingSubmit`, `belanjaDesa.jsx`, `keuanganDesa.jsx`, `@inertiajs/react`, `managementUserOperator.jsx`, `UI Atoms`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `penerimaBansosTable.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08599290780141844 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `LoadingSubmit` to `apbs.jsx`, `react`, `penerimaBansosTable.jsx`, `package.json`, `addPermintaanSurat.jsx`, `home.jsx`, `@inertiajs/react`, `managementUserOperator.jsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05678893178893179 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `penerimaBansosTable.jsx`, `package.json`, `addPermintaanSurat.jsx`, `penduduk.jsx`, `home.jsx`, `LoadingSubmit`, `@inertiajs/react`, `managementUserOperator.jsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05605499735589635 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0613107822410148 - nodes in this community are weakly interconnected._