# Graph Report - DesaBonneBonne  (2026-11-23)

## Corpus Check
- 297 files · ~83,361 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 957 nodes · 2284 edges · 71 communities (35 shown, 36 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- react
- Inertia Form Components
- DB Migrations
- Kependudukan Admin UI
- NPM Dependencies
- README.md
- listings.jsx
- chart.js
- Admin Pages & Layout
- PengajuanSurat Model & Notif
- penduduk.jsx
- LayananAdmin Actions
- DashboardAdmin
- Dashboard & Index Controllers
- Laravel Application
- belanjaDesa.jsx
- Illuminate\Database\Eloquent\Model
- User & Policy
- Infografis & SDGs Score
- adminLayout.jsx
- PenyuratanController
- Auth Middleware
- PengajuanSurat
- Laravel Application
- .claude/CLAUDE.md
- Stunting WHO Z-score
- composer.json
- Composer Scripts
- UI Atoms
- Illuminate\Database\Eloquent\Model
- Composer Require
- Composer Require-dev
- User Factory
- Seeders
- Listings.php
- bootstrap/app.php
- ApbsDesa
- Controller
- AppServiceProvider
- config
- mainLayout.jsx
- Ppid_documents
- sdgsMain.jsx
- apbs.jsx
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- bansos.jsx
- keuanganDesa.jsx
- PenerimaBansos
- Listings
- pendapatanTahunKeTahun.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 118 edges
2. `lucide-react` - 86 edges
3. `@inertiajs/react` - 73 edges
4. `framer-motion` - 45 edges
5. `LoadingSubmit()` - 43 edges
6. `ziggy-js` - 39 edges
7. `TemplateForm()` - 36 edges
8. `ErrorLabels()` - 28 edges
9. `Alert` - 23 edges
10. `User` - 16 edges

## Surprising Connections (you probably didn't know these)
- `LayananAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/LayananAdmin.php → app/Http/Controllers/Controller.php
- `ApbsDesa` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/ApbsDesa.php → app/Http/Controllers/Controller.php
- `DashboardAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/DashboardAdmin.php → app/Http/Controllers/Controller.php
- `Index` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Index.php → app/Http/Controllers/Controller.php
- `Infografis` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Infografis.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (71 total, 36 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (53): framer-motion, lucide-react, react, react-dom, isDeleteConfirm(), LoadingDelete(), ShowDocumentPdf(), TemplateForm() (+45 more)

### Community 1 - "Inertia Form Components"
Cohesion: 0.05
Nodes (55): @inertiajs/react, ziggy-js, NavBar(), TopBar(), ErrorLabels(), LoadingSubmit(), PredikShareUi(), ProgresUpload() (+47 more)

### Community 2 - "DB Migrations"
Cohesion: 0.06
Nodes (23): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+15 more)

### Community 3 - "Kependudukan Admin UI"
Cohesion: 0.08
Nodes (31): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos() (+23 more)

### Community 4 - "NPM Dependencies"
Cohesion: 0.06
Nodes (44): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0 (+36 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "listings.jsx"
Cohesion: 0.12
Nodes (19): leaflet, react-leaflet, marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings(), ActionManagement() (+11 more)

### Community 7 - "chart.js"
Cohesion: 0.26
Nodes (8): react-chartjs-2@^5.3.1, chart.js, react-chartjs-2, useDanaDesaNow(), useDusunPie(), usePendidikanBar(), pendapatanDesaTahunIni(), dusunPendidikan()

### Community 8 - "Admin Pages & Layout"
Cohesion: 0.17
Nodes (11): useIndicator(), Home(), AdministrasiPenduduk(), ApbDesa(), beritaDesa(), Header(), Option(), Organisasi() (+3 more)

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
Cohesion: 0.20
Nodes (3): Penduduk, PendudukMutations, StuntingGizi

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.16
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 19 - "adminLayout.jsx"
Cohesion: 0.22
Nodes (11): ImgHome(), ProfilKepdes(), VisiMisi, useAddImgDasboard(), useAddProfilKepdes(), useAddVisiMisi(), CMS(), INITIAL_NEWS (+3 more)

### Community 21 - "Auth Middleware"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 29 - "composer.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 30 - "Composer Scripts"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 32 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.29
Nodes (4): Apbs_Items, Apbs_Kelompok, JenisSurat, Profil_Desa

### Community 33 - "Composer Require"
Cohesion: 0.25
Nodes (8): require, barryvdh/laravel-dompdf, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, simplesoftwareio/simple-qrcode, tightenco/ziggy

### Community 34 - "Composer Require-dev"
Cohesion: 0.25
Nodes (8): require-dev, fakerphp/faker, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision, phpunit/phpunit

### Community 38 - "bootstrap/app.php"
Cohesion: 0.32
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 40 - "Controller"
Cohesion: 0.12
Nodes (4): AuthenticationController, Controller, PpidController, UserManagementController

### Community 42 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 43 - "mainLayout.jsx"
Cohesion: 0.26
Nodes (5): Footer(), Navbar(), ButtonShowPengajuanSurat(), useDragable(), MainLayout()

### Community 45 - "sdgsMain.jsx"
Cohesion: 0.29
Nodes (6): SdgsElement(), skeletonSdgs(), ContainerUtama(), sdgsError(), SdgsMain(), sdgs()

### Community 46 - "apbs.jsx"
Cohesion: 0.24
Nodes (5): danaDesa(), informasiTambahan(), pendapatanAsliDesa(), pendapatanLainLain(), pendapatanTransfer()

### Community 48 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 53 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 54 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 66 - "bansos.jsx"
Cohesion: 0.29
Nodes (4): navigationInfografis(), secondLayout(), cekPenerimaBansos(), jumlahPenerimaBansos()

### Community 67 - "keuanganDesa.jsx"
Cohesion: 0.29
Nodes (3): useKeuangan(), usePembiayaanDesa(), keuanganDesa()

### Community 70 - "pendapatanTahunKeTahun.jsx"
Cohesion: 0.60
Nodes (3): usePendapatanAreaChart(), usePendapatanBartChart(), pendapatanDariTahun()

## Knowledge Gaps
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Inertia Form Components`, `Kependudukan Admin UI`, `NPM Dependencies`, `keuanganDesa.jsx`, `listings.jsx`, `Admin Pages & Layout`, `mainLayout.jsx`, `sdgsMain.jsx`, `apbs.jsx`, `belanjaDesa.jsx`, `adminLayout.jsx`, `UI Atoms`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.057985257985257985 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `Inertia Form Components` to `react`, `bansos.jsx`, `Kependudukan Admin UI`, `NPM Dependencies`, `listings.jsx`, `Admin Pages & Layout`, `mainLayout.jsx`, `sdgsMain.jsx`, `adminLayout.jsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Inertia Form Components` be split into smaller, more focused modules?**
  _Cohesion score 0.05325537294563843 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `Inertia Form Components`, `Kependudukan Admin UI`, `NPM Dependencies`, `listings.jsx`, `penduduk.jsx`, `mainLayout.jsx`, `adminLayout.jsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05605499735589635 - nodes in this community are weakly interconnected._
- **Should `Kependudukan Admin UI` be split into smaller, more focused modules?**
  _Cohesion score 0.08123904149620105 - nodes in this community are weakly interconnected._