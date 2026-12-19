#!/usr/bin/env python3
"""Builds extension/options.html, extension/app.js and extension/icons from the website files.
Run from the repository root:  python3 tools/build_extension.py
"""
import re, shutil, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
ext = root / 'extension'
html = (root / 'index.html').read_text(encoding='utf8')
# Drop tags that point at website-only files.
html = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', html)
html = re.sub(r'<meta name="(apple-mobile-web-app-[a-z]+|theme-color)"[^>]*>\n', '', html)
(ext / 'options.html').write_text(html, encoding='utf8')
shutil.copy(root / 'app.js', ext / 'app.js')
shutil.copytree(root / 'icons', ext / 'icons', dirs_exist_ok=True)
print('extension built')
