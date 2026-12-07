# Graph Report - DesaBonneBonne  (2026-11-26)

## Corpus Check
- 323 files · ~95,506 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1050 nodes · 2404 edges · 67 communities (27 shown, 40 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- subPageStunting.jsx
- DB Migrations
- package.json
- README.md
- lucide-react
- apbs.jsx
- home.jsx
- notifKasiPelayanan
- Illuminate\Http\Request
- react
- Dashboard & Index Controllers
- Laravel Application
- managementPenyuratan.jsx
- UserFactory.php
- Infografis & SDGs Score
- PenyuratanController
- Auth Middleware
- home.jsx
- Laravel Application
- .claude/CLAUDE.md
- Illuminate\Database\Eloquent\Model
- ApbsDesa Controller
- Stunting WHO Z-score
- composer.json
- Composer Scripts
- UI Atoms
- Composer Require
- Composer Require-dev
- Controller
- User
- bootstrap/app.php
- Controller
- DatabaseSeeder.php
- config
- AppServiceProvider
- TestCase
- psr-4
- ExampleTest
- autoload-dev
- extra
- App\Models\PengajuanSurat
- listings.jsx
- PengajuanSurat
- skeletonKelolaGaleri.jsx
- kelolaBerita.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 125 edges
2. `lucide-react` - 98 edges
3. `@inertiajs/react` - 83 edges
4. `framer-motion` - 47 edges
5. `ziggy-js` - 46 edges
6. `TemplateForm()` - 36 edges
7. `LoadingSubmit()` - 27 edges
8. `ErrorLabels()` - 18 edges
9. `Alert` - 18 edges
10. `PenyuratanController` - 15 edges

## Surprising Connections (you probably didn't know these)
- `DashboardAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/DashboardAdmin.php → app/Http/Controllers/Controller.php
- `LayananAdmin` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/LayananAdmin.php → app/Http/Controllers/Controller.php
- `Index` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Index.php → app/Http/Controllers/Controller.php
- `Infografis` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/Infografis.php → app/Http/Controllers/Controller.php
- `PenyuratanController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/PenyuratanController.php → app/Http/Controllers/Controller.php

## Import Cycles
- 2-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/daftarListings.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`
- 3-file cycle: `resources/js/Pages/admin/Layanan/listings.jsx -> resources/js/features/listings/components/maps.jsx -> resources/js/components/listings/maps.jsx -> resources/js/Pages/admin/Layanan/listings.jsx`

## Communities (67 total, 40 thin omitted)

### Community 0 - "subPageStunting.jsx"
Cohesion: 0.08
Nodes (25): SubNavKependudukan(), InputSearchCostome(), LoadingSearch(), NoDataState(), Pagination(), ChangePenetapanUi(), CostomeFilterPenerimaProgram(), IconSelectionBansos() (+17 more)

### Community 2 - "DB Migrations"
Cohesion: 0.05
Nodes (25): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+17 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (41): dependencies, boxicons@^2.1.4, chart.js@^4.5.1, @fontsource/inter@^5.3.0, framer-motion@^14.0.0, @inertiajs/react@^3.7.0, leaflet@^1.9.4, lucide-react@^1.48.0 (+33 more)

### Community 5 - "README.md"
Cohesion: 0.25
Nodes (7): About Laravel, Agentic Development, Code of Conduct, Contributing, Learning Laravel, License, Security Vulnerabilities

### Community 6 - "lucide-react"
Cohesion: 0.06
Nodes (50): framer-motion, lucide-react, react-dom, isDeleteConfirm(), LoadingDelete(), ProgresUpload(), ShowDocumentPdf(), TemplateForm() (+42 more)

### Community 7 - "apbs.jsx"
Cohesion: 0.06
Nodes (23): react-chartjs-2@^5.3.1, chart.js, react-chartjs-2, useKeuanganDesa1(), useKeuanganDesa2(), useDanaDesaNow(), useDusunPie(), useKeuangan() (+15 more)

### Community 8 - "home.jsx"
Cohesion: 0.15
Nodes (11): useIndicator(), Home(), AdministrasiPenduduk(), ApbDesa(), beritaDesa(), Header(), Option(), Organisasi() (+3 more)

### Community 12 - "react"
Cohesion: 0.05
Nodes (54): @inertiajs/react, react, ziggy-js, ErrorLabels(), LoadingSubmit(), Navbar(), PredikShareUi(), Toast() (+46 more)

### Community 14 - "Laravel Application"
Cohesion: 0.40
Nodes (4): Agent Setup, graphify, Laravel Application, Prerequisites

### Community 16 - "managementPenyuratan.jsx"
Cohesion: 0.07
Nodes (33): react-pdf@^11.0.0, react-pdf, SelectedropDown(), AddPengikutSuratPindah(), AddPermintaanSurat(), AlertSuccessPermintaan(), ItemSelected, PilihSurat() (+25 more)

### Community 18 - "Infografis & SDGs Score"
Cohesion: 0.15
Nodes (3): {closure#1}(), Infografis, scoreSdgsApi

### Community 21 - "Auth Middleware"
Cohesion: 0.30
Nodes (3): Authenticated, GuestTicated, PendudukBonneBonne

### Community 22 - "home.jsx"
Cohesion: 0.07
Nodes (25): Footer(), Heading(), navLinks, socials, navigationInfografis(), SdgsElement(), skeletonSdgs(), ButtonCariAntrianSurat() (+17 more)

### Community 23 - "Laravel Application"
Cohesion: 0.50
Nodes (3): Agent Setup, Laravel Application, Prerequisites

### Community 25 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.05
Nodes (14): Apbs_Items, Apbs_Kelompok, Artikel, Bansos_Programs, CategoryListings, Galeri, Listing, Penduduk (+6 more)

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

### Community 36 - "Controller"
Cohesion: 0.12
Nodes (3): Controller, PpidController, UserManagementController

### Community 38 - "bootstrap/app.php"
Cohesion: 0.13
Nodes (6): HandleInertiaRequests, PengajuanSurat, JenisSurat, {closure#1}(), {closure#2}(), {closure#3}()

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

### Community 75 - "listings.jsx"
Cohesion: 0.12
Nodes (18): react-leaflet@^5.0.0, leaflet, react-leaflet, marker(), Mapss(), PopupListing(), TemplateModalManagement(), ActionListings() (+10 more)

### Community 80 - "kelolaBerita.jsx"
Cohesion: 0.10
Nodes (23): NavBar(), NavItem(), NavSection(), TopBar(), ActionArtikel(), FormArtikel(), SkeletonKelolaBerita(), ARTIKEL_PROPS (+15 more)

## Knowledge Gaps
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `subPageStunting.jsx`, `package.json`, `lucide-react`, `apbs.jsx`, `home.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `managementPenyuratan.jsx`, `home.jsx`, `UI Atoms`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `subPageStunting.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08163265306122448 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `react` to `subPageStunting.jsx`, `package.json`, `lucide-react`, `home.jsx`, `listings.jsx`, `kelolaBerita.jsx`, `managementPenyuratan.jsx`, `home.jsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `DB Migrations` be split into smaller, more focused modules?**
  _Cohesion score 0.05201266395296246 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `subPageStunting.jsx`, `package.json`, `listings.jsx`, `react`, `kelolaBerita.jsx`, `managementPenyuratan.jsx`, `home.jsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06312292358803986 - nodes in this community are weakly interconnected._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.056915807560137456 - nodes in this community are weakly interconnected._