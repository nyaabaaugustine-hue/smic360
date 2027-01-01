# SMIC360 project instructions

## Language translation

- Always use free and open-source translation tools for this project.
- Do not use paid, proprietary, or quota-limited translation services (for example DeepL, Google Cloud Translation, Microsoft Translator, Weglot or GTranslate) unless the user explicitly asks for them.
- Preferred tools: LibreTranslate (self-hosted, open source, Argos Translate engine), Argos Translate (offline), or OPUS-MT open models.
- Generate translations at build time and save the generated locale files in the repository so builds do not translate the same text again.

## Finish checks (always run before saying the work is finished)

- Run the production build or typecheck for every code change.
- Check live pages with HTTP status codes: the home page, every URL in `/sitemap.xml`, and every internal link on the home page must return 200.
- Check old or removed paths, such as `/chat-api.php` and `/forms.php`, do not return 403.
- Check Vercel firewall and traffic logs for denies or challenges on real page paths before blaming the site or closing the issue.
- Open the live site in the preview browser and confirm the page loads without failed requests.
- Report what was checked, what failed, and what could not be checked.
