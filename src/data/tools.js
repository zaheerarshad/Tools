import { FileText, Image, Package, RefreshCw, Type, Settings, Volume2, Video, Scissors, Wand, Filter, RotateCcw, Grid, FileUp, Share2, Clock, Hash, Database, Globe, Shield, CheckCircle, Edit } from 'lucide-react';

export const TOOL_CATEGORIES = [
  {
    id: 'pdf',
    name: 'PDF Tools',
    icon: FileText,
    description: 'Work with PDF files',
    tools: [
      {
        id: 'compress-pdf',
        name: 'Compress PDF',
        shortName: 'Compress PDF',
        description: 'Reduce PDF file size significantly without losing quality',
        seo: {
          title: 'Compress PDF Online - Reduce PDF File Size Free',
          keywords: 'compress pdf, reduce pdf size, pdf compressor, shrink pdf, online pdf compressor, free pdf compress'
        },
        icon: Reduce,
        api: 'compress'
      },
      {
        id: 'merge-pdf',
        name: 'Merge PDF',
        shortName: 'Merge PDFs',
        description: 'Combine multiple PDF files into one document',
        seo: {
          title: 'Merge PDF Online - Combine Multiple PDFs Free',
          keywords: 'merge pdf, combine pdf, join pdf files, pdf merger, concatenate pdf, free pdf merge'
        },
        icon: Share2,
        api: 'merge'
      },
      {
        id: 'split-pdf',
        name: 'Split PDF',
        shortName: 'Split PDF',
        description: 'Split large PDF files into smaller documents',
        seo: {
          title: 'Split PDF Online - Separate PDF Pages Free',
          keywords: 'split pdf, pdf splitter, extract pdf pages, divide pdf, separate pdf, free pdf split'
        },
        icon: Scissors,
        api: 'split'
      },
      {
        id: 'decrypt-pdf',
        name: 'Decrypt PDF',
        shortName: 'Unlock PDF',
        description: 'Remove password protection from password-protected PDFs',
        seo: {
          title: 'Decrypt PDF Online - Unlock Password Protected PDF Free',
          keywords: 'decrypt pdf, unlock pdf, password protected pdf, crack pdf password, remove pdf password, free pdf unlock'
        },
        icon: Shield,
        api: 'decrypt'
      },
      {
        id: 'rotate-pdf',
        name: 'Rotate PDF',
        shortName: 'Rotate PDF',
        description: 'Rotate PDF pages by 90, 180 or 270 degrees',
        seo: {
          title: 'Rotate PDF Online - Turn PDF Pages Free',
          keywords: 'rotate pdf, turn pdf pages, pdf rotator, change pdf orientation, rotate pdf 90 degrees, free pdf rotate'
        },
        icon: RotateCcw,
        api: 'rotate'
      },
      {
        id: 'rearrange-pdf',
        name: 'Rearrange PDF',
        shortName: 'Reorder PDF',
        description: 'Reorder PDF pages to your desired order',
        seo: {
          title: 'Rearrange PDF Online - Reorder PDF Pages Free',
          keywords: 'rearrange pdf, reorder pdf pages, change pdf order, shuffle pdf pages, pdf page reorder, free pdf rearrange'
        },
        icon: Grid,
        api: 'rearrange'
      },
      {
        id: 'edit-pdf',
        name: 'Edit PDF',
        shortName: 'Edit PDF',
        description: 'Edit text and images in PDF files',
        seo: {
          title: 'Edit PDF Online - Modify PDF Text and Images Free',
          keywords: 'edit pdf, modify pdf, change pdf text, edit pdf content, pdf editor online, free pdf edit'
        },
        icon: Edit,
        api: 'edit'
      },
      {
        id: 'convert-pdf-to-word',
        name: 'Convert PDF to Word',
        shortName: 'PDF to Word',
        description: 'Convert PDF to editable Word document',
        seo: {
          title: 'Convert PDF to Word Online - Free PDF to DOCX',
          keywords: 'pdf to word, convert pdf to word, pdf to docx, pdf to word converter, free pdf to word, editable pdf'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'convert-pdf-to-excel',
        name: 'Convert PDF to Excel',
        shortName: 'PDF to Excel',
        description: 'Convert PDF tables to Excel spreadsheets',
        seo: {
          title: 'Convert PDF to Excel Online - Free PDF to XLSX',
          keywords: 'pdf to excel, convert pdf to excel, pdf to xlsx, extract pdf table, pdf table to excel, csv export'
        },
        icon: Database,
        api: 'convert'
      },
      {
        id: 'convert-pdf-to-ppt',
        name: 'Convert PDF to PPT',
        shortName: 'PDF to PPT',
        description: 'Convert PDF to PowerPoint presentation',
        seo: {
          title: 'Convert PDF to PPT Online - Free PDF to PowerPoint',
          keywords: 'pdf to ppt, convert pdf to powerpoint, pdf to pptx, create ppt from pdf, pdf to presentation, slide deck'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'pdf-to-jpg',
        name: 'PDF to JPG',
        shortName: 'PDF to JPG',
        description: 'Convert PDF pages to high-quality JPEG images',
        seo: {
          title: 'Convert PDF to JPG Online - PDF Pages to Images',
          keywords: 'pdf to jpg, convert pdf to image, pdf to jpeg, extract pdf pages to image, pdf page to jpg, image from pdf'
        },
        icon: Image,
        api: 'convert'
      },
      {
        id: 'jpg-to-pdf',
        name: 'JPG to PDF',
        shortName: 'JPG to PDF',
        description: 'Combine multiple images into a single PDF file',
        seo: {
          title: 'Convert JPG to PDF Online - Images to PDF Free',
          keywords: 'jpg to pdf, image to pdf, jpeg to pdf, convert image to pdf, combine images to pdf, free image to pdf'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'pdf-to-txt',
        name: 'PDF to Text',
        shortName: 'PDF to Text',
        description: 'Extract text content from PDF files',
        seo: {
          title: 'Convert PDF to Text Online - Extract Text Free',
          keywords: 'pdf to text, extract text from pdf, pdf text extractor, pdf to txt, copy pdf text, text extraction'
        },
        icon: FileText,
        api: 'extract'
      },
      {
        id: 'detect-pdf',
        name: 'Detect PDF',
        shortName: 'Detect PDF',
        description: 'Check if files are valid PDF format',
        seo: {
          title: 'Detect PDF Online - Check PDF File Format Free',
          keywords: 'detect pdf, check pdf file, pdf validation, is pdf, verify pdf file, pdf checker'
        },
        icon: CheckCircle,
        api: 'detect'
      },
      {
        id: 'repair-pdf',
        name: 'Repair PDF',
        shortName: 'Repair PDF',
        description: 'Fix corrupted or damaged PDF files',
        seo: {
          title: 'Repair PDF Online - Fix Corrupted PDF Free',
          keywords: 'repair pdf, fix corrupted pdf, damaged pdf recovery, restore pdf file, pdf repair tool, broken pdf'
        },
        icon: Shield,
        api: 'repair'
      }
    ]
  },
  {
    id: 'word',
    name: 'Word Tools',
    icon: FileText,
    description: 'Work with Word documents',
    tools: [
      {
        id: 'word-to-pdf',
        name: 'Word to PDF',
        shortName: 'Word to PDF',
        description: 'Convert Word documents to PDF format',
        seo: {
          title: 'Convert Word to PDF Online - DOC to PDF Free',
          keywords: 'word to pdf, convert word to pdf, doc to pdf, ms word to pdf, free word to pdf converter'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'pdf-to-word',
        name: 'PDF to Word',
        shortName: 'PDF to Word',
        description: 'Convert PDF to editable Word document',
        seo: {
          title: 'Convert PDF to Word Online - Free PDF to DOCX',
          keywords: 'pdf to word, convert pdf to word, pdf to docx, editable pdf to word, word converter'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'docx-to-pdf',
        name: 'DOCX to PDF',
        shortName: 'DOCX to PDF',
        description: 'Convert DOCX to PDF while preserving formatting',
        seo: {
          title: 'Convert DOCX to PDF Online - Word to PDF Free',
          keywords: 'docx to pdf, convert docx to pdf, word to pdf converter, office document to pdf'
        },
        icon: FileUp,
        api: 'convert'
      },
      {
        id: 'word-to-jpg',
        name: 'Word to JPG',
        shortName: 'Word to Image',
        description: 'Convert Word pages to JPG images',
        seo: {
          title: 'Convert Word to JPG Online - DOC to Image Free',
          keywords: 'word to jpg, convert word to image, doc to jpeg, word page to image, export word as image'
        },
        icon: Image,
        api: 'convert'
      },
      {
        id: 'remove-duplicates-word',
        name: 'Remove Duplicates Word',
        shortName: 'Remove Duplicates',
        description: 'Remove duplicate paragraphs and lines from Word documents',
        seo: {
          title: 'Remove Duplicate Lines from Word Online - Free Tool',
          keywords: 'remove duplicates word, find duplicate lines, clean word document, remove repeated text, word duplicate remover'
        },
        icon: Filter,
        api: 'cleanup'
      }
    ]
  },
  {
    id: 'image',
    name: 'Image Tools',
    icon: Image,
    description: 'Edit and convert images',
    tools: [
      {
        id: 'compress-jpg',
        name: 'Compress JPG',
        shortName: 'Compress JPG',
        description: 'Reduce JPG file size without quality loss',
        seo: {
          title: 'Compress JPG Online - Reduce Image Size Free',
          keywords: 'compress jpg, reduce jpg size, image compressor, shrink jpeg, online jpg compressor'
        },
        icon: Reduce,
        api: 'compress'
      },
      {
        id: 'compress-png',
        name: 'Compress PNG',
        shortName: 'Compress PNG',
        description: 'Optimize PNG files for web use',
        seo: {
          title: 'Compress PNG Online - Reduce PNG File Size Free',
          keywords: 'compress png, optimize png, reduce png size, png compressor, png to web'
        },
        icon: Filter,
        api: 'compress'
      },
      {
        id: 'resize-image',
        name: 'Resize Image',
        shortName: 'Resize Image',
        description: 'Change image dimensions and aspect ratio',
        seo: {
          title: 'Resize Image Online - Change Dimensions Free',
          keywords: 'resize image, change image size, scale image, adjust image dimensions, image resizer'
        },
        icon: Settings,
        api: 'resize'
      },
      {
        id: 'crop-image',
        name: 'Crop Image',
        shortName: 'Crop Image',
        description: 'Crop images to desired dimensions',
        seo: {
          title: 'Crop Image Online - Cut Image Free',
          keywords: 'crop image, cut image, trim image, frame image, image cropping tool'
        },
        icon: Scissors,
        api: 'crop'
      },
      {
        id: 'convert-jpg-to-png',
        name: 'Convert JPG to PNG',
        shortName: 'JPG to PNG',
        description: 'Convert JPG images to PNG format',
        seo: {
          title: 'Convert JPG to PNG Online - Image Format Change Free',
          keywords: 'jpg to png, convert jpg to png, jpeg to png, image format converter, transparent background'
        },
        icon: RefreshCw,
        api: 'convert'
      },
      {
        id: 'convert-png-to-jpg',
        name: 'Convert PNG to JPG',
        shortName: 'PNG to JPG',
        description: 'Convert PNG images to JPG format',
        seo: {
          title: 'Convert PNG to JPG Online - Image Format Change Free',
          keywords: 'png to jpg, convert png to jpg, png to jpeg, image to jpg, lossless to lossy'
        },
        icon: RefreshCw,
        api: 'convert'
      },
      {
        id: 'background-remover',
        name: 'Background Remover',
        shortName: 'Remove Background',
        description: 'Remove background from images automatically',
        seo: {
          title: 'Remove Background from Image Online - Free AI Tool',
          keywords: 'remove background, background remover, cutout image, transparent background, ai background removal'
        },
        icon: Wand,
        api: 'background'
      },
      {
        id: 'add-text-watermark',
        name: 'Add Watermark',
        shortName: 'Add Watermark',
        description: 'Add text watermark to protect images',
        seo: {
          title: 'Add Watermark to Image Online - Text Watermarker Free',
          keywords: 'add watermark, text watermark, image watermark, protect image, copyright image'
        },
        icon: Share2,
        api: 'watermark'
      },
      {
        id: 'convert-to-grayscale',
        name: 'Grayscale',
        shortName: 'Make Grayscale',
        description: 'Convert color images to black and white',
        seo: {
          title: 'Convert Image to Grayscale Online - Black White Free',
          keywords: 'grayscale, black and white image, convert to monochrome, image to black white, color to gray'
        },
        icon: Filter,
        api: 'grayscale'
      }
    ]
  },
  {
    id: 'compress',
    name: 'Compression Tools',
    icon: Package,
    description: 'Compress files and archives',
    tools: [
      {
        id: 'compress-zip',
        name: 'Compress to ZIP',
        shortName: 'Create ZIP',
        description: 'Compress files and folders into ZIP archive',
        seo: {
          title: 'Compress to ZIP Online - Create Archive Free',
          keywords: 'compress zip, create zip file, zip archive, online zip compressor, compress folder to zip'
        },
        icon: Package,
        api: 'compress'
      },
      {
        id: 'compress-rar',
        name: 'Compress to RAR',
        shortName: 'Create RAR',
        description: 'Compress files into RAR archive format',
        seo: {
          title: 'Compress to RAR Online - Create RAR Archive Free',
          keywords: 'compress rar, create rar, rar archive, winrar alternative, compress to rar'
        },
        icon: Package,
        api: 'compress'
      },
      {
        id: 'compress-7z',
        name: 'Compress to 7z',
        shortName: 'Create 7z',
        description: 'Compress files using 7z format for maximum compression',
        seo: {
          title: 'Compress to 7z Online - Create 7-Zip Archive Free',
          keywords: 'compress 7z, create 7z, 7zip archive, maximum compression, 7z compressor online'
        },
        icon: Package,
        api: 'compress'
      },
      {
        id: 'compress-tar',
        name: 'Compress to TAR',
        shortName: 'Create TAR',
        description: 'Create TAR archives for Unix/Linux systems',
        seo: {
          title: 'Compress to TAR Online - Create Archive Free',
          keywords: 'compress tar, create tar, tar archive, unix archive, tar.gz file'
        },
        icon: Package,
        api: 'compress'
      },
      {
        id: 'compress-gz',
        name: 'Compress to GZ',
        shortName: 'Create GZ',
        description: 'Compress files using Gzip format',
        seo: {
          title: 'Compress to GZ Online - Gzip Archive Free',
          keywords: 'compress gz, create gz, gzip file, compress with gzip, gz archive'
        },
        icon: Package,
        api: 'compress'
      }
    ]
  },
  {
    id: 'convert',
    name: 'Conversion Tools',
    icon: RefreshCw,
    description: 'Convert between file formats',
    tools: [
      {
        id: 'jpg-to-webp',
        name: 'Convert JPG to WebP',
        shortName: 'JPG to WebP',
        description: 'Convert JPG to modern WebP format',
        seo: {
          title: 'Convert JPG to WebP Online - Image Format Change Free',
          keywords: 'jpg to webp, convert jpg to webp, webp converter, modern image format, lossless compression'
        },
        icon: RefreshCw,
        api: 'convert'
      },
      {
        id: 'webp-to-jpg',
        name: 'Convert WebP to JPG',
        shortName: 'WebP to JPG',
        description: 'Convert WebP images to JPG format',
        seo: {
          title: 'Convert WebP to JPG Online - Image Format Change Free',
          keywords: 'webp to jpg, convert webp to jpg, jpg from webp, modern to legacy'
        },
        icon: RefreshCw,
        api: 'convert'
      },
      {
        id: 'mp4-to-mp3',
        name: 'Convert MP4 to MP3',
        shortName: 'MP4 to MP3',
        description: 'Extract audio from video files',
        seo: {
          title: 'Convert MP4 to MP3 Online - Extract Audio Free',
          keywords: 'mp4 to mp3, extract audio, video to audio, convert video to mp3, audio from video'
        },
        icon: Volume2,
        api: 'convert'
      },
      {
        id: 'mp3-to-wav',
        name: 'Convert MP3 to WAV',
        shortName: 'MP3 to WAV',
        description: 'Convert compressed MP3 to lossless WAV format',
        seo: {
          title: 'Convert MP3 to WAV Online - Audio Format Free',
          keywords: 'mp3 to wav, convert mp3 to wav, lossless audio, wav converter, uncompressed audio'
        },
        icon: Volume2,
        api: 'convert'
      },
      {
        id: 'wav-to-mp3',
        name: 'Convert WAV to MP3',
        shortName: 'WAV to MP3',
        description: 'Compress WAV to MP3 for smaller file sizes',
        seo: {
          title: 'Convert WAV to MP3 Online - Audio Compression Free',
          keywords: 'wav to mp3, convert wav to mp3, compress audio, mp3 from wav, audio compression'
        },
        icon: Volume2,
        api: 'convert'
      }
    ]
  },
  {
    id: 'text',
    name: 'Text Tools',
    icon: Type,
    description: 'Work with text content',
    tools: [
      {
        id: 'lowercase',
        name: 'Convert to Lowercase',
        shortName: 'Lowercase',
        description: 'Convert text to lowercase letters',
        seo: {
          title: 'Convert Text to Lowercase Online - Free Tool',
          keywords: 'lowercase, convert to lowercase, text to lower case, uppercase to lowercase, text converter'
        },
        icon: Type,
        api: 'transform'
      },
      {
        id: 'uppercase',
        name: 'Convert to Uppercase',
        shortName: 'Uppercase',
        description: 'Convert text to uppercase letters',
        seo: {
          title: 'Convert Text to Uppercase Online - Free Tool',
          keywords: 'uppercase, convert to uppercase, text to upper case, lowercase to uppercase, text converter'
        },
        icon: Type,
        api: 'transform'
      },
      {
        id: 'capitalize',
        name: 'Capitalize',
        shortName: 'Capitalize',
        description: 'Capitalize first letters of words',
        seo: {
          title: 'Capitalize Text Online - Format Text Free',
          keywords: 'capitalize, capitalize text, title case, format text, text formatter'
        },
        icon: Type,
        api: 'transform'
      },
      {
        id: 'count-words',
        name: 'Word Counter',
        shortName: 'Word Counter',
        description: 'Count words, characters, sentences in text',
        seo: {
          title: 'Word Counter Online - Count Words and Characters Free',
          keywords: 'word counter, count characters, text analyzer, word calculator, online word count'
        },
        icon: Clock,
        api: 'analyze'
      },
      {
        id: 'remove-line-breaks',
        name: 'Remove Line Breaks',
        shortName: 'Remove Line Breaks',
        description: 'Remove line breaks from text',
        seo: {
          title: 'Remove Line Breaks from Text Online - Free Tool',
          keywords: 'remove line breaks, delete line breaks, format text, text cleaner, remove newlines'
        },
        icon: Scissors,
        api: 'cleanup'
      },
      {
        id: 'reverse-text',
        name: 'Reverse Text',
        shortName: 'Reverse Text',
        description: 'Reverse the order of characters in text',
        seo: {
          title: 'Reverse Text Online - Flip Characters Free',
          keywords: 'reverse text, flip text, invert text, character reverse, text reverser'
        },
        icon: RefreshCw,
        api: 'transform'
      },
      {
        id: 'hash-text',
        name: 'Hash Generator',
        shortName: 'Hash Generator',
        description: 'Generate MD5, SHA256 hashes of text',
        seo: {
          title: 'Generate Text Hash Online - MD5 SHA256 Free',
          keywords: 'hash generator, md5 hash, sha256, text hashing, generate hash, online hash tool'
        },
        icon: Hash,
        api: 'generate'
      }
    ]
  },
  {
    id: 'utility',
    name: 'Utility Tools',
    icon: Settings,
    description: 'Various useful tools',
    tools: [
      {
        id: 'url-encoder',
        name: 'URL Encoder/Decoder',
        shortName: 'URL Encode',
        description: 'Encode or decode URL strings',
        seo: {
          title: 'URL Encoder Decoder Online - Free Tool',
          keywords: 'url encoder, url decoder, encode url, decode url, percent encoding, url encoding tool'
        },
        icon: Globe,
        api: 'encode'
      },
      {
        id: 'base64-encode',
        name: 'Base64 Encoder/Decoder',
        shortName: 'Base64',
        description: 'Encode text to Base64 or decode Base64 to text',
        seo: {
          title: 'Base64 Encoder Decoder Online - Free Tool',
          keywords: 'base64 encoder, base64 decoder, base64 encode, base64 decode, base64 tool, online base64'
        },
        icon: Database,
        api: 'encode'
      },
      {
        id: 'json-formatter',
        name: 'JSON Formatter',
        shortName: 'JSON Formatter',
        description: 'Format and validate JSON data',
        seo: {
          title: 'Format JSON Online - JSON Validator and Formatter',
          keywords: 'json formatter, format json, json validator, pretty print json, json beautifier'
        },
        icon: Database,
        api: 'format'
      },
      {
        id: 'xml-formatter',
        name: 'XML Formatter',
        shortName: 'XML Formatter',
        description: 'Format and prettify XML data',
        seo: {
          title: 'Format XML Online - XML Formatter and Validator',
          keywords: 'xml formatter, format xml, prettify xml, xml beautifier, online xml tool'
        },
        icon: Database,
        api: 'format'
      },
      {
        id: 'password-generator',
        name: 'Password Generator',
        shortName: 'Password Generator',
        description: 'Generate secure random passwords',
        seo: {
          title: 'Generate Password Online - Secure Random Password Free',
          keywords: 'password generator, random password, secure password, create password, password maker'
        },
        icon: CheckCircle,
        api: 'generate'
      }
    ]
  }
];

export const TOOLS_CONFIG = {
  siteName: '100 Tools - Free Online Utility Tools',
  siteDescription: 'Free online tools for PDF, Word, Images, Audio, Video, Compression and more. No installation required. Fast, reliable and secure.',
  siteKeywords: 'online tools, free tools, pdf tools, word tools, image tools, convert pdf, compress image, merge pdf, split pdf, word to pdf, pdf to word',
  siteUrl: 'https://www.100tools.com',
  supportEmail: 'support@100tools.com'
};

export const TOTAL_TOOLS = TOOL_CATEGORIES.reduce((total, category) => total + category.tools.length, 0);