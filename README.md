# json-custom-view demo app

[![Build and Deploy](https://github.com/polina-prokofieva/json-custom-view-app/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/polina-prokofieva/json-custom-view-app/actions/workflows/deploy.yml)
[![json-custom-view on npm](https://img.shields.io/npm/v/json-custom-view.svg?label=json-custom-view)](https://www.npmjs.com/package/json-custom-view)
[![Sponsor](https://img.shields.io/github/sponsors/polina-prokofieva?label=Sponsor&logo=GitHub)](https://github.com/sponsors/polina-prokofieva)

Live playground for [json-custom-view](https://github.com/polina-prokofieva/json-custom-view), a customizable JSON viewer that renders JSON as a collapsible tree or tables. Paste or upload your JSON, change the settings and see the result right away, then copy the generated `Settings` object into your own project.

**[Open the live demo](https://polina-prokofieva.github.io/json-custom-view-app/)** · [Library on GitHub](https://github.com/polina-prokofieva/json-custom-view) · [`json-custom-view` on npm](https://www.npmjs.com/package/json-custom-view) · [`@json-custom-view/react` on npm](https://www.npmjs.com/package/@json-custom-view/react)

[![The demo app: turning on isFormatKeys and setting nullAppearence changes the rendered JSON tree](docs/demo.gif)](https://polina-prokofieva.github.io/json-custom-view-app/)

## Features

- **Load JSON** by uploading a file or pasting it as a string.
- **Adjust every setting** of `json-custom-view` in a form, for example `root`, `isFormatKeys`, `nullAppearence`, `boolAppearence`, hidden keys and values, `keysForArrays` and `arraysAsTable`.
- **Preview the result live** as you change the settings.
- **Copy the `Settings` object** from the **object** tab, or edit it there directly as JSON.
- **Download the transformed JSON** with the **Get transformed JSON** button.
- **Clear error messages.** Invalid JSON sends you back to fix it, with your pasted text kept. A setting that doesn't fit the JSON, such as a `root` path that isn't there, is shown above the settings form.
- **Pick up where you left off.** Your JSON and settings are saved in the browser, so you can restore them on your next visit. Loading a new JSON resets the settings.

## Using the settings

Copy the object from the **object** tab and pass it to `generate` from `json-custom-view`:

```js
import { generate } from 'json-custom-view';

// Copied from the "object" tab of the demo app
const settings = {
  isFormatKeys: true,
  nullAppearence: 'not set',
  arraysAsTable: ['addresses'],
};

const root = document.querySelector('#main');

generate(data, root, settings);
```

To get the converted object without rendering it, use `transform(data, settings)`. See the [package documentation](https://www.npmjs.com/package/json-custom-view) for the full list of settings.

## Development

This app is built with [Vite](https://vitejs.dev/), [React](https://reactjs.org/) and [TypeScript](https://www.typescriptlang.org/).

### Install dependencies

```
npm install
```

### Launch the dev server locally

```
npm run dev
```

The app opens at `http://localhost:5173/json-custom-view-app/`.

### Create a local build

```
npm run build
```

Every push to `main` builds the app and deploys it to GitHub Pages.

## Related links

- [Live demo](https://polina-prokofieva.github.io/json-custom-view-app/)
- [json-custom-view documentation](https://www.npmjs.com/package/json-custom-view)
- [json-custom-view Git repository](https://github.com/polina-prokofieva/json-custom-view)
- [@json-custom-view/react](https://www.npmjs.com/package/@json-custom-view/react), the React component
