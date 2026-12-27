# Balance the federal budget

An interactive page where people try to close the U.S. federal deficit with tax, benefit and policy levers. It starts from actual fiscal 2026 results. The page itself explains its sources and methods.

It is a plain static site with no build step. Open `index.html` in a browser to try it.

## Put it online

1. Create an empty repository on GitHub, with no README. On a free account it must be public for GitHub Pages.
2. In this folder, run:

   ```
   git init -b main
   git add .
   git commit -m "Budget simulator"
   git remote add origin https://github.com/YOUR-NAME/fed-budget.git
   git push -u origin main
   ```

3. On GitHub, open Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then save. After a few minutes the site is at `https://YOUR-NAME.github.io/fed-budget/`.

## Turn on the survey

The Submit button stays hidden until you do this.

1. Make a Google Form with one short-answer question, "Plan code".
2. In the form's settings, turn off email collection and "Limit to 1 response". Anyone with the link must be able to answer without signing in.
3. Publish the form. From its menu, choose "Get pre-filled link", type `test` as the answer, and copy the link.
4. Paste the link into `config.js`, then commit and push.
5. Submit a plan on the live site and check that it shows up in the form's responses.

The page cannot read Google's reply, so it says "Sent" once the request goes out, even if the form is closed. Sending answers this way is not an official Google feature, so check now and then that responses still arrive.

## Read the results

Download the response sheet as a CSV, then run (needs Node.js):

```
node tools/decode.js responses.csv > plans.csv
```

You get one row per plan, with its deficit and every lever, plus a short summary in the terminal. `.gitignore` keeps CSV files out of the repository.

## Plan codes

People see their code only after they click Submit. Opening a plan from a code does not submit it again; changing it and clicking Submit does, with a new code.

A plan code contains the whole plan, so nothing has to be stored to reopen one. Codes depend on the lists, order and slider ranges in `plan.js`. Before you change any of those, add a new code version there, or old codes will stop working or open the wrong plan. Changing a score or a baseline number keeps codes working, but the same plan will show a different deficit.

## Files

| File | What it is |
|---|---|
| `index.html` | Page layout and text |
| `plan.js` | Budget model and plan codes |
| `app.js` | Sliders, buttons and submitting |
| `config.js` | Your Google Form link |
| `tools/decode.js` | Turns responses into a table |
| `fonts/` | Hanken Grotesk, under the SIL Open Font License |
