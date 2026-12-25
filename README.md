# Text Cleanup Box
 
Text copied from a PDF usually comes out broken. This page fixes the common problems.
 
**Try it:** https://ayushmaan-2005.github.io/Text-Cleanup-Box/
 
## What it does
 
- Joins lines that were split in the middle of a sentence
- Puts split words back together
- Removes extra spaces and blank lines
- Fixes odd characters, such as the joined "ﬁ"
- Removes citation numbers like [8] or [11, 12] (optional, off by default)
- Has dark and light themes
 
Your text is processed in the browser and isn't uploaded anywhere.
 
## How to use it
 
1. Paste your text into the left box.
2. Tick **Remove citations** if you want them gone.
3. Click **Clean**, then **Copy**.
 
## Run it on your computer
 
Download the files and open `index.html` in a browser.
 
To run the tests, you need [Node.js](https://nodejs.org):
 
```
node test.js
```
 
Each sample has a messy `input` file and a hand-cleaned `expected` file in `samples/`.
 
## What it can't do yet
 
- Two real paragraphs can get merged if the first one ends on a long line.
- Some broken lines stay broken, especially when the next line starts with a capital letter or a number.
- Words that need their hyphen, like "well-known", can lose it if they split at the end of a line.
- Code, poems and lists can be joined when they shouldn't be.
- Page numbers, headers and footers aren't removed.
- Jumbled two-column text isn't put back in order.
- Superscripts can change, so x² becomes x2.
- Removing citations also removes other numbers in square brackets, such as `a[0]` in code.
- Scanned PDFs with no selectable text aren't supported.
 
## Adding a rule
 
Rules live in `rules.js`. Each one is a function that takes text and returns text. Add yours, call it in `index.html` and `test.js`, and include a sample that shows the problem.
 
## License
 
MIT
 <img width="1917" height="877" alt="project" src="https://github.com/user-attachments/assets/5a8e4560-6640-4b51-a276-f3a60cd32e89" />
