# AppSource submission: Last Call Stats Lab

## Listing
- **Name:** Last Call Stats Lab
- **Category:** Education
- **Short description (100 chars max):** Interactive quizzes and games for OpenIntro Statistics chapters 5–7, right on your Excel sheet.
- **Long description:**
  Last Call Stats Lab puts a hands-on statistics quiz or game in a box on any Excel sheet. It covers 69 exercises from OpenIntro Statistics (4th ed.), chapters 5–7: sampling distributions, confidence intervals, hypothesis tests, chi-square tests, t-tests and ANOVA.
  - Last Call quizzes: two or three quick multiple-choice calls per exercise, with an explanation after each answer.
  - Behind-the-bar games: plan the evidence for a real-world decision on a credit budget, or sort, sample and simulate to see the idea in action.
  - Each box remembers which quiz or game it shows, so a workbook can carry one per sheet.
  No sign-in. No data collection. The add-in never reads your cells.
- **Privacy policy URL:** https://andrewhart94133.github.io/ops902-games/addin/privacy.html
- **Support URL:** https://andrewhart94133.github.io/ops902-games/addin/support.html
- **Terms of use:** none (uses the standard Microsoft contract)
- **Icon:** store-icon-300.png
- **Screenshots:** screenshot-1.png (1366×768)
- **Manifest:** ../manifest.xml
- **Platforms:** Excel on Windows, Mac and the web

## Testing notes for Microsoft validators
1. In Excel, go to Home → Add-ins and insert **Last Call Stats Lab**.
2. A picker appears. Choose an exercise (for example 6.31) and Quiz or Game, then select **Load it**.
3. Play: in a quiz, choose an answer to see the explanation and score; in a game, queue work and select **Sign off**.
4. Select **Change** in the lower-left corner to switch the box to another quiz or game.
No account or test credentials are needed.

## Steps for Andrew
1. Create a free Microsoft Partner Center account and enroll in the Microsoft 365 and Copilot program (individual account).
2. In Partner Center, create a new Office add-in offer named **Last Call Stats Lab**.
3. Upload manifest.xml, then paste the listing text, URLs, icon and screenshot above.
4. Paste the testing notes, then submit for review.
5. When it's approved, send Claude the AppSource ID (it starts with "WA"). Claude then rewires the workbook with:
   `python3 tools/rewire.py <unzipped workbook folder> <output.xlsx> <WA id> en-US OMEX`
