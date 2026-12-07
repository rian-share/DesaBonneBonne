# Graph Report - DesaBonneBonne  (2026-12-01)

## Corpus Check
- 331 files · ~99,374 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1085 nodes · 2500 edges · 79 communities (40 shown, 39 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- penduduk.jsx
- bootstrap/app.php
- DB Migrations
- managementUserOperator.jsx
- penerimaBansosTable.jsx
- README.md
- TemplateForm
- DashboardAdmin
- addPermintaanSurat.jsx
- App\Models\PengajuanSurat
- toas.jsx
- Controller
- react
- Dashboard & Index Controllers
- Laravel Application
- package.json
- keuanganDesa.jsx
- UserFactory.php
- Infografis & SDGs Score
- LoadingSubmit
- PenyuratanController
- Auth Middleware
- home.jsx
- Laravel Application
- .claude/CLAUDE.md
- App\Http\Controllers\ApbsDesa
- react-chartjs-2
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
- apbs.jsx
- subPageStunting.jsx
- config
- DatabaseSeeder.php
- informasiTambahan.jsx
- AppServiceProvider
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- belanjaDesa.jsx
- chart.js
- kelolaBerita.jsx
- sendEmailToMasyarakat
- listings.jsx
- PengajuanSurat
- addSubKategori.jsx
- skeletonProfilBeranda.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 129 edges
2. `lucide-react` - 103 edges
3. `@inertiajs/react` - 86 edges
4. `framer-motion` - 51 edges
5. `ziggy-js` - 48 edges
6. `TemplateForm()` - 36 edges
7. `LoadingSubmit()` - 28 edges
8. `ErrorLabels()` - 20 edges
9. `Alert` - 18 edges
10. `DashboardAdmin` - 16 edges

## Surprising Connections (you probably didn't know these)
- `DashboardAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/DashboardAdmin.php → app/Http/Controllers/Controller.php
- `ApbsDesa` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/ApbsDesa.php → app/Http/Controllers/Controller.php
- `AuthenticationController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/AuthenticationController.php → app/Http/Controllers/Controller.php
- `Index` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Index.php → app/Http/Controllers/Controller.php
- `Infografis` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Infografis.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (79 total, 39 thin omitted)

### Community 0 - "penduduk.jsx"
Cohesion: 0.21
Nodes (7): useKupyramid(), berPekerjaan(), daftarPekerjaan, ringkasanPekerjaan, InfografiPenduduk(), jumlahPenduduk(), kelompokUmur()

### Community 1 - "bootstrap/app.php"
Cohesion: 0.13
Nodes (6): HandleInertiaRequests, PengajuanSurat, JenisSurat, {closure#1}(), {closure#2}(), {closure#3}()

### Community 2 - "DB Migrations"
Cohesion: 0.05
Nodes (25): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+17 more)

### Community 3 - "managementUserOperator.jsx"
Cohesion: 0.20
Nodes (11): ActionManagementUser(), AddAparaturUser(), MatriksUserSistem, RingkasanAkunOperator, SkeletonManagementUser(), TableDaftarUser, TandaTangan(), useAddAparaturUser() (+3 more)

### Community 4 - "penerimaBansosTable.jsx"
Cohesion: 0.07
Nodes (32): SubNavKependudukan(), NoDataState(), PredikShareUi(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), EmptyProgramsBansos(), IconSelectionBansos(), PenerimaBansosTable (+24 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "TemplateForm"
Cohesion: 0.18
Nodes (12): framer-motion, lucide-react, react-dom, isDeleteConfirm(), LoadingDelete(), TemplateForm(), ActionKelompok(), ActionUraian() (+4 more)

### Community 8 - "addPermintaanSurat.jsx"
Cohesion: 0.08
Nodes (28): SelectedropDown(), AddPengikutSuratPindah(), AddPermintaanSurat(), AlertSuccessPermintaan(), ItemSelected, PilihSurat(), PreviewDokumenParaf(), SkeletonManagementPenyuratan() (+20 more)

### Community 9 - "App\Models\PengajuanSurat"
Cohesion: 0.16
Nodes (3): notificationKades, notificationSekdes, notifKasiPelayanan

### Community 11 - "Controller"
Cohesion: 0.13
Nodes (3): Controller, Listings, PpidController

### Community 12 - "react"
Cohesion: 0.07
Nodes (30): @inertiajs/react, react, ziggy-js, useAddMedia(), CardPengajuanSurat, TolakSurat(), VerifikasiSurat(), useSendEmailToMasyarakat() (+22 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (44): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0 (+36 more)

### Community 16 - "keuanganDesa.jsx"
Cohesion: 0.29
Nodes (3): useKeuangan(), usePembiayaanDesa(), keuanganDesa()

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.15
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 19 - "LoadingSubmit"
Cohesion: 0.14
Nodes (21): ErrorLabels(), LoadingSubmit(), ProgresUpload(), AddKelompok(), AddRincian(), useAddKelompok(), useAddRincian(), LoginForm() (+13 more)

### Community 21 - "Auth Middleware"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 22 - "home.jsx"
Cohesion: 0.06
Nodes (30): Footer(), Heading(), navLinks, socials, Navbar(), navigationInfografis(), SdgsElement(), skeletonSdgs() (+22 more)

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 26 - "react-chartjs-2"
Cohesion: 0.39
Nodes (5): react-chartjs-2@^5.3.1, react-chartjs-2, usePendapatanAreaChart(), usePendapatanBartChart(), pendapatanDariTahun()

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
Cohesion: 0.05
Nodes (13): Apbs_Items, Apbs_Kelompok, Artikel, Bansos_Programs, CategoryListings, Listing, Penduduk, PendudukMutations (+5 more)

### Community 36 - "ppid.jsx"
Cohesion: 0.24
Nodes (9): ShowDocumentPdf(), ActionDocument(), ActionSubKategori(), CardTable, MatriksPerbandinganUi, SkeletonPpid(), useCariMatriks(), useFilterDocumentPpid() (+1 more)

### Community 39 - "apbsDesa.jsx"
Cohesion: 0.12
Nodes (15): NavBar(), NavItem(), NavSection(), TopBar(), DanaUi, SkeletonDua(), SkeletonApbsDesa(), UIKelompok (+7 more)

### Community 40 - "apbs.jsx"
Cohesion: 0.39
Nodes (3): useDanaDesaNow(), danaDesa(), pendapatanDesaTahunIni()

### Community 41 - "subPageStunting.jsx"
Cohesion: 0.29
Nodes (6): LoadingSearch(), ActionStunting(), SkeletonStunting(), useFilterData(), useKalkulasiData(), SubPageStunting

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 44 - "informasiTambahan.jsx"
Cohesion: 0.36
Nodes (4): informasiTambahan(), pendapatanAsliDesa(), pendapatanLainLain(), pendapatanTransfer()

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

### Community 72 - "chart.js"
Cohesion: 0.52
Nodes (4): chart.js, useDusunPie(), usePendidikanBar(), dusunPendidikan()

### Community 73 - "kelolaBerita.jsx"
Cohesion: 0.10
Nodes (24): LoadingSearchCard(), Pagination(), ActionArtikel(), FormArtikel(), SkeletonKelolaBerita(), ARTIKEL_PROPS, useFormArtikel(), BENTO_SPAN (+16 more)

### Community 75 - "listings.jsx"
Cohesion: 0.11
Nodes (18): leaflet, react-leaflet, InputSearchCostome(), marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings() (+10 more)

### Community 77 - "addSubKategori.jsx"
Cohesion: 0.60
Nodes (3): addSubKategori(), useAddSubKategori(), KATEGORI_OPTIONS

### Community 78 - "skeletonProfilBeranda.jsx"
Cohesion: 0.70
Nodes (4): Card(), Field(), SkeletonProfilBeranda(), Tombol()

## Knowledge Gaps
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `managementUserOperator.jsx`, `penerimaBansosTable.jsx`, `ppid.jsx`, `TemplateForm`, `apbsDesa.jsx`, `addPermintaanSurat.jsx`, `kelolaBerita.jsx`, `toas.jsx`, `listings.jsx`, `subPageStunting.jsx`, `addSubKategori.jsx`, `informasiTambahan.jsx`, `package.json`, `keuanganDesa.jsx`, `home.jsx`, `belanjaDesa.jsx`, `UI Atoms`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `bootstrap/app.php` be split into smaller, more focused modules?**
  _Cohesion score 0.13450292397660818 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `react` to `managementUserOperator.jsx`, `penerimaBansosTable.jsx`, `ppid.jsx`, `TemplateForm`, `apbsDesa.jsx`, `addPermintaanSurat.jsx`, `kelolaBerita.jsx`, `subPageStunting.jsx`, `listings.jsx`, `addSubKategori.jsx`, `package.json`, `home.jsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05201266395296246 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `TemplateForm` to `penduduk.jsx`, `managementUserOperator.jsx`, `penerimaBansosTable.jsx`, `ppid.jsx`, `apbsDesa.jsx`, `addPermintaanSurat.jsx`, `subPageStunting.jsx`, `kelolaBerita.jsx`, `listings.jsx`, `react`, `toas.jsx`, `addSubKategori.jsx`, `package.json`, `home.jsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `penerimaBansosTable.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06894049346879536 - nodes in this community are weakly interconnected._
- **Should `DashboardAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._