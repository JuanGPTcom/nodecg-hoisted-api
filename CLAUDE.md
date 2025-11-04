# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About NodeCG

NodeCG is a broadcast graphics framework and application that enables writing complex, dynamic broadcast graphics using web technologies. It provides structure and APIs for moving data between dashboard, server, and graphics without imposing specific graphics primitives.

## Common Development Commands

### Building
- `npm run build` - Full production build
- `npm run build:server` - Build only server components
- `npm run build:watch:browser` - Watch and rebuild browser components
- `npm run dev` - Development mode with auto-rebuild and nodemon

### Testing
- `npm test` - Run full test suite with coverage
- `npm run test:no-coverage` - Run tests without coverage
- `npm run test:debug` - Run tests in debug mode
- `npm run test:types` - Test TypeScript types

### Code Quality
- `npm run lint` - Run all linters (prettier + eslint)
- `npm run lint:prettier` - Check code formatting
- `npm run lint:eslint` - Check TypeScript/JavaScript code
- `npm run fix` - Auto-fix all code issues
- `npm run fix:prettier` - Auto-fix formatting
- `npm run fix:eslint` - Auto-fix linting issues

### Other Commands
- `npm start` - Start NodeCG server
- `npm run generate-types-package` - Generate TypeScript definitions package
- `npm run generate-migrations` - Generate TypeORM database migrations

## Project Architecture

### Core Structure
- **src/server/** - Server-side NodeCG code (TypeScript)
- **src/client/** - Client-side dashboard and API code (TypeScript)
- **build-tools/** - Webpack configuration and build utilities
- **bundles/** - Directory for NodeCG bundles (user-created extensions)
- **schemas/** - JSON schemas for data validation

### Key Components

#### Server Architecture
- **bootstrap.ts** - Main server startup and initialization
- **bundle-manager.ts** - Manages loading and lifecycle of bundles
- **replicant/** - Real-time data synchronization system between server/client
- **database/** - TypeORM-based persistence layer with SQLite
- **login/** - Authentication system with Passport.js (supports Discord, Steam, Twitch)
- **graphics/** - Graphics instance management
- **assets/** - File upload and management system

#### Client Architecture
- **dashboard/elements/** - Polymer-based web components for admin interface
- **api/** - Client-side API for replicants, config, and logging
- **instance/** - Client registration and management

#### Bundle System
NodeCG uses a "bundle" architecture where functionality is organized into self-contained packages. Each bundle can contain:
- Extension code (server-side)
- Dashboard panels (client-side admin UI)
- Graphics (client-side display components)
- Configuration schemas
- Asset categories

### Build System
- Uses Webpack with TypeScript
- Separate configs for server, browser, and TypeORM
- Development mode includes file watching and auto-restart
- Production builds are optimized and minified
- Code coverage instrumentation available via NODECG_INSTRUMENT=true

### Database
- Uses TypeORM with better-sqlite3
- Entities: User, Role, Session, Replicant
- Migrations in src/server/database/migration/
- Database file stored in db/ directory

### Configuration
- Main config loading in src/server/config/
- Uses cosmiconfig for flexible configuration discovery
- TypeScript configurations extend tsconfig_base.json
- Separate tsconfig files for different build targets

## Development Notes

### Testing Framework
- Uses AVA test runner with TypeScript support
- Coverage via nyc (Istanbul)
- Tests located in test/ directory
- 45-second timeout for long-running tests
- Worker threads disabled due to Node.js stability issues

### Code Standards
- Strict TypeScript configuration
- ESLint with XO configuration
- Prettier for code formatting
- Pre-commit hooks via husky and lint-staged

### Key Dependencies
- **Express** - Web server framework
- **Socket.io** - Real-time communication
- **TypeORM** - Database ORM
- **Polymer** - Web components framework for dashboard
- **Passport** - Authentication middleware
- **Winston** - Logging framework
- **Chokidar** - File watching
- **Webpack** - Module bundler