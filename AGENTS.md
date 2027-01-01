# SMIC360 project instructions

## Language translation

- Always use free and open-source translation tools for this project.
- Do not use paid, proprietary, or quota-limited translation services (for example DeepL, Google Cloud Translation, Microsoft Translator, Weglot or GTranslate) unless the user explicitly asks for them.
- Preferred tools: LibreTranslate (self-hosted, open source, Argos Translate engine), Argos Translate (offline), or OPUS-MT open models.
- Generate translations at build time and save the generated locale files in the repository so builds do not translate the same text again.

## Translation workflow

- Engine: Argos Translate (open source, offline). It is installed with `python -m pip install argostranslate`. DeepL and paid services are not used.
- `src/locales/en.json` is the cached list of visible English strings from all pages.
- `public/locales/fr.json`, `public/locales/es.json` and `public/locales/de.json` are the cached translation files served to the browser.
- To update the text list: run the production build, start `npx next start -p 4031`, then run `npm run translate:extract`.
- To translate new strings: run `npm run translate`. Existing entries are reused. Only new strings are sent to Argos Translate.
- The language switcher loads the matching cached JSON file. `LanguageContext.tsx` applies it to visible page text and form labels with no runtime translation service call.

## Finish checks (always run before saying the work is finished)

- Run the production build or typecheck for every code change.
- Check live pages with HTTP status codes: the home page, every URL in `/sitemap.xml`, and every internal link on the home page must return 200.
- The rewrite rules in `next.config.mjs` route old paths `/chat-api.php` → `/api/chat/` and `/forms.php` → `/contact/`, so these URLs return 200 instead of 403.
- Check Vercel firewall and traffic logs for denies or challenges on real page paths before blaming the site or closing the issue.
- Open the live site in the preview browser and confirm the page loads without failed requests.
- Report what was checked, what failed, and what could not be checked.
