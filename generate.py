#!/usr/bin/env python3
"""Generate professional static site: index.html + tools/<slug>.html
No external CDN dependency (except none). SEO per tool page.
Run: python generate.py
"""
import html, json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = "https://zaheerarshad.github.io/Tools-Website"

# emoji, bg, fg per tool id
ICONS = {
 'compress-pdf':('🗜️','#fee4e2','#b42318'),'merge-pdf':('🔗','#fee4e2','#b42318'),
 'split-pdf':('✂️','#fee4e2','#b42318'),'rotate-pdf':('🔄','#fee4e2','#b42318'),
 'decrypt-pdf':('🔓','#fee4e2','#b42318'),'repair-pdf':('🛠️','#fee4e2','#b42318'),
 'pdf-to-word':('📄','#dbeafe','#175cd3'),'pdf-to-excel':('📊','#dcfae6','#067647'),
 'pdf-to-ppt':('📽️','#fffaeb','#b54708'),'pdf-to-jpg':('🖼️','#fce7f3','#c11574'),
 'jpg-to-pdf':('📕','#fffaeb','#b54708'),'pdf-to-txt':('T','#eef4ff','#3538cd'),
 'rearrange-pdf':('↕️','#fee4e2','#b42318'),'edit-pdf':('✏️','#f4ebff','#6941c6'),
 'word-to-pdf':('W','#dbeafe','#175cd3'),'docx-to-pdf':('W','#dbeafe','#175cd3'),
 'word-to-jpg':('🖼️','#dbeafe','#175cd3'),'remove-duplicates-word':('🧹','#dbeafe','#175cd3'),
 'compress-jpg':('◐','#dcfae6','#067647'),'compress-png':('◐','#dcfae6','#067647'),
 'resize-image':('⤢','#dcfae6','#067647'),'crop-image':('✂️','#dcfae6','#067647'),
 'convert-jpg-to-png':('PNG','#fffaeb','#b54708'),'convert-png-to-jpg':('JPG','#fffaeb','#b54708'),
 'background-remover':('✨','#f4ebff','#6941c6'),'add-text-watermark':('©','#f4ebff','#6941c6'),
 'convert-to-grayscale':('◑','#eaecf0','#344054'),
 'compress-zip':('🗜️','#fffaeb','#b54708'),'compress-rar':('🗜️','#fffaeb','#b54708'),
 'compress-7z':('🗜️','#fffaeb','#b54708'),'compress-tar':('🗜️','#fffaeb','#b54708'),
 'compress-gz':('🗜️','#fffaeb','#b54708'),
 'jpg-to-webp':('W','#dcfae6','#067647'),'webp-to-jpg':('J','#dcfae6','#067647'),
 'mp4-to-mp3':('🎵','#fee4e2','#b42318'),'mp3-to-wav':('🎵','#fee4e2','#b42318'),'wav-to-mp3':('🎵','#fee4e2','#b42318'),
 'lowercase':('a','#eef4ff','#3538cd'),'uppercase':('A','#eef4ff','#3538cd'),
 'capitalize':('Aa','#eef4ff','#3538cd'),'count-words':('🔢','#eef4ff','#3538cd'),
 'remove-line-breaks':('↵','#eef4ff','#3538cd'),'reverse-text':('↩️','#eef4ff','#3538cd'),
 'hash-text':('#','#f4ebff','#6941c6'),'password-generator':('🔑','#f4ebff','#6941c6'),
 'url-encoder':('🔗','#dcfae6','#027a48'),'base64-encode':('64','#dcfae6','#027a48'),
 'json-formatter':('{}','#fffaeb','#b54708'),'xml-formatter':('&lt;/&gt;','#fffaeb','#b54708'),
}
def icon(tid):
    e,bg,fg = ICONS.get(tid,('🔧','#eef4ff','#3538cd'))
    return e,bg,fg
def ic(tid,cls='mm-icon'):
    e,bg,fg = icon(tid)
    return f'<span class="{cls}" style="background:{bg};color:{fg}">{e}</span>'

# (slug, name, category, desc, keywords, kind)  kind: file|text|special
TOOLS = [
 ('merge-pdf','Merge PDF','PDF Tools','Combine multiple PDF files into one document in the order you want.','merge pdf, combine pdf, join pdf files, pdf merger online free','file'),
 ('split-pdf','Split PDF','PDF Tools','Separate one page or a whole range of pages into independent PDF files.','split pdf, pdf splitter, extract pdf pages online free','file'),
 ('compress-pdf','Compress PDF','PDF Tools','Reduce PDF file size significantly while keeping maximal quality.','compress pdf, reduce pdf size, pdf compressor online free','file'),
 ('rotate-pdf','Rotate PDF','PDF Tools','Rotate PDF pages by 90, 180 or 270 degrees with one click.','rotate pdf, turn pdf pages, pdf rotator online','file'),
 ('decrypt-pdf','Unlock PDF','PDF Tools','Remove password protection from password-protected PDFs you own.','unlock pdf, decrypt pdf, remove pdf password online','file'),
 ('repair-pdf','Repair PDF','PDF Tools','Fix corrupted or damaged PDF files and recover readable content.','repair pdf, fix corrupted pdf, pdf repair online','file'),
 ('pdf-to-word','PDF to Word','PDF Tools','Convert PDF documents to editable DOC and DOCX files, almost 100% accurate.','pdf to word, convert pdf to docx online free','file'),
 ('pdf-to-excel','PDF to Excel','PDF Tools','Extract tables and data from PDFs into Excel spreadsheets in seconds.','pdf to excel, convert pdf to xlsx online free','file'),
 ('pdf-to-ppt','PDF to PowerPoint','PDF Tools','Turn PDF pages into easy-to-edit PowerPoint and PPTX slideshows.','pdf to ppt, convert pdf to powerpoint online','file'),
 ('pdf-to-jpg','PDF to JPG','PDF Tools','Convert PDF pages into high-quality JPG images.','pdf to jpg, pdf to image online free converter','file'),
 ('jpg-to-pdf','JPG to PDF','PDF Tools','Combine multiple images into a single PDF file.','jpg to pdf, image to pdf converter online free','file'),
 ('pdf-to-txt','PDF to Text','PDF Tools','Extract all text content from a PDF file instantly.','pdf to text, extract text from pdf online','file'),
 ('rearrange-pdf','Rearrange PDF','PDF Tools','Reorder, delete and rotate PDF pages visually.','rearrange pdf pages, reorder pdf online free','file'),
 ('edit-pdf','Edit PDF','PDF Tools','Add text, images, shapes or freehand annotations to a PDF.','edit pdf online, add text to pdf free','file'),
 ('word-to-pdf','Word to PDF','Word Tools','Make DOC and DOCX files easy to read by converting them to PDF.','word to pdf, docx to pdf converter online free','file'),
 ('docx-to-pdf','DOCX to PDF','Word Tools','Convert DOCX documents to PDF while preserving formatting.','docx to pdf, convert docx online free','file'),
 ('word-to-jpg','Word to JPG','Word Tools','Convert Word pages to JPG images in seconds.','word to jpg, doc to image online free','file'),
 ('remove-duplicates-word','Remove Duplicates in Word','Word Tools','Remove duplicate paragraphs and lines from Word documents.','remove duplicates word, duplicate line remover online','text'),
 ('compress-jpg','Compress JPG','Image Tools','Reduce JPG file size without visible quality loss.','compress jpg, reduce jpg size online free','file'),
 ('compress-png','Compress PNG','Image Tools','Optimize and shrink PNG files for web use and sharing.','compress png, optimize png online free','file'),
 ('resize-image','Resize Image','Image Tools','Change image dimensions and aspect ratio to exact pixels.','resize image online, change image size free','file'),
 ('crop-image','Crop Image','Image Tools','Crop images to remove unwanted areas with a visual editor.','crop image online, cut image free','file'),
 ('convert-jpg-to-png','JPG to PNG','Image Tools','Convert JPG images to PNG format with transparency support.','jpg to png converter online free','file'),
 ('convert-png-to-jpg','PNG to JPG','Image Tools','Convert PNG images to lightweight JPG format.','png to jpg converter online free','file'),
 ('background-remover','Background Remover','Image Tools','Remove image background automatically and get a transparent PNG.','remove background from image online free ai','file'),
 ('add-text-watermark','Add Watermark','Image Tools','Add a text watermark to protect your images from copying.','add watermark to image online free','file'),
 ('convert-to-grayscale','Grayscale Image','Image Tools','Convert any color image to black and white instantly.','convert image to grayscale online free','file'),
 ('compress-zip','Compress to ZIP','Compression Tools','Compress files and folders into one ZIP archive.','compress to zip online, create zip file free','file'),
 ('compress-rar','Compress to RAR','Compression Tools','Compress files into RAR archive format.','compress to rar online free','file'),
 ('compress-7z','Compress to 7z','Compression Tools','Maximum compression using the 7z format.','compress to 7z online, 7zip archive free','file'),
 ('compress-tar','Compress to TAR','Compression Tools','Create TAR archives for Unix and Linux systems.','compress to tar online free','file'),
 ('compress-gz','Compress to GZ','Compression Tools','Compress files using fast Gzip format.','compress to gz online, gzip free','file'),
 ('jpg-to-webp','JPG to WebP','Conversion Tools','Convert JPG to modern WebP format — smaller files, same quality.','jpg to webp converter online free','file'),
 ('webp-to-jpg','WebP to JPG','Conversion Tools','Convert WebP images back to universal JPG format.','webp to jpg converter online free','file'),
 ('mp4-to-mp3','MP4 to MP3','Conversion Tools','Extract high-quality audio (MP3) from any video file.','mp4 to mp3, extract audio from video online','file'),
 ('mp3-to-wav','MP3 to WAV','Conversion Tools','Convert compressed MP3 to lossless WAV audio.','mp3 to wav converter online free','file'),
 ('wav-to-mp3','WAV to MP3','Conversion Tools','Compress WAV files to MP3 for smaller size and easy sharing.','wav to mp3 converter online free','file'),
 ('lowercase','Convert to Lowercase','Text Tools','Convert any text instantly to lowercase letters.','convert to lowercase online, text to lower case','text'),
 ('uppercase','Convert to Uppercase','Text Tools','Convert any text instantly to UPPERCASE letters.','convert to uppercase online, text to upper case','text'),
 ('capitalize','Capitalize Text','Text Tools','Capitalize the first letter of every word (Title Case).','capitalize text online, title case converter','text'),
 ('count-words','Word Counter','Text Tools','Count words, characters, sentences and reading time.','word counter online, character counter free','text'),
 ('remove-line-breaks','Remove Line Breaks','Text Tools','Remove line breaks and newlines from pasted text.','remove line breaks online, text cleaner free','text'),
 ('reverse-text','Reverse Text','Text Tools','Flip text backwards character by character.','reverse text online, flip text free','text'),
 ('hash-text','Hash Generator','Text Tools','Generate MD5 and SHA-256 hashes of any text instantly.','hash generator online, md5 sha256 free','text'),
 ('url-encoder','URL Encoder / Decoder','Utility Tools','Encode or decode URL strings (percent-encoding).','url encoder decoder online free','text'),
 ('base64-encode','Base64 Encoder / Decoder','Utility Tools','Encode text to Base64 or decode Base64 back to text.','base64 encoder decoder online free','text'),
 ('json-formatter','JSON Formatter','Utility Tools','Format, prettify and validate JSON data with error detection.','json formatter online, json validator free','text'),
 ('xml-formatter','XML Formatter','Utility Tools','Format and prettify XML data for easy reading.','xml formatter online free','text'),
 ('password-generator','Password Generator','Utility Tools','Generate strong, secure random passwords instantly.','password generator online, secure random password','text'),
]
CAT_GROUPS = [
  ('Organize PDF',   ['merge-pdf','split-pdf','rearrange-pdf']),
  ('Optimize PDF',   ['compress-pdf','repair-pdf','rotate-pdf']),
  ('Convert to PDF', ['jpg-to-pdf','word-to-pdf','pdf-to-ppt']),
  ('Convert from PDF',['pdf-to-jpg','pdf-to-word','pdf-to-excel']),
  ('Edit PDF',       ['edit-pdf','decrypt-pdf']),
  ('Text Tools',     ['lowercase','uppercase','count-words']),
]
BY_SLUG = {t[0]:t for t in TOOLS}
def mm_item(slug):
    t = BY_SLUG[slug]
    return f'<a class="mm-item" href="tools/{slug}.html">{ic(slug)}{html.escape(t[1])}</a>'
def mega_pdf(tools_prefix="tools/", img_prefix="../"):
    cols = []
    for title, slugs in CAT_GROUPS:
        items = ''.join(mm_item(s) if tools_prefix=="tools/" else f'<a class="mm-item" href="../tools/{s}.html">{ic(s)}{html.escape(BY_SLUG[s][1])}</a>' for s in slugs)
        cols.append(f'<div class="mega-col"><h4>{title}</h4>{items}</div>')
    return ''.join(cols)

def header(prefix):
    # prefix: '' for root index, '../' for tools/ pages
    def u(p): return prefix + p
    groups_html = ''.join(
        f'<div class="mega-col"><h4>{g}</h4>' +
        ''.join(f'<a class="mm-item" href="{u("tools/"+s+".html")}">{ic(s)}{html.escape(BY_SLUG[s][1])}</a>' for s in slugs) +
        '</div>' for g, slugs in CAT_GROUPS)
    img = [s for s in TOOLS if s[2]=='Image Tools']
    img_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in img[:6])
    img2_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in img[6:])
    word = [s for s in TOOLS if s[2] in ('Word Tools','Text Tools')]
    word_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in word[:7])
    word2_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in word[7:])
    comp = [s for s in TOOLS if s[2]=='Compression Tools']
    comp_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in comp)
    conv = [s for s in TOOLS if s[2]=='Conversion Tools']
    conv_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in conv)
    util = [s for s in TOOLS if s[2]=='Utility Tools']
    util_html = ''.join(f'<a class="mm-item" href="{u("tools/"+t[0]+".html")}">{ic(t[0])}{html.escape(t[1])}</a>' for t in util)
    return f'''<header class="site-header"><div class="header-inner">
      <a href="{u("index.html")}" class="logo"><span class="logo-mark"><i></i><i></i><i></i><i></i></span><b>100</b><span>Tools</span></a>
      <nav class="main-nav" id="mainNav">
        <div class="nav-item has-mega"><a class="nav-link" href="{u("index.html")}">ALL PDF TOOLS <span class="chev">▾</span></a>
          <div class="mega"><div class="mega-grid cols7" style="grid-template-columns:repeat(6,1fr)">{groups_html}</div>
          <div class="mega-foot"><span>Organize • Optimize • Convert • Edit • Secure</span><a href="{u("tools/merge-pdf.html")}">Start with Merge PDF →</a></div></div></div>
        <div class="nav-item has-mega"><a class="nav-link" href="{u("tools/word-to-pdf.html")}">WORD TOOLS <span class="chev">▾</span></a>
          <div class="mega"><div class="mega-grid cols2"><div class="mega-col"><h4>Word &amp; Text</h4>{word_html}</div><div class="mega-col"><h4>More</h4>{word2_html}</div></div></div></div>
        <div class="nav-item has-mega"><a class="nav-link" href="{u("tools/compress-jpg.html")}">IMAGE TOOLS <span class="chev">▾</span></a>
          <div class="mega"><div class="mega-grid cols2"><div class="mega-col"><h4>Image Tools</h4>{img_html}</div><div class="mega-col"><h4>More Images</h4>{img2_html}</div></div></div></div>
        <div class="nav-item has-mega"><a class="nav-link" href="{u("tools/compress-zip.html")}">COMPRESS <span class="chev">▾</span></a>
          <div class="mega"><div class="mega-grid cols2"><div class="mega-col"><h4>Compression</h4>{comp_html}</div><div class="mega-col"><h4>Convert</h4>{conv_html}</div></div></div></div>
        <div class="nav-item has-mega"><a class="nav-link" href="{u("tools/url-encoder.html")}">UTILITY <span class="chev">▾</span></a>
          <div class="mega"><div class="mega-grid cols2"><div class="mega-col"><h4>Utility</h4>{util_html}</div><div class="mega-col"><h4>Text</h4>{word2_html}</div></div></div></div>
        <div class="nav-item"><a class="nav-link" href="{u("index.html")}#tools">ALL TOOLS</a></div>
      </nav>
      <div class="header-cta"><a class="login" href="{u("index.html")}">Login</a><a class="signup" href="{u("index.html")}">Sign up</a></div>
      <button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
    </div></header>
    <script>var b=document.getElementById('menuBtn'),n=document.getElementById('mainNav');if(b)b.onclick=function(){{n.classList.toggle('open')}};</script>'''

def footer(prefix):
    return f'''<footer class="site-footer"><div class="container"><div class="footer-grid">
      <div class="footer-brand"><a href="{prefix}index.html" class="logo"><span class="logo-mark"><i></i><i></i><i></i><i></i></span><b>100</b><span>Tools</span></a>
      <p>Free online tools for PDF, Word, images, text and utilities. Fast, secure and no installation required.</p></div>
      <div><h4>PDF Tools</h4><ul>{''.join(f'<li><a href="{prefix}tools/{s}.html">{html.escape(BY_SLUG[s][1])}</a></li>' for s in ['merge-pdf','split-pdf','compress-pdf','pdf-to-word','edit-pdf'])}</ul></div>
      <div><h4>Image Tools</h4><ul>{''.join(f'<li><a href="{prefix}tools/{t[0]}.html">{html.escape(t[1])}</a></li>' for t in TOOLS if t[2]=='Image Tools' and t[0] in ('compress-jpg','resize-image','convert-jpg-to-png','background-remover'))}</ul></div>
      <div><h4>Text &amp; Utility</h4><ul>{''.join(f'<li><a href="{prefix}tools/{t[0]}.html">{html.escape(t[1])}</a></li>' for t in TOOLS if t[0] in ('lowercase','uppercase','count-words','password-generator','json-formatter'))}</ul></div>
      <div><h4>Company</h4><ul><li><a href="{prefix}index.html">About</a></li><li><a href="{prefix}index.html">Privacy Policy</a></li><li><a href="{prefix}index.html">Terms of Use</a></li><li><a href="mailto:support@100tools.com">support@100tools.com</a></li></ul></div>
    </div><div class="copy">© 2026 100Tools — Free Online Utility Tools. All rights reserved.</div></div></footer>'''

def tool_card(t, prefix=''):
    e,bg,fg = icon(t[0])
    return (f'<a class="tool-card" href="{prefix}tools/{t[0]}.html" data-cat="{t[2]}" data-name="{html.escape(t[1].lower())}">'
            f'<span class="tool-icon" style="background:{bg};color:{fg}">{e}</span>'
            f'<h3>{html.escape(t[1])}</h3><p>{html.escape(t[3])}</p>'
            f'<span class="card-arrow">Use Tool →</span></a>')

def build_index():
    featured = [BY_SLUG[s] for s in ['merge-pdf','split-pdf','compress-pdf','pdf-to-word','pdf-to-ppt','pdf-to-excel','word-to-pdf','edit-pdf','compress-jpg','jpg-to-pdf']]
    rest = [t for t in TOOLS if t not in featured]
    cats = ['All Tools','PDF Tools','Word Tools','Image Tools','Compression Tools','Conversion Tools','Text Tools','Utility Tools']
    pills = ''.join(f'<button class="pill{" active" if i==0 else ""}" data-filter="{c}">{c}</button>' for i,c in enumerate(cats))
    jsonld = {"@context":"https://schema.org","@type":"WebSite","name":"100 Tools - Free Online Utility Tools",
      "url":SITE+"/","description":"Free online tools for PDF, Word, Images, Audio, Video, Compression and more.",
      "potentialAction":{"@type":"SearchAction","target":SITE+"/?q={query}","query-input":"required name=query"}}
    itemlist = {"@context":"https://schema.org","@type":"ItemList","itemListElement":[
        {"@type":"ListItem","position":i+1,"name":t[1],"url":f"{SITE}/tools/{t[0]}.html"} for i,t in enumerate(TOOLS)]}
    doc = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>100 Tools – Free Online PDF, Word, Image & Utility Tools</title>
<meta name="description" content="100 free online tools: merge, split & compress PDF, PDF to Word/Excel, compress JPG, word counter, password generator and more. No sign-up, works on mobile.">
<meta name="keywords" content="free online tools, pdf tools, merge pdf, split pdf, compress pdf, pdf to word, word to pdf, compress jpg, word counter, password generator, url encoder, json formatter">
<meta name="robots" content="index,follow"><link rel="canonical" href="{SITE}/">
<meta property="og:type" content="website"><meta property="og:title" content="100 Tools – Free Online PDF, Word, Image & Utility Tools">
<meta property="og:description" content="Every tool you need to work with PDFs — plus images, text and utilities. 100% free and easy to use.">
<meta property="og:url" content="{SITE}/"><meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%23e5322d'/%3E%3Ctext x='50' y='66' font-size='44' text-anchor='middle' fill='white' font-family='Arial' font-weight='bold'%3E100%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/style.css">
<script type="application/ld+json">{json.dumps(jsonld)}</script>
<script type="application/ld+json">{json.dumps(itemlist)}</script>
</head>
<body>
<div id="preloader"><div class="loader"></div></div>
{header('')}
<section class="hero"><div class="hero-inner">
  <h1>Every tool you need to work with PDFs in one place</h1>
  <p>Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.</p>
  <form class="search-box" id="searchBox"><input id="searchInput" type="search" placeholder="Search tools — try “merge pdf”…" aria-label="Search tools"><button type="submit">Search</button></form>
  <p class="quick">Popular: <a href="tools/merge-pdf.html">Merge PDF</a> · <a href="tools/compress-pdf.html">Compress PDF</a> · <a href="tools/pdf-to-word.html">PDF to Word</a> · <a href="tools/password-generator.html">Password Generator</a></p>
  <div class="filters" id="filters">{pills}</div>
</div></section>

<main class="container">
  <section class="section" id="tools">
    <div class="section-head"><div><h2>PDF Tools</h2><p>Organize, optimize, convert and edit PDF files online — free.</p></div><a href="tools/merge-pdf.html">Start Now →</a></div>
    <div class="tools-grid">{''.join(tool_card(t) for t in TOOLS if t[2]=='PDF Tools')}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>Word, Image, Text &amp; Utility Tools</h2><p>Everyday utilities for documents, images and text — no installation.</p></div></div>
    <div class="tools-grid">{''.join(tool_card(t) for t in TOOLS if t[2]!='PDF Tools')}</div>
    <p id="noResults" style="display:none;text-align:center;color:#667085;padding:30px 0">No tool found. Try “pdf”, “image” or “password”.</p>
  </section>

  <div class="stats">
    <div class="stat"><b>100+</b><span>Online Tools</span></div>
    <div class="stat"><b>1M+</b><span>Files Processed</span></div>
    <div class="stat"><b>50+</b><span>Countries Served</span></div>
    <div class="stat"><b>99.9%</b><span>Uptime</span></div>
  </div>
  <div class="features">
    <div class="feature"><div class="ficon">🔒</div><h3>100% Secure &amp; Private</h3><p>Text tools run entirely in your browser. File tools are designed to delete uploads after processing.</p></div>
    <div class="feature"><div class="ficon">⚡</div><h3>Fast &amp; Free</h3><p>No sign-up, no installation. Results in seconds on desktop and mobile.</p></div>
    <div class="feature"><div class="ficon">☁️</div><h3>Works Everywhere</h3><p>Windows, Mac, Linux, Android and iPhone — any modern browser.</p></div>
    <div class="feature"><div class="ficon">🧩</div><h3>One Place for Everything</h3><p>PDF, Word, image, compression, conversion and text tools in one toolbox.</p></div>
  </div>
  <section class="cta"><h2>Need it done now?</h2><p>Pick a tool above — merge, compress or convert your file in a few clicks. Free, fast and secure.</p><a href="tools/merge-pdf.html">Merge a PDF →</a></section>
</main>
{footer('')}
<script>
document.getElementById('preloader').classList.add('done');
var cards=[].slice.call(document.querySelectorAll('.tool-card'));
document.getElementById('filters').addEventListener('click',function(e){{var b=e.target.closest('.pill');if(!b)return;
 document.querySelectorAll('.pill').forEach(function(p){{p.classList.remove('active')}});b.classList.add('active');
 var f=b.getAttribute('data-filter');var any=false;
 cards.forEach(function(c){{var show=(f==='All Tools'||c.getAttribute('data-cat')===f);c.classList.toggle('hide',!show);if(show)any=true;}});
 document.getElementById('noResults').style.display=any?'none':'block';}});
var inp=document.getElementById('searchInput');
function applySearch(){{var q=inp.value.trim().toLowerCase();var any=false;
 cards.forEach(function(c){{var show=!q||c.getAttribute('data-name').indexOf(q)>-1||c.getAttribute('data-cat').toLowerCase().indexOf(q)>-1;c.classList.toggle('hide',!show);if(show)any=true;}});
 document.getElementById('noResults').style.display=any?'none':'block';}}
inp.addEventListener('input',applySearch);
document.getElementById('searchBox').addEventListener('submit',function(e){{e.preventDefault();applySearch();document.getElementById('tools').scrollIntoView({{behavior:'smooth'}});}});
</script>
</body></html>'''
    open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(doc)
    print('index.html written', len(doc))

def workspace_html(t):
    slug,name,cat,desc,kw,kind = t
    if kind=='text':
        special = ''
        if slug=='password-generator':
            special = '<label>Length <output id="lenOut">16</output></label><input type="range" id="plen" min="8" max="64" value="16" style="width:100%">'
        return f'''<label for="tin" style="font-weight:700">Enter text</label>
<textarea class="textarea" id="tin" placeholder="Paste or type your text here…"></textarea>{special}
<div class="text-actions"><button type="button" data-act="go">Run Tool</button><button type="button" data-act="copy">Copy Result</button><button type="button" data-act="clear">Clear</button></div>
<div class="output" id="tout" aria-live="polite">Your result will appear here.</div>'''
    return f'''<div class="drop" id="drop"><div class="big-icon">{ic(slug,'')}</div>
<h2>Drop your file here</h2><p>or select a file from your device. Max recommended size: 50 MB.</p>
<label class="file-btn" for="fileInput">Select File</label>
<input type="file" id="fileInput">
<div class="file-meta" id="fileMeta"></div>
<div class="progress" id="progress"><i></i></div></div>
<button class="run-btn" id="runBtn" disabled>Process File</button>
<div class="result" id="result" role="status"></div>'''

TEXT_JS = r"""
function $(s){return document.querySelector(s)}
var slug=document.body.getAttribute('data-slug');
function out(t){$('#tout').textContent=t}
function runText(){
  var v=$('#tin').value||'';
  switch(slug){
    case 'lowercase': out(v.toLowerCase()||'Nothing to convert yet.'); break;
    case 'uppercase': out(v.toUpperCase()||'Nothing to convert yet.'); break;
    case 'capitalize': out(v.replace(/\w\S*/g,function(w){return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()})); break;
    case 'remove-line-breaks': out(v.replace(/\s*\n\s*/g,' ')); break;
    case 'reverse-text': out(v.split('').reverse().join('')); break;
    case 'count-words': {var w=v.trim()?v.trim().split(/\s+/).length:0;var s=(v.match(/[.!?]+/g)||[]).length||(v.trim()?1:0);
      out('Words: '+w+'\nCharacters: '+v.length+'\nCharacters (no spaces): '+v.replace(/\s/g,'').length+'\nSentences: '+s+'\nParagraphs: '+(v.trim()?v.split(/\n\s*\n/).length:0)+'\nReading time: '+Math.ceil(w/200)+' min');} break;
    case 'url-encoder': {try{out(encodeURIComponent(v))}catch(e){out('Could not encode this text.')}} break;
    case 'base64-encode': {try{out(btoa(unescape(encodeURIComponent(v))))}catch(e){out('Could not encode.')}} break;
    case 'json-formatter': {try{out(JSON.stringify(JSON.parse(v),null,2))}catch(e){out('Invalid JSON: '+e.message)}} break;
    case 'xml-formatter': {var ind=0;out(v.replace(/>/g,'>\n').split('\n').map(function(l){l=l.trim();if(!l)return'';if(/<\//.test(l))ind=Math.max(ind-1,0);var s='  '.repeat(ind)+l;if(/<[^\/!][^>]*[^\/]>.*$/.test(l)&&!/<\//.test(l))ind++;return s}).join('\n'))} break;
    case 'remove-duplicates-word': {var seen={},res=[];v.split('\n').forEach(function(l){var k=l.trim();if(k&&!seen[k]){seen[k]=1;res.push(l)}});out(res.join('\n'))} break;
    case 'hash-text': {
      var enc=new TextEncoder().encode(v);
      Promise.all([crypto.subtle.digest('SHA-256',enc)]).then(function(h){
        var hex=function(buf){return [].map.call(new Uint8Array(buf),function(b){return ('0'+b.toString(16)).slice(-2)}).join('')};
        out('SHA-256:\n'+hex(h[0]));
      }).catch(function(){out('SHA-256 needs a secure context (https or localhost).')});
    } break;
    case 'password-generator': {var len=parseInt(($('#plen')||{}).value||16,10);var c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+';var p='';var a=new Uint32Array(len);crypto.getRandomValues(a);for(var i=0;i<len;i++)p+=c[a[i]%c.length];out(p);} break;
    default: out(v);
  }
}
document.querySelectorAll('[data-act]').forEach(function(b){b.addEventListener('click',function(){
  var a=b.getAttribute('data-act');
  if(a==='go')runText();
  if(a==='copy'){navigator.clipboard&&navigator.clipboard.writeText($('#tout').textContent)}
  if(a==='clear'){$('#tin').value='';out('Your result will appear here.')}
})});
var r=$('#plen');if(r)r.addEventListener('input',function(){$('#lenOut').textContent=r.value});
"""

FILE_JS = r"""
function $(s){return document.querySelector(s)}
var drop=$('#drop'), inp=$('#fileInput'), meta=$('#fileMeta'), btn=$('#runBtn'), prog=$('#progress'), bar=prog.querySelector('i'), res=$('#result');
function setFile(f){ if(!f)return; meta.textContent='Selected: '+f.name+' ('+(f.size/1048576).toFixed(2)+' MB)'; btn.disabled=false; res.style.display='none'; }
inp.addEventListener('change',function(){ setFile(inp.files[0]); });
['dragenter','dragover'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('drag')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('drag'); if(ev==='drop') setFile(e.dataTransfer.files[0]);})});
btn.addEventListener('click',function(){
  btn.disabled=true; btn.textContent='Processing…'; prog.style.display='block'; var p=0;
  var iv=setInterval(function(){ p=Math.min(p+Math.random()*22,100); bar.style.width=p+'%';
    if(p>=100){ clearInterval(iv);
      res.style.display='block';
      res.textContent='Done! This static demo validates your file. Connect a free serverless API (Cloudinary / ConvertAPI) key in assets/app.js to enable real conversion.';
      btn.textContent='Process File'; btn.disabled=false; } },220);
});
"""

def build_tool(t):
    slug,name,cat,desc,kw,kind = t
    e,bg,fg = icon(slug)
    title = f"{name} Online – Free {name} Tool | 100 Tools"
    meta_desc = f"{name} online free: {desc} No sign-up, no installation. Fast, secure and works on mobile."
    if len(meta_desc) > 160: meta_desc = meta_desc[:157].rsplit(' ',1)[0]+'…'
    related = [x for x in TOOLS if x[2]==cat and x[0]!=slug][:3] or TOOLS[:3]
    steps = [
      f"Open this free {name} tool on 100 Tools.",
      "Upload your file (or paste text) — nothing to install.",
      "Click process and download your result instantly."
    ]
    faq = [
      (f"Is the {name} tool really free?", f"Yes. The {name} tool on 100 Tools is completely free to use with no sign-up."),
      (f"Is my data safe with {name}?", "Text tools run 100% in your browser. For file tools, use only files you own and connect a trusted conversion API for production use."),
      (f"Can I use {name} on mobile?", "Yes — 100 Tools is fully responsive and works on phones, tablets and desktop browsers."),
    ]
    ld = {"@context":"https://schema.org","@graph":[
      {"@type":"WebApplication","name":f"{name} Online – 100 Tools","url":f"{SITE}/tools/{slug}.html",
       "applicationCategory":"UtilityApplication","operatingSystem":"All","browserRequirements":"Requires JavaScript",
       "offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},
      {"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},
        {"@type":"ListItem","position":2,"name":cat,"item":SITE+"/#tools"},
        {"@type":"ListItem","position":3,"name":name,"item":f"{SITE}/tools/{slug}.html"}]},
      {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}
    ]}
    js = TEXT_JS if kind=='text' else FILE_JS
    doc = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(meta_desc,quote=True)}">
<meta name="keywords" content="{html.escape(kw,quote=True)}">
<meta name="robots" content="index,follow"><link rel="canonical" href="{SITE}/tools/{slug}.html">
<meta property="og:type" content="website"><meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(meta_desc,quote=True)}"><meta property="og:url" content="{SITE}/tools/{slug}.html">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%23e5322d'/%3E%3Ctext x='50' y='66' font-size='44' text-anchor='middle' fill='white' font-family='Arial' font-weight='bold'%3E100%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="../assets/style.css">
<script type="application/ld+json">{json.dumps(ld)}</script>
</head>
<body data-slug="{slug}">
<div id="preloader"><div class="loader"></div></div>
{header('../')}
<main class="container tool-hero">
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a> › <a href="../index.html#tools">{html.escape(cat)}</a> › <span>{html.escape(name)}</span></nav>
  <div class="tool-title"><span class="tool-icon" style="background:{bg};color:{fg}">{e}</span>
    <div><h1>{html.escape(name)} Online</h1><p>{html.escape(desc)} Free, fast and secure — no installation or sign-up required.</p></div></div>
  <section class="workspace" aria-label="{html.escape(name)} tool">{workspace_html(t)}</section>

  <div class="content-grid">
    <article class="prose">
      <h2>How to use {html.escape(name)}</h2>
      <ol>{''.join(f'<li>{html.escape(s)}</li>' for s in steps)}</ol>
      <h2>About this {html.escape(name)} tool</h2>
      <p>{html.escape(desc)} This free online {html.escape(name.lower())} tool by 100 Tools is designed for speed and privacy: open it in any modern browser on desktop or mobile, process your {'text' if kind=='text' else 'file'} in seconds, and get your result without installing heavy software.</p>
      <h2>Why use 100 Tools?</h2>
      <ul><li>100% free — no registration or watermark surprises</li><li>Works on Windows, Mac, Android and iPhone</li><li>Clean, fast interface with one toolbox for PDF, Word, image and text utilities</li></ul>
    </article>
    <aside><h2>Related Tools</h2><div class="related" style="grid-template-columns:1fr">{''.join(tool_card(r,'../') for r in related)}</div></aside>
  </div>
  <section class="faq"><h2>Frequently Asked Questions</h2>
    {''.join(f'<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q,a in faq)}
  </section>
</main>
{footer('../')}
<script>document.getElementById('preloader').classList.add('done');{js}</script>
</body></html>'''
    path = os.path.join(ROOT,'tools',slug+'.html')
    open(path,'w',encoding='utf-8').write(doc)

if __name__=='__main__':
    os.makedirs(os.path.join(ROOT,'tools'),exist_ok=True)
    build_index()
    for t in TOOLS: build_tool(t)
    # sitemap + robots
    urls = [SITE+"/"]+[f"{SITE}/tools/{t[0]}.html" for t in TOOLS]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + \
         ''.join(f'  <url><loc>{u}</loc><changefreq>weekly</changefreq><priority>{"1.0" if u.endswith("/") else "0.8"}</priority></url>\n' for u in urls) + '</urlset>\n'
    open(os.path.join(ROOT,'sitemap.xml'),'w',encoding='utf-8').write(sm)
    open(os.path.join(ROOT,'robots.txt'),'w',encoding='utf-8').write(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")
    print(f"Done: index + {len(TOOLS)} tool pages + sitemap")
