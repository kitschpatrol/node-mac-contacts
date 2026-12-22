<!-- title -->

# node-mac-contacts

<!-- /title -->

<!-- badges({ npm: false }) -->

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)

<!-- /badges -->

<!-- short-description -->

**A native module that allows you to access and manipulate macOS contacts**

<!-- /short-description -->

> \[!NOTE]
>
> Due to recent project requirements that crept beyond the scope of `node-mac-contacts`, I now maintain a similar npm package and CLI tool named [cardio](https://github.com/kitschpatrol/cardio).

## Overview

This is a fork of [Shelley Vohr's](https://github.com/codebytere) [node-mac-contacts](https://github.com/codebytere/node-mac-contacts), a native Node.js module for reading and writing contacts on macOS.

I originally needed access to the URLs associated with a contact. I've since made a few changes to get the module to build when installed directly from GitHub with [pnpm](https://pnpm.io/).

## Fork changes

- **Contact URLs**\
  You can read and write URLs via `urlAddresses`. [My PR](https://github.com/codebytere/node-mac-contacts/pull/36) was merged upstream in 2023, but [version 1.7.2 on NPM](https://www.npmjs.com/package/node-mac-contacts/v/1.7.2) predates it.
- **Installation with pnpm**\
  `node-gyp` is a regular dependency so it's available to the install script, which runs `node-gyp rebuild` once the headers from `node-addon-api` are in place.
- **Read-only tests**\
  `pnpm test:readonly` lets you run the tests without adding William Grapeseed and Sherlock Holmes to your contacts.
- **TypeScript**\
  Updated the [upstream declarations](https://github.com/codebytere/node-mac-contacts/blob/main/index.d.ts) to cover `urlAddresses`, the `listener` instance, and the synchronous return values of both lookup methods.
- **Development tooling**\
  Updated dependencies, switched to pnpm, and replaced Mocha and Chai with Node's built-in test runner and assertion library. [Fork Tender](https://github.com/kitschpatrol/github-action-fork-tender) checks for upstream changes.

## Getting started

### Dependencies

- macOS
- [Node.js](https://nodejs.org/) 22+
- Python 3 and the Xcode Command Line Tools for [node-gyp](https://github.com/nodejs/node-gyp#on-macos)

### Installation

This for is _not_ published to npm.

You can install this fork directly from GitHub:

```sh
npm install github:kitschpatrol/node-mac-contacts
```

If pnpm reports `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`, review the [`allowBuilds`](https://pnpm.io/settings/build#allowbuilds) entry it prints, add it to your project's `pnpm-workspace.yaml`, and run the command again. The entry is specific to the Git commit you're installing.

## Usage

Please see the [upstream readme](https://github.com/codebytere/node-mac-contacts/blob/main/README.md) for additional documentation.
