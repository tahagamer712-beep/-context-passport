# Contributing to Context Passport

Thanks for helping! Context Passport is a small, dependency-free static site — no build step, no framework.

## Run it locally

Open `index.html` in any browser. That's it. For the extension, load the `extension` folder unpacked in Chrome/Edge/Brave (see the README).

## Making changes

- Keep it dependency-free: plain HTML, CSS and JavaScript only.
- Keep it private: no network calls, no analytics, no external assets. Everything must work offline and stay in the browser.
- Keep it bilingual: any user-facing text needs both Arabic (RTL) and English.
- After changing `index.html` or `app.js`, regenerate the extension with `python3 tools/build_extension.py` and include the updated `extension/` files in your pull request.

## Good first contributions

- A new profile field people commonly re-explain to AIs.
- A translation of the interface into another language.
- Accessibility fixes (focus states, labels, contrast).
- Extension insert support for another AI chat site.

## Reporting bugs

Open an issue with your browser, device, and the steps to reproduce. Please don't paste real profile contents into issues.
