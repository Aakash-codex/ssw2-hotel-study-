# SSW Level 2 Accommodation Study Site (特定技能2号 宿泊)

A static study website. It needs no build step and no server.

| File | What it is |
|---|---|
| `index.html` | Study page. It has 6 chapter tabs (00–05). Each chapter has a 重要ポイント box, easy-Japanese explanations, chapter vocabulary and a 20-question quiz. |
| `vocabulary.html` | All 109 glossary terms. You can search, filter by category, mark words as learned and study with flashcards. |
| `style.css` | Shared styles: mobile-first layout, light and dark mode, `line-height: 2.3`. |
| `data.js` | All the content (`SSW_DATA`) plus the shared helpers (`SSW`): furigana and theme toggles, localStorage. |

All the Japanese text already has `<ruby>` furigana. Progress is saved in the browser's localStorage under keys that start with `ssw2_`.

---

## Deploy to GitHub Pages

### Option A: GitHub website (no Git needed)

1. Sign in at https://github.com, click **+** (top right), then **New repository**.
2. For **Repository name**, enter something like `ssw2-hotel-study`. Set it to **Public**. Leave "Add a README" unchecked. Click **Create repository**.
3. On the empty repo page, click the **uploading an existing file** link.
4. Drag in these 4 files: `index.html`, `vocabulary.html`, `style.css`, `data.js` (`README.md` is optional). Keep them at the top level, not inside a folder.
5. Click **Commit changes**.
6. Go to **Settings**, then **Pages** (left sidebar).
7. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
8. Wait about 1–2 minutes and refresh the page. Your site address appears at the top:
   `https://YOUR-USERNAME.github.io/ssw2-hotel-study/`

### Option B: Git command line

```bash
# 1. Create an empty public repo named ssw2-hotel-study on github.com first (no README)

# 2. In the folder that holds the 4 files:
cd ssw2-hotel-study
git init
git add index.html vocabulary.html style.css data.js README.md
git commit -m "Add SSW Level 2 accommodation study site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ssw2-hotel-study.git
git push -u origin main
```

Then turn on Pages with step 6–8 above. If you have the GitHub CLI, you can do it from the terminal instead:

```bash
gh repo create ssw2-hotel-study --public --source=. --push
gh api -X POST repos/YOUR-USERNAME/ssw2-hotel-study/pages -f "source[branch]=main" -f "source[path]=/"
```

### Updating later

```bash
git add .
git commit -m "Update content"
git push
```

GitHub Pages republishes the site automatically within a minute or two.

---

## Editing content

- **Chapters and quizzes:** edit `SSW_DATA.chapters` in `data.js`. In each quiz item, `q` is the question, `o` is the 4 options and `a` is the index (0–3) of the correct option. `e` is the explanation.
- **Glossary:** edit `SSW_DATA.glossary`. `t` is the term with ruby, `tp` is the plain term (used for search and the learned status), `r` is the reading, `d` is the Japanese definition, `en` is the English and `c` is the category id.
- Write furigana as `<ruby>漢字<rt>かんじ</rt></ruby>`.

Sources: 特定技能2号評価試験（宿泊分野）学習用テキスト and 用語集（日本語・英語並記版）, published by 全国旅館ホテル生活衛生同業組合連合会. This site is a study summary.
