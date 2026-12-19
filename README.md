# Context Passport

**Say who you are once. Take it to any AI.**
**اكتب من أنت مرة وحدة، وخذه لأي AI.**

Every new chat with an AI assistant starts from zero. Context Passport lets you fill in a profile once (what you do, what you work on, how you like answers) and gives you a ready-to-paste text for Claude, ChatGPT, Gemini or any other tool.

- No account, no server, no tracking. Everything is saved in your own browser.
- Several profiles (work, study, a project), each with its own text.
- Full or compact text, for a first message or for a "custom instructions" box.
- Arabic (right to left) and English.
- Backup and restore as plain JSON, to move between devices.
- Installable on a phone home screen. Optional browser extension that inserts the text into a chat box.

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

## License

MIT

---

## بالعربي

**شنو هذا؟** صفحة تعبّي فيها ملفك مرة وحدة (شغلك، شنو تشتغل عليه، كيف تحب الأجوبة) وتطلع لك نص جاهز تلصقه بأي أداة ذكاء اصطناعي، فما تحتاج تشرح نفسك من الصفر كل محادثة.

- بدون حساب وبدون سيرفر. كل شي ينحفظ بمتصفحك.
- تقدر تسوي أكثر من ملف: شغل، دراسة، مشروع.
- نص كامل أو مضغوط.
- عربي وإنجليزي.
- نسخة احتياطية لنقل بياناتك بين الأجهزة.

**على الآيفون:** افتح الصفحة بـSafari، اضغط زر المشاركة، ثم **إضافة إلى الشاشة الرئيسية**.

**الإضافة:** نزّل المشروع وفك الضغط، افتح `chrome://extensions`، شغّل وضع المطور، اضغط **Load unpacked**، واختار مجلد `extension`.

لا تكتب كلمات مرور أو أرقام بطاقات أو هويات بالملف، لأن النص يروح لأي AI تلصقه فيه.
