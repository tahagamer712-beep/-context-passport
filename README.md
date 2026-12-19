# Context Passport

**Say who you are once. Take it to any AI.**
**اكتب من أنت مرة وحدة، وخذه لأي AI.**

![Context Passport demo](assets/demo.svg)

Every new AI chat starts from zero — who you are, what you work on, how you like answers. Context Passport lets you fill in a profile **once** and gives you a ready-to-paste text for ChatGPT, Claude, Gemini, or any other AI tool.

No account. No server. No tracking. Everything stays in your own browser.

## Why

- **Stop re-introducing yourself.** One profile, pasted in seconds, works in every AI.
- **Private by design.** Local-only storage — nothing is sent anywhere, ever.
- **Several profiles.** Work, study, a side project — each with its own text.
- **Full or compact.** A complete first message, or a short version for "custom instructions" boxes.
- **Arabic (RTL) and English.** Built bilingual from the start.
- **Yours to move.** Backup and restore as plain JSON between devices.
- **On your phone.** Installable to the home screen (PWA), works offline.
- **Browser extension.** Optional Chrome/Edge/Brave extension that inserts the text straight into a chat box.

## Use it

Open `index.html` in a browser, or host the folder anywhere that serves static files (GitHub Pages works).

On an iPhone: open the page in Safari, tap Share, then **Add to Home Screen**.

## Browser extension (Chrome, Edge, Brave)

1. Download this repository and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose the `extension` folder.
4. Click the extension icon, press **Edit profiles**, and fill in your profile.
5. In an AI chat page, click inside the chat box, open the extension and press **Insert into chat**. If a site blocks it, use **Copy**.

The extension folder is generated from the website files. After changing `index.html` or `app.js`, run `python3 tools/build_extension.py`.

## Privacy

Your profile is stored in the browser's local storage on your device. Nothing is sent anywhere. Do not put passwords, card numbers or ID numbers in it: the text goes to whichever AI you paste it into.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `app.js` | The website |
| `manifest.webmanifest`, `icons/` | Home screen install |
| `extension/` | Browser extension (popup plus the same page as its options page) |
| `tools/build_extension.py` | Copies the website files into `extension/` |
| `assets/demo.svg` | Animated demo used in this README |

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). If Context Passport saves you a re-introduction, a ⭐ helps other people find it.

## License

MIT

---

## بالعربي

**شنو هذا؟** صفحة تعبّي فيها ملفك مرة وحدة (شغلك، شنو تشتغل عليه، كيف تحب الأجوبة) وتطلع لك نص جاهز تلصقه بأي أداة ذكاء اصطناعي، فما تحتاج تشرح نفسك من الصفر كل محادثة.

- بدون حساب وبدون سيرفر وبدون تتبع. كل شي ينحفظ بمتصفحك بس.
- تقدر تسوي أكثر من ملف: شغل، دراسة، مشروع.
- نص كامل أو مضغوط لخانات «التعليمات المخصصة».
- عربي وإنجليزي.
- نسخة احتياطية JSON لنقل بياناتك بين الأجهزة.
- ينثبت على شاشة التلفون ويشتغل بدون إنترنت.
- إضافة متصفح اختيارية تدخل النص مباشرة بصندوق المحادثة.

**على الآيفون:** افتح الصفحة بـSafari، اضغط زر المشاركة، ثم **إضافة إلى الشاشة الرئيسية**.

**الإضافة:** نزّل المشروع وفك الضغط، افتح `chrome://extensions`، شغّل وضع المطور، اضغط **Load unpacked**، واختار مجلد `extension`.

لا تكتب كلمات مرور أو أرقام بطاقات أو هويات بالملف، لأن النص يروح لأي AI تلصقه فيه.
