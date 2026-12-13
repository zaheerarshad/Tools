// Tools data for 100-tools website

const TOOL_CATEGORIES = [
  {
    id: 'pdf',
    name: 'PDF Tools',
    icon: 'file-text',
    description: 'Work with PDF files',
    tools: [
      { id: 'compress-pdf', name: 'Compress PDF', shortName: 'Compress PDF', description: 'Reduce PDF file size significantly without losing quality' },
      { id: 'merge-pdf', name: 'Merge PDF', shortName: 'Merge PDFs', description: 'Combine multiple PDF files into one document' },
      { id: 'split-pdf', name: 'Split PDF', shortName: 'Split PDF', description: 'Split large PDF files into smaller documents' },
      { id: 'decrypt-pdf', name: 'Decrypt PDF', shortName: 'Unlock PDF', description: 'Remove password protection from password-protected PDFs' },
      { id: 'rotate-pdf', name: 'Rotate PDF', shortName: 'Rotate PDF', description: 'Rotate PDF pages by 90, 180 or 270 degrees' },
      { id: 'rearrange-pdf', name: 'Rearrange PDF', shortName: 'Reorder PDF', description: 'Reorder PDF pages to your desired order' },
      { id: 'edit-pdf', name: 'Edit PDF', shortName: 'Edit PDF', description: 'Edit text and images in PDF files' },
      { id: 'convert-pdf-to-word', name: 'Convert PDF to Word', shortName: 'PDF to Word', description: 'Convert PDF to editable Word document' },
      { id: 'convert-pdf-to-excel', name: 'Convert PDF to Excel', shortName: 'PDF to Excel', description: 'Convert PDF tables to Excel spreadsheets' },
      { id: 'convert-pdf-to-ppt', name: 'Convert PDF to PPT', shortName: 'PDF to PPT', description: 'Convert PDF to PowerPoint presentation' },
      { id: 'pdf-to-jpg', name: 'PDF to JPG', shortName: 'PDF to JPG', description: 'Convert PDF pages to high-quality JPEG images' },
      { id: 'jpg-to-pdf', name: 'JPG to PDF', shortName: 'JPG to PDF', description: 'Combine multiple images into a single PDF file' },
      { id: 'pdf-to-txt', name: 'PDF to Text', shortName: 'PDF to Text', description: 'Extract text content from PDF files' },
      { id: 'detect-pdf', name: 'Detect PDF', shortName: 'Detect PDF', description: 'Check if files are valid PDF format' },
      { id: 'repair-pdf', name: 'Repair PDF', shortName: 'Repair PDF', description: 'Fix corrupted or damaged PDF files' }
    ]
  },
  {
    id: 'word',
    name: 'Word Tools',
    icon: 'file-text',
    description: 'Work with Word documents',
    tools: [
      { id: 'word-to-pdf', name: 'Word to PDF', shortName: 'Word to PDF', description: 'Convert Word documents to PDF format' },
      { id: 'pdf-to-word', name: 'PDF to Word', shortName: 'PDF to Word', description: 'Convert PDF to editable Word document' },
      { id: 'docx-to-pdf', name: 'DOCX to PDF', shortName: 'DOCX to PDF', description: 'Convert DOCX to PDF while preserving formatting' },
      { id: 'word-to-jpg', name: 'Word to JPG', shortName: 'Word to Image', description: 'Convert Word pages to JPG images' },
      { id: 'remove-duplicates-word', name: 'Remove Duplicates Word', shortName: 'Remove Duplicates', description: 'Remove duplicate paragraphs and lines from Word documents' }
    ]
  },
  {
    id: 'image',
    name: 'Image Tools',
    icon: 'image',
    description: 'Edit and convert images',
    tools: [
      { id: 'compress-jpg', name: 'Compress JPG', shortName: 'Compress JPG', description: 'Reduce JPG file size without quality loss' },
      { id: 'compress-png', name: 'Compress PNG', shortName: 'Compress PNG', description: 'Optimize PNG files for web use' },
      { id: 'resize-image', name: 'Resize Image', shortName: 'Resize Image', description: 'Change image dimensions and aspect ratio' },
      { id: 'crop-image', name: 'Crop Image', shortName: 'Crop Image', description: 'Crop images to desired dimensions' },
      { id: 'convert-jpg-to-png', name: 'Convert JPG to PNG', shortName: 'JPG to PNG', description: 'Convert JPG images to PNG format' },
      { id: 'convert-png-to-jpg', name: 'Convert PNG to JPG', shortName: 'PNG to JPG', description: 'Convert PNG images to JPG format' },
      { id: 'background-remover', name: 'Background Remover', shortName: 'Remove Background', description: 'Remove background from images automatically' },
      { id: 'add-text-watermark', name: 'Add Watermark', shortName: 'Add Watermark', description: 'Add text watermark to protect images' },
      { id: 'convert-to-grayscale', name: 'Grayscale', shortName: 'Make Grayscale', description: 'Convert color images to black and white' }
    ]
  },
  {
    id: 'compress',
    name: 'Compression Tools',
    icon: 'zip',
    description: 'Compress files and archives',
    tools: [
      { id: 'compress-zip', name: 'Compress to ZIP', shortName: 'Create ZIP', description: 'Compress files and folders into ZIP archive' },
      { id: 'compress-rar', name: 'Compress to RAR', shortName: 'Create RAR', description: 'Compress files into RAR archive format' },
      { id: 'compress-7z', name: 'Compress to 7z', shortName: 'Create 7z', description: 'Compress files using 7z format for maximum compression' },
      { id: 'compress-tar', name: 'Compress to TAR', shortName: 'Create TAR', description: 'Create TAR archives for Unix/Linux systems' },
      { id: 'compress-gz', name: 'Compress to GZ', shortName: 'Create GZ', description: 'Compress files using Gzip format' }
    ]
  },
  {
    id: 'convert',
    name: 'Conversion Tools',
    icon: 'exchange',
    description: 'Convert between file formats',
    tools: [
      { id: 'jpg-to-webp', name: 'Convert JPG to WebP', shortName: 'JPG to WebP', description: 'Convert JPG to modern WebP format' },
      { id: 'webp-to-jpg', name: 'Convert WebP to JPG', shortName: 'WebP to JPG', description: 'Convert WebP images to JPG format' },
      { id: 'mp4-to-mp3', name: 'Convert MP4 to MP3', shortName: 'MP4 to MP3', description: 'Extract audio from video files' },
      { id: 'mp3-to-wav', name: 'Convert MP3 to WAV', shortName: 'MP3 to WAV', description: 'Convert compressed MP3 to lossless WAV format' },
      { id: 'wav-to-mp3', name: 'Convert WAV to MP3', shortName: 'WAV to MP3', description: 'Compress WAV to MP3 for smaller file sizes' }
    ]
  },
  {
    id: 'text',
    name: 'Text Tools',
    icon: 'type',
    description: 'Work with text content',
    tools: [
      { id: 'lowercase', name: 'Convert to Lowercase', shortName: 'Lowercase', description: 'Convert text to lowercase letters' },
      { id: 'uppercase', name: 'Convert to Uppercase', shortName: 'Uppercase', description: 'Convert text to uppercase letters' },
      { id: 'capitalize', name: 'Capitalize', shortName: 'Capitalize', description: 'Capitalize first letters of words' },
      { id: 'count-words', name: 'Word Counter', shortName: 'Word Counter', description: 'Count words, characters, sentences in text' },
      { id: 'remove-line-breaks', name: 'Remove Line Breaks', shortName: 'Remove Line Breaks', description: 'Remove line breaks from text' },
      { id: 'reverse-text', name: 'Reverse Text', shortName: 'Reverse Text', description: 'Reverse the order of characters in text' },
      { id: 'hash-text', name: 'Hash Generator', shortName: 'Hash Generator', description: 'Generate MD5, SHA256 hashes of text' }
    ]
  },
  {
    id: 'utility',
    name: 'Utility Tools',
    icon: 'gear',
    description: 'Various useful tools',
    tools: [
      { id: 'url-encoder', name: 'URL Encoder/Decoder', shortName: 'URL Encode', description: 'Encode or decode URL strings' },
      { id: 'base64-encode', name: 'Base64 Encoder/Decoder', shortName: 'Base64', description: 'Encode text to Base64 or decode Base64 to text' },
      { id: 'json-formatter', name: 'JSON Formatter', shortName: 'JSON Formatter', description: 'Format and validate JSON data' },
      { id: 'xml-formatter', name: 'XML Formatter', shortName: 'XML Formatter', description: 'Format and prettify XML data' },
      { id: 'password-generator', name: 'Password Generator', shortName: 'Password Generator', description: 'Generate secure random passwords' }
    ]
  }
];

const TOOLS_CONFIG = {
  siteName: '100 Tools - Free Online Utility Tools',
  siteDescription: 'Free online tools for PDF, Word, Images, Audio, Video, Compression and more. No installation required. Fast, reliable and secure.',
  siteKeywords: 'online tools, free tools, pdf tools, word tools, image tools, convert pdf, compress image, merge pdf, split pdf, word to pdf, pdf to word',
  siteUrl: 'https://www.100tools.com',
  supportEmail: 'support@100tools.com'
};

const TOTAL_TOOLS = TOOL_CATEGORIES.reduce((total, category) => total + category.tools.length, 0);

// Make available globally
window.TOOL_CATEGORIES = TOOL_CATEGORIES;
window.TOOLS_CONFIG = TOOLS_CONFIG;
window.TOTAL_TOOLS = TOTAL_TOOLS;