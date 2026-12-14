# hidanielle.dev

Personal site, built with Gatsby 5. Bio content lives in Contentful.

## Updating the site

Editing content in Contentful does not update the live site on its own. After publishing a change in Contentful, rebuild and deploy:

```sh
nvm use          # Node version from .nvmrc
npm install
npm run deploy   # builds, then pushes public/ to the master branch (served by GitHub Pages)
```

Source code lives on the `develop` branch; `master` only holds the built site.

## To-Dos
* Full site design
* Hooks from Contentful
