<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep `/web-development` as the canonical service page for website projects so all navigation shares one destination.
- Keep business identity structured data on the home page and service-specific structured data on service pages so search engines receive one authoritative entity definition.
- Bilingual text (English/Marathi) uses `useT()` from `src/lib/i18n.tsx` with inline `t(en, mr)` pairs; choice persists in localStorage — keeps translations next to the copy they replace.
- Shared article and portfolio content uses complete parallel Marathi records selected with `useT()` at render time; stable slugs and URLs preserve navigation and English SEO definitions.
- Devanagari headings use language-specific line height and zero letter spacing to prevent vowel-mark clipping without changing the English layout.
