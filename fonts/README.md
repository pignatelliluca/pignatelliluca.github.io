# Web fonts

Subsets (WOFF2) of free fonts distributed with TeX Live, used as fallbacks
when the visitor's device has no Helvetica:

| File | Source | Family |
|---|---|---|
| `TeXGyreHeros-Regular.woff2`, `TeXGyreHeros-Bold.woff2` | `texgyreheros-{regular,bold}.otf` (TeX Gyre, GUST e-foundry) | TeX Gyre Heros (Helvetica clone) |
| `LMRoman10-Regular.woff2`, `LMRoman10-Italic.woff2` | `lmroman10-{regular,italic}.otf` (Latin Modern, GUST e-foundry) | Latin Modern Roman |

These files are modified (subsetted) versions of the originals. The originals
are distributed under the GUST Font License (see `GUST-FONT-LICENSE.txt`),
i.e. the LaTeX Project Public License 1.3c or later. Original sources:
https://www.gust.org.pl/projects/e-foundry

To regenerate (needs `pip install fonttools brotli`):

```bash
T=$(kpsewhich -var-value TEXMFDIST)/fonts/opentype/public
U="U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+0391-03C9,U+2000-206F,U+2190-21FF,U+2200-22FF"
pyftsubset $T/tex-gyre/texgyreheros-regular.otf --output-file=fonts/TeXGyreHeros-Regular.woff2 --flavor=woff2 --layout-features='kern,liga' --unicodes="$U"
pyftsubset $T/tex-gyre/texgyreheros-bold.otf    --output-file=fonts/TeXGyreHeros-Bold.woff2    --flavor=woff2 --layout-features='kern,liga' --unicodes="$U"
pyftsubset $T/lm/lmroman10-regular.otf          --output-file=fonts/LMRoman10-Regular.woff2    --flavor=woff2 --layout-features='kern,liga' --unicodes="$U"
pyftsubset $T/lm/lmroman10-italic.otf           --output-file=fonts/LMRoman10-Italic.woff2     --flavor=woff2 --layout-features='kern,liga' --unicodes="U+0020-007E"
```
