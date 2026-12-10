# Backstage translation test

[Backstage](https://backstage.io) app for trying internationalization on the New Frontend System (NFS).

It wires German (`de`) translations for installed frontend plugins via:

- Message JSON under `packages/app/translations/messages/` (exported/imported with `backstage-cli translations`)
- Generated resources in `packages/app/src/translations/resources.ts`
- An `app` frontend module that wraps each resource in `TranslationBlueprint` (`packages/app/src/translations/index.ts`)
- Language config in `app-config.yaml` (`api:app/app-language` with `en` / `de`, default `de`)

## Run

```sh
yarn install
yarn start
```

Open Settings to switch language and verify plugin UI strings load from the German resources.
