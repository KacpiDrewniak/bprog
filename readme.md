# bprog React Native Starter

Starter project for React Native with Expo.

## Table of Contents

- [How to run project and build](#how-to-run-project-and-build)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Compile native projects (optional)](#compile-native-projects-optional)
  - [Running the Development Server](#running-the-development-server)
  - [Linting and Formatting](#linting-and-formatting)
  - [Testing](#testing)
- [How to get envs using eas env:pull](#how-to-get-envs-using-eas-envpull)
  - [Steps to Pull Environment Variables](#steps-to-pull-environment-variables)
  - [Key Considerations from EAS Documentation](#key-considerations-from-eas-documentation)
  - [Adding New Environment Variables](#adding-new-environment-variables)
- [Tech Stack](#tech-stack)
- [Commits and PRs](#commits-and-prs)
- [Project structure](#project-structure)
- [Localization](#localization)
- [Git Branching Model (Gitflow)](#git-branching-model-gitflow)
  - [Main Branches](#main-branches)
  - [Supporting Branches](#supporting-branches)
- [Release Process (Gitflow)](#release-process-gitflow)
  - [Pre-Release Checklist](#pre-release-checklist)
  - [Step-by-Step Instructions](#step-by-step-instructions)

## How to run project and build

This project uses Bun as the JavaScript runtime and package manager, and Expo SDK 54. Please ensure you have Bun installed on your system.

### Prerequisites

1.  Install Bun: If you don't have Bun installed, follow the instructions on the official Bun website: `https://bun.sh/docs/installation`.

### Installation

1.  Install dependencies:

    ```bash
    bun install
    ```

### Compile native projects (optional)

Only needed if you modify native config or add native modules.

```bash
bunx expo prebuild
```

### Running the Development Server

Start the Expo development server:

```bash
bun start
```

From there, you can:

- Run on iOS:
  - Press `i` in the terminal, or click "Run on iOS simulator" in the browser.
  - Requires Xcode and iOS simulator setup.
- Run on Android:
  - Press `a` in the terminal, or click "Run on Android device/emulator" in the browser.
  - Requires Android Studio and Android emulator/device setup.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

### Linting and Formatting

To check for linting errors:

```bash
bun lint
```

To check code formatting:

```bash
bun check
```

To automatically fix formatting issues:

```bash
bun format
```

### Testing

To run unit tests:

```bash
bun test
```

To run Maestro end-to-end tests:

```bash
bun test:maestro
```

## How to get envs using eas env:pull

Expo Application Services (EAS) allows you to manage environment variables across environments such as `development`, `preview`, and `production`. For local development, you can pull these variables into a local `.env` file using the `eas env:pull` command.

This ensures your local setup uses the same variables defined in your EAS project, particularly those set for the `development` environment.

### Steps to Pull Environment Variables

1.  Ensure EAS CLI is installed and you are logged in:

    ```bash
    # Option A: Install globally with Bun
    bun add -g eas-cli

    # Log in to your Expo account
    eas login
    ```

    You can also use a one-off run without a global install:

    ```bash
    bunx eas@latest login
    ```

2.  Pull environment variables:

    ```bash
    eas env:pull
    ```

    By default, this creates a `.env` file in your project root, populated with environment variables from your EAS project. It prioritizes the `development` environment.

    You can also specify a different filename:

    ```bash
    eas env:pull --filename .env.local
    ```

3.  Using the environment variables:

    Once the `.env` file is created, Expo CLI will automatically load these variables. You can access `EXPO_PUBLIC_`-prefixed variables in your code via `process.env`:

    ```javascript
    const apiUrl = process.env.EXPO_PUBLIC_API_URL;
    ```

    Variables without the `EXPO_PUBLIC_` prefix can be used during app config resolution (e.g., in `app.config.*` or `app.json`).

### Key Considerations from EAS Documentation

- Visibility Settings: EAS variables have visibility settings (Plain text, Sensitive, Secret). `Secret` variables are not readable outside EAS servers and cannot be pulled locally. Ensure variables intended for local use (like `EXPO_PUBLIC_` ones) have appropriate visibility. See: `https://docs.expo.dev/eas/environment-variables/`.
- Environments: EAS supports `development`, `preview`, and `production` environments. `eas env:pull` is ideal for syncing the `development` environment locally.
- `EXPO_PUBLIC_` Prefix: Only variables prefixed with `EXPO_PUBLIC_` are inlined into your app's JS bundle and accessible via `process.env` in client-side code. Do not store highly sensitive information in these variables as they will be embedded in your app. See: `https://docs.expo.dev/eas/environment-variables/#use-environment-variables-in-your-code`.

### Adding New Environment Variables

When introducing a new environment variable:

1.  Update `env.example` file (add if not present):

    ```env
    EXPO_PUBLIC_API_URL=your_api_url_here
    EXPO_PUBLIC_NEW_VARIABLE=your_value_here
    ```

2.  Add the variable to EAS:

    ```bash
    eas env:create
    ```

    Examples:

    ```bash
    eas env:create EXPO_PUBLIC_NEW_VARIABLE --value "your_dev_value" --environment development --type string --visibility plain_text
    eas env:create EXPO_PUBLIC_ANOTHER_VAR --environment development,production --type string --visibility plain_text
    ```

3.  Inform your team to pull latest envs:

    ```bash
    eas env:pull
    ```

## Tech Stack

Nothing makes it into Ignite unless it's been proven on projects that Infinite Red works on. Ignite apps include the following rock-solid technical decisions out of the box:

| Library                          | Category                | Version | Description                                                     |
| -------------------------------- | ----------------------- | ------- | --------------------------------------------------------------- |
| React Native                     | Mobile Framework        | v0.81   | The best cross-platform mobile framework                        |
| React                            | UI Framework            | v19     | The most popular UI framework in the world                      |
| TypeScript                       | Language                | v5      | Static typechecking                                             |
| Expo Router                      | Navigation              | v6      | Performant and consistent navigation framework                  |
| React Native Unistyle            | Styles                  | v2      | Styles and theming library                                      |
| React Native Paper               | UI Library              | v5      | Material Design components                                      |
| Zustand                          | Client State Management | v4.5    | A small, fast and scalable bearbones state-management           |
| Tanstack Query                   | Server State Management | v5      | Powerful asynchronous state management                          |
| Axios                            | REST client             | v1      | Communicate with back-end                                       |
| Expo                             | SDK                     | v54     | Allows (optional) Expo modules                                  |
| Expo Font                        | Custom Fonts            | v14     | Import custom fonts                                             |
| Expo Image                       | Image                   | v3      | Caching and fast image loading                                  |
| Expo EAS                         | Deployment              |         | Deployment tool                                                 |
| RN Reanimated                    | Animations              | v4      | Beautiful and performant animations                             |
| React Native MMKV                | Persistence             | v3      | State persistence                                               |
| Hermes                           | JS engine               |         | Fine-tuned JS engine for RN                                     |
| Jest                             | Test Runner             | v29     | Standard test runner for JS apps                                |
| Maestro                          | Testing Framework       |         | Automate end-to-end UI testing                                  |
| Day.js                           | Date library            | v1      | Excellent date library                                          |
| FlashList                        | FlatList replacement    | v1      | A performant drop-in replacement for FlatList                   |
| React Navigation                 | Navigation Library      | v7      | Native navigation library with bottom tabs and stack navigation |
| i18n                             | Localization package    | v24     | Internationalization framework with ready to use types and more |
| react-native-keyboard-controller | Keyboard library        | v1      | Great keyboard manager library                                  |

## Commits and PRs

We use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit messages.

## Project structure

```
.
├── src
│   ├── api # Stores API related configs
│   ├── app # Screens
│   ├── assets # Assets (e.g. images, fonts)
│   ├── components
│   │   ├── common # Common components used in multiple screens
│   │   └── screens # Screen components used in single screen (based on routes)
│   ├── constants
│   │   ├── themes.ts # Themes
│   │   ├── sizes.ts # Sizes for margin and padding itd.
│   │   └── breakpoints.ts # Breakpoints for responsive design
│   ├── context # Contexts used in app
│   ├── hooks # Hooks used in app
│   ├── utils # Utils used in app (e.g. helpers, functions)
|   ├── localization # Stores apps localization
│   └── store # Stores used in app
|
```

## Localization

The project uses i18next for internationalization. Here's how to work with translations:

### 1. Create a New Namespace

Translations are organized in namespaces. Each feature typically has its own namespace.

1. Create a new JSON file in `src/localization/locales/[language]/[namespace].json`:

```json:src/localization/locales/en/myfeature.json
{
  "title": "My Feature",
  "description": "This is my new feature"
}
```

2. Export the namespace in `src/localization/locales/index.ts`:

```typescript:src/localization/locales/index.ts
import common from './en/common.json';
import imlookin from './en/imlookin.json';
import myfeature from './en/myfeature.json';

export const resources = {
  en: {
    common,
    imlookin,
    myfeature, // Add your new namespace here
  },
} as const;
```

### 2. Using Translations in Components

Use the `useTranslation` hook and specify the namespace(s) you want to use:

```typescript
import { useTranslation } from 'react-i18next';

export const MyComponent = () => {
  const { t } = useTranslation(['myfeature']); // Specify namespace(s)

  return (
    <Text>{t('title')}</Text>  // Uses 'title' from myfeature namespace
  );
};
```

### 3. Automatic Key Extraction

The project is configured to automatically extract translation keys from your code. To extract keys:

1. Use the extraction script:

```bash
bun extract:locales
```

This command (defined in package.json) will:

- Scan your code for translation keys
- Update your translation files with new keys
- Keep existing translations
- Add missing keys with empty values

The extraction is configured in `i18next-parser.config.js`.

### 4. Translation File Structure

```
src/localization/
├── locales/
│   ├── en/
│   │   ├── common.json    # Shared translations
│   │   ├── imlookin.json  # Feature-specific translations
│   │   └── myfeature.json # Your new translations
│   └── index.ts           # Resource exports
└── i18n.ts               # i18next configuration
```

### Best Practices

1. Use namespaces to organize translations by feature
2. Keep common/shared translations in the `common` namespace
3. Run `bun extract:locales` when adding new translation keys
4. Always provide translations for all supported languages
5. Use type-safe translations with the provided TypeScript setup

## Git Branching Model (Gitflow)

This project adheres to the Gitflow branching model to support robust, parallel development and well-defined release cycles.

### Main Branches

#### `main` Branch

- Purpose: Production-ready release history. Every commit on `main` is a tagged, stable release.
- Integration: Receives merges from `release/*` and `hotfix/*` branches only.
- Tags: Each production release must be tagged (e.g., `v1.0.0`).

#### `develop` Branch

- Purpose: Primary integration branch for features and non-critical bug fixes; reflects the next version in progress.
- Integration: Receives merges from `feature/*`, `bugfix/*`, `release/*` (back-merges), and `hotfix/*` (back-merges).

### Supporting Branches

#### `feature/*` Branches

- Purpose: Isolate new feature development for upcoming releases.
- Source: Branch from `develop`; merge back to `develop` when complete.
- Naming: `feature/JIRA-KEY-descriptive-name` (e.g., `feature/PROJ-123-user-authentication-module`).

#### `bugfix/*` Branches

- Purpose: Fix non-critical bugs found on `develop`.
- Source: Branch from `develop`; merge back to `develop`.
- Naming: `bugfix/JIRA-KEY-descriptive-name`.

#### `release/*` Branches

- Purpose: Finalize a production release without blocking ongoing work on `develop`.
- Source: Branch from `develop` when feature-complete; merge into `main` (tagged) and back into `develop` when done.
- Naming: `release/vX.Y.Z` (e.g., `release/v1.2.0`).

#### `hotfix/*` Branches

- Purpose: Urgent fixes for production.
- Source: Branch from the tagged `main` commit that needs the fix; merge into `main` (tag) and back into `develop` (and active `release/*` if applicable).
- Naming: `hotfix/JIRA-KEY-descriptive-name` or `hotfix/vX.Y.Z-JIRA-KEY`.

## Release Process (Gitflow)

Key principles:

- `release/vX.Y.Z` branches are temporary and used only for stabilization (bug fixes, versioning, docs). No new features.
- Merge release into `main` (tagged) and back into `develop` using `--no-ff`.

### Pre-Release Checklist

- [ ] All intended feature branches are merged into `develop`.
- [ ] `develop` is stable and passes CI.
- [ ] Version number `X.Y.Z` is agreed.
- [ ] Changelog/notes updated on `develop`.

### Step-by-Step Instructions

Replace `X.Y.Z` with the actual version number.

#### 1. Start the Release Branch

```bash
git checkout develop
git pull origin develop

export RELEASE_VERSION="X.Y.Z"
git checkout -b release/v${RELEASE_VERSION}
git push -u origin release/v${RELEASE_VERSION}
```

Note: Some repositories use a Husky `post-checkout` hook to auto-update `package.json` version when checking out `release/vX.Y.Z`. This starter does not include that hook by default.

#### 2. Prepare the Release

- Allowed: bug fixes, version/docs updates, small config adjustments.
- Commit focused changes and push regularly.

#### 3. Finish the Release

Merge into `main` and tag:

```bash
git checkout main && git pull origin main
git merge --no-ff release/v${RELEASE_VERSION}
git tag -a v${RELEASE_VERSION} -m "Release version ${RELEASE_VERSION}"
```

Back-merge into `develop`:

```bash
git checkout develop && git pull origin develop
git merge --no-ff release/v${RELEASE_VERSION}
```

Push everything and clean up:

```bash
git push origin main
git push origin develop
git push origin --tags
git branch -d release/v${RELEASE_VERSION}
git push origin --delete release/v${RELEASE_VERSION}
```

### (Optional) Using `git-flow` Extensions

If you have `git-flow` installed:

```bash
git flow release start vX.Y.Z
# ... prepare ...
git flow release finish vX.Y.Z
git push origin main develop --tags
```
