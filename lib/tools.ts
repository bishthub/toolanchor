// ─────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for every tool on the site.
// The A-Z index, category pages, homepage, search, nav, sitemap, JSON-LD and
// on-page SEO content all generate themselves from this array.
// To add a tool: add one entry here, then register its component in
// components/tools/registry.tsx (slug must match).
// ─────────────────────────────────────────────────────────────────────────

import { LAST_REVIEWED } from "./site";

export type CategoryId =
  | "pdf"
  | "image"
  | "media"
  | "text"
  | "developer"
  | "calculator";

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
  blurb: string;
  intro?: string;                                  // longer intro paragraph for the category page
  chooser?: { need: string; toolSlug: string }[];  // "which tool should I use?" decision list
  faqs?: Faq[];                                     // category-level FAQ → FAQPage schema
}

export interface Faq {
  q: string;
  a: string;
}

export interface Tool {
  slug: string; // URL: /tools/<slug>
  name: string; // H1 + link text
  category: CategoryId;
  description: string; // <meta description> + card subtitle (~155 chars)
  keywords: string[]; // search + meta keywords
  status: "live" | "soon";
  intro: string; // on-page lead paragraph (SEO body copy)
  steps: string[]; // "How to use" list → rendered + HowTo JSON-LD
  faqs: Faq[]; // rendered as content + FAQPage JSON-LD
  trending?: boolean; // surfaced in the homepage "New & Trending" section
  // Optional 40–60 word self-contained answer, rendered as a "quick answer"
  // callout at the top of the page — the most extractable passage for AI
  // answer engines. Falls back to `description` when omitted.
  answer?: string;
  // ISO yyyy-mm-dd this tool was last reviewed. Falls back to LAST_REVIEWED.
  updated?: string;
  // Optional explicit related tool slugs (may cross categories). When present,
  // these lead the "Related tools" list; the rest is filled from the category.
  related?: string[];
  // Whether the tool processes the user's data entirely on-device. Defaults to
  // true — the whole site is local-first. Set false only for tools that send
  // user data to a server (e.g. the AI content detector's model API).
  local?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: "pdf", name: "PDF Tools", emoji: "📄",
    blurb: "Merge, split, rotate and convert PDFs — right in your browser, no uploads.",
    intro: "These PDF tools handle the everyday document jobs — combining files, pulling out pages, fixing orientation, shrinking file size and converting to and from images and text. Unlike most online PDF services, every tool here runs locally in your browser using the pdf-lib and pdf.js libraries, so your documents are never uploaded to a server. That makes them fast and safe for sensitive files like contracts and statements.",
    chooser: [
      { need: "Combine several PDFs into one file", toolSlug: "merge-pdf" },
      { need: "Pull specific pages out of a PDF", toolSlug: "split-pdf" },
      { need: "Make a PDF small enough to email", toolSlug: "compress-pdf" },
      { need: "Turn photos or scans into a PDF", toolSlug: "jpg-to-pdf" },
      { need: "Copy the text out of a PDF", toolSlug: "pdf-to-text" },
    ],
    faqs: [
      { q: "Are my PDFs uploaded to a server?", a: "No. Every PDF tool here processes your file entirely in your browser, so the document never leaves your device." },
      { q: "Is there a file-size or daily limit?", a: "There are no artificial limits — you're bounded only by your device's available memory." },
      { q: "Do I need to install anything or sign up?", a: "No. The tools run in any modern browser with no installation and no account." },
    ],
  },
  {
    id: "image", name: "Image Tools", emoji: "🖼️",
    blurb: "Resize, crop, compress and convert images. Nothing leaves your device.",
    intro: "From resizing and cropping to background removal, compression, format conversion and metadata stripping, these image tools cover the common photo tasks. Compress, convert, resize and clean-metadata handle whole batches at once — process dozens of images in one pass and download them together as a .zip. They use the browser's Canvas API and, for background removal, an AI model that runs on your device via WebAssembly — so your images are processed locally and never uploaded, at full resolution and with no watermark.",
    chooser: [
      { need: "Change an image's pixel dimensions", toolSlug: "resize-image" },
      { need: "Reduce an image's file size", toolSlug: "compress-image" },
      { need: "Cut out the background", toolSlug: "background-remover" },
      { need: "Convert between JPG, PNG and WebP", toolSlug: "jpg-to-png" },
      { need: "Remove EXIF/GPS data before sharing", toolSlug: "image-metadata-remover" },
    ],
    faqs: [
      { q: "Are my photos uploaded?", a: "No — image tools run in your browser, so your photos stay on your device at full resolution." },
      { q: "Is there a watermark or resolution limit?", a: "Never. Downloads are free at full resolution with no watermark." },
      { q: "Which formats are supported?", a: "The common web formats — JPG/JPEG, PNG and WebP — are supported across the tools." },
    ],
  },
  {
    id: "media", name: "Video & Audio", emoji: "🎬",
    blurb: "Convert, trim and turn videos into GIFs — right in your browser, no uploads.",
    intro: "Extract audio, cut clips and turn video into GIFs without uploading a thing. These tools run FFmpeg compiled to WebAssembly (ffmpeg.wasm) directly in your browser, so your footage never leaves your device. The video engine (~32 MB) downloads once on first use and is then cached — after that, processing is fully local. Best suited to short clips; very large files can exceed a browser tab's memory.",
    chooser: [
      { need: "Get the audio (MP3) out of a video", toolSlug: "mp4-to-mp3" },
      { need: "Turn a video clip into a GIF", toolSlug: "video-to-gif" },
      { need: "Cut a shorter clip from a video", toolSlug: "trim-video" },
    ],
    faqs: [
      { q: "Are my videos uploaded?", a: "No — everything runs locally in your browser via ffmpeg.wasm. Only the engine binary is downloaded (once), not your video." },
      { q: "Why does the first run take a moment?", a: "The FFmpeg engine (~32 MB) downloads and initialises on first use, then it's cached for the rest of your session." },
      { q: "Is there a file-size limit?", a: "There's no upload, but browser memory limits very large videos. Short clips work best; trim long videos first." },
    ],
  },
  {
    id: "text", name: "Text Tools", emoji: "🔤",
    blurb: "Count, convert and transform text instantly and privately.",
    intro: "These text tools count, clean, convert and transform writing and data — word and character counts, case conversion, find-and-replace, sorting, de-duplication and more. Everything runs instantly in your browser as you type, with nothing sent to a server, which makes them safe for private notes, drafts and confidential text.",
    chooser: [
      { need: "Count words, characters and reading time", toolSlug: "word-counter" },
      { need: "Change text to UPPER, lower or Title Case", toolSlug: "case-converter" },
      { need: "Find and replace text in bulk", toolSlug: "find-and-replace" },
      { need: "Sort or de-duplicate a list of lines", toolSlug: "sort-text-lines" },
      { need: "Strip line breaks from pasted text", toolSlug: "remove-line-breaks" },
    ],
    faqs: [
      { q: "Is my text stored or uploaded?", a: "No — text tools run entirely in your browser, so nothing you type is sent anywhere." },
      { q: "Do they work offline?", a: "Once the page has loaded, most text tools keep working even without a connection." },
      { q: "Is there a length limit?", a: "No practical limit beyond your device's memory — paste as much as you need." },
    ],
  },
  {
    id: "developer", name: "Developer Tools", emoji: "⚙️",
    blurb: "Encoders, formatters and generators for everyday dev work.",
    intro: "A toolbox for everyday development: encode and decode Base64 and URLs, format and convert JSON/CSV/YAML, decode JWTs, generate hashes, UUIDs, QR codes and passwords, test regular expressions and look up HTTP status codes and MIME types. Each runs locally in your browser — safe for tokens, keys and other sensitive input — and pairs with a plain-English definition in our Glossary.",
    chooser: [
      { need: "Encode or decode Base64", toolSlug: "base64" },
      { need: "Inspect a JSON Web Token", toolSlug: "jwt-decoder" },
      { need: "Format and validate JSON", toolSlug: "json-formatter" },
      { need: "Generate a secure random password", toolSlug: "password-generator" },
      { need: "Create a QR code from a link", toolSlug: "qr-code-generator" },
    ],
    faqs: [
      { q: "Is my input (tokens, keys) sent to a server?", a: "No — developer tools run in your browser, so it's safe to paste sensitive tokens and data." },
      { q: "Where can I learn what these terms mean?", a: "See the Glossary for plain-English, cited definitions of JWT, Base64, UUID, MIME type and more." },
      { q: "Are they free?", a: "Yes — every developer tool is free with no sign-up." },
    ],
  },
  {
    id: "calculator", name: "Calculators", emoji: "🧮",
    blurb: "Fast, accurate calculators for everyday math.",
    intro: "Quick, accurate calculators for money, health, dates and everyday math — percentages, discounts, loan EMIs, compound interest, BMI and calories, tips, GPA, age and date differences, and more. Each shows its result instantly as you type, runs in your browser, and stores nothing.",
    chooser: [
      { need: "Work out a percentage", toolSlug: "percentage-calculator" },
      { need: "Estimate a loan repayment (EMI)", toolSlug: "loan-emi-calculator" },
      { need: "Project savings with compound interest", toolSlug: "compound-interest-calculator" },
      { need: "Check your BMI", toolSlug: "bmi-calculator" },
      { need: "Split a bill and tip", toolSlug: "tip-calculator" },
    ],
    faqs: [
      { q: "Are the calculators free and private?", a: "Yes — every calculator is free, needs no sign-up, and runs entirely in your browser." },
      { q: "Should I rely on these for financial or medical decisions?", a: "They're accurate estimates for everyday use, but not a substitute for professional financial or medical advice." },
      { q: "Do results update as I type?", a: "Yes — results recalculate instantly as you change the inputs." },
    ],
  },
];

export const TOOLS: Tool[] = [
  // ── PDF ──────────────────────────────────────────────────────────────
  {
    slug: "merge-pdf", name: "Merge PDF", category: "pdf", status: "live",
    description: "Combine multiple PDF files into one document in any order — free, fast and 100% private. Files never leave your browser.",
    keywords: ["merge pdf", "combine pdf", "join pdf", "pdf merger", "merge pdf free"],
    intro: "Merge PDF lets you combine two or more PDF files into a single document, in whatever order you choose. Everything runs locally in your browser, so your files are never uploaded to a server.",
    steps: ["Click “Add PDF files” and select two or more PDFs.", "Drag the arrows to reorder them as needed.", "Click “Merge PDFs” to download your combined file."],
    faqs: [
      { q: "Is this PDF merger free?", a: "Yes. Merging is completely free with no sign-up, watermarks, or file limits." },
      { q: "Are my files uploaded anywhere?", a: "No. The merge happens entirely in your browser using JavaScript — your PDFs never leave your device." },
      { q: "Can I change the order of the files?", a: "Yes. Use the up/down arrows next to each file to set the exact order before merging." },
    ],
  },
  {
    slug: "split-pdf", name: "Split PDF", category: "pdf", status: "live",
    description: "Extract pages or page ranges from a PDF into a new file — free, private and entirely in your browser. No uploads, no sign-up.",
    keywords: ["split pdf", "extract pdf pages", "pdf splitter", "separate pdf pages"],
    intro: "Split PDF extracts the exact pages you need — single pages or ranges like 1-3, 5 — into a brand-new PDF. Select several PDFs to pull the same pages out of every file in one pass and download them together as a .zip. It runs fully in your browser, so nothing is uploaded.",
    steps: ["Choose one or more PDF files.", "Enter the pages or ranges you want, e.g. 1-3, 5, 8.", "Click “Extract pages” to download the new PDF — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "How do I select pages to extract?", a: "Type page numbers and ranges separated by commas, like “1-3, 5, 9-10”. The new PDF keeps them in that order." },
      { q: "Can I extract the same pages from many PDFs at once?", a: "Yes. Select multiple PDFs, enter the pages once, and the same range is pulled from each file. Files shorter than the range simply give you whichever of those pages they do have." },
      { q: "Is splitting free and private?", a: "Yes — there are no limits and your file is processed locally in your browser, never uploaded." },
      { q: "Can it split a large PDF?", a: "Yes, limited only by your device's available memory." },
    ],
  },
  {
    slug: "rotate-pdf", name: "Rotate PDF", category: "pdf", status: "live",
    description: "Rotate the pages of a PDF by 90°, 180° or 270° and download the fixed file. Free, private, runs entirely in your browser.",
    keywords: ["rotate pdf", "turn pdf pages", "fix pdf orientation", "rotate pdf pages"],
    intro: "Rotate PDF turns every page of your document by 90, 180 or 270 degrees so sideways or upside-down scans read correctly. Select several PDFs to rotate the whole set in one pass and download them together as a .zip. Processing is local — your file is never uploaded.",
    steps: ["Choose one or more PDF files.", "Pick a rotation: 90°, 180° or 270°.", "Click “Rotate & download” — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Does this permanently rotate the pages?", a: "Yes. The downloaded PDF has the new orientation baked in, so it opens correctly everywhere." },
      { q: "Can I rotate several PDFs at once?", a: "Yes. Select multiple PDFs and the same rotation is applied to every page of each one, processed one file at a time to keep memory low, then offered individually or as a single .zip." },
      { q: "Can I rotate just one page?", a: "This tool rotates all pages by the chosen angle. For single-page control, use Split PDF first to isolate the page." },
      { q: "Is it free?", a: "Completely free, no watermark, no sign-up." },
    ],
  },
  {
    slug: "jpg-to-pdf", name: "JPG to PDF", category: "pdf", status: "live",
    description: "Convert JPG, PNG and WebP images into a single PDF document — free and private, with no uploads. Reorder images before converting.",
    keywords: ["jpg to pdf", "image to pdf", "png to pdf", "convert jpg to pdf", "photos to pdf"],
    intro: "JPG to PDF turns one or more images (JPG, PNG or WebP) into a single, shareable PDF. Each image becomes its own page. Everything is processed in your browser.",
    steps: ["Add one or more image files.", "Reorder them if needed.", "Click “Create PDF” to download."],
    faqs: [
      { q: "Which image formats are supported?", a: "JPG/JPEG and PNG are embedded directly; other formats are auto-converted in the browser." },
      { q: "Will image quality drop?", a: "No — images are embedded at their original resolution." },
      { q: "Are my images uploaded?", a: "No. The PDF is built locally in your browser and never sent to a server." },
    ],
  },

  {
    slug: "compress-pdf", name: "Compress PDF", category: "pdf", status: "live",
    description: "Reduce PDF file size for free, right in your browser. Adjustable quality, no uploads — your file never leaves your device.",
    keywords: ["compress pdf", "reduce pdf size", "shrink pdf", "make pdf smaller", "pdf compressor"],
    intro: "Compress PDF shrinks a PDF's file size by re-rendering its pages at an adjustable quality — ideal for email attachments and uploads. Select several PDFs to compress them all in one pass and download them together as a .zip. Everything runs in your browser, so your files are never uploaded.",
    steps: ["Choose one or more PDF files.", "Adjust the quality and resolution sliders.", "Click Compress, then download the smaller PDF — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "How does the compression work?", a: "Each page is re-rendered to a compressed image and rebuilt into a new PDF. This works especially well for scanned or image-heavy PDFs." },
      { q: "Can I compress several PDFs at once?", a: "Yes. Select multiple PDFs and they're compressed one at a time (to keep memory low), then offered as individual downloads or a single .zip." },
      { q: "Will the text still be selectable?", a: "No — because pages are rasterised, text becomes part of the image. Use PDF to Text first if you need the text." },
      { q: "Is my PDF uploaded?", a: "No, compression happens entirely in your browser." },
    ],
  },

  // ── IMAGE ────────────────────────────────────────────────────────────
  {
    slug: "resize-image", name: "Resize Image", category: "image", status: "live",
    description: "Resize any image (JPG, PNG, WebP) to exact pixel dimensions for free. Runs entirely in your browser — no upload, no quality loss in resampling.",
    keywords: ["resize image", "image resizer", "resize photo", "resize jpg", "resize png online"],
    intro: "Resize Image scales any photo to the exact width and height you need — perfect for social posts, avatars and thumbnails. Drop in several images to resize them all to fit a shared box (keeping each one's aspect ratio) and download them as a .zip. It runs locally in your browser, so your images are never uploaded.",
    steps: ["Choose one or more images.", "Enter new dimensions (or a max width/height for a batch).", "Download the resized image, or “Download all” as a .zip."],
    faqs: [
      { q: "Will resizing reduce quality?", a: "Downscaling stays crisp. Upscaling beyond the original size can look soft, as with any resizer." },
      { q: "Can I resize many images at once?", a: "Yes. Select multiple images and set a maximum width and height; each one scales to fit that box while keeping its aspect ratio, then downloads individually or as a .zip." },
      { q: "Is my photo uploaded?", a: "No. Resizing uses your browser's Canvas — the image never leaves your device." },
      { q: "What formats can I resize?", a: "Any image your browser can open: JPG, PNG, WebP, GIF and more. Output is PNG." },
    ],
  },
  {
    slug: "compress-image", name: "Compress Image", category: "image", status: "live",
    description: "Compress JPG and PNG images to reduce file size with a quality slider — free, private, in-browser. Compress one or many images at once and see the saving instantly.",
    keywords: ["compress image", "compress jpg", "reduce image size", "image compressor", "shrink photo size", "bulk compress images", "compress multiple images"],
    intro: "Compress Image shrinks the file size of your photos using adjustable JPEG quality, ideal for faster websites and email attachments. Select several images to compress them all at once and download them together as a .zip. Compression happens locally — nothing is uploaded.",
    steps: ["Choose one or more images.", "Drag the quality slider to balance size vs. clarity.", "Download a single image, or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "How much smaller will my image get?", a: "Typically 40–80% smaller, depending on the quality setting and the original photo." },
      { q: "Can I compress many images at once?", a: "Yes. Select multiple images and they're compressed in a batch, each with its own saving; grab them individually or all together as a .zip." },
      { q: "Does compressing change dimensions?", a: "No — only the file size changes. Use Resize Image to change dimensions." },
      { q: "Is it private?", a: "Yes. Compression runs in your browser; your images are never uploaded, no matter how many you process." },
    ],
  },
  {
    slug: "crop-image", name: "Crop Image", category: "image", status: "live",
    description: "Crop any image to a custom region by dragging a selection box — free and private, runs in your browser. Download the cropped result instantly.",
    keywords: ["crop image", "image cropper", "crop photo", "crop jpg", "crop picture online"],
    intro: "Crop Image lets you draw a selection box over your photo and keep only that area. Great for removing unwanted edges or framing a subject. It all runs in your browser.",
    steps: ["Choose an image.", "Drag on the preview to draw a crop region.", "Click “Crop & download”."],
    faqs: [
      { q: "Can I crop to an exact size?", a: "Drag the selection box to frame your crop; the pixel dimensions are shown live as you drag." },
      { q: "Is the image uploaded?", a: "No. Cropping is done locally with your browser's Canvas." },
      { q: "What format is the output?", a: "The cropped image downloads as a PNG." },
    ],
  },
  {
    slug: "jpg-to-png", name: "Image Converter (JPG / PNG / WebP)", category: "image", status: "live",
    description: "Convert images between JPG, PNG and WebP for free, instantly, in your browser. No uploads — pick a format and download.",
    keywords: ["jpg to png", "png to jpg", "webp to jpg", "image converter", "convert image format"],
    intro: "This image converter changes a photo's format between JPG, PNG and WebP. Choose your target format and download — or select several images to convert them all at once and download them as a .zip. Conversion runs entirely in your browser.",
    steps: ["Choose one or more images.", "Select an output format (PNG, JPG or WebP).", "Download the converted image, or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Which conversions are supported?", a: "Any direction between JPG, PNG and WebP — for example WebP to JPG, JPG to PNG, or PNG to WebP." },
      { q: "Can I convert many images at once?", a: "Yes. Select multiple images, pick one output format, and they're all converted and offered as individual downloads or a single .zip." },
      { q: "Will I lose transparency?", a: "PNG and WebP keep transparency. Converting to JPG fills transparent areas with white, since JPG has no alpha channel." },
      { q: "Are files uploaded?", a: "No. Everything is converted locally in your browser." },
    ],
  },

  // ── TEXT ─────────────────────────────────────────────────────────────
  {
    slug: "word-counter", name: "Word Counter", category: "text", status: "live",
    description: "Free word counter and character counter. Count words, characters, sentences, paragraphs and reading time as you type. Private and instant.",
    answer: "A word counter tallies the words, characters (with and without spaces), sentences and paragraphs in your text, plus an estimated reading time based on an average adult reading speed of about 230 words per minute. It updates live as you type or paste, which helps you hit essay targets and platform limits. Everything runs in your browser — no text is uploaded.",
    keywords: ["word counter", "character counter", "word count", "count words", "letter counter"],
    intro: "Word Counter tallies your words, characters, sentences, paragraphs and estimated reading time in real time as you type or paste text. Nothing is sent anywhere — it all runs in your browser.",
    steps: ["Type or paste your text into the box.", "Watch the live counts update instantly.", "Use the stats for essays, posts and SEO limits."],
    faqs: [
      { q: "Does it count characters with and without spaces?", a: "Yes, both totals are shown so you can match strict character limits." },
      { q: "How is reading time calculated?", a: "Based on an average reading speed of about 200 words per minute." },
      { q: "Is my text stored?", a: "No. Counting happens entirely in your browser; your text is never uploaded." },
    ],
  },
  {
    slug: "case-converter", name: "Case Converter", category: "text", status: "live",
    description: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case instantly. Free and private.",
    keywords: ["case converter", "uppercase", "lowercase", "title case", "text case converter"],
    intro: "Case Converter transforms your text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case with one click, then lets you copy the result.",
    steps: ["Paste your text.", "Click the case you want.", "Copy the converted text."],
    faqs: [
      { q: "What case styles are supported?", a: "UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case." },
      { q: "Can I undo a conversion?", a: "Each button works on the current text, so just pick another case or re-paste the original." },
      { q: "Is it free and private?", a: "Yes — free with no limits, and all conversion happens locally in your browser." },
    ],
  },

  // ── DEVELOPER ────────────────────────────────────────────────────────
  {
    slug: "uuid-generator", name: "UUID Generator", category: "developer", status: "live",
    description: "Generate random v4 UUIDs (GUIDs) in bulk and copy them with one click. Free, instant and fully in-browser using the secure crypto API.",
    keywords: ["uuid generator", "guid generator", "generate uuid", "random uuid", "uuid v4"],
    intro: "UUID Generator creates cryptographically-random version 4 UUIDs (also called GUIDs). Generate one or many at once and copy them instantly. It uses your browser's secure crypto API.",
    steps: ["Choose how many UUIDs to generate.", "Click “Generate”.", "Copy a single UUID or all of them at once."],
    faqs: [
      { q: "What kind of UUIDs are these?", a: "Random version 4 UUIDs, generated with the Web Crypto API for strong randomness." },
      { q: "Can I generate many at once?", a: "Yes — pick a count and generate them all in one go, then copy with one click." },
      { q: "Are they unique?", a: "v4 UUIDs have an astronomically low collision probability, so they are treated as unique in practice." },
    ],
  },
  {
    slug: "base64", name: "Base64 Encode / Decode", category: "developer", status: "live",
    description: "Encode text to Base64 or decode Base64 back to text instantly. Free, private, in-browser — supports full Unicode (UTF-8).",
    answer: "Base64 (specified in RFC 4648) encodes binary or text data using 64 printable ASCII characters, so it can travel safely through systems that only handle text — such as email or data URIs. Encoding increases size by roughly 33%, since every 3 bytes become 4 characters. This tool encodes and decodes with full Unicode (UTF-8) support, entirely in your browser.",
    keywords: ["base64", "base64 decode", "base64 encode", "base64 converter", "encode decode base64"],
    intro: "This Base64 tool encodes plain text to Base64 and decodes Base64 back to text, with full Unicode (UTF-8) support. Everything runs in your browser.",
    steps: ["Paste your text or Base64 string.", "Choose Encode or Decode.", "Copy the result."],
    faqs: [
      { q: "Does it support emoji and non-English text?", a: "Yes. The tool encodes via UTF-8, so emoji and all Unicode characters work correctly." },
      { q: "What happens with invalid Base64?", a: "When decoding, malformed input shows a clear error instead of producing garbage." },
      { q: "Is my data sent anywhere?", a: "No. Encoding and decoding happen entirely in your browser." },
    ],
  },
  {
    slug: "json-formatter", name: "JSON Formatter & Validator", category: "developer", status: "live",
    description: "Format, beautify, minify and validate JSON instantly. Free, private, in-browser JSON formatter with clear error messages.",
    keywords: ["json formatter", "json beautifier", "json validator", "format json", "json minify"],
    intro: "JSON Formatter beautifies messy JSON with proper indentation, minifies it to a single line, and validates it with clear error messages — all in your browser.",
    steps: ["Paste your JSON.", "Click “Format” to beautify or “Minify” to compact.", "Copy the result; errors are shown if the JSON is invalid."],
    faqs: [
      { q: "Does it validate my JSON?", a: "Yes. Invalid JSON produces a clear error message pointing to the problem." },
      { q: "Can it minify JSON too?", a: "Yes — one click compacts your JSON to a single line with no whitespace." },
      { q: "Is my JSON uploaded?", a: "No. Parsing and formatting are done locally in your browser." },
    ],
  },

  // ── CALCULATOR ───────────────────────────────────────────────────────
  {
    slug: "age-calculator", name: "Age Calculator", category: "calculator", status: "live",
    description: "Calculate exact age in years, months and days from any date of birth — plus total months, weeks and days. Free and instant.",
    keywords: ["age calculator", "date of birth calculator", "how old am i", "calculate age", "age in days"],
    intro: "Age Calculator works out your exact age in years, months and days from a date of birth, and also shows totals in months, weeks and days. Pick a date and get the answer instantly.",
    steps: ["Enter a date of birth.", "Optionally change the “age at” date (defaults to today).", "Read your exact age and totals."],
    faqs: [
      { q: "How is the age calculated?", a: "It counts complete years, then remaining months, then remaining days up to the target date — the standard calendar method." },
      { q: "Can I calculate age on a future or past date?", a: "Yes. Change the second date to compute age as of any day." },
      { q: "Is my date of birth stored?", a: "No. The calculation runs entirely in your browser." },
    ],
  },
  {
    slug: "percentage-calculator", name: "Percentage Calculator", category: "calculator", status: "live",
    description: "Calculate percentages three ways: X% of a number, what % one number is of another, and percentage increase or decrease. Free and instant.",
    keywords: ["percentage calculator", "percent calculator", "percentage increase", "what percent", "percent of a number"],
    intro: "Percentage Calculator handles the three everyday percentage questions: what is X% of a number, what percent one number is of another, and the percentage change between two numbers.",
    steps: ["Pick the calculation you need.", "Enter your two numbers.", "Read the result instantly."],
    faqs: [
      { q: "What calculations does it cover?", a: "“X% of Y”, “X is what percent of Y”, and percentage increase/decrease between two values." },
      { q: "Does it handle decreases?", a: "Yes. The percentage-change mode shows a negative result for a decrease." },
      { q: "Is it free?", a: "Yes, completely free with instant results and no sign-up." },
    ],
  },
  {
    slug: "bmi-calculator", name: "BMI Calculator", category: "calculator", status: "live",
    description: "Calculate your Body Mass Index (BMI) in metric or imperial units and see your weight category instantly. Free and private.",
    keywords: ["bmi calculator", "body mass index", "calculate bmi", "bmi metric", "bmi imperial"],
    intro: "BMI Calculator works out your Body Mass Index from your height and weight, in metric or imperial units, and tells you which standard weight category you fall into.",
    steps: ["Choose metric or imperial units.", "Enter your height and weight.", "Read your BMI and category instantly."],
    faqs: [
      { q: "How is BMI calculated?", a: "BMI = weight (kg) ÷ height (m)². For imperial, it uses 703 × lb ÷ in²." },
      { q: "What do the categories mean?", a: "Under 18.5 is underweight, 18.5–24.9 is normal, 25–29.9 is overweight, and 30+ is obese." },
      { q: "Is BMI accurate for everyone?", a: "BMI is a general guide and doesn't account for muscle mass or body composition, so treat it as a rough indicator." },
    ],
  },
  {
    slug: "loan-emi-calculator", name: "Loan / EMI Calculator", category: "calculator", status: "live",
    description: "Calculate your monthly loan EMI, total interest and total payment from the loan amount, interest rate and tenure. Free and instant.",
    keywords: ["emi calculator", "loan calculator", "monthly payment calculator", "interest calculator", "loan emi"],
    intro: "Loan / EMI Calculator shows your fixed monthly instalment (EMI) for any loan, plus the total interest you'll pay and the total amount repaid, from the principal, annual interest rate and tenure.",
    steps: ["Enter the loan amount (principal).", "Enter the annual interest rate and tenure.", "Read your monthly EMI, total interest and total payment."],
    faqs: [
      { q: "How is EMI calculated?", a: "It uses the standard formula EMI = P·r·(1+r)ⁿ ÷ ((1+r)ⁿ−1), where r is the monthly rate and n the number of months." },
      { q: "Does it include taxes or fees?", a: "No — it calculates the core principal-and-interest EMI. Processing fees and insurance are not included." },
      { q: "Is it free?", a: "Yes, free and instant with no sign-up." },
    ],
  },
  {
    slug: "date-difference-calculator", name: "Date Difference Calculator", category: "calculator", status: "live",
    description: "Calculate the exact difference between two dates in years, months, days and total days, weeks and hours. Free and instant.",
    keywords: ["date difference calculator", "days between dates", "date duration", "time between dates", "how many days"],
    intro: "Date Difference Calculator finds the precise gap between two dates — broken into years, months and days, plus handy totals in days, weeks and hours.",
    steps: ["Pick a start date.", "Pick an end date.", "Read the duration and totals."],
    faqs: [
      { q: "Does it count both endpoints?", a: "It measures the span from the start date up to the end date, the standard duration between them." },
      { q: "Can the dates be in the past or future?", a: "Yes — any two valid dates work, in any order." },
      { q: "Is my data stored?", a: "No, the calculation runs entirely in your browser." },
    ],
  },
  {
    slug: "tip-calculator", name: "Tip Calculator", category: "calculator", status: "live",
    description: "Calculate the tip and total bill, and split it between any number of people. Free, instant tip calculator with custom percentages.",
    keywords: ["tip calculator", "gratuity calculator", "split bill", "how much to tip", "bill splitter"],
    intro: "Tip Calculator works out the tip amount and final total for any bill, at any tip percentage, and splits the total evenly between your group.",
    steps: ["Enter the bill amount.", "Choose a tip percentage.", "Set the number of people to see the per-person total."],
    faqs: [
      { q: "Can I split the bill?", a: "Yes — enter how many people are sharing and it shows the amount each person pays." },
      { q: "Can I use a custom tip percentage?", a: "Yes, type any percentage you like in addition to the quick presets." },
      { q: "Is it free?", a: "Completely free with no sign-up." },
    ],
  },
  {
    slug: "discount-calculator", name: "Discount Calculator", category: "calculator", status: "live",
    description: "Calculate the sale price and how much you save from an original price and a discount percentage. Free and instant.",
    keywords: ["discount calculator", "sale price calculator", "percent off", "how much do i save", "price after discount"],
    intro: "Discount Calculator instantly shows the final sale price and the amount you save when a given percentage is taken off an original price.",
    steps: ["Enter the original price.", "Enter the discount percentage.", "Read the final price and your savings."],
    faqs: [
      { q: "What does it show?", a: "The discounted (final) price and the total amount saved." },
      { q: "Can I stack discounts?", a: "Apply one discount, then use the result as the new original price to apply another." },
      { q: "Is it private?", a: "Yes, the calculation runs locally in your browser." },
    ],
  },
  {
    slug: "qr-code-generator", name: "QR Code Generator", category: "developer", status: "live",
    description: "Generate a QR code from any text, link, email or phone number and download it as a PNG. Free, instant and fully in-browser.",
    answer: "A QR code generator converts a link, text, email, phone number or Wi-Fi credentials into a scannable 2D barcode. These are static QR codes — the data is encoded directly in the image (up to 4,296 alphanumeric characters per the ISO/IEC 18004 standard), so they never expire and need no server. Generate and download a high-resolution PNG free, entirely in your browser.",
    keywords: ["qr code generator", "create qr code", "qr code maker", "free qr code", "url to qr code"],
    intro: "QR Code Generator turns any text or link into a scannable QR code you can download as a high-resolution PNG. Everything is generated in your browser.",
    steps: ["Type or paste a URL or any text.", "Adjust the size if needed.", "Click “Download PNG” to save your QR code."],
    faqs: [
      { q: "What can I encode in a QR code?", a: "Any text — a website URL, plain text, an email address, a phone number, Wi-Fi details and more." },
      { q: "Do these QR codes expire?", a: "No. These are static QR codes encoded directly in the image, so they never expire or rely on a server." },
      { q: "Is it free?", a: "Yes — free, watermark-free, and generated entirely in your browser." },
    ],
  },
  {
    slug: "password-generator", name: "Password Generator", category: "developer", status: "live",
    description: "Generate strong, random passwords with custom length and character sets, using the secure Web Crypto API. Free and fully private.",
    answer: "A password generator creates strong, random passwords you can't easily guess or reuse. This one draws randomness from the browser's cryptographically secure Web Crypto API (crypto.getRandomValues), not Math.random, and lets you set length and character sets. A 16-character password mixing upper, lower, digits and symbols has roughly 105 bits of entropy — far beyond brute-force reach. Nothing is stored or uploaded.",
    keywords: ["password generator", "random password", "strong password generator", "secure password", "create password"],
    intro: "Password Generator creates strong, random passwords using your browser's secure Web Crypto API. Pick the length and which character types to include, then copy with one click.",
    steps: ["Choose a length and character types.", "Click “Generate”.", "Copy your new password."],
    faqs: [
      { q: "Are these passwords secure?", a: "Yes — they're generated with the cryptographically-secure Web Crypto API, not predictable random functions." },
      { q: "Is my password sent anywhere?", a: "Never. Generation happens entirely in your browser; nothing is transmitted or stored." },
      { q: "What makes a strong password?", a: "Length matters most — aim for 16+ characters mixing uppercase, lowercase, numbers and symbols." },
    ],
  },
  {
    slug: "number-base-converter", name: "Number Base Converter", category: "developer", status: "live",
    description: "Convert numbers between binary, octal, decimal and hexadecimal instantly. Free in-browser hex-to-decimal and base converter.",
    keywords: ["number base converter", "hex to decimal", "binary to decimal", "decimal to hex", "base converter"],
    intro: "Number Base Converter translates a value between binary, octal, decimal and hexadecimal at once — type in any base and see all four instantly.",
    steps: ["Enter a value.", "Select which base you typed it in.", "Read the value in binary, octal, decimal and hex."],
    faqs: [
      { q: "Which bases are supported?", a: "Binary (base 2), octal (base 8), decimal (base 10) and hexadecimal (base 16)." },
      { q: "Can it convert hex to decimal?", a: "Yes — enter a hex value and the decimal equivalent (and binary/octal) appear instantly." },
      { q: "Is it free and private?", a: "Yes, the conversion runs locally in your browser." },
    ],
  },
  {
    slug: "color-converter", name: "Color Converter (HEX / RGB / HSL)", category: "developer", status: "live",
    description: "Convert colors between HEX, RGB and HSL, with a live colour picker and preview. Free, instant in-browser color converter.",
    keywords: ["color converter", "hex to rgb", "rgb to hex", "hsl converter", "color picker"],
    intro: "Color Converter turns a colour between HEX, RGB and HSL formats, with a live picker and preview swatch so you can copy whichever value you need.",
    steps: ["Pick a colour or type a HEX value.", "Read the equivalent RGB and HSL values.", "Copy the format you need."],
    faqs: [
      { q: "Which formats does it convert?", a: "HEX, RGB and HSL, kept in sync as you change any of them." },
      { q: "Can I use the colour picker?", a: "Yes — use the swatch picker, or type a HEX code directly." },
      { q: "Is it free?", a: "Yes, free and fully in-browser." },
    ],
  },
  {
    slug: "unix-timestamp-converter", name: "Unix Timestamp Converter", category: "developer", status: "live",
    description: "Convert Unix epoch timestamps to human-readable dates and back, in local time and UTC. Free, instant, in-browser.",
    keywords: ["unix timestamp converter", "epoch converter", "timestamp to date", "date to timestamp", "epoch time"],
    intro: "Unix Timestamp Converter turns epoch timestamps into readable dates (local and UTC) and converts a date back into a Unix timestamp.",
    steps: ["Enter a Unix timestamp, or pick a date.", "Read the converted value.", "Copy whichever you need."],
    faqs: [
      { q: "Does it support seconds and milliseconds?", a: "Yes — it auto-detects 10-digit (seconds) and 13-digit (milliseconds) timestamps." },
      { q: "Does it show UTC?", a: "Yes, both your local time and UTC are shown." },
      { q: "Is it private?", a: "Yes, conversion happens entirely in your browser." },
    ],
  },
  {
    slug: "lorem-ipsum-generator", name: "Lorem Ipsum Generator", category: "text", status: "live",
    description: "Generate Lorem Ipsum placeholder text by paragraphs, sentences or words, and copy it instantly. Free dummy text generator.",
    keywords: ["lorem ipsum generator", "placeholder text", "dummy text generator", "lorem ipsum", "filler text"],
    intro: "Lorem Ipsum Generator produces classic placeholder text in the amount you need — by paragraphs, sentences or words — ready to copy into your design or mockup.",
    steps: ["Choose paragraphs, sentences or words.", "Set how many you want.", "Generate and copy the text."],
    faqs: [
      { q: "What is Lorem Ipsum?", a: "It's standard placeholder text used in design and publishing to show layout without meaningful content distracting the viewer." },
      { q: "Can I control the amount?", a: "Yes — generate a set number of paragraphs, sentences or words." },
      { q: "Is it free?", a: "Yes, free with one-click copy." },
    ],
  },
  {
    slug: "text-to-speech", name: "Text to Speech", category: "text", status: "live",
    description: "Convert text to spoken audio in your browser with selectable voices, speed and pitch. Free text-to-speech, no upload required.",
    keywords: ["text to speech", "tts", "read text aloud", "text to voice", "speech synthesis"],
    intro: "Text to Speech reads your text aloud using your browser's built-in voices, with adjustable speed and pitch. It works offline and nothing is uploaded.",
    steps: ["Type or paste your text.", "Pick a voice, speed and pitch.", "Press Play to hear it read aloud."],
    faqs: [
      { q: "Which voices are available?", a: "The voices installed in your browser and operating system, which vary by device and language." },
      { q: "Does it work offline?", a: "Yes — it uses the browser's built-in Speech Synthesis, so no upload or connection is needed once the page loads." },
      { q: "Can I change the speed?", a: "Yes, both reading speed and pitch are adjustable." },
    ],
  },

  // ── Batch 3 ──────────────────────────────────────────────────────────
  {
    slug: "slug-generator", name: "Slug Generator", category: "text", status: "live",
    description: "Convert any title or text into a clean, URL-friendly slug. Lowercase, hyphenated and stripped of special characters. Free and instant.",
    keywords: ["slug generator", "url slug", "permalink generator", "seo slug", "text to slug"],
    intro: "Slug Generator turns a title or phrase into a clean, SEO-friendly URL slug — lowercase, spaces replaced with hyphens, and accents and symbols removed.",
    steps: ["Type or paste your title.", "The URL slug updates instantly.", "Copy it for your page or blog post."],
    faqs: [
      { q: "What is a URL slug?", a: "The readable part of a URL that identifies a page, e.g. “my-blog-post”. Clean slugs help SEO and shareability." },
      { q: "Does it handle accents and symbols?", a: "Yes — accented letters are simplified and special characters removed for a safe, web-friendly slug." },
      { q: "Is it free?", a: "Yes, free with one-click copy." },
    ],
  },
  {
    slug: "remove-line-breaks", name: "Remove Line Breaks", category: "text", status: "live",
    description: "Remove line breaks and extra spaces from text, or join paragraphs into one line. Free, instant text cleaner — runs in your browser.",
    keywords: ["remove line breaks", "remove line breaks online", "text cleaner", "join lines", "strip newlines"],
    intro: "Remove Line Breaks strips unwanted newlines and collapses extra spaces from pasted text — perfect for cleaning up copied PDFs, emails and code output.",
    steps: ["Paste your text.", "Choose to remove all breaks or just collapse extra ones.", "Copy the cleaned text."],
    faqs: [
      { q: "Can it keep paragraph breaks?", a: "Yes — one mode removes only single line breaks while preserving blank lines between paragraphs." },
      { q: "Does it remove double spaces too?", a: "Yes, it can collapse repeated spaces into single spaces." },
      { q: "Is my text uploaded?", a: "No, cleaning happens entirely in your browser." },
    ],
  },
  {
    slug: "find-and-replace", name: "Find and Replace Text", category: "text", status: "live",
    description: "Find and replace text online with optional case-sensitivity and regex. Free, instant, in-browser — replace all occurrences at once.",
    keywords: ["find and replace", "replace text online", "find replace text", "bulk replace", "regex replace"],
    intro: "Find and Replace swaps every occurrence of a word or pattern in your text, with optional case-sensitivity and regular-expression support.",
    steps: ["Paste your text.", "Enter what to find and what to replace it with.", "Copy the updated text."],
    faqs: [
      { q: "Does it support regular expressions?", a: "Yes — toggle regex mode to use patterns; otherwise it does a plain text replace." },
      { q: "Can I make it case-sensitive?", a: "Yes, case-sensitivity is an option you can switch on or off." },
      { q: "Is it private?", a: "Yes, all processing happens in your browser." },
    ],
  },
  {
    slug: "reverse-text", name: "Reverse Text", category: "text", status: "live",
    description: "Reverse text by characters, words or lines, and flip text upside down. Free, instant, in-browser text reverser.",
    keywords: ["reverse text", "backwards text", "flip text", "reverse string", "mirror text"],
    intro: "Reverse Text flips your text by characters, words or whole lines — handy for fun, puzzles, or quickly reversing a string.",
    steps: ["Paste your text.", "Choose reverse by characters, words or lines.", "Copy the result."],
    faqs: [
      { q: "What can it reverse?", a: "The whole string by characters, the word order, or the order of lines." },
      { q: "Does it support emoji?", a: "Yes — reversal is Unicode-aware so multi-byte characters and emoji stay intact." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "hash-generator", name: "Hash Generator (SHA-256)", category: "developer", status: "live",
    description: "Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes of any text using the secure Web Crypto API. Free, instant, in-browser.",
    keywords: ["hash generator", "sha256 generator", "sha256 hash", "sha512", "online hash"],
    intro: "Hash Generator computes SHA-1, SHA-256, SHA-384 and SHA-512 digests of your text using the browser's secure SubtleCrypto API — useful for checksums and integrity checks.",
    steps: ["Paste your text.", "Pick a hash algorithm.", "Copy the resulting hex digest."],
    faqs: [
      { q: "Which algorithms are supported?", a: "SHA-1, SHA-256, SHA-384 and SHA-512, via the standard Web Crypto API." },
      { q: "Is MD5 available?", a: "No — browsers' SubtleCrypto doesn't include MD5 as it's considered insecure. SHA-256 is the recommended default." },
      { q: "Is my input sent anywhere?", a: "No. Hashing happens entirely in your browser." },
    ],
  },
  {
    slug: "jwt-decoder", name: "JWT Decoder", category: "developer", status: "live",
    description: "Decode a JSON Web Token (JWT) to read its header and payload instantly. Free, private, in-browser — no token is uploaded.",
    answer: "A JWT (JSON Web Token, defined in RFC 7519) is a compact, URL-safe token made of three Base64url-encoded parts separated by dots: header, payload and signature. This decoder splits the token and shows the readable header and payload JSON — including standard claims like exp, iat and iss — entirely in your browser. It does not verify the signature, which requires the signing key.",
    keywords: ["jwt decoder", "decode jwt", "json web token decoder", "jwt parser", "read jwt"],
    intro: "JWT Decoder splits a JSON Web Token into its header and payload and decodes them to readable JSON, so you can inspect claims like expiry and issuer.",
    steps: ["Paste your JWT.", "Read the decoded header and payload.", "Inspect the claims."],
    faqs: [
      { q: "Does it verify the signature?", a: "No — decoding only reads the header and payload. Signature verification needs the secret/key and is intentionally not done here." },
      { q: "Is my token uploaded?", a: "Never. Decoding is purely local in your browser, so it's safe for sensitive tokens." },
      { q: "What does it show?", a: "The decoded header and payload JSON, including standard claims like exp, iat and iss." },
    ],
  },
  {
    slug: "url-encoder", name: "URL Encode / Decode", category: "developer", status: "live",
    description: "Encode text for safe use in URLs or decode percent-encoded URLs back to text. Free, instant, in-browser URL encoder/decoder.",
    keywords: ["url encode", "url decode", "percent encoding", "uri encoder", "encode url online"],
    intro: "URL Encoder converts text to percent-encoded form that's safe to use in URLs and query strings, and decodes encoded URLs back to readable text.",
    steps: ["Paste your text or encoded URL.", "Choose Encode or Decode.", "Copy the result."],
    faqs: [
      { q: "What does URL encoding do?", a: "It replaces characters that aren't URL-safe (spaces, &, ?, etc.) with percent-encoded equivalents like %20." },
      { q: "Does it support full encoding?", a: "Yes — it uses encodeURIComponent, which encodes reserved characters for use inside query parameters." },
      { q: "Is it private?", a: "Yes, encoding and decoding run in your browser." },
    ],
  },
  {
    slug: "html-encoder", name: "HTML Encode / Decode", category: "developer", status: "live",
    description: "Encode HTML special characters to entities or decode entities back to text. Free, instant, in-browser HTML entity encoder/decoder.",
    keywords: ["html encode", "html decode", "html entities", "escape html", "html entity converter"],
    intro: "HTML Encoder converts characters like <, > and & into safe HTML entities (and back), so you can display code or untrusted text without breaking your markup.",
    steps: ["Paste your text or HTML.", "Choose Encode or Decode.", "Copy the result."],
    faqs: [
      { q: "Why encode HTML?", a: "Encoding special characters prevents them from being interpreted as markup, avoiding broken layouts and XSS when displaying user content." },
      { q: "Which characters are encoded?", a: "The HTML-significant ones: <, >, &, \" and '." },
      { q: "Is it free?", a: "Yes, free and fully in-browser." },
    ],
  },
  {
    slug: "image-to-base64", name: "Image to Base64", category: "image", status: "live",
    description: "Convert an image to a Base64 data URI for embedding in HTML or CSS. Free, instant, in-browser — your image is never uploaded.",
    keywords: ["image to base64", "base64 image", "image data uri", "convert image to base64", "png to base64"],
    intro: "Image to Base64 encodes any image into a data URI string you can paste directly into HTML or CSS, avoiding a separate image request. It all runs in your browser.",
    steps: ["Choose an image.", "Copy the generated Base64 data URI.", "Paste it into your HTML or CSS."],
    faqs: [
      { q: "When should I use a Base64 image?", a: "For tiny images and icons, embedding as Base64 saves an HTTP request. For large images it's usually better to keep them as files." },
      { q: "Does it include the data URI prefix?", a: "Yes — the output is a ready-to-use data: URI including the MIME type." },
      { q: "Is my image uploaded?", a: "No. Encoding happens locally in your browser." },
    ],
  },
  {
    slug: "flip-image", name: "Flip & Rotate Image", category: "image", status: "live",
    description: "Flip an image horizontally or vertically and rotate it 90°, free and in-browser. Download the result instantly — no upload.",
    keywords: ["flip image", "mirror image", "rotate image", "flip photo", "rotate picture online"],
    intro: "Flip & Rotate Image mirrors your photo horizontally or vertically and rotates it in 90° steps, then lets you download the result — all processed in your browser.",
    steps: ["Choose an image.", "Flip horizontally/vertically or rotate 90°.", "Download the edited image."],
    faqs: [
      { q: "Can I combine flips and rotation?", a: "Yes — apply any combination; the preview updates and the download reflects all changes." },
      { q: "What format is the output?", a: "The edited image downloads as a PNG." },
      { q: "Is my image uploaded?", a: "No, editing is done locally with your browser's Canvas." },
    ],
  },
  {
    slug: "gpa-calculator", name: "GPA Calculator", category: "calculator", status: "live",
    description: "Calculate your GPA from course grades and credit hours on a 4.0 scale. Free, instant, in-browser GPA calculator.",
    keywords: ["gpa calculator", "grade point average", "calculate gpa", "college gpa", "gpa 4.0 scale"],
    intro: "GPA Calculator works out your grade point average on a 4.0 scale from each course's letter grade and credit hours, including a live weighted total.",
    steps: ["Add each course with its grade and credit hours.", "The weighted GPA updates as you go.", "Read your overall GPA."],
    faqs: [
      { q: "What scale does it use?", a: "The standard US 4.0 scale (A = 4.0, B = 3.0, and so on), weighted by credit hours." },
      { q: "Can I add as many courses as I want?", a: "Yes — add a row per course and the GPA recalculates instantly." },
      { q: "Is it private?", a: "Yes, the calculation runs entirely in your browser." },
    ],
  },
  {
    slug: "compound-interest-calculator", name: "Compound Interest Calculator", category: "calculator", status: "live",
    description: "Calculate compound interest and final balance from principal, rate, time and compounding frequency. Free, instant compound interest calculator.",
    keywords: ["compound interest calculator", "compound interest", "investment calculator", "interest growth", "future value calculator"],
    intro: "Compound Interest Calculator projects how an investment grows over time given the principal, annual rate, duration and how often interest compounds.",
    steps: ["Enter the principal, annual rate and number of years.", "Choose the compounding frequency.", "Read the final balance and interest earned."],
    faqs: [
      { q: "What compounding frequencies are supported?", a: "Annually, semi-annually, quarterly, monthly and daily." },
      { q: "What's the formula?", a: "Future value = P × (1 + r/n)^(n·t), where n is the compounds per year and t the number of years." },
      { q: "Does it include contributions?", a: "This version calculates growth on a single lump sum. Treat additional deposits separately." },
    ],
  },
  {
    slug: "average-calculator", name: "Average / Mean Calculator", category: "calculator", status: "live",
    description: "Calculate the mean, median, sum, count, min and max of a list of numbers. Free, instant average calculator — paste any numbers.",
    keywords: ["average calculator", "mean calculator", "median calculator", "calculate average", "sum of numbers"],
    intro: "Average Calculator computes the mean, median, sum, count and range of any list of numbers you paste — separated by spaces, commas or new lines.",
    steps: ["Paste or type your numbers.", "They can be separated by spaces, commas or lines.", "Read the mean, median, sum and more."],
    faqs: [
      { q: "What statistics does it show?", a: "Mean (average), median, sum, count, minimum and maximum." },
      { q: "How do I separate the numbers?", a: "Any mix of spaces, commas or new lines works." },
      { q: "Is it private?", a: "Yes, the calculation runs locally in your browser." },
    ],
  },

  // ── Batch 4 ──────────────────────────────────────────────────────────
  {
    slug: "json-to-csv", name: "JSON to CSV", category: "developer", status: "live",
    description: "Convert a JSON array of objects into CSV you can open in Excel or Sheets. Free, instant, in-browser JSON to CSV converter.",
    keywords: ["json to csv", "convert json to csv", "json to excel", "json array to csv", "json csv converter"],
    intro: "JSON to CSV converts an array of JSON objects into comma-separated values, with headers taken from the object keys — ready to open in Excel or Google Sheets.",
    steps: ["Paste a JSON array of objects.", "Click Convert.", "Copy or download the CSV."],
    faqs: [
      { q: "What JSON shape does it expect?", a: "An array of flat objects, e.g. [{\"name\":\"Sam\",\"age\":30}]. Keys become the CSV header row." },
      { q: "Does it handle commas and quotes in values?", a: "Yes — values containing commas, quotes or newlines are properly quoted and escaped." },
      { q: "Is my data uploaded?", a: "No, conversion happens entirely in your browser." },
    ],
  },
  {
    slug: "csv-to-json", name: "CSV to JSON", category: "developer", status: "live",
    description: "Convert CSV data into a JSON array of objects using the header row as keys. Free, instant, in-browser CSV to JSON converter.",
    keywords: ["csv to json", "convert csv to json", "csv json converter", "csv to array", "parse csv"],
    intro: "CSV to JSON parses comma-separated data and turns each row into a JSON object keyed by the header row — handy for APIs, configs and quick data wrangling.",
    steps: ["Paste your CSV (first row = headers).", "Click Convert.", "Copy the formatted JSON."],
    faqs: [
      { q: "Does the first row become the keys?", a: "Yes — the header row defines the object keys for every following row." },
      { q: "Does it handle quoted fields?", a: "Yes, it understands quoted values that contain commas or line breaks." },
      { q: "Is it private?", a: "Yes, parsing is done locally in your browser." },
    ],
  },
  {
    slug: "text-diff", name: "Text Diff Checker", category: "developer", status: "live",
    description: "Compare two blocks of text and see added and removed lines highlighted. Free, instant, in-browser diff checker.",
    keywords: ["text diff", "diff checker", "compare text", "text compare", "difference between two texts"],
    intro: "Text Diff Checker compares two versions of text line by line and highlights what was added and removed — useful for proofreading, code and config changes.",
    steps: ["Paste the original text on the left.", "Paste the changed text on the right.", "Review the highlighted differences."],
    faqs: [
      { q: "How does it compare?", a: "It uses a line-based longest-common-subsequence diff, marking lines as added, removed or unchanged." },
      { q: "Is there a size limit?", a: "It works on large texts, limited only by your device's memory." },
      { q: "Is my text uploaded?", a: "No, the comparison runs entirely in your browser." },
    ],
  },
  {
    slug: "binary-text-converter", name: "Text to Binary Converter", category: "developer", status: "live",
    description: "Convert text to binary and binary back to text (UTF-8). Free, instant, in-browser text-to-binary converter.",
    keywords: ["text to binary", "binary to text", "binary translator", "text binary converter", "ascii to binary"],
    intro: "Text to Binary Converter turns text into 8-bit binary and decodes binary back into readable text, with full UTF-8 support.",
    steps: ["Paste text or binary.", "Choose the conversion direction.", "Copy the result."],
    faqs: [
      { q: "What encoding does it use?", a: "UTF-8, so accented characters and emoji convert correctly." },
      { q: "How is the binary formatted?", a: "As space-separated 8-bit bytes, the most common readable format." },
      { q: "Is it private?", a: "Yes, conversion happens in your browser." },
    ],
  },
  {
    slug: "roman-numeral-converter", name: "Roman Numeral Converter", category: "developer", status: "live",
    description: "Convert numbers to Roman numerals and Roman numerals back to numbers. Free, instant, in-browser converter (1–3999).",
    keywords: ["roman numeral converter", "number to roman numerals", "roman numerals to number", "roman numeral translator", "convert roman numerals"],
    intro: "Roman Numeral Converter translates between regular numbers and Roman numerals in both directions, covering the standard range 1 to 3999.",
    steps: ["Enter a number or a Roman numeral.", "The converted value appears instantly.", "Copy the result."],
    faqs: [
      { q: "What range is supported?", a: "Standard Roman numerals from 1 (I) to 3999 (MMMCMXCIX)." },
      { q: "Does it validate Roman numerals?", a: "Yes — invalid sequences are flagged rather than mis-converted." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "random-number-generator", name: "Random Number Generator", category: "developer", status: "live",
    description: "Generate random numbers in any range, with optional uniqueness, using the secure Web Crypto API. Free, instant, in-browser.",
    keywords: ["random number generator", "rng", "pick a random number", "random number between", "number picker"],
    intro: "Random Number Generator produces random whole numbers within a range you set — one or many at a time, optionally all unique — using your browser's secure crypto API.",
    steps: ["Set the minimum and maximum.", "Choose how many numbers and whether they must be unique.", "Generate and copy."],
    faqs: [
      { q: "Are the numbers truly random?", a: "They use the cryptographically-secure Web Crypto API, far better than typical pseudo-random functions." },
      { q: "Can I generate unique numbers?", a: "Yes — enable “unique” to draw without repeats (like a lottery draw)." },
      { q: "Is it private?", a: "Yes, generation runs entirely in your browser." },
    ],
  },
  {
    slug: "word-frequency-counter", name: "Word Frequency Counter", category: "text", status: "live",
    description: "Count how often each word appears in your text, ranked by frequency. Free, instant, in-browser word frequency analyser.",
    keywords: ["word frequency counter", "word frequency", "keyword density", "most common words", "word count by frequency"],
    intro: "Word Frequency Counter analyses your text and lists each word with how many times it appears, ranked from most to least frequent — useful for SEO and writing analysis.",
    steps: ["Paste your text.", "Optionally ignore common stop words.", "Review the ranked frequency table."],
    faqs: [
      { q: "Can it ignore common words?", a: "Yes — toggle stop-word filtering to hide words like “the”, “and” and “of”." },
      { q: "Is it case sensitive?", a: "No — words are counted case-insensitively so “The” and “the” are grouped together." },
      { q: "Is my text uploaded?", a: "No, analysis happens entirely in your browser." },
    ],
  },
  {
    slug: "sort-text-lines", name: "Sort Text Lines", category: "text", status: "live",
    description: "Sort lines of text alphabetically or numerically, reverse them, and remove duplicates. Free, instant, in-browser line sorter.",
    keywords: ["sort text", "sort lines", "alphabetical order", "sort list", "remove duplicate lines"],
    intro: "Sort Text Lines orders your lines alphabetically or numerically, can reverse the order, and optionally removes duplicate and blank lines.",
    steps: ["Paste your lines.", "Choose sort order and options.", "Copy the sorted result."],
    faqs: [
      { q: "Can it sort numbers correctly?", a: "Yes — numeric mode sorts by value so 2 comes before 10, unlike plain alphabetical sorting." },
      { q: "Can it remove duplicates?", a: "Yes, there's an option to remove duplicate lines while sorting." },
      { q: "Is it private?", a: "Yes, sorting happens in your browser." },
    ],
  },
  {
    slug: "markdown-preview", name: "Markdown Preview", category: "text", status: "live",
    description: "Write Markdown and see a live HTML preview, then copy the generated HTML. Free, instant, in-browser Markdown previewer.",
    keywords: ["markdown preview", "markdown to html", "markdown editor", "md preview", "markdown viewer"],
    intro: "Markdown Preview renders your Markdown to formatted HTML live as you type, and lets you copy the generated HTML. It supports headings, lists, links, bold, italic, code and quotes.",
    steps: ["Type or paste Markdown on the left.", "See the live preview on the right.", "Copy the HTML if you need it."],
    faqs: [
      { q: "Which Markdown features are supported?", a: "Headings, bold, italic, inline code, code blocks, links, blockquotes and ordered/unordered lists." },
      { q: "Is my content safe?", a: "Input is HTML-escaped before formatting, and everything stays in your browser." },
      { q: "Can I get the HTML output?", a: "Yes, copy the rendered HTML with one click." },
    ],
  },
  {
    slug: "gst-calculator", name: "GST / Sales Tax Calculator", category: "calculator", status: "live",
    description: "Add or remove GST / sales tax from a price at any rate, and see the net, tax and gross amounts. Free, instant calculator.",
    keywords: ["gst calculator", "sales tax calculator", "vat calculator", "add gst", "remove gst"],
    intro: "GST / Sales Tax Calculator adds tax to a net price or extracts the tax from a gross price at any rate, showing the net amount, tax amount and total.",
    steps: ["Enter an amount and tax rate.", "Choose to add or remove tax.", "Read the net, tax and gross figures."],
    faqs: [
      { q: "Can it remove tax from a gross price?", a: "Yes — “remove” mode back-calculates the original net price and the tax included." },
      { q: "Does it work for VAT too?", a: "Yes, it works for any percentage-based tax: GST, VAT or sales tax." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "time-duration-calculator", name: "Time Duration Calculator", category: "calculator", status: "live",
    description: "Calculate the duration between two times in hours and minutes. Free, instant, in-browser time difference calculator.",
    keywords: ["time duration calculator", "time difference", "hours between times", "time calculator", "duration between two times"],
    intro: "Time Duration Calculator works out how much time elapses between a start and end time, in hours and minutes — handy for timesheets and scheduling.",
    steps: ["Enter a start time.", "Enter an end time.", "Read the duration in hours and minutes."],
    faqs: [
      { q: "Does it handle overnight times?", a: "Yes — if the end time is earlier than the start, it assumes the next day." },
      { q: "What format are the results?", a: "Hours and minutes, plus the total in minutes." },
      { q: "Is it private?", a: "Yes, the calculation runs in your browser." },
    ],
  },
  {
    slug: "temperature-converter", name: "Temperature Converter", category: "calculator", status: "live",
    description: "Convert temperatures between Celsius, Fahrenheit and Kelvin instantly. Free, in-browser temperature converter.",
    keywords: ["temperature converter", "celsius to fahrenheit", "fahrenheit to celsius", "celsius to kelvin", "convert temperature"],
    intro: "Temperature Converter instantly translates a temperature between Celsius, Fahrenheit and Kelvin — type any one and the others update.",
    steps: ["Type a value in any unit.", "The other units update instantly.", "Read or copy the result."],
    faqs: [
      { q: "Which units does it support?", a: "Celsius (°C), Fahrenheit (°F) and Kelvin (K)." },
      { q: "Does it handle negative temperatures?", a: "Yes, including values below freezing." },
      { q: "Is it free?", a: "Yes, free and instant in your browser." },
    ],
  },

  // ── Batch 5 — heavier, library-backed tools ──────────────────────────
  {
    slug: "pdf-to-images", name: "PDF to Images (JPG / PNG)", category: "pdf", status: "live",
    description: "Convert each page of a PDF into a high-quality PNG image and download them. Free, private, in-browser — no uploads.",
    keywords: ["pdf to images", "pdf to jpg", "pdf to png", "convert pdf to image", "pdf pages to images"],
    intro: "PDF to Images renders every page of your PDF to a crisp PNG you can download individually. Select several PDFs to convert the whole set in one pass — each document's pages come back as its own .zip, or grab every image together. Rendering happens in your browser, so your file is never uploaded.",
    steps: ["Choose one or more PDF files.", "Pick a render quality.", "Download each page image — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "What image format do I get?", a: "Each page is rendered to a PNG. You can choose a higher scale for sharper output." },
      { q: "Can I convert several PDFs at once?", a: "Yes. Select multiple PDFs and every page of every file is rendered, one document at a time. Each file's pages download as their own .zip, or you can take all the images in a single .zip." },
      { q: "Are my PDF and images uploaded?", a: "No — rendering runs entirely in your browser using PDF.js." },
      { q: "Does it work for multi-page PDFs?", a: "Yes, every page is rendered and offered as a separate download." },
    ],
  },
  {
    slug: "pdf-to-text", name: "PDF to Text", category: "pdf", status: "live",
    description: "Extract all text from a PDF and copy or download it. Free, private, in-browser PDF text extractor — no uploads.",
    keywords: ["pdf to text", "extract text from pdf", "pdf text extractor", "copy text from pdf", "pdf to txt"],
    intro: "PDF to Text pulls the selectable text out of your PDF, page by page, so you can copy or save it as plain text. Select several PDFs to extract the whole set in one pass — each becomes its own .txt file, downloadable together as a .zip. It runs locally in your browser.",
    steps: ["Choose one or more PDF files.", "Wait a moment while the text is extracted.", "Copy or download the text — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Does it work on scanned PDFs?", a: "Only PDFs with real (selectable) text. For scanned image PDFs, use the Image to Text (OCR) tool instead." },
      { q: "Can I extract text from many PDFs at once?", a: "Yes. Select multiple PDFs and each one becomes its own .txt file, processed one at a time. Download them individually or as a single .zip." },
      { q: "Is my PDF uploaded?", a: "No — extraction runs in your browser with PDF.js; nothing is sent to a server." },
      { q: "Does it keep formatting?", a: "It extracts the raw text content; complex layout and styling are not preserved." },
    ],
  },
  {
    slug: "image-to-text", name: "Image to Text (OCR)", category: "image", status: "live",
    description: "Extract text from an image or screenshot using free in-browser OCR. Copy the recognised text instantly — your image is never uploaded.",
    keywords: ["image to text", "ocr", "extract text from image", "picture to text", "photo to text"],
    intro: "Image to Text uses optical character recognition (OCR) to read the text in a photo or screenshot, right in your browser. The recognised text can be copied or downloaded.",
    steps: ["Choose an image containing text.", "Wait while it is recognised (the OCR engine loads on first use).", "Copy the extracted text."],
    faqs: [
      { q: "Does my image get uploaded?", a: "No — OCR runs locally in your browser with Tesseract. The first run downloads the recognition engine." },
      { q: "Which languages are supported?", a: "This tool recognises English text. Clear, high-contrast images give the best results." },
      { q: "Why is the first run slower?", a: "The OCR engine and language data are downloaded once, then cached for subsequent runs." },
    ],
  },
  {
    slug: "background-remover", name: "Background Remover", category: "image", status: "live",
    description: "Remove the background from any image automatically, free and private, right in your browser. Download a transparent PNG — no uploads.",
    keywords: ["background remover", "remove background", "remove bg", "transparent background", "remove image background"],
    intro: "Background Remover uses an AI segmentation model to erase the background from your photo and give you a transparent PNG — all processed locally in your browser, with no uploads.",
    steps: ["Choose an image.", "Wait while the background is removed (the model loads on first use).", "Download your transparent PNG."],
    faqs: [
      { q: "Is my photo uploaded to a server?", a: "No — the AI model runs entirely in your browser. Your image never leaves your device." },
      { q: "Why does the first run take a while?", a: "The background-removal model (several MB) is downloaded once on first use, then cached for next time." },
      { q: "What do I get back?", a: "A PNG with a transparent background, ready to drop onto any colour or design." },
    ],
  },

  // ── Batch 6 ──────────────────────────────────────────────────────────
  // Text
  {
    slug: "fancy-text-generator", name: "Fancy Text Generator", category: "text", status: "live",
    description: "Turn plain text into fancy Unicode fonts — bold, italic, script, bubble, strikethrough and more — to copy into Instagram, TikTok and bios. Free.",
    keywords: ["fancy text generator", "stylish text", "instagram fonts", "cool text", "unicode font generator"],
    intro: "Fancy Text Generator converts your text into dozens of stylish Unicode fonts — bold, italic, cursive, bubble, monospace, strikethrough and more — that you can paste anywhere, including social bios.",
    steps: ["Type your text.", "Browse the generated styles.", "Click a style to copy it."],
    faqs: [
      { q: "How does this work without installing fonts?", a: "It maps your letters to Unicode characters that look stylised, so they display the same everywhere — no font install needed." },
      { q: "Can I use these on Instagram or TikTok?", a: "Yes — copy any style and paste it into your bio, captions or messages." },
      { q: "Is it free?", a: "Yes, free with one-click copy." },
    ],
  },
  {
    slug: "number-to-words", name: "Number to Words Converter", category: "text", status: "live",
    description: "Convert any number or amount into words in English (e.g. 1234 → one thousand two hundred thirty-four) — for checks, invoices and forms. Free, instant.",
    keywords: ["number to words", "amount in words", "convert numbers to words in english", "write check amount in words", "spell number", "currency to words", "number to text", "numbers to words converter"],
    answer: "To write a number in words, type it here and the English spelling appears instantly — for example 1,234 becomes “one thousand two hundred thirty-four”. It handles decimals and very large numbers, which is exactly what you need for writing check amounts, invoices and legal documents. Everything runs in your browser.",
    intro: "Number to Words spells out any number or amount in plain English words — the standard requirement when writing a check, issuing an invoice or filling in official forms where the amount must appear in words as well as figures.",
    steps: ["Enter a number or amount.", "Read the English words instantly.", "Copy the result into your check, invoice or form."],
    faqs: [
      { q: "How do I write a check amount in words?", a: "Type the amount here — e.g. 1,250.45 — and use the whole-number words for the dollar line (“one thousand two hundred fifty and 45/100 dollars” is the common check format, with cents written as a fraction)." },
      { q: "How large a number can it handle?", a: "It handles numbers well into the trillions, including decimals." },
      { q: "Does it do currency wording?", a: "It spells the number; add the currency yourself (“dollars”, “euros”, “rupees”) to match your document's convention." },
      { q: "Is it free?", a: "Yes — free, instant, and nothing you type leaves your browser." },
    ],
  },
  {
    slug: "caesar-cipher", name: "Caesar Cipher / ROT13", category: "text", status: "live",
    description: "Encode and decode text with a Caesar cipher or ROT13 by shifting letters. Free, instant, in-browser cipher tool.",
    keywords: ["caesar cipher", "rot13", "letter shift cipher", "encode decode cipher", "caesar cipher decoder"],
    intro: "Caesar Cipher shifts each letter by a chosen amount to encode or decode text. Set the shift to 13 for classic ROT13.",
    steps: ["Type your text.", "Choose a shift amount (13 = ROT13).", "Copy the encoded or decoded result."],
    faqs: [
      { q: "What is ROT13?", a: "A Caesar cipher with a shift of 13 — applying it twice returns the original text." },
      { q: "Does it keep punctuation?", a: "Yes, only letters are shifted; numbers and symbols are left unchanged." },
      { q: "Is it secure encryption?", a: "No — the Caesar cipher is a simple, easily-broken cipher meant for fun and puzzles, not real security." },
    ],
  },
  {
    slug: "whitespace-remover", name: "Whitespace Remover", category: "text", status: "live",
    description: "Remove extra spaces, tabs and blank lines from text, or trim every line. Free, instant, in-browser whitespace cleaner.",
    keywords: ["whitespace remover", "remove extra spaces", "trim spaces", "remove double spaces", "clean whitespace"],
    intro: "Whitespace Remover collapses repeated spaces, trims each line and can strip blank lines — perfect for tidying up copied or generated text.",
    steps: ["Paste your text.", "Pick which whitespace to remove.", "Copy the cleaned text."],
    faqs: [
      { q: "What can it remove?", a: "Double spaces, tabs, leading/trailing spaces on each line, and blank lines." },
      { q: "Does it touch line breaks?", a: "Only if you enable blank-line removal; single line breaks are preserved otherwise." },
      { q: "Is it private?", a: "Yes, cleaning runs in your browser." },
    ],
  },
  {
    slug: "repeat-text", name: "Repeat Text Generator", category: "text", status: "live",
    description: "Repeat a word, phrase or line any number of times, with an optional separator. Free, instant, in-browser text repeater.",
    keywords: ["repeat text", "text repeater", "repeat word", "duplicate text", "repeat string"],
    intro: "Repeat Text Generator outputs your text repeated as many times as you want, optionally separated by a space, comma or new line.",
    steps: ["Enter your text.", "Set how many times and the separator.", "Copy the repeated output."],
    faqs: [
      { q: "Can I add a separator between repeats?", a: "Yes — choose a new line, space, comma or none." },
      { q: "Is there a limit?", a: "Very large counts are capped to keep your browser responsive." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "online-notepad", name: "Online Notepad", category: "text", status: "live",
    description: "A distraction-free online notepad that auto-saves to your browser. Free, private — your notes never leave your device.",
    keywords: ["online notepad", "notepad online", "text editor online", "quick notes", "scratchpad"],
    intro: "Online Notepad is a simple, distraction-free place to jot notes. Your text auto-saves locally in your browser, so it's there when you come back — and it never leaves your device.",
    steps: ["Start typing.", "Your note auto-saves as you go.", "Come back anytime — it's still here."],
    faqs: [
      { q: "Where are my notes stored?", a: "In your browser's local storage on this device — nothing is uploaded to a server." },
      { q: "Will my note persist?", a: "Yes, until you clear it or clear your browser data. It's per-device and per-browser." },
      { q: "Is there a word count?", a: "Yes, a live word and character count is shown." },
    ],
  },

  // Developer
  {
    slug: "http-status-codes", name: "HTTP Status Codes", category: "developer", status: "live",
    description: "Look up any HTTP status code (200, 301, 404, 500…) with its meaning and category. Free, instant, searchable reference.",
    keywords: ["http status codes", "http status code list", "404 meaning", "500 error", "http response codes"],
    intro: "HTTP Status Codes is a searchable reference for every standard HTTP response code, with its name, category and a plain-English explanation.",
    steps: ["Search by code or keyword.", "Read the meaning and category.", "Use it to debug requests."],
    faqs: [
      { q: "Which codes are included?", a: "All standard 1xx–5xx status codes, grouped by category (informational, success, redirect, client error, server error)." },
      { q: "Can I search by name?", a: "Yes — search “not found”, “redirect” or a number like 404." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "mime-type-lookup", name: "MIME Type Lookup", category: "developer", status: "live",
    description: "Find the MIME type for any file extension, or the extensions for a MIME type. Free, instant, searchable reference.",
    keywords: ["mime type lookup", "content type", "file extension mime", "mime types list", "media type"],
    intro: "MIME Type Lookup maps file extensions to their MIME (content) types and back — useful for setting correct Content-Type headers.",
    steps: ["Search by extension (e.g. .pdf) or type.", "Read the matching MIME type.", "Copy it into your headers."],
    faqs: [
      { q: "What is a MIME type?", a: "A label like application/pdf that tells browsers and servers what kind of file is being sent." },
      { q: "Can I search both ways?", a: "Yes — search by extension or by MIME type." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "css-gradient-generator", name: "CSS Gradient Generator", category: "developer", status: "live",
    description: "Create linear and radial CSS gradients visually and copy the code. Free, instant, in-browser gradient generator.",
    keywords: ["css gradient generator", "gradient generator", "linear gradient css", "background gradient", "css gradient code"],
    intro: "CSS Gradient Generator lets you pick colours and direction to build linear or radial gradients, with a live preview and ready-to-copy CSS.",
    steps: ["Pick two colours and a type.", "Adjust the angle or position.", "Copy the CSS."],
    faqs: [
      { q: "Does it support radial gradients?", a: "Yes — switch between linear and radial, and adjust the angle for linear gradients." },
      { q: "What do I copy?", a: "A ready-to-use background CSS declaration." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "box-shadow-generator", name: "CSS Box Shadow Generator", category: "developer", status: "live",
    description: "Design CSS box-shadows visually with sliders and copy the code. Free, instant, in-browser box-shadow generator.",
    keywords: ["box shadow generator", "css box shadow", "shadow generator", "box-shadow css", "css shadow code"],
    intro: "CSS Box Shadow Generator gives you sliders for offset, blur, spread, colour and inset, with a live preview and copyable box-shadow CSS.",
    steps: ["Adjust the shadow sliders.", "See the live preview.", "Copy the CSS."],
    faqs: [
      { q: "Does it support inset shadows?", a: "Yes — toggle inset on or off." },
      { q: "Can I control the colour and opacity?", a: "Yes, including the shadow colour and its transparency." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "cron-explainer", name: "Cron Expression Explainer", category: "developer", status: "live",
    description: "Explain a cron expression in plain English and see its next run times. Free, instant, in-browser cron parser.",
    keywords: ["cron expression", "cron explainer", "crontab generator", "cron parser", "cron schedule"],
    intro: "Cron Expression Explainer translates a 5-field cron schedule into plain English and lists the upcoming run times, so you can be sure your job runs when you expect.",
    steps: ["Enter a cron expression (e.g. 0 9 * * 1).", "Read the plain-English description.", "Check the next run times."],
    faqs: [
      { q: "What cron format is supported?", a: "Standard 5-field cron: minute, hour, day-of-month, month and day-of-week, including ranges, lists and steps." },
      { q: "Does it show next runs?", a: "Yes — it lists the next several times the schedule will fire." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "json-to-yaml", name: "JSON to YAML Converter", category: "developer", status: "live",
    description: "Convert JSON to YAML and YAML back to JSON instantly. Free, private, in-browser converter with validation.",
    keywords: ["json to yaml", "yaml to json", "json yaml converter", "convert json to yaml", "yaml converter"],
    intro: "JSON to YAML converts between JSON and YAML in both directions, with clear errors for invalid input — handy for config files and CI pipelines.",
    steps: ["Paste JSON or YAML.", "Choose the conversion direction.", "Copy the result."],
    faqs: [
      { q: "Does it convert both ways?", a: "Yes — JSON → YAML and YAML → JSON." },
      { q: "What happens with invalid input?", a: "You get a clear error message instead of broken output." },
      { q: "Is my data uploaded?", a: "No, conversion runs entirely in your browser." },
    ],
  },
  {
    slug: "regex-tester", name: "Regex Tester", category: "developer", status: "live",
    description: "Test regular expressions against your text with live match highlighting and capture groups. Free, instant, in-browser regex tester.",
    keywords: ["regex tester", "regex test online", "regular expression tester", "regex match", "test regex"],
    intro: "Regex Tester runs your regular expression against sample text and highlights every match live, with flags and capture-group details.",
    steps: ["Enter a regex pattern and flags.", "Paste your test text.", "See matches highlighted instantly."],
    faqs: [
      { q: "Which flavour of regex is this?", a: "JavaScript regular expressions, with support for the g, i, m, s and u flags." },
      { q: "Does it show capture groups?", a: "Yes — it lists matches and their captured groups." },
      { q: "Is my text uploaded?", a: "No, matching runs entirely in your browser." },
    ],
  },
  {
    slug: "barcode-generator", name: "Barcode Generator", category: "developer", status: "live",
    description: "Generate barcodes (CODE128, EAN, UPC and more) from any text and download as PNG. Free, instant, in-browser.",
    keywords: ["barcode generator", "create barcode", "code128 generator", "ean barcode", "free barcode maker"],
    intro: "Barcode Generator turns text or numbers into a scannable barcode in several formats and lets you download it as a PNG. It all runs in your browser.",
    steps: ["Enter the value and choose a format.", "Preview the barcode.", "Download the PNG."],
    faqs: [
      { q: "Which barcode formats are supported?", a: "Common 1D formats including CODE128, EAN-13, UPC and CODE39." },
      { q: "Can I download it?", a: "Yes — save the barcode as a PNG image." },
      { q: "Is it free?", a: "Yes, free and generated in your browser." },
    ],
  },

  // Image
  {
    slug: "favicon-generator", name: "Favicon Generator", category: "image", status: "live",
    description: "Generate favicon PNGs in all the standard sizes (16, 32, 48, 180, 192, 512) from one image. Free, private, in-browser.",
    keywords: ["favicon generator", "create favicon", "favicon from image", "favicon png", "site icon generator"],
    intro: "Favicon Generator resizes one image into all the favicon sizes browsers and devices expect, ready to download — processed entirely in your browser.",
    steps: ["Choose a square image.", "Preview the generated sizes.", "Download each favicon PNG."],
    faqs: [
      { q: "Which sizes does it create?", a: "16×16, 32×32, 48×48, 180×180 (Apple), 192×192 and 512×512 (PWA)." },
      { q: "Do I get an .ico file?", a: "It outputs PNGs, which modern browsers fully support via link tags. Many setups no longer need .ico." },
      { q: "Is my image uploaded?", a: "No, resizing happens locally in your browser." },
    ],
  },
  {
    slug: "watermark-image", name: "Add Watermark to Image", category: "image", status: "live",
    description: "Add a text watermark to any image with adjustable position, size and opacity. Free, private, in-browser — no upload.",
    keywords: ["watermark image", "add watermark", "watermark photo", "text watermark", "image watermark online"],
    intro: "Add Watermark to Image stamps custom text across your photo with control over position, size and opacity, then lets you download the result — all in your browser.",
    steps: ["Choose an image and type your watermark.", "Adjust position, size and opacity.", "Download the watermarked image."],
    faqs: [
      { q: "Can I control where the watermark goes?", a: "Yes — choose the position and adjust size and opacity." },
      { q: "Is my image uploaded?", a: "No, watermarking is done locally with your browser's Canvas." },
      { q: "What format is the output?", a: "The watermarked image downloads as a PNG." },
    ],
  },
  {
    slug: "image-color-picker", name: "Image Color Picker", category: "image", status: "live",
    description: "Pick colours from any image and extract its palette as HEX/RGB. Free, private, in-browser color picker — no upload.",
    keywords: ["image color picker", "color picker from image", "get color from image", "extract colors", "image palette"],
    intro: "Image Color Picker lets you click anywhere on an uploaded image to read the exact colour, and extracts a palette of its dominant colours as copyable HEX values.",
    steps: ["Choose an image.", "Click a pixel to read its colour, or view the palette.", "Copy the HEX/RGB value."],
    faqs: [
      { q: "Can I get the dominant colours?", a: "Yes — it shows a palette of the most common colours in the image." },
      { q: "Is my image uploaded?", a: "No, colours are read locally in your browser." },
      { q: "What formats are shown?", a: "HEX and RGB, both copyable." },
    ],
  },
  {
    slug: "meme-generator", name: "Meme Generator", category: "image", status: "live",
    description: "Add bold top and bottom text to any image to make a meme, then download it. Free, private, in-browser meme maker.",
    keywords: ["meme generator", "meme maker", "caption image", "add text to image", "make a meme"],
    intro: "Meme Generator adds the classic bold top and bottom caption to your image and lets you download the finished meme — all processed in your browser.",
    steps: ["Choose an image.", "Type your top and bottom text.", "Download your meme."],
    faqs: [
      { q: "Is my image uploaded?", a: "No, the meme is rendered locally with your browser's Canvas." },
      { q: "Can I style the text?", a: "It uses the classic bold white-with-outline meme style, sized to fit." },
      { q: "What format is the output?", a: "A downloadable PNG." },
    ],
  },

  // Calculator
  {
    slug: "aspect-ratio-calculator", name: "Aspect Ratio Calculator", category: "calculator", status: "live",
    description: "Calculate a missing width or height that keeps your aspect ratio (16:9, 4:3, etc.). Free, instant aspect ratio calculator.",
    keywords: ["aspect ratio calculator", "ratio calculator", "16:9 calculator", "resize ratio", "pixel aspect ratio"],
    intro: "Aspect Ratio Calculator finds the missing dimension that preserves a given ratio — enter a ratio and one side, and it computes the other.",
    steps: ["Enter the aspect ratio (e.g. 16:9).", "Enter a known width or height.", "Read the matching dimension."],
    faqs: [
      { q: "What can it solve?", a: "Given a ratio and one dimension, it finds the other while keeping proportions." },
      { q: "Can I use it for video and images?", a: "Yes — any case where you need to preserve an aspect ratio." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "calorie-calculator", name: "Calorie / TDEE Calculator", category: "calculator", status: "live",
    description: "Estimate your daily calorie needs (BMR and TDEE) from age, sex, height, weight and activity level. Free, instant.",
    keywords: ["calorie calculator", "tdee calculator", "bmr calculator", "daily calorie needs", "maintenance calories"],
    intro: "Calorie / TDEE Calculator estimates your Basal Metabolic Rate and Total Daily Energy Expenditure using the Mifflin-St Jeor formula and your activity level.",
    steps: ["Enter age, sex, height and weight.", "Pick your activity level.", "Read your BMR and daily calorie needs."],
    faqs: [
      { q: "What formula does it use?", a: "The Mifflin-St Jeor equation for BMR, multiplied by an activity factor for TDEE." },
      { q: "Is this medical advice?", a: "No — it's an estimate for general guidance, not a substitute for professional advice." },
      { q: "Is my data stored?", a: "No, the calculation runs entirely in your browser." },
    ],
  },
  {
    slug: "unit-converter", name: "Unit Converter", category: "calculator", status: "live",
    description: "Convert between units of length, weight, temperature, volume, area and speed. Free, instant, in-browser unit converter.",
    keywords: ["unit converter", "measurement converter", "cm to inches", "kg to lbs", "metric converter"],
    intro: "Unit Converter handles everyday conversions across length, weight, temperature, volume, area and speed — pick a category and convert instantly.",
    steps: ["Choose a category.", "Enter a value and pick the from/to units.", "Read the converted value."],
    faqs: [
      { q: "Which categories are supported?", a: "Length, weight/mass, temperature, volume, area and speed." },
      { q: "Does it handle metric and imperial?", a: "Yes — convert freely between metric and imperial units." },
      { q: "Is it free?", a: "Yes, free and instant in your browser." },
    ],
  },
  {
    slug: "add-subtract-days", name: "Date Calculator (Add / Subtract Days)", category: "calculator", status: "live",
    description: "Add or subtract days, weeks, months or years from a date to find the resulting date. Free, instant date calculator.",
    keywords: ["add days to date", "date calculator", "subtract days from date", "days from today", "date plus days"],
    intro: "Date Calculator adds or subtracts days, weeks, months or years from any starting date and shows you the resulting date.",
    steps: ["Pick a start date.", "Enter an amount and unit to add or subtract.", "Read the resulting date."],
    faqs: [
      { q: "Can I subtract as well as add?", a: "Yes — use a negative amount or the subtract option to go backwards in time." },
      { q: "Which units are supported?", a: "Days, weeks, months and years." },
      { q: "Is it private?", a: "Yes, the calculation runs in your browser." },
    ],
  },
  {
    slug: "markup-calculator", name: "Markup & Margin Calculator", category: "calculator", status: "live",
    description: "Calculate selling price, profit, markup % and margin % from cost and price. Free, instant business calculator.",
    keywords: ["markup calculator", "margin calculator", "profit margin", "markup vs margin", "selling price calculator"],
    intro: "Markup & Margin Calculator works out profit, markup percentage and margin percentage from a cost and selling price — essential for pricing decisions.",
    steps: ["Enter your cost and selling price.", "Read the profit, markup % and margin %.", "Adjust to hit your target."],
    faqs: [
      { q: "What's the difference between markup and margin?", a: "Markup is profit as a percentage of cost; margin is profit as a percentage of selling price." },
      { q: "Can it find a price from a target margin?", a: "Enter cost and price to see both percentages; adjust price to reach your target." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "salary-to-hourly", name: "Salary to Hourly Converter", category: "calculator", status: "live",
    description: "Convert an annual salary to hourly, daily, weekly and monthly pay (and back). Free, instant pay converter.",
    keywords: ["salary to hourly", "hourly to salary", "annual salary calculator", "hourly wage calculator", "pay converter"],
    intro: "Salary to Hourly Converter breaks an annual salary down into hourly, daily, weekly and monthly pay based on your working hours — and converts back from an hourly rate.",
    steps: ["Enter a salary or hourly rate.", "Set hours per week and weeks per year.", "Read all the pay breakdowns."],
    faqs: [
      { q: "Can it convert hourly to salary too?", a: "Yes — enter either an annual salary or an hourly rate." },
      { q: "Are taxes included?", a: "No — these are gross figures before tax and deductions." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "dice-roller", name: "Dice Roller & Random Picker", category: "calculator", status: "live",
    description: "Roll virtual dice or pick a random item from a list, using the secure crypto API. Free, instant, in-browser.",
    keywords: ["dice roller", "roll dice online", "random picker", "random name picker", "decision maker"],
    intro: "Dice Roller & Random Picker rolls any number of dice with any number of sides, or picks a random winner from a list you paste — using your browser's secure randomness.",
    steps: ["Choose dice (count and sides), or paste a list.", "Click Roll or Pick.", "See the random result."],
    faqs: [
      { q: "Is the randomness fair?", a: "Yes — it uses the cryptographically-secure Web Crypto API for unbiased results." },
      { q: "Can it pick from a custom list?", a: "Yes — paste names or options and it picks one at random." },
      { q: "Is it free?", a: "Yes, free and instant." },
    ],
  },
  {
    slug: "stopwatch-timer", name: "Stopwatch & Timer", category: "calculator", status: "live",
    description: "A free online stopwatch with laps and a countdown timer with an alarm. Runs in your browser, no sign-up.",
    keywords: ["stopwatch", "online timer", "countdown timer", "stopwatch online", "timer with alarm"],
    intro: "Stopwatch & Timer gives you a precise stopwatch with lap times and a countdown timer that alerts you when it finishes — right in your browser.",
    steps: ["Switch between stopwatch and timer.", "Start, pause and reset as needed.", "For the timer, set a duration and get an alert at zero."],
    faqs: [
      { q: "Does the stopwatch record laps?", a: "Yes — capture lap times while it runs." },
      { q: "Does the timer alert me?", a: "Yes — it plays a sound and shows a notice when the countdown reaches zero." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
  },

  // ── Batch 7 — AI & metadata tools ────────────────────────────────────
  {
    slug: "ai-content-detector", name: "AI Content Detector", category: "text", status: "live", trending: true,
    local: false,
    description: "Free AI content detector. The quick check runs in your browser; an optional deep analysis sends your text to our server for a more accurate score. No sign-up.",
    keywords: ["ai content detector", "ai detector", "ai checker", "chatgpt detector", "detect ai writing", "is this ai written"],
    intro: "AI Content Detector estimates how likely a piece of text was written by AI. The quick check runs entirely in your browser using writing-pattern analysis — sentence-length variance (“burstiness”), repetition, and common AI filler phrases. An optional deep analysis, which you trigger by clicking a button, sends your text to our server (and on to AI models) for a more accurate, blended score; it is analysed for that and not stored.",
    steps: ["Paste the text you want to check.", "Read the instant, in-browser quick-check score and the signals behind it.", "Optionally click “Run deep AI analysis” for a more accurate score — this one sends your text to our server."],
    faqs: [
      { q: "Is this 100% accurate?", a: "No. No AI detector is reliable — even paid ones produce false positives. This is an indicator based on writing patterns and model estimates, not proof. Never use it alone to accuse someone of cheating." },
      { q: "How does it work?", a: "The quick check scores statistical writing signals in your browser (sentence-length variance, repetition, vocabulary diversity, known AI filler phrases). The optional deep analysis blends those with one or more AI detection models run on our server." },
      { q: "Is my text uploaded?", a: "Only if you choose to. The quick check is 100% in your browser. The text is sent to our server (and the AI models it uses) only when you click “Run deep AI analysis” — it's analysed for the score and not stored. Avoid pasting anything sensitive if you use deep analysis." },
    ],
  },
  {
    slug: "ai-image-checker", name: "AI Image Detector", category: "image", status: "live", trending: true,
    description: "Check whether an image was AI-generated by inspecting its metadata and Content Credentials (C2PA) — free, private, in-browser. No upload.",
    keywords: ["ai image detector", "is this image ai", "ai generated image checker", "detect ai image", "c2pa content credentials", "midjourney stable diffusion checker"],
    intro: "AI Image Detector inspects an image's metadata for signs it was AI-generated — embedded Stable Diffusion / ComfyUI prompts, generator software tags, and C2PA Content Credentials from tools like DALL·E and Adobe Firefly. It runs entirely in your browser.",
    steps: ["Choose an image.", "We scan its metadata and content credentials.", "Read the verdict and any AI signals found."],
    faqs: [
      { q: "Can it detect any AI image?", a: "No. It detects AI images that still carry metadata or Content Credentials. If the metadata was stripped (e.g. a screenshot or re-saved file), this check can't tell — analysing raw pixels would require an ML model." },
      { q: "What signals does it look for?", a: "Embedded generation prompts in PNG text chunks (Stable Diffusion/ComfyUI), generator software tags (Midjourney, DALL·E, Firefly, etc.) and C2PA provenance manifests." },
      { q: "Is my image uploaded?", a: "No — the file is read locally in your browser and never sent anywhere." },
    ],
  },
  {
    slug: "image-metadata-viewer", name: "Image Metadata Viewer (EXIF)", category: "image", status: "live", trending: true,
    description: "View and check an image's hidden EXIF metadata online — camera, date, settings and GPS location. A free EXIF viewer and metadata checker in your browser. No upload.",
    keywords: ["image metadata viewer", "exif viewer", "exif data viewer", "metadata checker", "exiftool online", "exif reader", "check image metadata", "see image metadata", "photo metadata", "file metadata viewer", "png metadata viewer", "metadata lookup", "gps from photo", "image metadata reader"],
    answer: "To check an image's metadata, open the photo here — every EXIF field it contains is listed instantly: camera make and model, lens, capture date and time, exposure settings, software used, and GPS coordinates if the photo is geotagged (shown with a map link). The file is read locally in your browser, like a web-based ExifTool — nothing is uploaded.",
    intro: "Image Metadata Viewer reveals the hidden EXIF data inside your photos — camera and lens, capture date, exposure settings and even GPS coordinates — so you can see exactly what a file discloses before you share it. Think of it as an online ExifTool for quick checks: drop in a photo and read every field, all locally in your browser.",
    steps: ["Choose a JPEG, PNG, TIFF or HEIC image.", "Review all the metadata fields found — camera, dates, settings, software.", "Check whether it contains GPS location you may want to remove before sharing."],
    faqs: [
      { q: "How do I check the metadata of an image?", a: "Open the image on this page — all embedded EXIF metadata is extracted and listed immediately, with no software to install. It works like ExifTool, but online and without the file leaving your device." },
      { q: "Which formats are supported?", a: "JPEG carries the richest EXIF; PNG, TIFF and HEIC files can also include metadata (creation software, timestamps, text chunks), which is shown when present." },
      { q: "Does it show where a photo was taken?", a: "Yes — if the photo embeds GPS coordinates, they're shown with a map link so you can see the exact location. Use the Metadata Remover to strip them before sharing." },
      { q: "Why does my image show no metadata?", a: "Social media platforms (WhatsApp, Instagram, Facebook…) and many messaging apps strip EXIF on upload, and screenshots never have camera EXIF. Only originals straight from a camera or phone carry full metadata." },
      { q: "Is my photo uploaded?", a: "No — metadata is read locally in your browser; the image never leaves your device." },
    ],
    related: ["image-metadata-remover", "compress-image", "heic-to-jpg"],
  },
  {
    slug: "image-metadata-remover", name: "Image Metadata Remover", category: "image", status: "live", trending: true,
    description: "Remove EXIF and all hidden metadata (including GPS location) from an image for privacy. Free, in-browser, no upload — download a clean copy.",
    keywords: ["image metadata remover", "remove exif", "strip metadata", "remove gps from photo", "clear exif data", "remove photo location"],
    intro: "Image Metadata Remover strips EXIF and all embedded metadata — including GPS location — from your photo by re-encoding it cleanly, so you can share it without revealing where or when it was taken. Select several photos to clean them all at once and download them as a .zip. Everything happens in your browser.",
    steps: ["Choose one or more images.", "We show what metadata it contains, then strip it by re-encoding.", "Download the clean copy, or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "What gets removed?", a: "All EXIF/metadata — camera info, timestamps, GPS location and any embedded thumbnails — by re-encoding the image fresh." },
      { q: "Can I clean many photos at once?", a: "Yes. Select multiple images and each is re-encoded metadata-free, then offered as individual downloads or a single .zip." },
      { q: "Will the image quality change?", a: "It re-encodes once; choose PNG for lossless output or JPEG for a smaller file. Dimensions stay the same." },
      { q: "Is my photo uploaded?", a: "No — stripping happens locally; your images never leave your device." },
    ],
  },

  // ── BATCH 8 — trending additions (2026) ───────────────────────────────
  {
    slug: "heic-to-jpg", name: "HEIC to JPG", category: "image", status: "live", trending: true,
    description: "Convert iPhone HEIC/HEIF photos to JPG for free, right in your browser. No upload, no app — decode and download instantly.",
    keywords: ["heic to jpg", "heic to jpeg", "convert heic", "iphone photo to jpg", "heif to jpg"],
    answer: "HEIC to JPG converts Apple's High Efficiency Image format (used by iPhones) into the universally supported JPG. It's needed because many websites, forms and Windows apps can't open HEIC. This tool decodes the HEIC file and re-encodes it as JPG entirely in your browser, so your photo is never uploaded to a server.",
    intro: "iPhones save photos as HEIC to keep files small, but lots of sites and apps can't open them. HEIC to JPG converts them to the universal JPG format, right in your browser.",
    steps: ["Choose a HEIC or HEIF photo.", "Wait a moment while it decodes (the decoder loads on first use).", "Keep JPG selected and click “Convert & download”."],
    faqs: [
      { q: "Why won't my iPhone photo open on Windows or a website?", a: "Because it's in HEIC format, which many apps and upload forms don't support. Converting to JPG fixes it everywhere." },
      { q: "Is my photo uploaded?", a: "No — the HEIC file is decoded and converted locally in your browser." },
      { q: "Will I lose quality?", a: "JPG is re-encoded at high quality (92%). For most photos the difference is invisible." },
    ],
    related: ["jpg-to-png", "compress-image", "resize-image"], updated: "2026-07-01",
  },
  {
    slug: "webp-to-jpg", name: "WebP to JPG", category: "image", status: "live",
    description: "Convert WebP images to JPG for free, instantly, in your browser. No upload — pick JPG and download.",
    keywords: ["webp to jpg", "webp to jpeg", "convert webp", "webp converter", "change webp to jpg"],
    answer: "WebP to JPG converts Google's WebP image format into the widely compatible JPG. WebP saves images downloaded from the web often use, but some editors and older apps can't open them. This converter re-encodes the image to JPG entirely in your browser, filling any transparency with white, so nothing is uploaded.",
    intro: "WebP is great for the web but awkward in older apps and editors. WebP to JPG converts it to the universal JPG format, in your browser.",
    steps: ["Choose a WebP image.", "Keep JPG selected as the target format.", "Click “Convert & download”."],
    faqs: [
      { q: "Why convert WebP to JPG?", a: "Some editors, email clients and older software can't open WebP. JPG works everywhere." },
      { q: "Are my images uploaded?", a: "No — conversion runs entirely in your browser." },
    ],
    related: ["jpg-to-webp", "png-to-webp", "jpg-to-png"], updated: "2026-07-01",
  },
  {
    slug: "jpg-to-webp", name: "JPG to WebP", category: "image", status: "live",
    description: "Convert JPG images to WebP for smaller, faster-loading files — free and in your browser. No upload required.",
    keywords: ["jpg to webp", "jpeg to webp", "convert to webp", "webp converter", "image to webp"],
    answer: "JPG to WebP converts standard JPG photos into Google's WebP format, which typically produces 25–35% smaller files at the same visual quality — ideal for faster-loading websites. This tool re-encodes the image to WebP entirely in your browser, so your photo is never uploaded.",
    intro: "WebP files are noticeably smaller than JPG at the same quality, which speeds up websites. JPG to WebP converts your images in the browser.",
    steps: ["Choose a JPG image.", "Keep WebP selected as the target format.", "Click “Convert & download”."],
    faqs: [
      { q: "Why use WebP?", a: "WebP images are usually 25–35% smaller than JPG at similar quality, so pages load faster and use less bandwidth." },
      { q: "Are my images uploaded?", a: "No — conversion runs entirely in your browser." },
    ],
    related: ["webp-to-jpg", "png-to-webp", "compress-image"], updated: "2026-07-01",
  },
  {
    slug: "png-to-webp", name: "PNG to WebP", category: "image", status: "live",
    description: "Convert PNG images to WebP for much smaller files that keep transparency — free and in your browser. No upload.",
    keywords: ["png to webp", "convert png to webp", "webp converter", "png webp", "shrink png"],
    answer: "PNG to WebP converts PNG images into Google's WebP format, which supports transparency like PNG but produces far smaller files — often 60–80% smaller for graphics. This tool re-encodes the image to WebP entirely in your browser, so nothing is uploaded.",
    intro: "PNG keeps transparency but the files are large. WebP keeps transparency too, at a fraction of the size. PNG to WebP converts them in your browser.",
    steps: ["Choose a PNG image.", "Keep WebP selected as the target format.", "Click “Convert & download”."],
    faqs: [
      { q: "Does WebP keep PNG transparency?", a: "Yes — WebP supports an alpha channel, so transparent areas are preserved." },
      { q: "How much smaller are the files?", a: "For flat graphics and logos, WebP is often 60–80% smaller than PNG." },
    ],
    related: ["jpg-to-webp", "webp-to-jpg", "compress-image"], updated: "2026-07-01",
  },
  {
    slug: "avif-to-jpg", name: "AVIF to JPG", category: "image", status: "live",
    description: "Convert AVIF images to JPG for free, in your browser. Open modern AVIF files anywhere by converting them to JPG. No upload.",
    keywords: ["avif to jpg", "avif to jpeg", "convert avif", "open avif file", "avif converter"],
    answer: "AVIF to JPG converts the modern AV1-based AVIF image format into the universally supported JPG. AVIF offers excellent compression but many apps and editors still can't open it. This tool decodes the AVIF (which your browser supports) and re-encodes it as JPG locally, so nothing is uploaded.",
    intro: "AVIF is a highly efficient modern image format, but support in apps is still catching up. AVIF to JPG converts it to the universal JPG, in your browser.",
    steps: ["Choose an AVIF image.", "Keep JPG selected as the target format.", "Click “Convert & download”."],
    faqs: [
      { q: "Why can't I open AVIF files?", a: "AVIF is new — many editors and older apps don't support it yet. Converting to JPG makes it open everywhere." },
      { q: "Is my image uploaded?", a: "No — conversion happens locally in your browser." },
    ],
    related: ["webp-to-jpg", "jpg-to-png", "compress-image"], updated: "2026-07-01",
  },
  {
    slug: "pdf-page-numbers", name: "Add Page Numbers to PDF", category: "pdf", status: "live",
    description: "Add page numbers to a PDF for free, in your browser — choose position, start number and “n / total” format. No uploads.",
    keywords: ["add page numbers to pdf", "pdf page numbers", "number pdf pages", "insert page numbers pdf"],
    answer: "This tool stamps page numbers onto every page of a PDF. You choose the position (left, centre or right), the starting number, and whether to show a plain number or “n / total”. The numbers are drawn into the file with pdf-lib entirely in your browser, so your document is never uploaded.",
    intro: "Add clean, printed page numbers to any PDF — pick the position and starting number, and download the numbered file. Select several PDFs to number the whole set in one pass, either restarting the count in each file or running it continuously across all of them. Everything runs in your browser.",
    steps: ["Choose one or more PDF files.", "Pick the position and starting number.", "Click “Add page numbers & download” — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Can I start numbering from a specific page number?", a: "Yes — set the “Start at” value and the first page takes that number, incrementing from there." },
      { q: "Can I number several PDFs at once?", a: "Yes. Select multiple PDFs and choose whether each file restarts at your start number or the count carries on across the whole set — useful when the PDFs are consecutive chapters of one document." },
      { q: "Is my PDF uploaded?", a: "No — the page numbers are added locally in your browser." },
    ],
    related: ["watermark-pdf", "organize-pdf", "merge-pdf"], updated: "2026-07-01",
  },
  {
    slug: "watermark-pdf", name: "Add Watermark to PDF", category: "pdf", status: "live", trending: true,
    description: "Add a text watermark to every page of a PDF for free, in your browser — adjustable opacity, size and angle. No uploads.",
    keywords: ["add watermark to pdf", "pdf watermark", "watermark pdf free", "stamp pdf confidential"],
    answer: "This tool stamps a text watermark — like “CONFIDENTIAL” or “DRAFT” — across every page of a PDF, with adjustable opacity, font size and a diagonal or horizontal angle. The watermark is drawn into the file with pdf-lib entirely in your browser, so your document is never uploaded to a server.",
    intro: "Mark a PDF as confidential, draft or your own with a text watermark on every page. Adjust the opacity and angle, then download — or drop in a whole set of PDFs to stamp them all with the same watermark in one pass and download them as a .zip. All in your browser.",
    steps: ["Choose one or more PDF files.", "Type your watermark text and adjust opacity, size and angle.", "Click “Add watermark & download” — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Does it watermark every page?", a: "Yes — the text is applied to all pages of the document." },
      { q: "Can I watermark a whole folder of PDFs at once?", a: "Yes. Select multiple PDFs and the same watermark is stamped on every page of every file, processed one at a time, then offered individually or as a single .zip." },
      { q: "Is my PDF uploaded?", a: "No — watermarking happens locally in your browser." },
    ],
    related: ["pdf-page-numbers", "organize-pdf", "watermark-image"], updated: "2026-07-01",
  },
  {
    slug: "organize-pdf", name: "Organize PDF Pages", category: "pdf", status: "live",
    description: "Reorder and delete pages in a PDF for free, in your browser — rearrange the sequence and remove unwanted pages. No uploads.",
    keywords: ["organize pdf", "reorder pdf pages", "delete pdf pages", "rearrange pdf", "remove pages from pdf"],
    answer: "Organize PDF lets you rearrange and delete pages in a PDF. Load a file, move pages up or down into the order you want, remove any you don't need, then rebuild the document — all with pdf-lib in your browser, so the file is never uploaded.",
    intro: "Rearrange or drop pages from a PDF without any upload. Reorder the pages, delete the ones you don't need, and download the tidied-up file.",
    steps: ["Choose a PDF file.", "Use the arrows to reorder pages and ✕ to remove them.", "Click “Save reorganized PDF”."],
    faqs: [
      { q: "Can I delete specific pages?", a: "Yes — remove any page from the list, then save. The new PDF contains only the pages you kept, in your chosen order." },
      { q: "Is my PDF uploaded?", a: "No — reorganizing happens entirely in your browser." },
    ],
    related: ["split-pdf", "merge-pdf", "rotate-pdf"], updated: "2026-07-01",
  },
  {
    slug: "sip-calculator", name: "SIP Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate the future value of a monthly SIP (Systematic Investment Plan) for free — see invested amount, estimated returns and total value.",
    keywords: ["sip calculator", "systematic investment plan calculator", "mutual fund sip", "sip returns calculator"],
    answer: "A SIP calculator estimates what a monthly Systematic Investment Plan could grow to. Enter your monthly investment, expected annual return and time period, and it computes the future value using the compound-growth annuity formula, splitting the result into the amount you invested and the estimated returns. Returns are illustrative, not guaranteed.",
    intro: "See how a monthly SIP could grow over time. Enter your monthly amount, an expected annual return and the number of years to estimate your maturity value.",
    steps: ["Enter your monthly investment amount.", "Enter the expected annual return (%) and time in years.", "Read the invested amount, estimated returns and total value."],
    faqs: [
      { q: "How is the SIP value calculated?", a: "It uses the future-value-of-annuity formula with monthly compounding, assuming each instalment is invested at the start of the month." },
      { q: "Are the returns guaranteed?", a: "No — market returns vary. The result is an estimate for planning, based on the rate you enter." },
    ],
    related: ["compound-interest-calculator", "fd-calculator", "loan-emi-calculator"], updated: "2026-07-01",
  },
  {
    slug: "fd-calculator", name: "FD Calculator", category: "calculator", status: "live",
    description: "Calculate fixed deposit maturity and interest for free — enter amount, rate, term and compounding frequency. Instant and private.",
    keywords: ["fd calculator", "fixed deposit calculator", "fd maturity calculator", "fd interest calculator"],
    answer: "An FD calculator works out the maturity value of a fixed deposit. Enter the deposit amount, annual interest rate, term and compounding frequency (quarterly is typical), and it applies the compound-interest formula to show the interest earned and the final maturity value. The figure is before any tax (TDS).",
    intro: "Work out what a fixed deposit will be worth at maturity. Enter the amount, interest rate, term and how often interest compounds.",
    steps: ["Enter the deposit amount.", "Enter the interest rate, term and compounding frequency.", "Read the interest earned and maturity value."],
    faqs: [
      { q: "How often do FDs compound?", a: "Most banks compound quarterly, but you can choose annually, half-yearly, quarterly or monthly here." },
      { q: "Is the result after tax?", a: "No — it's the gross maturity value before any TDS or income tax on the interest." },
    ],
    related: ["sip-calculator", "compound-interest-calculator", "loan-emi-calculator"], updated: "2026-07-01",
  },
  {
    slug: "curl-converter", name: "cURL Converter", category: "developer", status: "live", trending: true,
    description: "Convert a cURL command to JavaScript fetch and Python requests code for free, in your browser. Paste curl, copy the code — safe for commands with tokens.",
    keywords: ["curl converter", "curlconverter", "curl to fetch", "curl to python", "curl to python requests", "convert curl command", "curl command converter", "curl to javascript"],
    answer: "A cURL converter turns a curl command into equivalent code in another language. Paste a curl command and this tool parses its method, headers, body and URL, then generates ready-to-use JavaScript (fetch) and Python (requests) snippets. It runs entirely in your browser, so commands containing tokens or keys are never uploaded.",
    intro: "Turn any curl command into JavaScript fetch and Python requests code. Paste a command — from API documentation, a Stack Overflow answer or your browser's network tab — and the method, URL, headers, body, auth and cookies are parsed into clean, ready-to-paste snippets. Unlike most curl converters, this one runs entirely in your browser, so commands carrying API keys or session tokens never touch a server.",
    steps: ["Paste a cURL command (e.g. from your browser's network tab).", "Read the generated fetch and requests code.", "Copy the snippet you need."],
    faqs: [
      { q: "How do I get a curl command from Chrome DevTools?", a: "Open DevTools → Network tab, right-click the request you want, then Copy → Copy as cURL. Paste it here and the equivalent fetch and requests code is generated instantly." },
      { q: "Does it convert curl to Python requests?", a: "Yes — every command is converted to both Python (requests) and JavaScript (fetch) at once, so you can copy whichever you need." },
      { q: "Which flags are supported?", a: "Common ones: -X/--request, -H/--header, -d/--data (and variants), -u/--user and -b/--cookie. Unknown flags are skipped." },
      { q: "Is my command uploaded?", a: "No — parsing and conversion happen entirely in your browser, so it's safe for commands with tokens." },
    ],
    related: ["json-formatter", "jwt-decoder", "url-encoder"], updated: "2026-07-16",
  },
  {
    slug: "json-to-typescript", name: "JSON to TypeScript", category: "developer", status: "live",
    description: "Generate TypeScript interfaces from JSON for free, in your browser. Paste JSON, get typed interfaces with nested types inferred.",
    keywords: ["json to typescript", "json to interface", "generate typescript types", "json to ts type"],
    answer: "JSON to TypeScript generates TypeScript interfaces from a sample JSON object. Paste JSON and this tool infers the type of each field — strings, numbers, booleans, arrays and nested objects (which become their own named interfaces) — and outputs ready-to-paste interface definitions. It all runs in your browser, so your data is never uploaded.",
    intro: "Turn a sample JSON payload into TypeScript interfaces. Paste the JSON and get typed interfaces with nested objects and arrays inferred automatically.",
    steps: ["Paste a JSON object or array.", "Read the generated TypeScript interfaces.", "Copy them into your project."],
    faqs: [
      { q: "Does it handle nested objects and arrays?", a: "Yes — nested objects become their own interfaces, and arrays infer their element type (with a union if the items differ)." },
      { q: "Is my JSON uploaded?", a: "No — type generation runs entirely in your browser." },
    ],
    related: ["json-formatter", "json-to-yaml", "csv-to-json"], updated: "2026-07-01",
  },

  // ── BATCH 9 — Video & Audio + photo/signature ─────────────────────────
  {
    slug: "mp4-to-mp3", name: "MP4 to MP3", category: "media", status: "live", trending: true,
    description: "Extract the audio from a video and download it as an MP3 — free and in your browser. No upload; runs via ffmpeg.wasm.",
    keywords: ["mp4 to mp3", "video to mp3", "extract audio from video", "convert mp4 to mp3", "video to audio"],
    answer: "MP4 to MP3 extracts the audio track from a video and saves it as an MP3 file. Choose a video, pick a quality (128–320 kbps), and the tool re-encodes just the audio using FFmpeg compiled to WebAssembly — entirely in your browser, so the video is never uploaded. The engine downloads once on first use, then is cached.",
    intro: "Pull the soundtrack, podcast or music out of a video and save it as an MP3. Everything runs in your browser via ffmpeg.wasm — nothing is uploaded.",
    steps: ["Choose a video file (MP4, MOV, WebM, etc.).", "Pick an MP3 quality (192 kbps is a good default).", "Click Extract, then download the MP3."],
    faqs: [
      { q: "Is my video uploaded?", a: "No — the audio is extracted locally in your browser via ffmpeg.wasm. Only the engine binary is downloaded (once)." },
      { q: "Why is the first run slower?", a: "The FFmpeg engine (~32 MB) loads on first use, then it's cached for the rest of your session." },
      { q: "What video formats work?", a: "Most common ones — MP4, MOV, WebM, MKV and more — as long as they contain an audio track." },
    ],
    related: ["video-to-gif", "trim-video", "text-to-speech"], updated: "2026-07-01",
  },
  {
    slug: "video-to-gif", name: "Video to GIF", category: "media", status: "live", trending: true,
    description: "Convert a video clip into an animated GIF — free, in your browser. Set fps, size and duration. No upload; runs via ffmpeg.wasm.",
    keywords: ["video to gif", "mp4 to gif", "turn video into gif", "make a gif from video", "convert video to gif", "video to gif free", "gif maker"],
    answer: "To turn a video into a GIF, load the clip, pick a start time and duration, set the frame rate and width, and the tool renders an animated GIF using a two-pass palette for clean colours — all via FFmpeg in your browser (ffmpeg.wasm), so nothing is uploaded. Keep clips short (a few seconds) to keep the GIF small.",
    intro: "Turn a short video clip into a shareable animated GIF. Choose the segment, frame rate and size — it all runs in your browser via ffmpeg.wasm, with no upload, no watermark and no sign-up.",
    steps: ["Choose a video file.", "Set the start time, duration, fps and width.", "Click “Make GIF” and download it."],
    faqs: [
      { q: "How do I turn a video into a GIF?", a: "Load the video here, choose which few seconds to convert, set the frame rate and width, and click Make GIF. The GIF is rendered locally and downloads straight to your device — free, with no watermark." },
      { q: "Can I convert a Twitch clip or Imgur video to a GIF?", a: "Yes — download the clip to your device first (as an MP4 or WebM file), then load it here. The tool converts any local video file; it can't fetch from a URL because everything runs in your browser." },
      { q: "Can I make a GIF with audio?", a: "No — the GIF format itself has no sound. If you need audio, keep the clip as a video: trim it with the Trim Video tool instead, or compress it for sharing." },
      { q: "Can the GIF have a transparent background?", a: "Videos don't carry transparency, so a GIF converted from video always has a solid background. Transparent GIFs have to be authored from transparent source images." },
      { q: "Why keep the clip short?", a: "GIFs are large and memory-heavy. A few seconds at a modest width and fps keeps the file small and avoids exceeding browser memory." },
      { q: "Is my video uploaded?", a: "No — the GIF is rendered locally in your browser via ffmpeg.wasm." },
    ],
    related: ["mp4-to-mp3", "trim-video", "compress-image"], updated: "2026-07-16",
  },
  {
    slug: "trim-video", name: "Trim Video", category: "media", status: "live",
    description: "Cut a shorter clip from a video for free, in your browser — pick start and end, no re-encoding, no quality loss. No upload.",
    keywords: ["trim video", "cut video", "crop video length", "video cutter", "shorten video online"],
    answer: "Trim Video cuts a clip out of a longer video between a start and end time. It copies the original streams without re-encoding, so it's fast and there's no quality loss. Processing runs via FFmpeg in your browser (ffmpeg.wasm), so your footage is never uploaded to a server.",
    intro: "Cut a shorter clip from a video by choosing a start and end point. Because it copies the stream rather than re-encoding, it's fast and lossless — and it all runs in your browser.",
    steps: ["Choose a video file and let it load.", "Set the start and end times in seconds.", "Click “Trim & export” and download the clip."],
    faqs: [
      { q: "Does trimming reduce quality?", a: "No — it copies the original video and audio streams without re-encoding, so quality is preserved." },
      { q: "Is my video uploaded?", a: "No — trimming happens locally in your browser via ffmpeg.wasm." },
    ],
    related: ["mp4-to-mp3", "video-to-gif", "compress-image"], updated: "2026-07-01",
  },
  {
    slug: "passport-photo-maker", name: "Passport Photo Maker", category: "image", status: "live", trending: true,
    description: "Crop a photo to passport or visa size (US 2×2, UK, EU, Canada) for free, in your browser — plus a 6×4 print sheet. No upload, no watermark.",
    keywords: ["passport photo maker", "passport size photo maker", "passport photo crop", "passport photo cutter online", "us passport photo cropping tool", "crop passport size photo", "passport size photo", "visa photo crop", "2x2 photo maker", "passport photo online free", "id photo maker"],
    answer: "A passport photo maker crops and sizes your photo to an official passport or visa specification — for example 2×2 inches (600×600 px) for the US and India, or 35×45 mm for the UK, EU and Schengen. This tool lets you zoom and position the head, then download the photo at the exact pixel size plus a 6×4 inch print sheet of copies, all in your browser.",
    intro: "Create a correctly sized passport or visa photo for the US, UK, EU or Canada. Position your face, then download a single photo at the exact dimensions or a 6×4 print sheet — all in your browser.",
    steps: ["Choose a clear, front-facing photo.", "Pick your country/size and use zoom and position to centre the head.", "Download the photo, or a 6×4 inch print sheet of copies."],
    faqs: [
      { q: "How do I crop a photo to US passport size (2×2)?", a: "Pick the US preset — it crops to exactly 2×2 inches (600×600 px at 300 DPI), the size required for US passports, green card applications and US visa photos. Zoom and position until the head fills 50–69% of the height, then download." },
      { q: "Which countries and sizes are supported?", a: "US and India (2×2 in / 600×600 px), UK, EU and Schengen visas (35×45 mm), Canada (50×70 mm), and more — each preset applies the official dimensions automatically." },
      { q: "Is my photo uploaded?", a: "No — the photo is cropped and resized locally in your browser and never sent to a server." },
      { q: "Will it pass official checks?", a: "It produces the correct pixel dimensions and a print sheet, but you're responsible for meeting pose, expression and background rules. Many authorities now reject AI-enhanced photos, so this tool only crops and resizes — it doesn't alter your face." },
      { q: "How do I get a white background?", a: "Use the Background Remover first, place the cut-out on white, then bring it here to size it." },
    ],
    related: ["background-remover", "crop-image", "resize-image"], updated: "2026-07-01",
  },
  {
    slug: "signature-generator", name: "Signature Generator", category: "image", status: "live",
    description: "Draw or type your signature and download it as a transparent PNG — free and in your browser. Perfect for signing documents. No upload.",
    keywords: ["signature generator", "draw signature online", "create signature", "electronic signature maker", "signature png"],
    answer: "A signature generator lets you create a digital signature you can drop into documents. Draw it with your mouse or finger, or type your name in a handwriting-style font, then download it as a PNG with a transparent background. Everything is created in your browser, so your signature is never uploaded.",
    intro: "Create a digital signature by drawing it or typing your name in a signature font, then download it as a transparent PNG to drop into PDFs, emails and documents.",
    steps: ["Choose Draw or Type mode.", "Draw your signature or type your name and pick a style.", "Download the transparent PNG."],
    faqs: [
      { q: "Does the PNG have a transparent background?", a: "Yes — so it sits cleanly on top of any document or form." },
      { q: "Is my signature uploaded?", a: "No — it's created entirely in your browser and never sent anywhere." },
    ],
    related: ["watermark-pdf", "passport-photo-maker", "crop-image"], updated: "2026-07-01",
  },

  // ── Batch 10: media + PDF gaps ─────────────────────────────────────────
  {
    slug: "compress-video", name: "Compress Video", category: "media", status: "live", trending: true,
    description: "Compress MP4 and other videos to a smaller file size for free, right in your browser. Quality presets and optional 720p downscale — no upload, no watermark.",
    keywords: ["compress video", "reduce video size", "video compressor", "make video smaller", "shrink mp4", "compress mp4"],
    answer: "To compress a video, choose a quality preset (and optionally scale it down to 720p) and the tool re-encodes it to H.264 MP4 at a smaller size. It runs entirely in your browser via ffmpeg.wasm, so your video is never uploaded. In-browser encoding is single-threaded, so large files can be slow — shorter clips work best.",
    intro: "Compress Video shrinks the file size of MP4, MOV, WebM and other videos by re-encoding them to efficient H.264, with a quality preset and an optional 720p downscale for bigger savings. It runs locally in your browser using ffmpeg.wasm — your video is never uploaded and there’s no watermark.",
    steps: ["Choose a video file.", "Pick a quality preset and, optionally, scale down to 720p.", "Click Compress, wait for it to encode, then download the smaller MP4."],
    faqs: [
      { q: "How much smaller will my video get?", a: "It depends on the source, but re-encoding an unoptimised phone or screen-recording video at the Balanced preset often cuts size by 40–70%. Scaling to 720p saves more." },
      { q: "Why is it slow for big files?", a: "In-browser video encoding is single-threaded, so a large or long video can take a while and may hit browser memory limits. A shorter clip or a lower resolution is faster." },
      { q: "Is my video uploaded?", a: "No — compression happens entirely in your browser. The only download is the one-time video engine (~32 MB), which is cached afterwards." },
    ],
    related: ["trim-video", "video-to-gif", "mp4-to-mp3"],
  },
  {
    slug: "mute-video", name: "Remove Audio from Video", category: "media", status: "live",
    description: "Remove the audio track from a video (mute it) for free, in your browser. Keeps the original video quality — no upload, no re-encoding.",
    keywords: ["mute video", "remove audio from video", "silence video", "delete sound from video", "strip audio from mp4"],
    answer: "To remove audio from a video, load the file and the tool drops the audio track while copying the video stream untouched — so there’s no quality loss and it’s near-instant. Everything runs in your browser via ffmpeg.wasm; your video is never uploaded.",
    intro: "Remove Audio from Video strips the sound out of a clip while leaving the video exactly as it was. Because the video stream is copied rather than re-encoded, it’s fast and lossless. It runs locally in your browser — nothing is uploaded.",
    steps: ["Choose a video file.", "Click “Remove audio”.", "Download the silent video."],
    faqs: [
      { q: "Will the video quality change?", a: "No. Only the audio track is removed; the video is copied bit-for-bit, so quality is identical to the original." },
      { q: "Which formats work?", a: "MP4, MOV and WebM work best. The output keeps the same format as your input." },
      { q: "Is my video uploaded?", a: "No — it’s processed entirely in your browser." },
    ],
    related: ["trim-video", "compress-video", "mp4-to-mp3"],
  },
  {
    slug: "audio-converter", name: "Audio Converter (MP3 / WAV / OGG / M4A)", category: "media", status: "live",
    description: "Convert audio between MP3, WAV, OGG and M4A for free, in your browser. Choose the bitrate — no upload, no sign-up.",
    keywords: ["audio converter", "convert audio", "mp3 converter", "wav to mp3", "m4a to mp3", "ogg converter", "convert to wav"],
    answer: "To convert audio, choose your target format (MP3, WAV, OGG or M4A) and, for lossy formats, a bitrate — the tool transcodes the file with ffmpeg.wasm right in your browser. Your audio is never uploaded. You can also extract audio from a video file the same way.",
    intro: "Audio Converter changes an audio file’s format between MP3, WAV, OGG and M4A, with a choice of bitrate for the lossy formats. You can also feed it a video to pull the audio out. It runs locally in your browser using ffmpeg.wasm — nothing is uploaded.",
    steps: ["Choose an audio (or video) file.", "Pick the output format and, if asked, a bitrate.", "Click Convert and download the result."],
    faqs: [
      { q: "Which conversions are supported?", a: "Any direction between MP3, WAV, OGG and M4A, plus extracting audio from common video files." },
      { q: "What bitrate should I choose?", a: "192 kbps is a good default for music. Use 320 kbps for the best quality, or 128 kbps for the smallest files. WAV is lossless and has no bitrate setting." },
      { q: "Is my audio uploaded?", a: "No — conversion happens entirely in your browser." },
    ],
    related: ["mp4-to-mp3", "trim-audio", "compress-video"],
  },
  {
    slug: "trim-audio", name: "Trim Audio", category: "media", status: "live",
    description: "Cut an audio clip to a start and end time for free, in your browser. Lossless stream copy — no upload, no re-encoding.",
    keywords: ["trim audio", "cut audio", "audio cutter", "trim mp3", "cut mp3 online", "shorten audio", "make ringtone"],
    answer: "To trim audio, load the file, set a start and end time, and the tool copies just that section out — losslessly and near-instantly, since it doesn’t re-encode. It runs in your browser via ffmpeg.wasm; your audio is never uploaded.",
    intro: "Trim Audio cuts an MP3, WAV, OGG or M4A file down to the section you want, using a start and end time. It copies the stream rather than re-encoding, so it’s fast and there’s no quality loss — great for making ringtones or clipping a recording. Runs locally in your browser.",
    steps: ["Choose an audio file.", "Set the start and end time (in seconds).", "Click “Trim & export” and download the clip."],
    faqs: [
      { q: "Will trimming reduce quality?", a: "No. The selected section is copied without re-encoding, so it’s identical to the source." },
      { q: "Can I make a ringtone with this?", a: "Yes — trim to the section you want and download it. For iPhone you’ll typically want an M4A input." },
      { q: "Is my audio uploaded?", a: "No — trimming happens entirely in your browser." },
    ],
    related: ["audio-converter", "mp4-to-mp3", "trim-video"],
  },
  {
    slug: "delete-pdf-pages", name: "Delete PDF Pages", category: "pdf", status: "live", trending: true,
    description: "Remove pages from a PDF for free, right in your browser. Tap the pages to delete and download the rest — no upload, no sign-up.",
    keywords: ["delete pdf pages", "remove pages from pdf", "delete page from pdf", "remove pdf page", "pdf page remover"],
    answer: "To delete pages from a PDF, load the file, tap the page numbers you want to remove, and download the rebuilt PDF with those pages gone. Everything runs in your browser using pdf-lib — your document is never uploaded.",
    intro: "Delete PDF Pages removes the pages you don’t want from a PDF and rebuilds it from the ones you keep. Just tap the pages to drop and download the result. Select several PDFs to strip the same page numbers out of every file at once — handy for removing a cover sheet or fax header from a whole folder of scans. It runs entirely in your browser, so your document never leaves your device.",
    steps: ["Choose one or more PDF files.", "Tap the pages you want to delete (or type the page numbers for a batch).", "Click download to save the PDF without them — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Can I remove several pages at once?", a: "Yes — tap every page you want to delete, then download once. At least one page must remain." },
      { q: "Can I delete the same pages from many PDFs at once?", a: "Yes. Select multiple PDFs and type the page numbers to remove, e.g. “1, 4-6”, and they're stripped from every file. A file that would be left with no pages fails on its own row without stopping the rest." },
      { q: "Does this change the other pages?", a: "No. The pages you keep are copied across unchanged; only the ones you selected are removed." },
      { q: "Is my PDF uploaded?", a: "No — the PDF is edited entirely in your browser and never sent to a server." },
    ],
    related: ["organize-pdf", "split-pdf", "merge-pdf"],
  },
  {
    slug: "voice-recorder", name: "Voice Recorder", category: "media", status: "live",
    description: "Record your voice or any audio online for free, right in your browser. Pause, play back, and download as WebM or MP3 — no upload, no sign-up.",
    keywords: ["voice recorder", "audio recorder", "record voice online", "online mic recorder", "record audio", "sound recorder"],
    answer: "To record your voice online, click Start recording and allow microphone access — the tool captures audio directly in your browser with a live level meter. Stop when done, play it back, and download it as WebM or convert to MP3. Nothing is uploaded; the recording stays on your device.",
    intro: "Voice Recorder captures audio from your microphone right in the browser, with a live level meter and pause/resume. When you’re done you can play it back and download it as a WebM file or convert it to MP3. Nothing is uploaded — the recording never leaves your device.",
    steps: ["Click “Start recording” and allow microphone access.", "Speak — pause and resume as needed.", "Stop, play it back, and download as WebM or MP3."],
    faqs: [
      { q: "Where is my recording saved?", a: "Only in your browser, in memory, until you download it. It is never uploaded to any server." },
      { q: "What format do I get?", a: "WebM (Opus audio) by default, which every modern browser records. You can convert it to MP3 in one click, which runs locally via ffmpeg.wasm." },
      { q: "Why can’t it access my microphone?", a: "Your browser must be granted mic permission, and the page must be served over HTTPS. Also make sure no other app is using the mic." },
    ],
    related: ["trim-audio", "audio-converter", "mp4-to-mp3"],
  },
  {
    slug: "screen-recorder", name: "Screen Recorder", category: "media", status: "live", trending: true,
    description: "Record your screen online for free, right in your browser — with optional microphone narration. Download as WebM. No upload, no watermark, no sign-up.",
    keywords: ["screen recorder", "record screen online", "screen capture", "record my screen", "free screen recorder", "browser screen recorder"],
    answer: "To record your screen, click record and choose a screen, window or tab to share; optionally include your microphone for narration. The capture runs entirely in your browser and downloads as a WebM video. Nothing is uploaded and there’s no watermark. Screen recording needs a desktop browser — it isn’t available on most phones.",
    intro: "Screen Recorder captures your screen, a window or a browser tab directly in your browser, with an option to record your microphone for narration. The result downloads as a WebM video with no watermark and no upload. Note that screen capture requires a desktop browser (Chrome, Edge or Firefox) — it isn’t supported on most mobile devices.",
    steps: ["Optionally tick “record my microphone”.", "Click record and choose the screen, window or tab to capture.", "Click Stop (or the browser’s “Stop sharing”), then download the WebM."],
    faqs: [
      { q: "Is there a watermark or time limit?", a: "No watermark and no imposed time limit — you’re bounded only by your device’s memory, since the whole recording is held in the browser until you download it." },
      { q: "Can I record system audio?", a: "When you share a tab or screen, Chrome and Edge let you include its audio (tick the option in the share dialog). You can also add your microphone for narration." },
      { q: "Does it work on mobile?", a: "Generally no — the screen-capture API isn’t available on most mobile browsers. Use a desktop browser." },
      { q: "How do I get an MP4?", a: "Download the WebM, then run it through the Compress Video tool, which can output MP4." },
    ],
    related: ["compress-video", "video-to-gif", "trim-video"],
  },
  {
    slug: "sign-pdf", name: "Fill & Sign PDF", category: "pdf", status: "live", trending: true,
    description: "Fill and sign a PDF online for free — type into form fields, draw or upload your signature, place both anywhere, and download. No upload, no sign-up.",
    keywords: ["fill and sign pdf", "sign pdf", "pdf sign and fill", "fill and sign pdf free", "how to fill and sign a pdf", "add signature to pdf", "sign a pdf for free", "fill out and sign pdf", "esign pdf", "sign document online"],
    answer: "To fill and sign a PDF for free: open it here, type any text you need (names, dates, addresses) and click the page to place it, then draw your signature — or upload a PNG — and click where it should go. Download the finished PDF. Everything is processed in your browser and never uploaded, so there's no account, watermark or fee.",
    intro: "Fill & Sign PDF lets you complete and sign any PDF form without printing it. Use the Fill text tool to type names, dates and other details and place them exactly where the form needs them — on any page. Then draw your signature with a mouse or finger, or upload a transparent PNG, and click to place and size it. Your PDF, text and signature are processed entirely in your browser, so nothing is uploaded.",
    steps: ["Choose a PDF file.", "Type any text to fill in and click the page to place it — repeat for every field, on any page.", "Draw your signature (or upload a PNG), click to place it, then download the filled and signed PDF."],
    faqs: [
      { q: "How do I fill and sign a PDF for free?", a: "Open the PDF here, switch to “Fill text” to type and place any details the form asks for, then switch to “Signature” to draw or upload your signature and place it. Click “Fill & sign — download PDF”. It's free, with no account, watermark or upload." },
      { q: "Can I fill in text, not just sign?", a: "Yes — the Fill text tool lets you type anything (name, date, address, checkbox marks like “X”) and click the page to place it, as many times as you need across every page." },
      { q: "Is this a legally binding signature?", a: "It adds a visible signature image to the document, which is what most everyday forms need. It is not a cryptographic digital signature (PKI); for that, use a certificate-based service." },
      { q: "Can I sign on more than one page?", a: "Yes. Move between pages with the Prev/Next buttons and place text or signatures wherever they're needed before downloading — everything is applied in one pass." },
      { q: "Is my document uploaded?", a: "No. The PDF, your text and your signature never leave your device — filling and signing happens entirely in your browser." },
    ],
    related: ["signature-generator", "delete-pdf-pages", "watermark-pdf"],
  },

  // ── Batch 11: generators + image (wave 2) ──────────────────────────────
  {
    slug: "svg-to-png", name: "SVG to PNG", category: "image", status: "live",
    description: "Convert SVG to PNG for free, right in your browser. Choose the output scale (up to 8×) for a crisp, high-resolution image — no upload, no sign-up.",
    keywords: ["svg to png", "convert svg to png", "svg to image", "rasterize svg", "svg png converter", "export svg as png"],
    answer: "To convert an SVG to PNG, load the file and pick an output scale (2× or higher for a sharp result), then download the PNG. The SVG is rendered to a canvas entirely in your browser, so it’s never uploaded.",
    intro: "SVG to PNG rasterises a vector SVG into a PNG image at the resolution you choose — handy when a site or app needs a bitmap instead of a vector. Pick a scale up to 8× for crisp output. It runs in your browser using the Canvas API, so your file is never uploaded.",
    steps: ["Choose an SVG file.", "Pick an output scale (higher = larger, sharper PNG).", "Click “Download PNG”."],
    faqs: [
      { q: "Why is my PNG blurry?", a: "SVGs are vector, so increase the scale (e.g. 3× or 4×) to render more pixels for a sharp PNG at the size you need." },
      { q: "My SVG has no set size — what happens?", a: "If the SVG has no intrinsic width/height, a default 512×512 base is used before scaling. Add a width/height or viewBox to the SVG for exact control." },
      { q: "Is my file uploaded?", a: "No — the SVG is rendered to PNG entirely in your browser." },
    ],
    related: ["jpg-to-png", "favicon-generator", "compress-image"],
  },
  {
    slug: "screenshot-beautifier", name: "Screenshot Beautifier", category: "image", status: "live", trending: true,
    description: "Make screenshots look polished — add padding, a clean background, rounded corners and a soft shadow. Free, in your browser, no watermark, no upload.",
    keywords: ["screenshot beautifier", "beautify screenshot", "pretty screenshots", "add background to screenshot", "screenshot frame", "polish screenshot"],
    answer: "To beautify a screenshot, load your image and adjust the padding, background, corner radius and shadow — a live preview updates as you go — then download the polished PNG. Everything is composed in your browser and never uploaded.",
    intro: "Screenshot Beautifier turns a plain screenshot into a share-ready image with padding, a tasteful background, rounded corners and a soft shadow — perfect for docs, slides and social posts. It composes everything on a canvas in your browser, with no watermark and no upload.",
    steps: ["Choose a screenshot (or copy one and paste it anywhere on the site).", "Adjust background, padding, corner radius and shadow.", "Download the polished PNG."],
    faqs: [
      { q: "Is there a watermark?", a: "No. The exported PNG is clean, with nothing added beyond the styling you choose." },
      { q: "Can I paste a screenshot instead of uploading?", a: "Yes — copy a screenshot to your clipboard and paste it anywhere on the site; you’ll be offered this tool among the image actions." },
      { q: "Is my image uploaded?", a: "No — it’s composed in your browser with the Canvas API." },
    ],
    related: ["crop-image", "resize-image", "compress-image"],
  },
  {
    slug: "collage-maker", name: "Photo Collage Maker", category: "image", status: "live",
    description: "Make a photo collage from 2–6 images for free, in your browser. Choose a grid layout, gap and corners, then download the PNG — no upload, no watermark.",
    keywords: ["collage maker", "photo collage", "picture collage", "combine photos", "photo grid maker", "make a collage"],
    answer: "To make a collage, select 2–6 photos and the tool arranges them in a clean grid; adjust the gap, corner radius and background, then download the PNG. Your photos are combined in your browser and never uploaded.",
    intro: "Photo Collage Maker combines 2–6 photos into a tidy grid, with controls for the gap between photos, corner rounding and background colour. The layout is chosen automatically for the number of photos. It all runs in your browser using the Canvas API — no upload, no watermark.",
    steps: ["Choose 2–6 images.", "Adjust the gap, corner radius and background.", "Download the collage as a PNG."],
    faqs: [
      { q: "How many photos can I use?", a: "Between 2 and 6. The grid layout is picked automatically to suit the count." },
      { q: "Will my photos be cropped?", a: "Each photo is cover-fitted into its cell (centre-cropped) so the grid stays even. Crop them first if you want a specific framing." },
      { q: "Are my photos uploaded?", a: "No — the collage is built entirely in your browser." },
    ],
    related: ["crop-image", "resize-image", "jpg-to-pdf"],
  },
  {
    slug: "code-to-image", name: "Code to Image", category: "developer", status: "live", trending: true,
    description: "Turn a code snippet into a clean, shareable image for free. Themes, backgrounds and a window frame — rendered in your browser, no upload, no sign-up.",
    keywords: ["code to image", "code screenshot", "carbon alternative", "code snippet image", "beautiful code image", "share code image"],
    answer: "To turn code into an image, paste your snippet, pick a theme and background, and download a PNG. The image is drawn on a canvas in your browser with lightweight syntax highlighting — your code is never uploaded.",
    intro: "Code to Image turns a snippet into a polished PNG for blog posts, slides and social — with a window frame, colour themes and tasteful backgrounds. It renders on a canvas in your browser using a system monospace font and lightweight, language-agnostic highlighting, so nothing is uploaded and export always works.",
    steps: ["Paste your code.", "Choose a theme, backdrop and padding.", "Download the PNG."],
    faqs: [
      { q: "Which languages are supported?", a: "Highlighting is language-agnostic — it colours strings, numbers, comments and common keywords across most languages, so any snippet looks good without picking a language." },
      { q: "Is there a watermark?", a: "No. The exported image contains only your code and the styling you choose." },
      { q: "Is my code uploaded?", a: "No — the image is drawn entirely in your browser." },
    ],
    related: ["json-formatter", "screenshot-beautifier", "base64"],
  },
  {
    slug: "email-signature-generator", name: "Email Signature Generator", category: "text", status: "live",
    description: "Create a professional email signature for free. Fill in your details, preview it live, and copy it straight into Gmail or Outlook. No upload, no sign-up.",
    keywords: ["email signature generator", "email signature", "gmail signature", "outlook signature", "signature maker", "html email signature"],
    answer: "To make an email signature, fill in your name, title, contact details and an accent colour, preview it live, then click “Copy signature” and paste it into your email client’s signature settings. It’s built as email-safe HTML in your browser and never uploaded.",
    intro: "Email Signature Generator builds a clean, professional signature from your details, using table-based, inline-styled HTML that email clients render reliably. Preview it live, then copy it as a formatted signature (for Gmail/Outlook settings) or as raw HTML. Everything happens in your browser.",
    steps: ["Fill in your name, title, company and contact details.", "Pick an accent colour and check the live preview.", "Click “Copy signature” and paste it into your email settings."],
    faqs: [
      { q: "How do I add it to Gmail?", a: "Click “Copy signature”, then in Gmail go to Settings → General → Signature, and paste. Outlook and Apple Mail have similar signature settings." },
      { q: "Why table-based HTML?", a: "Email clients strip modern CSS. Inline-styled tables are the one layout approach that renders consistently across Gmail, Outlook and the rest." },
      { q: "Are my details uploaded?", a: "No — the signature is generated entirely in your browser." },
    ],
    related: ["signature-generator", "qr-code-generator", "slug-generator"],
  },
  {
    slug: "invoice-generator", name: "Invoice Generator", category: "calculator", status: "live", trending: true,
    description: "Create and download a professional invoice PDF for free. Add line items, tax/GST and your currency (incl. ₹) — built in your browser, no upload, no sign-up.",
    keywords: ["invoice generator", "free invoice", "create invoice", "invoice maker", "invoice pdf", "gst invoice", "billing invoice"],
    answer: "To create an invoice, fill in your business and client details, add line items with quantities and rates, set a tax or GST rate, and download the PDF. Totals update live and the invoice is generated in your browser with pdf-lib — nothing is uploaded, and your draft is saved locally.",
    intro: "Invoice Generator builds a clean, professional invoice you can download as a PDF — with your business and client details, line items, automatic totals, and a configurable tax or GST line in your chosen currency (including ₹). Everything runs in your browser using pdf-lib; your draft is saved in this browser and never uploaded.",
    steps: ["Fill in your business, client, invoice number and currency.", "Add line items with quantity and rate, and set a tax/GST rate.", "Download the invoice as a PDF."],
    faqs: [
      { q: "Does it support GST / VAT?", a: "Yes — set a tax label (GST, VAT, Tax) and a percentage, and it’s calculated and shown as a separate line on the invoice." },
      { q: "Is my invoice data saved anywhere?", a: "Only in your own browser, as a draft, so you can come back to it. It is never uploaded to a server." },
      { q: "Can I use rupees?", a: "Yes — choose ₹ (INR) among the currencies. The on-screen symbol is ₹; the PDF uses “Rs” for maximum compatibility." },
    ],
    related: ["gst-calculator", "markup-calculator", "signature-generator"],
  },

  // ── Batch 12: PDF security (qpdf) ──────────────────────────────────────
  {
    slug: "protect-pdf", name: "Protect PDF (Add Password)", category: "pdf", status: "live", trending: true,
    description: "Password-protect a PDF with strong AES-256 encryption, free and in your browser. Nothing is uploaded — your PDF and password never leave your device.",
    keywords: ["protect pdf", "password protect pdf", "encrypt pdf", "add password to pdf", "lock pdf", "secure pdf"],
    answer: "To password-protect a PDF, choose the file, set a password, and download the encrypted copy. Encryption uses AES-256 and runs entirely in your browser via qpdf, so your PDF and password are never uploaded.",
    intro: "Protect PDF adds a password to a PDF using strong AES-256 encryption, so it can only be opened by someone who knows the password. Select several PDFs to apply the same password to the whole set in one pass and download them together as a .zip. It runs entirely in your browser using qpdf compiled to WebAssembly — your document and password never leave your device.",
    steps: ["Choose one or more PDF files.", "Enter and confirm a password.", "Click Protect and download the encrypted PDF — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "How strong is the encryption?", a: "It uses AES-256, the modern standard supported by current PDF readers." },
      { q: "Can I password-protect several PDFs at once?", a: "Yes. Select multiple PDFs and the same password is applied to each one, encrypted one file at a time, then offered individually or as a single .zip." },
      { q: "Can the password be recovered if I forget it?", a: "No. There's no backdoor — if you lose the password, the PDF can't be opened. Store it safely." },
      { q: "Is my PDF uploaded?", a: "No. Encryption happens in your browser; the file and password never leave your device. The only download is the one-time engine (~1.3 MB)." },
    ],
    related: ["unlock-pdf", "sign-pdf", "compress-pdf"],
  },
  {
    slug: "unlock-pdf", name: "Unlock PDF (Remove Password)", category: "pdf", status: "live", trending: true,
    description: "Remove a known password from a PDF, free and in your browser. Enter the password and download an unlocked copy — nothing is uploaded.",
    keywords: ["unlock pdf", "remove pdf password", "decrypt pdf", "remove password from pdf", "pdf password remover"],
    answer: "To unlock a PDF you can already open, choose the file, enter its password, and download a copy with the password removed. It works only with the correct password — this is self-service unlocking, not cracking — and runs entirely in your browser via qpdf.",
    intro: "Unlock PDF removes the password from a PDF you have the password for, so you don't have to type it every time you open the file. It only works when you provide the correct password (it is not a cracking tool). Select several PDFs that share a password to unlock the whole set in one pass and download them together as a .zip. Everything runs in your browser using qpdf via WebAssembly — your PDF and password are never uploaded.",
    steps: ["Choose one or more password-protected PDFs.", "Enter the password.", "Click Unlock and download the password-free copy — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Can this crack a PDF I don't have the password for?", a: "No. It requires the correct password — it removes protection for documents you're allowed to open, it doesn't break encryption." },
      { q: "Can I unlock several PDFs at once?", a: "Yes, as long as they share the same password. Select multiple PDFs and the password is tried on each one; any file that uses a different password simply fails on its own row without stopping the rest of the queue." },
      { q: "What if I get a wrong-password error?", a: "Double-check the password. If the PDF isn't actually encrypted, there's nothing to remove." },
      { q: "Is my PDF uploaded?", a: "No. Unlocking happens entirely in your browser; the file and password never leave your device." },
    ],
    related: ["protect-pdf", "compress-pdf", "sign-pdf"],
  },
  {
    slug: "image-upscaler", name: "Image Upscaler", category: "image", status: "live",
    description: "Enlarge an image 2×, 3× or 4× with high-quality resampling, free and in your browser. Download a bigger PNG — no upload, no watermark.",
    keywords: ["image upscaler", "enlarge image", "upscale image", "increase image resolution", "make image bigger", "resize image up"],
    answer: "To upscale an image, choose a file and a scale (2×, 3× or 4×); the tool enlarges it in steps with high-quality smoothing and gives you a larger PNG. It runs in your browser — the image is never uploaded. It smooths as it enlarges but doesn't invent new detail the way AI super-resolution does.",
    intro: "Image Upscaler enlarges a photo or graphic by 2×, 3× or 4× using stepped, high-quality resampling for a smoother result than a single big jump. It's handy when you need a bigger version of an image for print or display. Everything runs in your browser — nothing is uploaded, and there's no watermark. Note that resampling enlarges and smooths; it doesn't reconstruct detail that isn't there.",
    steps: ["Choose an image.", "Pick a scale (2×, 3× or 4×).", "Click Upscale and download the enlarged PNG."],
    faqs: [
      { q: "Is this AI super-resolution?", a: "No. It uses high-quality browser resampling, which enlarges and smooths the image. It won't hallucinate fine detail like AI models, but it's instant, private and needs no huge model download." },
      { q: "Why is there a size limit?", a: "Very large canvases can exhaust browser memory, so output is capped at 8000px per side. Choose a smaller scale for big source images." },
      { q: "Is my image uploaded?", a: "No — upscaling happens entirely in your browser." },
    ],
    related: ["resize-image", "compress-image", "crop-image"],
  },
	  {
	    slug: "paraphrasing-tool", name: "Paraphrasing Tool", category: "text", status: "live", trending: true,
	    description: "Paraphrase any text online for free. Rewrite sentences with synonyms and restructured phrasing — runs in your browser, no upload, no sign-up.",
	    keywords: ["paraphrasing tool", "paraphrase online", "rewrite text", "text rewriter", "sentence rephraser", "rephrase tool"],
	    answer: "A paraphrasing tool rewrites text by swapping words with synonyms and adjusting sentence structure to produce a new version that keeps the original meaning. It helps avoid repetition, improves clarity, or reaches a different reading level. This tool runs entirely in your browser with no API calls — your text never leaves your device.",
	    intro: "Paraphrasing Tool rewrites your text by substituting synonyms and restructuring sentences to produce a fresh version that keeps the original meaning. It's useful for avoiding repetition, simplifying complex sentences, or generating alternative phrasings for essays, articles and social posts. Everything runs in your browser — nothing is uploaded.",
	    steps: ["Paste the text you want to paraphrase.", "Choose a mode: Standard (light rewrite) or Fluency (stronger restructuring).", "Click Paraphrase, review the result, and copy it."],
	    faqs: [
	      { q: "Is this AI-powered?", a: "No — it uses a large synonym dictionary and sentence-level restructuring rules. It's not powered by an AI language model, so it's instant, private, and works offline." },
	      { q: "Will the meaning stay the same?", a: "The tool keeps the original meaning as much as possible. Technical terms are preserved and only common words are swapped." },
	      { q: "Is my text uploaded?", a: "No — paraphrasing runs entirely in your browser. The text you paste never leaves your device." },
	    ],
	    related: ["word-counter", "find-and-replace", "case-converter"],
	  },
	  {
	    slug: "text-summarizer", name: "Text Summarizer", category: "text", status: "live", trending: true,
	    description: "Summarize any text into key points for free. Extract sentences by importance — runs in your browser, no upload, no length limit.",
	    keywords: ["text summarizer", "summarize text", "article summarizer", "summary generator", "text summary tool"],
	    answer: "A text summarizer condenses long articles, papers or documents into a shorter version containing only the most important sentences. This tool uses extractive summarization — it scores each sentence by relevance using TF-IDF and keyword analysis, then picks the top ones. No AI model is needed, so it's instant and private. Everything runs in your browser.",
	    intro: "Text Summarizer condenses long articles, essays or documents into a shorter version containing only the key sentences. It uses extractive summarization — scoring each sentence by keyword frequency and relevance — to identify what matters most. No data is sent to a server; everything runs locally in your browser.",
	    steps: ["Paste the text you want to summarize.", "Choose how many sentences to keep (shorter = more compressed).", "Click Summarize and copy the result."],
	    faqs: [
	      { q: "How does it decide which sentences to keep?", a: "It uses extractive summarization: each sentence is scored by keyword frequency and position. The highest-scoring sentences are kept up to your chosen count." },
	      { q: "Can it summarise long documents?", a: "Yes — there's no length limit beyond your device's memory. Paste entire articles or chapters." },
	      { q: "Is this AI?", a: "It's a deterministic scoring algorithm, not a generative AI model. That makes it instant, private, and predictable — the same input always gives the same summary." },
	      { q: "Is my text uploaded?", a: "No — summarization runs entirely in your browser." },
	    ],
	    related: ["word-counter", "paraphrasing-tool", "word-frequency-counter"],
	  },
	  {
	    slug: "prompt-generator", name: "AI Prompt Generator", category: "text", status: "live", trending: true,
	    description: "Generate structured, effective prompts for ChatGPT, Claude, Gemini and other AI tools. Fill in the blanks — free, in-browser, no upload.",
	    keywords: ["ai prompt generator", "prompt builder", "chatgpt prompts", "claude prompts", "prompt engineering tool", "ai prompt template"],
	    answer: "An AI prompt generator helps you write better prompts by building them from reusable templates. Pick a task — summarise, write, analyse, code, explain — fill in the details, and get a structured prompt with clear instructions, context and formatting. This tool generates templates locally in your browser; no data is uploaded and no AI API is called.",
	    intro: "AI Prompt Generator builds effective prompts for ChatGPT, Claude, Gemini and other AI tools using proven templates. Pick a task type, fill in your details, and get a structured prompt ready to paste. Everything runs in your browser.",
	    steps: ["Choose a task type: Summarise, Write, Analyse, Explain, Code or Custom.", "Fill in the details like topic, tone and length.", "Copy the generated prompt and paste it into your AI tool."],
	    faqs: [
	      { q: "Does this connect to an AI?", a: "No — it generates the prompt text for you to paste into ChatGPT, Claude or any other AI. No AI API is called from this site." },
	      { q: "Can I customise the prompt?", a: "Yes — after generating a prompt you can edit it further before pasting it. The generated output is a starting point." },
	      { q: "Is my data uploaded?", a: "No — prompt generation happens entirely in your browser." },
	    ],
	    related: ["ask", "paraphrasing-tool", "text-summarizer"],
	  },
	  {
	    slug: "serp-preview", name: "SERP Preview Tool", category: "developer", status: "live", trending: true,
	    description: "Preview how your page appears in Google search results. Test title tags, meta descriptions and URLs — see exactly what users see. Free, in-browser.",
	    keywords: ["serp preview", "search snippet preview", "google snippet preview", "meta tag preview", "seo title preview", "serp simulator"],
	    answer: "A SERP preview tool shows a live mockup of how your page will appear in Google search results. Type your title tag, meta description and URL, and see them rendered exactly as Google displays them — with character counts and truncation warnings. It helps you optimise your snippet to attract more clicks. All processing is done in your browser.",
	    intro: "SERP Preview Tool shows a live Google-style preview of your page's search snippet. Type your title, meta description and URL, and you'll see exactly how they appear in search results — with character counters that warn you before Google truncates your text.",
	    steps: ["Enter your page title tag (55–60 chars recommended).", "Enter your meta description (150–160 chars recommended).", "Optionally enter the URL. Read the preview and adjust until it looks right."],
	    faqs: [
	      { q: "How long should my title be?", a: "Google typically displays the first 55–60 characters. Longer titles are truncated with an ellipsis. The counter turns amber when you're near the limit." },
	      { q: "How long should my meta description be?", a: "Around 150–160 characters is the sweet spot. Much longer and Google may truncate it." },
	      { q: "Is this data sent anywhere?", a: "No — everything runs in your browser. Your titles and descriptions are never uploaded." },
	    ],
	    related: ["slug-generator", "http-status-codes", "html-encoder"],
	  },
	  {
	    slug: "robots-txt-generator", name: "Robots.txt Generator", category: "developer", status: "live",
	    description: "Generate a robots.txt file for your website. Add allow and disallow rules, sitemap URL and crawl delay — free, in-browser, instant.",
	    keywords: ["robots.txt generator", "generate robots.txt", "robots txt file", "seo robots", "crawl rules generator"],
	    answer: "A robots.txt generator creates a robots.txt file that tells search engine crawlers which parts of your site they may or may not access. Add allow/disallow rules for specific user-agents, a sitemap URL and an optional crawl delay. The generated file is built in your browser and ready to paste — nothing is uploaded.",
	    intro: "Robots.txt Generator builds a robots.txt file from your allow, disallow and sitemap rules. Add directives per user-agent, set a crawl delay, and download or copy the file — all in your browser.",
	    steps: ["Add a rule: choose a user-agent, then add paths to allow or disallow.", "Optionally add your sitemap URL and crawl delay.", "Copy the generated robots.txt or download it."],
	    faqs: [
	      { q: "Where do I put my robots.txt file?", a: "Upload it to the root of your website (example.com/robots.txt). Most CMS and hosting platforms let you add it via file manager or settings." },
	      { q: "Can I block specific crawlers?", a: "Yes — each rule is applied to a specific user-agent. You can block Googlebot while allowing Bingbot, for example." },
	      { q: "Is my data uploaded?", a: "No — the robots.txt is generated entirely in your browser." },
	    ],
	    related: ["serp-preview", "slug-generator", "sitemap-generator"],
	  },
	  {
	    slug: "crypto-profit-calculator", name: "Crypto Profit Calculator", category: "calculator", status: "live", trending: true,
	    description: "Calculate your crypto profit, ROI and total value from buy and sell prices. Free, instant crypto investment calculator — runs in your browser, no sign-up.",
	    keywords: ["crypto profit calculator", "crypto roi calculator", "bitcoin profit calculator", "crypto investment calculator", "crypto pnl calculator"],
	    answer: "A crypto profit calculator works out your profit or loss on a cryptocurrency trade. Enter the buy price, sell price and quantity — it shows the total return, profit/loss and ROI percentage. All calculations run locally in your browser; no data is stored or uploaded.",
	    intro: "Crypto Profit Calculator shows your profit or loss from a cryptocurrency trade. Enter your buy price, sell price and quantity, and it instantly works out your return, profit/loss and ROI percentage. Everything runs in your browser.",
	    steps: ["Enter the buy price per coin and the number of coins.", "Enter the sell price per coin.", "Read your total return, profit/loss, and ROI percentage."],
	    faqs: [
	      { q: "Does it include fees?", a: "No — it calculates gross profit/loss from price difference. Deduct exchange and network fees separately for your net figure." },
	      { q: "Can I use it for any cryptocurrency?", a: "Yes — it works for any coin or token where you know the buy and sell prices." },
	      { q: "Is my data stored?", a: "No — the calculation runs entirely in your browser." },
	    ],
	    related: ["compound-interest-calculator", "fd-calculator", "percentage-calculator"],
	  },
	  {
	    slug: "satoshi-converter", name: "Satoshi to BTC Converter", category: "calculator", status: "live", trending: true,
	    description: "Convert between Bitcoin (BTC) and satoshis instantly. Also converts to USD, EUR and other fiat with the current price. Free, in-browser, no sign-up.",
	    keywords: ["satoshi to btc", "btc to satoshi", "satoshi converter", "bitcoin units", "btc converter", "satoshi calculator"],
	    answer: "A satoshi converter translates between Bitcoin (BTC) and its smallest unit, the satoshi (1 BTC = 100,000,000 satoshis). It also shows the fiat value in USD, EUR, GBP and more using a live price feed (fetched from a public API on load). The conversion math is done in your browser; the only network request is for the current BTC price.",
	    intro: "Satoshi Converter translates between Bitcoin (BTC) and satoshis, and shows the equivalent value in USD, EUR, GBP, INR and JPY using a current BTC price. Simply type in any unit — BTC, satoshis or fiat — and all the others update instantly. The price is fetched on page load; conversions run in your browser.",
	    steps: ["Type a value in BTC, satoshis, or any fiat currency.", "All other fields update instantly.", "Copy the converted value you need."],
	    faqs: [
	      { q: "How many satoshis are in one Bitcoin?", a: "1 BTC = 100,000,000 satoshis (one hundred million)." },
	      { q: "Where does the price come from?", a: "The current BTC price is loaded once from a public API (CoinGecko) when the page opens. All conversions are calculated locally." },
	      { q: "Is my data uploaded?", a: "No — only the BTC price is fetched; your input values never leave your browser." },
	    ],
	    related: ["crypto-profit-calculator", "unit-converter", "percentage-calculator"],
	  },
	  {
	    slug: "qr-code-reader", name: "QR Code Reader", category: "image", status: "live", trending: true,
	    description: "Read and decode QR codes from any image or screenshot — free, in-browser, private. Upload a QR code image and see the content instantly.",
	    keywords: ["qr code reader", "qr scanner online", "read qr code from image", "qr code decoder", "qr code scan", "barcode reader online"],
	    answer: "A QR code reader decodes QR codes from images. Upload a screenshot or photo of a QR code — or paste one from your clipboard — and the tool reads the encoded text, URL or data. It runs entirely in your browser using the jsQR library; your image is never uploaded.",
	    intro: "QR Code Reader decodes QR codes from any image you upload or paste. Drop a screenshot or photo of a QR code and it instantly reads the encoded content — a URL, text or other data. Everything runs in your browser; your image is never uploaded to a server.",
	    steps: ["Upload an image containing a QR code (screenshot, photo, etc.), or paste one from clipboard.", "The tool scans the image and shows the decoded content.", "If it's a URL, click to open it; otherwise copy the text."],
	    faqs: [
	      { q: "What formats can I upload?", a: "Any image format your browser supports — JPG, PNG, WebP, GIF, BMP. Screenshots work best." },
	      { q: "Is my image uploaded?", a: "No — the QR code is decoded locally in your browser using jsQR." },
	      { q: "Can I scan from my camera?", a: "This tool reads from images you upload. For camera scanning, use your phone's native camera app which can also detect QR codes." },
	    ],
	    related: ["qr-code-generator", "image-to-text", "image-color-picker"],
	  },
	  // ── Batch 14: Crypto, finance & utility tools ─────────────────────────
	{
	  slug: "ethereum-unit-converter", name: "Ethereum Unit Converter (ETH / Gwei / Wei)", category: "developer", status: "live", trending: true,
	  description: "Convert between ETH, Gwei and Wei instantly with exact BigInt precision. Essential for Ethereum developers, gas calculations and smart contract work. Free, in-browser.",
	  keywords: ["ethereum unit converter", "eth to gwei", "gwei to eth", "wei to eth", "eth to wei", "gwei calculator"],
	  answer: "An Ethereum unit converter translates between ETH, Gwei and Wei — the three denominations Ethereum developers use every day. 1 ETH = 10⁹ Gwei = 10¹⁸ Wei. Gwei is what gas prices are quoted in; Wei is used inside smart contracts. This converter uses BigInt arithmetic so there is zero rounding error. It runs entirely in your browser.",
	  intro: "Ethereum Unit Converter translates between ETH, Gwei and Wei using exact BigInt arithmetic — no floating point rounding. Essential for reading gas prices (quoted in Gwei), interacting with smart contracts (which use Wei) and understanding transaction costs.",
	  steps: ["Type a value in ETH, Gwei or Wei.", "The other two units update instantly with exact precision.", "Read the raw values and optional USD estimate."],
	  faqs: [
	    { q: "How many Wei are in one ETH?", a: "1 ETH = 10¹⁸ Wei (1,000,000,000,000,000,000)." },
	    { q: "What is Gwei used for?", a: "Gas prices on Ethereum are quoted in Gwei (e.g. 50 Gwei). Gas fees are calculated as gas units × gas price in Gwei." },
	    { q: "Is the conversion accurate?", a: "Yes — it uses JavaScript BigInt, which handles arbitrarily large integers without rounding errors." },
	  ],
	  related: ["satoshi-converter", "crypto-profit-calculator", "number-base-converter"],
	},
	{
	  slug: "mortgage-calculator", name: "Mortgage Calculator", category: "calculator", status: "live", trending: true,
	  description: "Calculate your monthly mortgage payment, total interest and amortisation schedule for any loan amount, rate and term. Free, instant, in-browser.",
	  keywords: ["mortgage calculator", "monthly payment calculator", "home loan calculator", "mortgage payment", "amortization calculator", "house payment calculator"],
	  answer: "A mortgage calculator estimates your monthly payment from the loan amount, interest rate and term. It also shows the total interest and a full amortisation schedule — how much goes to principal vs interest each month. All calculations run in your browser; nothing is uploaded.",
	  intro: "Mortgage Calculator works out your monthly payment, total interest paid and a full amortisation schedule for any home loan. Enter the amount, annual rate and term to see a breakdown of every payment.",
	  steps: ["Enter the total loan amount, annual interest rate and term in years.", "Optionally add a down payment amount.", "Read your monthly payment, total interest and full amortisation schedule."],
	  faqs: [
	    { q: "Does this include taxes and insurance?", a: "No — it calculates principal and interest only. Add property tax, insurance and HOA fees separately." },
	    { q: "What is the amortisation schedule?", a: "A month-by-month breakdown showing how much of each payment goes to principal vs interest, and the remaining balance." },
	    { q: "Is my data uploaded?", a: "No — the calculation runs entirely in your browser." },
	  ],
	  related: ["loan-emi-calculator", "compound-interest-calculator", "percentage-calculator"],
	},
	{
	  slug: "password-strength-checker", name: "Password Strength Checker", category: "developer", status: "live", trending: true,
	  description: "Check how strong your password is with real-time scoring, entropy estimation and actionable improvement tips. Free, in-browser — your password never leaves your device.",
	  keywords: ["password strength checker", "password strength test", "check password strength", "password entropy", "strong password test"],
	  answer: "A password strength checker evaluates how resistant a password is to guessing and brute-force attacks. It scores length, character diversity, common patterns and estimated entropy (bits). A score of 80+ is strong; below 40 is weak.",
	  intro: "Password Strength Checker evaluates your password in real-time with a score, entropy estimate, time-to-crack and specific improvement tips — all locally in your browser.",
	  steps: ["Type a password to test.", "Watch the strength score, entropy and estimated crack time update live.", "Read the specific suggestions to make it stronger."],
	  faqs: [
	    { q: "Is my password sent anywhere?", a: "No — the analysis runs entirely in your browser. The typed password never leaves your device." },
	    { q: "What is entropy?", a: "Entropy measures unpredictability in bits. Higher entropy means more guesses needed." },
	    { q: "What makes a password strong?", a: "Length matters most — aim for 12+ characters mixing uppercase, lowercase, digits and symbols." },
	  ],
	  related: ["password-generator", "hash-generator", "base64"],
	},
	{
	  slug: "time-zone-converter", name: "Time Zone Converter", category: "calculator", status: "live", trending: true,
	  description: "Convert times between time zones instantly. See what time it is in New York, London, Tokyo, Sydney and 30+ cities worldwide. Free, in-browser, no sign-up.",
	  keywords: ["time zone converter", "time converter", "world time", "time zone calculator", "time difference", "meeting planner"],
	  answer: "A time zone converter shows the current time in cities around the world and converts a selected time between zones. Pick a time in one city and see the equivalent in all others.",
	  intro: "Time Zone Converter shows the current time in 30+ major cities worldwide and converts any selected time between zones.",
	  steps: ["Choose a date and time in the first city.", "All other cities update automatically.", "Use the table to find the best meeting time across zones."],
	  faqs: [
	    { q: "Does it handle daylight saving time?", a: "Yes — the tool uses each city's standard UTC offset and DST rules." },
	    { q: "How many cities does it support?", a: "30+ major cities covering all major time zones." },
	    { q: "Is my data uploaded?", a: "No — all conversions run in your browser." },
	  ],
	  related: ["date-difference-calculator", "time-duration-calculator", "add-subtract-days"],
	},
	{
	  slug: "character-counter", name: "Character Counter", category: "text", status: "live", trending: true,
	  description: "Count characters, words, sentences and paragraphs with and without spaces. Real-time character counter for Twitter, SEO meta descriptions, titles and essays — runs in your browser, private and free.",
	  keywords: ["character counter", "character count", "letter counter", "character limit", "chars counter", "twitter character counter"],
	  answer: "A character counter tallies characters (with and without spaces), words, sentences and paragraphs as you type or paste. It helps you stay within limits — 280 for Twitter/X, 150–160 for meta descriptions.",
	  intro: "Character Counter counts characters (with and without spaces), words, sentences and paragraphs in real time. Designed for content creators who need to hit platform limits.",
	  steps: ["Type or paste your text into the box.", "Watch the live counts update instantly.", "Use the preset limit buttons for Twitter, SEO title and SEO description limits."],
	  faqs: [
	    { q: "What is the difference between characters with and without spaces?", a: "Characters with spaces counts every keystroke. Without spaces ignores spaces — useful when only the text counts." },
	    { q: "Can I check against specific limits?", a: "Yes — tap any preset button (Twitter 280, SEO title 60, SEO desc 160, SMS 160)." },
	    { q: "Is my text stored?", a: "No — everything runs in your browser; nothing is uploaded." },
	  ],
	  related: ["word-counter", "word-frequency-counter", "slug-generator"],
	},
	{
	  slug: "html-to-markdown", name: "HTML to Markdown Converter", category: "developer", status: "live",
	  description: "Convert HTML to clean Markdown instantly. Paste HTML, get formatted Markdown — free, in-browser, private. Supports headings, links, images, lists and code blocks.",
	  keywords: ["html to markdown", "convert html to markdown", "html to md", "markdown converter", "html to markdown online"],
	  answer: "An HTML to Markdown converter turns HTML markup into clean, readable Markdown. Paste HTML and it extracts headings, paragraphs, links, images, lists and code blocks — all converted to their Markdown equivalent.",
	  intro: "HTML to Markdown Converter takes any HTML and converts it to clean Markdown, preserving headings, links, images, bold/italic, lists and code blocks.",
	  steps: ["Paste your HTML into the input box.", "The Markdown output appears instantly as you type or paste.", "Copy the converted Markdown for use in your editor, CMS or docs."],
	  faqs: [
	    { q: "Which HTML elements are supported?", a: "Headings (h1-h6), paragraphs, links, images, bold, italic, ordered/unordered lists, blockquotes, code blocks, inline code, horizontal rules and basic tables." },
	    { q: "Does it handle inline styles?", a: "Inline styles are stripped — only the semantic HTML structure is converted." },
	    { q: "Is my HTML uploaded?", a: "No — conversion runs entirely in your browser." },
	  ],
	  related: ["markdown-preview", "json-formatter", "html-encoder"],
	},
	{
	  slug: "days-until-calculator", name: "Days Until Calculator", category: "calculator", status: "live",
	  description: "Calculate how many days, weeks, months and hours until (or since) a specific date. Free, instant countdown calculator.",
	  keywords: ["days until", "days until calculator", "countdown calculator", "days until date", "how many days until", "days left calculator"],
	  answer: "A days until calculator counts the exact time between today and a target date — in days, weeks, months and hours. Great for tracking time until a birthday, holiday, deadline or event.",
	  intro: "Days Until Calculator counts the time between today and any future (or past) date — in days, weeks, months, hours and minutes.",
	  steps: ["Pick a target date.", "Read the countdown in days, weeks, months and hours.", "Toggle to see the total in each unit individually."],
	  faqs: [
	    { q: "Does it count including today?", a: "It counts the full days between today and the target date, not including today." },
	    { q: "Can I calculate for past dates?", a: "Yes — pick a date in the past and it shows how long ago it was." },
	    { q: "Is it private?", a: "Yes, the calculation runs entirely in your browser." },
	  ],
	  related: ["date-difference-calculator", "add-subtract-days", "time-duration-calculator"],
	},
	{
	  slug: "list-randomizer", name: "List Randomizer / Decision Picker", category: "calculator", status: "live",
	  description: "Randomize a list of items, pick a random winner or make a random decision. Paste any list and shuffle, pick or sort — free, in-browser, uses secure crypto API.",
	  keywords: ["list randomizer", "random picker", "decision maker", "random name picker", "shuffle list", "random choice generator"],
	  answer: "A list randomizer shuffles items into random order or picks one at random — great for giveaways, assigning tasks or making decisions. Uses secure Web Crypto API.",
	  intro: "List Randomizer shuffles your list into random order, picks a random winner, or draws multiple unique entries. Uses Web Crypto API for secure randomness.",
	  steps: ["Paste your list (one item per line).", "Choose: Shuffle all, Pick one winner, or Pick N items.", "Read the result instantly."],
	  faqs: [
	    { q: "Is the randomness fair?", a: "Yes — it uses the cryptographically-secure Web Crypto API." },
	    { q: "How many items can I enter?", a: "Up to 10,000 items to keep your browser responsive." },
	    { q: "Is my list uploaded?", a: "No — randomisation happens entirely in your browser." },
	  ],
	  related: ["dice-roller", "random-number-generator", "sort-text-lines"],
	},
	{
	  slug: "decimal-to-fraction", name: "Decimal to Fraction Converter", category: "calculator", status: "live",
	  description: "Convert any decimal number to a fraction in simplest form instantly. Handles repeating decimals, mixed numbers and improper fractions — free, in-browser.",
	  keywords: ["decimal to fraction", "decimal to fraction converter", "decimal as fraction", "repeating decimal to fraction", "fraction calculator"],
	  answer: "A decimal to fraction converter turns any decimal number into its exact fractional form. Enter 0.75 and get 3/4. Enter 0.333... and get 1/3. Uses exact integer GCD reduction.",
	  intro: "Decimal to Fraction Converter turns any decimal into its simplest fractional form. Handles terminating and repeating decimals with step-by-step working.",
	  steps: ["Enter a decimal number (e.g. 0.75, 1.333, 2.5).", "The fraction appears instantly in simplest form.", "Read the step-by-step working."],
	  faqs: [
	    { q: "Does it handle repeating decimals?", a: "Yes — decimals like 0.333... and 1.666... become exact fractions like 1/3 and 5/3." },
	    { q: "How accurate is it?", a: "Uses exact integer GCD reduction. 0.1 becomes 1/10 — no floating point approximation." },
	    { q: "Is it free?", a: "Yes, free and instant in your browser." },
	  ],
	  related: ["percentage-calculator", "unit-converter", "average-calculator"],
	},
	{
	  slug: "image-size-checker", name: "Image Size and Dimension Checker", category: "image", status: "live",
	  description: "Check the exact dimensions, aspect ratio, file size and format of any image instantly. Free, private, in-browser — your image is never uploaded.",
	  keywords: ["image size checker", "image dimensions", "image size detector", "photo dimension checker", "aspect ratio checker", "image info"],
	  answer: "An image size checker reads the dimensions (width x height), aspect ratio, file size and format of any image. Drop or upload an image and see all the technical details instantly.",
	  intro: "Image Size and Dimension Checker reveals the exact technical details of any image — pixel dimensions, aspect ratio, file size, format and colour space.",
	  steps: ["Upload or paste any image.", "Read its dimensions, aspect ratio, file size and format.", "Copy any value you need."],
	  faqs: [
	    { q: "What image formats are supported?", a: "Any format your browser can open — JPG, PNG, WebP, GIF, BMP, AVIF, SVG and more." },
	    { q: "Is my image uploaded?", a: "No — all metadata is read locally from the file in your browser." },
	  ],
	  related: ["image-metadata-viewer", "resize-image", "crop-image"],
	},

  // ── Batch 15: AI & text analysis tools ────────────────────────────
  {
    slug: "sentiment-analyzer", name: "Sentiment Analyzer", category: "text", status: "live", trending: true,
    description: "Analyze the emotional tone of any text with scores for positive, negative and neutral sentiment. Free AI text analysis — runs in your browser, nothing is uploaded.",
    keywords: ["sentiment analyzer", "sentiment analysis", "text sentiment", "tone analyzer", "emotion detector", "sentiment score"],
    answer: "A sentiment analyzer reads text and scores it on a positive-to-negative scale. It uses a large lexicon of words rated by emotional valence — positive words like 'excellent' or 'love' increase the score; negative words like 'terrible' or 'hate' decrease it. Neutral text scores near zero. Everything runs in your browser; no text is uploaded.",
    intro: "Sentiment Analyzer evaluates the emotional tone of your text — positive, negative or neutral — with a score from -1 to +1. It uses a weighted word-lexicon approach, not generative AI, so it's instant, deterministic and private. Paste any text and see the breakdown.",
    steps: ["Paste the text you want to analyse.", "Read the overall sentiment score and category.", "See a breakdown of positive and negative phrases."],
    faqs: [
      { q: "How accurate is it?", a: "It matches the accuracy of lexicon-based tools like VADER — good for general tone, not perfect for sarcasm or nuanced context." },
      { q: "Is this AI?", a: "It uses a curated sentiment lexicon, not a neural network. It's deterministic, instant and runs fully in your browser." },
      { q: "Is my text uploaded?", a: "No — analysis runs entirely in your browser." }
    ],
    related: ["word-frequency-counter", "text-summarizer", "paraphrasing-tool"],
  },
  {
    slug: "readability-checker", name: "Readability & Reading Level Checker", category: "text", status: "live", trending: true,
    description: "Check the reading level and readability score of any text — a free Flesch-Kincaid calculator plus Gunning Fog, SMOG and Coleman-Liau. In your browser, no upload.",
    keywords: ["readability checker", "reading level checker", "readability score", "flesch kincaid calculator", "flesch reading ease test", "reading level calculator", "grade level checker", "text readability", "writing grade level analyzer", "readability calculator", "reading ease"],
    answer: "To check the reading level of your text, paste it here — you instantly get the US school grade level it's written at (Flesch-Kincaid Grade) and a Flesch Reading Ease score from 0–100 (higher = easier), plus Gunning Fog, SMOG and Coleman-Liau scores and an estimated reading time. All formulas run in your browser — no text is uploaded.",
    intro: "Readability & Reading Level Checker works as a free Flesch-Kincaid calculator and more: it scores your text against five standard readability formulas — Flesch Reading Ease, Flesch-Kincaid Grade Level, Gunning Fog Index, SMOG Index and Coleman-Liau Index — so you can see exactly what grade level your writing sits at. It also counts sentences, syllables, complex words and estimates reading time.",
    steps: ["Paste your text into the box.", "Read your scores across all five readability formulas.", "See the grade level, reading ease and estimated reading time."],
    faqs: [
      { q: "How do I check the reading level of my text?", a: "Paste the text on this page — the Flesch-Kincaid Grade Level tells you the US school grade (e.g. 8 = readable by an average 8th grader), and the other four indexes give the same answer from different angles. No sign-up, and the text never leaves your browser." },
      { q: "What is a good readability score?", a: "For general audiences, aim for Flesch Reading Ease 60–70 (8th-9th grade). For academic or technical content, 30–50 is normal." },
      { q: "How does the Flesch-Kincaid calculator work?", a: "It calculates grade level from average sentence length and average syllables per word. Grade 8 = easy to read for most adults. Flesch Reading Ease uses the same inputs but maps them to a 0–100 ease scale." },
      { q: "Is my text uploaded?", a: "No — everything runs in your browser. Your text never leaves your device." }
    ],
    related: ["word-counter", "character-counter", "sentiment-analyzer"], updated: "2026-07-16",
  },
  {
    slug: "keyword-extractor", name: "Keyword Extractor — Find Keywords in Text", category: "text", status: "live", trending: true,
    description: "Find the most important keywords and key phrases in any text, ranked with frequency and relevance scores. Free keyword finder — runs in your browser, no upload.",
    keywords: ["keyword extractor", "find keywords in text", "keyword finder", "keyword scanner", "extract keywords", "keyword analyzer", "keyword parser", "text keyword tool", "important words extractor", "key phrase extractor"],
    answer: "To find the keywords in a text, paste it here — the extractor scores every word and phrase with TF-IDF analysis, so words that appear frequently in your text but are rare across general language rank highest. It filters common stop words, considers multi-word phrases, and shows a ranked list with frequency and relevance. Everything runs in your browser.",
    intro: "Keyword Extractor finds the most important words and phrases in any text using TF-IDF scoring — a fast way to see what a document is really about. It filters out common stop words, detects multi-word phrases, and ranks results by relevance. Great for SEO content analysis, article summarisation and topic discovery.",
    steps: ["Paste your text.", "Choose whether to extract single words, phrases or both.", "Read the ranked keyword list with frequency and relevance scores."],
    faqs: [
      { q: "How do I find the keywords in a text?", a: "Paste the text on this page — every word and phrase is scored and the most significant ones are listed first, with how often each appears. No sign-up, and the text never leaves your browser." },
      { q: "What is TF-IDF?", a: "Term Frequency-Inverse Document Frequency. It scores words that appear often in your text but rarely in general language — giving higher scores to distinctive, content-bearing words." },
      { q: "Can it extract phrases?", a: "Yes — toggle 'phrases' mode to find multi-word keyphrases (2–3 word combinations)." },
      { q: "Is my text uploaded?", a: "No — analysis runs entirely in your browser." }
    ],
    related: ["word-frequency-counter", "text-summarizer", "sentiment-analyzer"], updated: "2026-07-16",
  },
  {
    slug: "hashtag-generator", name: "Hashtag Generator", category: "text", status: "live", trending: true,
    description: "Generate relevant hashtags from any text for Instagram, TikTok, Twitter and LinkedIn. Free AI hashtag tool — runs in your browser, no upload, no sign-up.",
    keywords: ["hashtag generator", "hashtag maker", "instagram hashtags", "hashtag suggestions", "trending hashtags", "social media hashtags"],
    answer: "A hashtag generator creates relevant hashtags from your content — paste your caption, description or topic and it extracts the key themes and suggests hashtags grouped by size (broad, medium, niche). Runs entirely in your browser with a local keyword dictionary and trend data.",
    intro: "Hashtag Generator creates relevant, organised hashtags from your text — perfect for Instagram, TikTok, Twitter and LinkedIn posts. Just paste your caption or topic and get a mix of broad, medium and niche hashtags. Everything runs in your browser.",
    steps: ["Paste your caption, description or topic.", "Choose a platform (Instagram, TikTok, Twitter, LinkedIn).", "Copy suggested hashtags grouped by size."],
    faqs: [
      { q: "Does it show trending hashtags?", a: "It generates relevant hashtags from your content using a local dictionary. For live trending data, check the platform's explore page alongside this tool." },
      { q: "How many hashtags does it generate?", a: "Around 15–30 depending on your text length, grouped into broad, medium and niche categories." },
      { q: "Is my text uploaded?", a: "No — hashtag generation runs entirely in your browser." }
    ],
    related: ["slug-generator", "fancy-text-generator", "prompt-generator"],
  },
  {
    slug: "emoji-translator", name: "Emoji Translator", category: "text", status: "live", trending: false,
    description: "Translate text to emoji and emoji back to text. Express messages visually or decode what emoji mean — free, in-browser, no upload.",
    keywords: ["emoji translator", "text to emoji", "emoji to text", "emoji meaning", "emoji decoder", "translate to emoji"],
    answer: "An emoji translator converts text into emoji-rich messages by replacing words and phrases with relevant emoji, and decodes emoji sequences back into plain English descriptions. It uses a local dictionary of 500+ emoji mapped to common words and phrases. Everything runs in your browser.",
    intro: "Emoji Translator converts your text into emoji and decodes emoji back into plain English. Express messages visually or figure out what that combination of emoji means. All processing is done in your browser.",
    steps: ["Type text or paste emoji into the box.", "Choose Text → Emoji or Emoji → Text.", "Copy the translated result."],
    faqs: [
      { q: "Which emoji are supported?", a: "500+ common emoji covering faces, animals, food, travel, objects, symbols and activities." },
      { q: "Is this AI?", a: "No — it uses a direct word-to-emoji dictionary mapping. Simple, fast and predictable." },
      { q: "Is my text uploaded?", a: "No — translation runs entirely in your browser." }
    ],
    related: ["fancy-text-generator", "case-converter", "reverse-text"],
  },
  {
    slug: "image-prompt-builder", name: "AI Image Prompt Builder", category: "text", status: "live", trending: true,
    description: "Build detailed, effective prompts for Midjourney, DALL-E, Stable Diffusion and Leonardo AI. Structured fields for subject, style, lighting and mood — free, in-browser, no sign-up.",
    keywords: ["ai image prompt builder", "midjourney prompt generator", "stable diffusion prompt", "dalle prompt builder", "image generation prompt", "ai art prompt"],
    answer: "An AI image prompt builder helps you construct detailed prompts for image generators like Midjourney, DALL-E, Stable Diffusion and Leonardo AI. Fill in the subject, style, lighting, colour palette, mood and composition — it assembles a well-structured prompt with the right keywords and formatting for each platform. Everything runs in your browser.",
    intro: "AI Image Prompt Builder constructs detailed, platform-optimised prompts for Midjourney, DALL-E, Stable Diffusion, Leonardo AI and more. Fill in structured fields — subject, style, lighting, colours, mood, composition — and get a ready-to-paste prompt optimised for your chosen platform.",
    steps: ["Choose your AI image platform (Midjourney, DALL-E, Stable Diffusion, Leonardo).", "Fill in the subject, style, lighting and other fields.", "Copy the generated prompt and paste it into your image generator."],
    faqs: [
      { q: "Does this generate images?", a: "No — it only generates the prompt text. You paste it into Midjourney, DALL-E or another image generator." },
      { q: "What makes a good image prompt?", a: "Be specific: describe the subject, medium (photograph, oil painting, 3D render), lighting, colour scheme, mood and composition." },
      { q: "Is my data uploaded?", a: "No — prompt generation runs entirely in your browser." }
    ],
    related: ["prompt-generator", "fancy-text-generator", "slug-generator"],
  },
  {
    slug: "tone-detector", name: "Writing Tone Detector", category: "text", status: "live", trending: false,
    description: "Detect the tone of any text — formal, casual, positive, negative, urgent, confident or neutral. Free AI text analysis tool — runs in your browser, nothing is uploaded.",
    keywords: ["tone detector", "writing tone analyzer", "text tone checker", "formal casual detector", "email tone checker", "tone of voice analyzer"],
    answer: "A tone detector reads your text and identifies its dominant tone — formal, casual, positive, negative, urgent, confident or neutral. It analyses word choice, sentence structure and punctuation patterns using a curated linguistic dictionary. All processing happens in your browser with no upload.",
    intro: "Writing Tone Detector analyses your text and identifies its dominant tone — formal, casual, positive, negative, urgent, confident or neutral. Great for checking whether an email sounds too harsh, a social post is on-brand, or your writing matches the right audience.",
    steps: ["Paste the text you want to check.", "Read the dominant tone and secondary tones.", "See a breakdown of tone signals found in your text."],
    faqs: [
      { q: "How accurate is tone detection?", a: "It's a rule-based linguistic analyser, not a neural AI model. It's good for catching obvious tone mismatches but may miss subtle irony or context-dependent tone." },
      { q: "What tones does it detect?", a: "Formal, casual, positive, negative, urgent, confident and neutral. Each with a percentage score." },
      { q: "Is my text uploaded?", a: "No — analysis runs entirely in your browser." }
    ],
    related: ["sentiment-analyzer", "readability-checker", "keyword-extractor"],
  },
  {
    slug: "headline-analyzer", name: "Headline Analyzer & SEO Title Checker", category: "text", status: "live", trending: true,
    description: "Check your SEO title or headline: score its length, word balance, emotional impact and readability. Free title checker — runs in your browser, no upload.",
    keywords: ["headline analyzer", "seo title checker", "title analyzer", "title checker", "seo title score", "headline checker", "blog title analyzer", "youtube title analyzer", "headline scorer", "emotional headline value", "coschedule alternative"],
    answer: "An SEO title checker and headline analyzer scores your title on the dimensions that drive clicks: word balance (common, uncommon, emotional, power words), length and character count, sentiment and readability. It gives a 0–100 score and specific suggestions to improve click-through rate — for blog posts, SEO titles and YouTube videos alike. Everything runs in your browser — no data is uploaded.",
    intro: "Headline Analyzer & SEO Title Checker scores your headlines and page titles across word balance, emotional impact, length and readability. Get a 0–100 score and specific ways to improve your title for better clicks — whether it's a blog headline, an SEO title tag or a YouTube video title. Used by content marketers, copywriters and bloggers.",
    steps: ["Type your headline or title.", "Read the overall score and per-dimension breakdown.", "Review suggestions to improve emotional appeal and word balance."],
    faqs: [
      { q: "How do I check my SEO title?", a: "Type it here — you'll see the character count (keep title tags roughly 50–60 characters so Google doesn't truncate them), plus a score for word balance, emotion and readability. To see exactly how it renders in Google results, pair this with the SERP Preview tool." },
      { q: "What is a good headline score?", a: "70+ is strong. Scores above 80 are excellent. The score balances emotional appeal, uncommon words, length and readability." },
      { q: "Does it work for YouTube and blog titles?", a: "Yes — the same factors (length, power words, emotional pull, clarity) drive clicks on YouTube, blogs and search results. YouTube titles display up to about 70 characters, so watch the character count." },
      { q: "What are 'power words'?", a: "Emotionally charged words that trigger curiosity or excitement — like 'essential', 'proven', 'ultimate', 'secret', 'guaranteed'." },
      { q: "Is my headline uploaded?", a: "No — analysis runs entirely in your browser." }
    ],
    related: ["serp-preview", "slug-generator", "prompt-generator"], updated: "2026-07-16",
  },

  // ── Batch 16: Health, lifestyle & utilities ─────────────────────────
  {
    slug: "body-fat-calculator", name: "Body Fat Calculator (Navy Method)", category: "calculator", status: "live", trending: true,
    description: "Calculate your body fat percentage using the US Navy method from simple measurements. Free, private, in-browser.",
    keywords: ["body fat calculator", "body fat percentage", "navy body fat", "body fat estimator", "body composition calculator"],
    answer: "A body fat calculator estimates your body fat percentage from a few measurements using the US Navy circumference method. All processing happens in your browser.",
    intro: "Body Fat Calculator estimates your body fat percentage using the US Navy circumference method. Enter your height, neck and waist circumference (plus hips for women), and it calculates your body fat %, fat mass and lean body mass.",
    steps: ["Enter your height, neck circumference and waist circumference (and hip circumference for women).", "Choose your gender for the correct calculation.", "Read your estimated body fat percentage, fat mass and lean mass."],
    faqs: [
      { q: "How accurate is the Navy method?", a: "The Navy method has an accuracy of ±2–3% compared to DEXA scans when measurements are taken correctly." },
      { q: "What measurements do I need?", a: "Height, neck circumference, waist circumference and hip circumference (women only)." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser; nothing is saved or transmitted." },
    ],
    related: ["bmi-calculator", "calorie-calculator"],
  },
  {
    slug: "ovulation-calculator", name: "Ovulation & Due Date Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate your fertile window, ovulation date and estimated due date. Free, private, in-browser.",
    keywords: ["ovulation calculator", "due date calculator", "fertile window calculator", "pregnancy due date", "conception calculator"],
    answer: "An ovulation calculator estimates when you ovulate and your fertile window based on your last period and cycle length. A typical 28-day cycle ovulates around day 14.",
    intro: "Ovulation & Due Date Calculator estimates your fertile window, ovulation date and potential due date from your last period date and average cycle length.",
    steps: ["Enter the first day of your last period.", "Enter your average cycle length (default 28 days).", "Read your estimated fertile window, ovulation date and due date."],
    faqs: [
      { q: "How accurate is this?", a: "It provides estimates based on averages. Individual cycles vary — use it as a guide." },
      { q: "What if my cycle is irregular?", a: "The calculator works best with regular cycles (21–35 days)." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["period-calculator", "menstrual-cycle-calculator", "pregnancy-week-calculator", "due-date-calculator"],
  },
  {
    slug: "period-calculator", name: "Period Calculator", category: "calculator", status: "live", trending: true,
    description: "Predict your next periods and fertile windows on a calendar. Free, private period tracker that runs in your browser.",
    keywords: ["period calculator", "period tracker", "next period calculator", "menstrual calendar", "when is my next period", "period predictor"],
    answer: "A period calculator predicts your upcoming periods and fertile windows from the first day of your last period and your average cycle length. It projects each cycle forward so you can plan ahead.",
    intro: "Period Calculator predicts your next several periods and fertile windows from your last period date, cycle length and typical period duration — shown on an easy-to-read calendar.",
    steps: ["Enter the first day of your last period.", "Set your average cycle length and how many days your period lasts.", "Choose how many cycles to predict and read the calendar and dates."],
    faqs: [
      { q: "How does it predict future periods?", a: "It adds your cycle length repeatedly from your last period start date and marks each predicted period and fertile window." },
      { q: "What if my cycles are irregular?", a: "Predictions are most accurate with regular cycles (21–35 days). For irregular cycles, treat the dates as rough estimates." },
      { q: "Is my data stored?", a: "No — everything is calculated in your browser and nothing is saved or sent anywhere." },
    ],
    related: ["ovulation-calculator", "menstrual-cycle-calculator", "conception-date-calculator", "days-until-calculator"],
  },
  {
    slug: "pregnancy-week-calculator", name: "Pregnancy Week Calculator", category: "calculator", status: "live", trending: true,
    description: "Find out how many weeks pregnant you are, your trimester and days to your due date. Free, private, in-browser.",
    keywords: ["pregnancy week calculator", "how many weeks pregnant am i", "gestational age calculator", "pregnancy weeks", "trimester calculator"],
    answer: "A pregnancy week calculator tells you how far along you are in weeks and days (gestational age), which trimester you're in, and how long until your due date, based on the first day of your last period.",
    intro: "Pregnancy Week Calculator shows how many weeks and days pregnant you are, your current trimester, a progress ring to 40 weeks, and the estimated size of your baby.",
    steps: ["Enter the first day of your last menstrual period (or your known due date).", "The calculator works out your gestational age in weeks and days.", "Read your trimester, progress and estimated due date."],
    faqs: [
      { q: "How is pregnancy dated?", a: "Gestational age is counted from the first day of your last menstrual period (LMP), so week 1 begins about two weeks before conception." },
      { q: "How accurate is it?", a: "It's based on a standard 40-week pregnancy from LMP. Your provider's ultrasound dating may differ slightly." },
      { q: "Is my data private?", a: "Yes — all calculations run in your browser." },
    ],
    related: ["due-date-calculator", "conception-date-calculator", "pregnancy-weight-gain-calculator", "ovulation-calculator"],
  },
  {
    slug: "conception-date-calculator", name: "Conception Date Calculator", category: "calculator", status: "live", trending: true,
    description: "Estimate when you conceived from your due date or last period. Free, private conception date estimator in your browser.",
    keywords: ["conception date calculator", "when did i conceive", "conception calculator", "date of conception", "conception from due date"],
    answer: "A conception date calculator estimates the day you likely conceived. From a due date it counts back 266 days; from your last period it adds about 14 days to find your ovulation and conception window.",
    intro: "Conception Date Calculator estimates when conception likely occurred — either from your estimated due date or from the first day of your last period — along with the likely conception window.",
    steps: ["Choose whether to calculate from your due date or your last period.", "Enter the date (and cycle length if using your last period).", "Read your estimated conception date and window."],
    faqs: [
      { q: "How is conception date estimated?", a: "From a due date we subtract 266 days (38 weeks). From your last period we add roughly your cycle length minus 14 days to estimate ovulation." },
      { q: "Can it tell the exact day?", a: "No — conception can occur across a fertile window of several days, so it's an estimate, not an exact date." },
      { q: "Is my data stored?", a: "No — all calculations run locally in your browser." },
    ],
    related: ["due-date-calculator", "pregnancy-week-calculator", "ovulation-calculator", "period-calculator"],
  },
  {
    slug: "pregnancy-weight-gain-calculator", name: "Pregnancy Weight Gain Calculator", category: "calculator", status: "live", trending: true,
    description: "See your recommended pregnancy weight gain range by week based on pre-pregnancy BMI (IOM guidelines). Free, private, in-browser.",
    keywords: ["pregnancy weight gain calculator", "how much weight should i gain during pregnancy", "pregnancy weight chart", "healthy pregnancy weight gain", "weight gain by week pregnant"],
    answer: "A pregnancy weight gain calculator shows your recommended total and weekly weight gain based on your pre-pregnancy BMI, following Institute of Medicine (IOM) guidelines, and where you should be by your current week.",
    intro: "Pregnancy Weight Gain Calculator uses your pre-pregnancy height and weight to find your BMI category, then shows your recommended total gain and the healthy range for your current week (IOM guidelines).",
    steps: ["Enter your pre-pregnancy weight and height.", "Enter how many weeks pregnant you are (and your current weight, optional).", "Read your recommended total gain and week-by-week range."],
    faqs: [
      { q: "Which guidelines are used?", a: "The 2009 Institute of Medicine (IOM) recommendations: underweight 12.5–18 kg, normal 11.5–16 kg, overweight 7–11.5 kg, obese 5–9 kg for a single baby." },
      { q: "Does it work for twins?", a: "This version estimates for a single pregnancy. Twin pregnancies have higher recommended gain — ask your provider." },
      { q: "Is my data private?", a: "Yes — nothing is stored; all calculations run in your browser." },
    ],
    related: ["pregnancy-week-calculator", "bmi-calculator", "due-date-calculator", "ideal-weight-calculator"],
  },
  {
    slug: "ideal-weight-calculator", name: "Ideal Weight Calculator", category: "calculator", status: "live", trending: true,
    description: "Find your ideal body weight for your height using the Devine, Robinson, Miller and Hamwi formulas plus a healthy BMI range. Free, in-browser.",
    keywords: ["ideal weight calculator", "ideal body weight", "healthy weight for height", "ibw calculator", "ideal weight for my height"],
    answer: "An ideal weight calculator estimates a healthy body weight for your height and sex using established formulas (Devine, Robinson, Miller, Hamwi) and the healthy BMI range (18.5–24.9).",
    intro: "Ideal Weight Calculator estimates a healthy target weight for your height and sex using four classic formulas, and shows the healthy weight range based on BMI.",
    steps: ["Enter your height and select your sex.", "Choose metric or imperial units.", "Compare the formula estimates and your healthy BMI range."],
    faqs: [
      { q: "Which formula is best?", a: "There's no single 'correct' one. Devine is the most widely used clinically; the healthy BMI range is often the most practical guide." },
      { q: "Does ideal weight account for build?", a: "No — these formulas use only height and sex. Muscle mass, frame size and body composition also matter." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["bmi-calculator", "body-fat-calculator", "calorie-calculator", "child-height-predictor"],
  },
  {
    slug: "child-height-predictor", name: "Child Height Predictor", category: "calculator", status: "live", trending: true,
    description: "Predict your child's adult height from the parents' heights using the mid-parental method. Free, private, in-browser.",
    keywords: ["child height predictor", "how tall will my child be", "adult height calculator", "mid parental height", "predict child height"],
    answer: "A child height predictor estimates a child's adult height from the parents' heights using the mid-parental method: average the parents' heights and add or subtract about 6.5 cm depending on the child's sex.",
    intro: "Child Height Predictor estimates how tall a child may grow as an adult using the mid-parental method, and shows the typical range around that estimate.",
    steps: ["Enter the mother's and father's heights.", "Select the child's sex.", "Read the predicted adult height and typical range."],
    faqs: [
      { q: "How does the mid-parental method work?", a: "Average both parents' heights, then add 6.5 cm for a boy or subtract 6.5 cm for a girl. Actual adult height usually falls within about ±8.5 cm." },
      { q: "How accurate is it?", a: "It's a rough genetic estimate. Nutrition, health and growth patterns also influence final height." },
      { q: "Is my data private?", a: "Yes — all calculations run in your browser." },
    ],
    related: ["ideal-weight-calculator", "bmi-calculator", "age-calculator", "chinese-gender-predictor"],
  },
  {
    slug: "chinese-gender-predictor", name: "Chinese Gender Predictor", category: "calculator", status: "live", trending: true,
    description: "See what the traditional Chinese gender chart predicts from your lunar age and conception month. For fun — runs in your browser.",
    keywords: ["chinese gender predictor", "chinese gender chart", "baby gender predictor", "boy or girl chart", "chinese birth chart"],
    answer: "The Chinese gender predictor uses a traditional chart that maps a mother's lunar age and the lunar month of conception to a predicted 'boy' or 'girl'. It's a fun tradition, not a scientific method.",
    intro: "Chinese Gender Predictor reads the traditional Chinese birth chart from your age and month of conception. It's meant for entertainment — the only reliable methods are ultrasound and genetic testing.",
    steps: ["Enter the mother's date of birth.", "Select the month of conception.", "See the chart's prediction and where it falls on the grid."],
    faqs: [
      { q: "Is this accurate?", a: "No — it's a centuries-old tradition with no scientific basis. Results are close to a coin flip. Enjoy it for fun." },
      { q: "What is lunar age?", a: "In Chinese age reckoning you're considered one year old at birth, so lunar age is roughly your usual age plus one. This calculator approximates it for you." },
      { q: "Is my data stored?", a: "No — the prediction is computed in your browser and nothing is saved." },
    ],
    related: ["child-height-predictor", "pregnancy-week-calculator", "due-date-calculator", "conception-date-calculator"],
  },
  {
    slug: "menstrual-cycle-calculator", name: "Menstrual Cycle Calculator", category: "calculator", status: "live", trending: true,
    description: "See what day of your cycle you're on today, your current phase and days to your next period. Free, private, in-browser.",
    keywords: ["menstrual cycle calculator", "cycle day calculator", "what day of my cycle am i on", "menstrual phase calculator", "cycle phase tracker"],
    answer: "A menstrual cycle calculator shows which day of your cycle you're on today, your current phase (menstrual, follicular, ovulation or luteal), and how many days until your next period.",
    intro: "Menstrual Cycle Calculator pinpoints where you are in your cycle today — your cycle day, current phase and days to your next period — with a clear phase timeline.",
    steps: ["Enter the first day of your last period.", "Set your average cycle length and period duration.", "See today's cycle day, phase and countdown to your next period."],
    faqs: [
      { q: "What are the cycle phases?", a: "Menstrual (period), follicular (before ovulation), ovulation (around mid-cycle), and luteal (after ovulation until your next period)." },
      { q: "How is my current phase found?", a: "It counts the days since your last period started and maps that day onto the typical phases for your cycle length." },
      { q: "Is my data private?", a: "Yes — all calculations run in your browser." },
    ],
    related: ["period-calculator", "ovulation-calculator", "conception-date-calculator", "pregnancy-week-calculator"],
  },
  {
    slug: "fuel-cost-calculator", name: "Fuel Cost Calculator", category: "calculator", status: "live",
    description: "Calculate the fuel cost for any road trip. Enter distance, fuel efficiency and price per litre or gallon. Free, instant, in-browser.",
    keywords: ["fuel cost calculator", "trip fuel cost", "gas cost calculator", "petrol cost", "fuel cost estimator"],
    answer: "A fuel cost calculator estimates how much you'll spend on fuel for a trip. Enter distance, fuel efficiency and fuel price. Supports metric and imperial units.",
    intro: "Fuel Cost Calculator works out the total fuel cost for any journey. Enter distance, fuel economy and price per unit. Supports metric (km, L/100km) and imperial (miles, MPG).",
    steps: ["Enter the total distance.", "Enter your vehicle's fuel consumption (L/100km or MPG).", "Enter the price per litre or gallon to see the total cost."],
    faqs: [
      { q: "Does it support both metric and imperial?", a: "Yes — switch between km and miles. The price updates accordingly." },
      { q: "Is it private?", a: "Yes — all calculations run in your browser." },
    ],
    related: ["percentage-calculator", "unit-converter", "average-calculator"],
  },
  {
    slug: "pomodoro-timer", name: "Pomodoro Timer (Focus Timer)", category: "calculator", status: "live", trending: true,
    description: "A free Pomodoro timer for focused work: 25-minute focus with 5-minute breaks. Customizable durations. Runs in your browser.",
    keywords: ["pomodoro timer", "focus timer", "study timer", "pomodoro technique", "productivity timer"],
    answer: "A Pomodoro timer helps you focus using the Pomodoro Technique: work for 25 minutes, take a 5-minute break. After 4 cycles, take a longer break.",
    intro: "Pomodoro Timer helps you stay focused with the classic Pomodoro technique — 25 min work, 5 min break. After 4 cycles, a longer break.",
    steps: ["Set your focus and break durations.", "Click Start and work until the timer rings.", "Take a break, then start the next cycle."],
    faqs: [
      { q: "What is the Pomodoro technique?", a: "Work in focused 25-minute intervals separated by 5-minute breaks. After 4 intervals, take a longer break." },
      { q: "Can I customize durations?", a: "Yes — adjust work, short break and long break durations." },
      { q: "Does it work offline?", a: "Yes — once loaded, the timer runs entirely in your browser." },
    ],
    related: ["stopwatch-timer", "dice-roller", "list-randomizer"],
  },
  {
    slug: "sleep-calculator", name: "Sleep Calculator (Bedtime Optimizer)", category: "calculator", status: "live", trending: true,
    description: "Find the best time to go to bed based on when you need to wake. Optimized for 90-minute sleep cycles. Free, private, in-browser.",
    keywords: ["sleep calculator", "bedtime calculator", "sleep cycle calculator", "what time should I go to bed"],
    answer: "A sleep calculator tells you the best bedtime based on your wake-up time using 90-minute sleep cycles — waking at cycle end means you feel more rested.",
    intro: "Sleep Calculator finds the best bedtime or wake-up time based on 90-minute sleep cycles. Plan when to wake up or when to go to bed.",
    steps: ["Choose: plan a wake-up time or plan a bedtime.", "Set your target time and how long to fall asleep.", "Read recommended times optimized around sleep cycles."],
    faqs: [
      { q: "How long is a sleep cycle?", a: "Most adults cycle every 90 minutes. Waking at cycle end avoids sleep inertia." },
      { q: "Should I include time to fall asleep?", a: "Yes — the calculator subtracts this from total sleep time." },
      { q: "Is this medical advice?", a: "No — it's a general guide. Consult a doctor for sleep concerns." },
    ],
    related: ["time-duration-calculator", "date-difference-calculator"],
  },
  {
    slug: "ppi-calculator", name: "PPI & Screen Resolution Calculator", category: "developer", status: "live",
    description: "Calculate pixels per inch, dot pitch and display resolution from screen size and pixel dimensions. Free, in-browser.",
    keywords: ["ppi calculator", "pixels per inch", "screen resolution calculator", "dot pitch calculator", "dpi calculator"],
    answer: "A PPI calculator works out pixel density from diagonal size and resolution. Enter display size and pixel dimensions — it calculates PPI, dot pitch and aspect ratio.",
    intro: "PPI & Screen Resolution Calculator computes PPI, dot pitch and total pixels from diagonal size and resolution. Includes presets for common displays.",
    steps: ["Choose a preset or enter custom screen diagonal and resolution.", "Read the PPI, dot pitch, aspect ratio and megapixels.", "Use results for design or display comparisons."],
    faqs: [
      { q: "What is a good PPI?", a: "Desktop monitors: 90–110 PPI. Phones: 300–400+ PPI. Higher means sharper text and images." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["image-size-checker", "aspect-ratio-calculator", "unit-converter"],
  },
  {
    slug: "grade-calculator", name: "Grade Calculator (Final Exam)", category: "calculator", status: "live",
    description: "Calculate your current grade and what you need on the final exam. Weighted and points-based. Free, instant, in-browser.",
    keywords: ["grade calculator", "final grade calculator", "exam score calculator", "what grade do I need"],
    answer: "A grade calculator computes your current grade and shows what score you need on the final to reach your target. Supports weighted and points-based grading.",
    intro: "Grade Calculator computes your current grade and what you need on the final. Supports weighted and points-based modes.",
    steps: ["Choose weighted or points-based mode.", "Add graded items with scores and weights.", "Enter your target — the calculator shows what you need on the final."],
    faqs: [
      { q: "What's the difference?", a: "Weighted: categories have % weights. Points-based: everything is a fraction of total points." },
      { q: "Can I add multiple assignments?", a: "Yes — add as many as needed. Totals update instantly." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["gpa-calculator", "average-calculator", "percentage-calculator"],
  },
  {
    slug: "rgb-to-hex", name: "RGB to HEX Color Converter", category: "developer", status: "live",
    description: "Convert RGB, HSL and HEX color values instantly with a visual preview. Free, private, in-browser.",
    keywords: ["rgb to hex", "hex to rgb", "color code converter", "rgb color converter", "hex color converter"],
    answer: "An RGB to HEX converter translates between RGB, HEX and HSL. Enter values or use the color picker. Supports RGBA and 8-digit hex with alpha.",
    intro: "RGB to HEX Color Converter translates between RGB, HEX and HSL. Use sliders, color picker or direct input. Supports alpha transparency.",
    steps: ["Use sliders, HEX input or the color picker to select a color.", "See the color preview and RGB/HEX/HSL equivalents.", "Copy the code in the format you need."],
    faqs: [
      { q: "Does it support alpha/opacity?", a: "Yes — add alpha to get RGBA or 8-digit hex." },
      { q: "What is the RGB range?", a: "Each channel is 0–255. HSL lets you fine-tune hue, saturation and lightness." },
      { q: "Is it free?", a: "Yes — free with a live preview and no sign-up." },
    ],
    related: ["color-converter", "css-gradient-generator", "box-shadow-generator"],
  },
  {
    slug: "shipping-calculator", name: "Shipping Cost Calculator", category: "calculator", status: "live",
    description: "Estimate shipping costs by weight and dimensions. Compare USPS, UPS, FedEx and DHL rates. Free, instant, in-browser.",
    keywords: ["shipping calculator", "shipping cost calculator", "postage calculator", "package shipping", "freight cost estimator"],
    answer: "A shipping calculator estimates costs based on weight and dimensions (dimensional weight). Enter package details to compare carrier rates.",
    intro: "Shipping Cost Calculator estimates delivery costs based on weight, dimensions and distance. Calculates both actual and dimensional weight.",
    steps: ["Enter package weight and optionally dimensions.", "Select origin and destination zones.", "Read estimated rates for each carrier."],
    faqs: [
      { q: "What is dimensional weight?", a: "DIM weight uses package volume, not just actual weight. Large light boxes are charged by volume." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["unit-converter", "percentage-calculator"],
  },

  // ── Batch 17: More essential tools ──────────────────────────────────
  {
    slug: "pdf-to-word", name: "PDF to Word Converter", category: "pdf", status: "live", trending: true,
    description: "Convert PDF to editable Word document (.docx) for free, right in your browser. Extract text and preserve layout — no upload, no sign-up.",
    keywords: ["pdf to word", "convert pdf to word", "pdf to docx", "pdf to document", "pdf converter"],
    answer: "A PDF to Word converter extracts text from a PDF and builds a Word document (.docx) you can edit. Each page becomes editable text with basic formatting preserved. Everything runs in your browser using pdf-lib and text extraction; your file never leaves your device.",
    intro: "PDF to Word Converter extracts text from any PDF and creates an editable Word document (.docx). Each page's text is preserved so you can edit, copy or reformat it. Select several PDFs to convert the whole set in one pass — each becomes its own .docx, downloadable together as a .zip. The conversion runs entirely in your browser — nothing is uploaded.",
    steps: ["Choose one or more PDF files with selectable text.", "Wait while the text is extracted from each page.", "Download the generated .docx file and open it in Word or Google Docs — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "Does it work on scanned PDFs?", a: "Only PDFs with real selectable text. For scanned image PDFs, use Image to Text (OCR) first, then copy the text." },
      { q: "Can I convert several PDFs at once?", a: "Yes. Select multiple PDFs and each one becomes its own .docx, converted one at a time. Download them individually or as a single .zip." },
      { q: "Is the formatting preserved?", a: "Basic text formatting is kept. Complex layouts like tables and columns may need manual adjustment." },
      { q: "Is my PDF uploaded?", a: "No — extraction and document creation happen entirely in your browser." },
    ],
    related: ["pdf-to-text", "image-to-text", "merge-pdf"],
  },
  {
    slug: "excel-to-csv", name: "Excel to CSV Converter", category: "developer", status: "live",
    description: "Convert Excel (.xlsx) spreadsheets to CSV format for free, right in your browser. No upload, no sign-up — extract all sheets or pick one.",
    keywords: ["excel to csv", "xlsx to csv", "convert excel to csv", "spreadsheet to csv", "excel converter"],
    answer: "An Excel to CSV converter reads .xlsx files and exports each sheet as comma-separated values. Pick a specific sheet or convert all. It runs entirely in your browser using a lightweight XLSX parser; your spreadsheet never leaves your device.",
    intro: "Excel to CSV Converter reads .xlsx spreadsheets and exports data as clean CSV files. Choose which sheet to convert and download the result. All processing happens in your browser — no upload.",
    steps: ["Choose an Excel (.xlsx) file.", "Pick which sheet to convert (or leave as default).", "Click Convert and download the CSV file."],
    faqs: [
      { q: "Which Excel formats are supported?", a: ".xlsx files (Office Open XML). Older .xls files are not supported — open them in Excel first and save as .xlsx." },
      { q: "Are formulas evaluated?", a: "Only the cell values are read; formulas are not evaluated. Open the file in Excel first to calculate, then convert." },
      { q: "Is my file uploaded?", a: "No — the XLSX file is read entirely in your browser." },
    ],
    related: ["csv-to-json", "json-to-csv", "json-formatter"],
  },
  {
    slug: "json-validator", name: "JSON Validator & Linter", category: "developer", status: "live",
    description: "Validate JSON with detailed error messages showing line and column numbers. Format, minify and lint JSON — free, instant, in-browser.",
    keywords: ["json validator", "json linter", "validate json", "json checker", "json syntax checker"],
    answer: "A JSON validator checks your JSON for syntax errors and shows detailed messages with line and column numbers so you can fix them fast. It also formats and minifies JSON. Everything runs in your browser; nothing is uploaded.",
    intro: "JSON Validator & Linter checks your JSON for errors with detailed messages showing exactly where the problem is. Also formats and minifies. All in your browser.",
    steps: ["Paste your JSON.", "The validator checks automatically and highlights any errors.", "Format or minify with one click, then copy the result."],
    faqs: [
      { q: "What errors does it detect?", a: "All standard JSON syntax errors: trailing commas, missing quotes, invalid values, unmatched brackets, duplicate keys and more." },
      { q: "Does it show line numbers?", a: "Yes — every error message includes the exact line and column number where the problem was found." },
      { q: "Is my JSON uploaded?", a: "No — validation is done locally in your browser." },
    ],
    related: ["json-formatter", "json-to-yaml", "csv-to-json"],
  },
  {
    slug: "css-minifier", name: "CSS Minifier & Formatter", category: "developer", status: "live",
    description: "Minify CSS to reduce file size or beautify messy CSS with proper indentation. Free, instant, in-browser CSS optimizer.",
    keywords: ["css minifier", "minify css", "css compressor", "css formatter", "css beautifier"],
    answer: "A CSS minifier removes whitespace, comments and unnecessary characters from CSS to reduce file size for faster page loads. It also beautifies minified CSS back to readable form. All processing runs in your browser; your CSS is never uploaded.",
    intro: "CSS Minifier compresses CSS by stripping whitespace and comments (reducing file size by 20–60%), and can beautify minified CSS back to readable, indented form. Runs entirely in your browser.",
    steps: ["Paste your CSS code.", "Click Minify to compress or Format to beautify.", "Copy the result and see the size savings."],
    faqs: [
      { q: "How much smaller will my CSS get?", a: "Typically 20–60% smaller depending on how much whitespace and comments your original CSS has." },
      { q: "Can it reverse minification?", a: "Yes — the Format button adds proper indentation and line breaks to minified CSS." },
      { q: "Is my CSS uploaded?", a: "No — minification runs entirely in your browser." },
    ],
    related: ["json-formatter", "html-encoder", "html-to-markdown"],
  },
  {
    slug: "html-preview", name: "HTML Preview / Sandbox", category: "developer", status: "live", trending: true,
    description: "Write HTML, CSS and JavaScript and see a live preview as you type. Free, instant, in-browser HTML sandbox — no upload, no sign-up.",
    keywords: ["html preview", "html sandbox", "live html editor", "html tester", "html code runner"],
    answer: "An HTML preview/sandbox renders your HTML, CSS and JavaScript live as you type. See the result instantly in a sandboxed iframe — perfect for testing snippets, building components or learning. Everything runs in your browser; nothing is uploaded.",
    intro: "HTML Preview is a live sandbox for HTML, CSS and JavaScript. Type code on the left and see the rendered result on the right in real time. Perfect for testing snippets and quick prototyping.",
    steps: ["Type or paste HTML in the editor.", "The preview updates automatically as you type.", "Add CSS inside &lt;style&gt; and JS inside &lt;script&gt; tags."],
    faqs: [
      { q: "Does it run JavaScript?", a: "Yes — JavaScript inside &lt;script&gt; tags runs in the preview, sandboxed in an iframe." },
      { q: "Can I load external libraries?", a: "Yes — add &lt;script src=\"...\"&gt; or &lt;link&gt; tags for CDN libraries." },
      { q: "Is my code uploaded?", a: "No — everything runs in your browser; nothing is sent to a server." },
    ],
    related: ["markdown-preview", "css-gradient-generator", "html-encoder"],
  },
  {
    slug: "dog-age-calculator", name: "Dog Age Calculator (Dog Years)", category: "calculator", status: "live", trending: true,
    description: "Convert your dog's age to human years using the latest veterinary formula. Free, instant, in-browser — works for all breeds and sizes.",
    keywords: ["dog age calculator", "dog years to human years", "how old is my dog", "dog age in human years", "puppy age calculator"],
    answer: "A dog age calculator converts your dog's age to human years using the updated veterinary formula: the first year equals ~15 human years, the second year adds ~9, and each year after adds ~4–5 depending on breed size. Small breeds age slower than large breeds. All calculations run in your browser.",
    intro: "Dog Age Calculator estimates your dog's age in human years using modern veterinary research. Enter your dog's age and size category to get the equivalent human age. Small breeds tend to live longer and age more slowly than large breeds.",
    steps: ["Enter your dog's age in years.", "Select your dog's size/breed category (Small, Medium, Large or Giant).", "Read the equivalent human age and life stage."],
    faqs: [
      { q: "How accurate is the formula?", a: "It's based on the updated veterinary consensus that dogs age faster in early years and the rate varies by breed size. It's a good estimate, not an exact science." },
      { q: "Why does breed size matter?", a: "Small breeds (under 10 kg) tend to live longer and age slower after maturity. Giant breeds age fastest and have shorter lifespans." },
      { q: "Is my data stored?", a: "No — the calculation runs entirely in your browser." },
    ],
    related: ["cat-age-calculator", "age-calculator", "bmi-calculator"],
  },
  {
    slug: "cat-age-calculator", name: "Cat Age Calculator (Cat Years)", category: "calculator", status: "live", trending: true,
    description: "Convert your cat's age to human years. Free, instant, in-browser — works for kittens and senior cats.",
    keywords: ["cat age calculator", "cat years to human years", "how old is my cat", "cat age in human years", "kitten age calculator"],
    answer: "A cat age calculator converts your cat's age to human years. The first year of a cat's life equals about 15 human years, the second year adds about 9, and each year after is roughly 4 human years. Indoor cats typically live longer than outdoor cats.",
    intro: "Cat Age Calculator estimates your cat's age in human years. Cats age rapidly in their first two years and then more gradually. Indoor cats generally live longer.",
    steps: ["Enter your cat's age in years.", "Optionally select whether your cat lives indoors, outdoors or both.", "Read the equivalent human age and life stage."],
    faqs: [
      { q: "How is cat age calculated?", a: "First year = ~15 human years, second year = ~9, each subsequent year = ~4 human years." },
      { q: "Does lifestyle affect lifespan?", a: "Yes — indoor cats typically live 12–18 years, while outdoor cats average 5–8 years due to greater risks." },
      { q: "Is my data stored?", a: "No — the calculation runs entirely in your browser." },
    ],
    related: ["dog-age-calculator", "age-calculator", "bmi-calculator"],
  },
  {
    slug: "bra-size-calculator", name: "Bra Size Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate your bra size from underbust and bust measurements. Find band size, cup size and sister sizes. Free, private, in-browser.",
    keywords: ["bra size calculator", "bra size finder", "calculate bra size", "bra measurement calculator", "bra fitting"],
    answer: "A bra size calculator estimates your bra size from two measurements: underbust (band) and bust (cup). The difference between them determines your cup size. It also suggests sister sizes — alternative sizes that hold the same cup volume on a different band. All calculations run in your browser.",
    intro: "Bra Size Calculator finds your band and cup size from simple tape measurements. It also shows sister sizes (alternative band/cup combinations with the same volume). All measurements stay in your browser.",
    steps: ["Measure your underbust (band) circumference in inches.", "Measure your bust circumference at the fullest point.", "Read your band size, cup size and sister size options."],
    faqs: [
      { q: "How do I measure correctly?", a: "Use a soft measuring tape. For underbust, measure snugly just under your bust. For bust, measure loosely at the fullest part." },
      { q: "What are sister sizes?", a: "Sister sizes are alternative sizes that hold the same cup volume. If 34C doesn't fit well, try 36B (larger band) or 32D (smaller band)." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser. Nothing is saved or uploaded." },
    ],
    related: ["bmi-calculator", "body-fat-calculator", "ideal-weight-calculator"],
  },
  {
    slug: "ring-size-calculator", name: "Ring Size Calculator", category: "calculator", status: "live",
    description: "Find your ring size from finger circumference or diameter. Supports US, UK, EU and JP sizing systems. Free, instant, in-browser.",
    keywords: ["ring size calculator", "ring size finder", "ring size chart", "measure ring size", "finger size"],
    answer: "A ring size calculator converts finger circumference or diameter to ring sizes across US, UK, EU and JP standards. Enter the measurement in mm or use a common reference object. All calculations run in your browser.",
    intro: "Ring Size Calculator converts finger measurements to ring sizes in US, UK, European and Japanese sizing. Enter circumference or diameter in mm and see your size across all systems instantly.",
    steps: ["Measure your finger circumference (mm) or diameter (mm).", "Read your ring size in US, UK, EU and JP sizing systems.", "Optionally use the ring diameter if you have an existing ring to measure."],
    faqs: [
      { q: "How do I measure my finger?", a: "Wrap a string or paper strip around your finger, mark where it meets, and measure the length in mm — that's your circumference." },
      { q: "What's the difference between sizing systems?", a: "US/Canada uses numbers (5–13), UK/Australia uses letters (H–Z), EU uses circumference in mm (48–72), JP uses numbers (9–27)." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser." },
    ],
    related: ["unit-converter", "bmi-calculator", "percentage-calculator"],
  },
  {
    slug: "morse-code-converter", name: "Morse Code Converter", category: "developer", status: "live",
    description: "Convert text to Morse code and Morse code back to text instantly. Play Morse code audio or copy the result. Free, in-browser, no upload.",
    keywords: ["morse code converter", "text to morse", "morse to text", "morse code translator", "morse code decoder"],
    answer: "A Morse code converter translates text into dots-and-dashes (and back). It supports A–Z, 0–9 and common punctuation, with optional audio playback so you can hear the Morse code. Everything runs in your browser.",
    intro: "Morse Code Converter translates text to Morse code and decodes Morse back to text. Play the code as audio or copy it. All processing is done in your browser.",
    steps: ["Type text or paste Morse code (dots and dashes separated by spaces).", "Choose Text → Morse or Morse → Text.", "Copy the result or play the Morse code audio."],
    faqs: [
      { q: "Which characters are supported?", a: "A–Z, 0–9, and common punctuation: period, comma, question mark, exclamation, slash, parentheses, ampersand, colon, semicolon, equals, plus, minus, underscore, quote, at symbol." },
      { q: "Does it play the Morse code?", a: "Yes — click Play to hear the Morse code as audio beeps in your browser." },
      { q: "Is my text uploaded?", a: "No — conversion runs entirely in your browser." },
    ],
    related: ["base64", "html-encoder", "url-encoder"],
  },
  // ── Batch 18 — high-search-volume additions ────────────────────────────
  {
    slug: "png-to-jpg", name: "PNG to JPG", category: "image", status: "live", trending: true,
    description: "Convert PNG images to JPG for free, instantly, in your browser. No upload — smaller files that open anywhere.",
    keywords: ["png to jpg", "png to jpeg", "convert png to jpg", "png converter", "change png to jpg"],
    answer: "PNG to JPG converts lossless PNG images into the smaller, universally supported JPG format — ideal when a screenshot or graphic is too large to email or upload. Conversion happens entirely in your browser: transparency is filled with white, and your image is never uploaded to a server.",
    intro: "PNG files are lossless but heavy. PNG to JPG re-encodes them as compact JPGs that upload faster and open anywhere — right in your browser.",
    steps: ["Choose a PNG image.", "Keep JPG selected as the target format.", "Click “Convert & download”."],
    faqs: [
      { q: "What happens to transparency?", a: "JPG doesn't support transparency, so transparent areas are filled with white during conversion." },
      { q: "Why convert PNG to JPG?", a: "JPG files are much smaller for photos and screenshots, and every app, form and website accepts them." },
      { q: "Are my images uploaded?", a: "No — conversion runs entirely in your browser." },
    ],
    related: ["jpg-to-png", "png-to-webp", "compress-image", "resize-image"],
  },
  {
    slug: "due-date-calculator", name: "Pregnancy Due Date Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate your estimated due date from your last period or conception date, plus gestational age and trimester dates. Free, instant, in-browser.",
    keywords: ["due date calculator", "pregnancy due date calculator", "estimated due date", "gestational age calculator", "pregnancy week calculator"],
    answer: "A due date calculator estimates when your baby is due by adding 280 days to the first day of your last menstrual period, adjusted for your cycle length, or 266 days to the conception date. It also shows your current gestational age in weeks and days and your trimester date ranges.",
    intro: "Pregnancy Due Date Calculator estimates your due date from your last period (adjusted for cycle length) or conception date, and shows gestational age, trimester ranges and days remaining.",
    steps: ["Choose to calculate from your last period or conception date.", "Enter the date (and your average cycle length for the period method).", "Read your estimated due date, gestational age and trimester dates."],
    faqs: [
      { q: "How is the due date calculated?", a: "280 days from the first day of your last period, adjusted by your cycle length minus 28 — or 266 days from the conception date." },
      { q: "How accurate is it?", a: "It's an estimate based on averages — only about 1 in 20 babies arrive on their due date. Your provider may adjust it after an ultrasound." },
      { q: "Is my data stored?", a: "No — all calculations run in your browser. Nothing is uploaded or saved." },
    ],
    related: ["ovulation-calculator", "age-calculator", "date-difference-calculator", "days-until-calculator"],
  },
  {
    slug: "water-intake-calculator", name: "Daily Water Intake Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate how much water you should drink per day from your weight, activity level and climate. Liters, ounces and glasses. Free, instant, in-browser.",
    keywords: ["water intake calculator", "how much water should i drink", "daily water intake", "hydration calculator", "water per day calculator"],
    answer: "A water intake calculator estimates your daily hydration needs from body weight — about 35 ml per kilogram — then adds extra for exercise and hot climates. Enter your weight in kg or lb, pick your activity level and climate, and read the result in liters, US fluid ounces and 250 ml glasses.",
    intro: "Daily Water Intake Calculator estimates how much water you should drink each day based on your body weight, activity level and climate — shown in liters, ounces and glasses.",
    steps: ["Enter your body weight in kg or lb.", "Select your activity level and climate.", "Read your daily target in liters, fluid ounces and glasses."],
    faqs: [
      { q: "How is the amount calculated?", a: "A baseline of 35 ml per kg of body weight, plus up to 1 L for exercise and 0.5 L for hot climates." },
      { q: "Does water from food and other drinks count?", a: "Yes — roughly 20% of your fluid intake typically comes from food, so treat the number as a total-fluids guideline." },
      { q: "Is my data stored?", a: "No — the calculation runs entirely in your browser. Nothing is uploaded." },
    ],
    related: ["bmi-calculator", "calorie-calculator", "body-fat-calculator", "sleep-calculator"],
  },
  {
    slug: "paypal-fee-calculator", name: "PayPal Fee Calculator", category: "calculator", status: "live", trending: true,
    description: "Calculate PayPal fees on any payment — see the fee, what you'll receive, or how much to request to net a target amount. Free, instant, in-browser.",
    keywords: ["paypal fee calculator", "paypal fees", "paypal fee calculator 2026", "how much does paypal take", "paypal invoice fee calculator"],
    answer: "A PayPal fee calculator shows how much PayPal deducts from a payment — typically 3.49% + $0.49 for US commercial transactions — and what you actually receive. It can also reverse-calculate how much to request so the net amount after fees equals your target, using ask = (target + fixed) / (1 − rate).",
    intro: "PayPal Fee Calculator works out the fee on a payment and what you'll actually receive — or reverse-calculates how much to request so you net an exact amount after fees.",
    steps: ["Enter the payment amount and pick a fee preset (or enter a custom rate).", "Choose \"I'm receiving\" or \"I want to receive\".", "Read the fee, the net or requested amount, and the effective fee rate."],
    faqs: [
      { q: "Can it tell me how much to invoice?", a: "Yes — \"I want to receive\" mode reverse-calculates the amount to request so the net after fees equals your target." },
      { q: "Are the fee rates exact?", a: "The presets reflect common PayPal commercial rates, but rates vary by country and account type — check PayPal's current fee page for yours." },
      { q: "Is my data stored?", a: "No — everything is calculated in your browser. No amounts are uploaded or saved." },
    ],
    related: ["gst-calculator", "percentage-calculator", "discount-calculator", "markup-calculator"],
  },
  {
    slug: "typing-speed-test", name: "Typing Speed Test", category: "text", status: "live", trending: true,
    description: "Free 60-second typing speed test. Measure your WPM, accuracy and errors with live per-character feedback — instant, in-browser, nothing is uploaded.",
    keywords: ["typing speed test", "wpm test", "typing test online", "words per minute test", "typing accuracy test"],
    answer: "A typing speed test measures how many words per minute (WPM) you type. You copy a short passage for 60 seconds; WPM is your correctly typed characters divided by five, per minute elapsed, alongside accuracy and error counts. The timer starts on your first keystroke and everything runs in your browser — nothing you type is uploaded.",
    intro: "Typing Speed Test measures your WPM, accuracy and errors over a 60-second run. Type the on-screen passage and watch every character light up green or red as you go — the timer starts on your first keystroke.",
    steps: ["Read the passage shown, then start typing in the box below it.", "Watch live WPM, accuracy, errors and time-left stats as you type.", "When 60 seconds end (or you finish the passage), read your result and hit Try again for a new passage."],
    faqs: [
      { q: "How is WPM calculated?", a: "Correctly typed characters divided by 5 (the standard word length), divided by the minutes elapsed. Only correct characters count toward your speed." },
      { q: "What is a good typing speed?", a: "Around 40 WPM is average, 60–80 WPM is good for professional work, and 100+ WPM is fast. Accuracy above 95% matters as much as raw speed." },
      { q: "Is anything I type uploaded?", a: "No — the test, timing and scoring all run entirely in your browser. Nothing you type ever leaves the page." },
    ],
    related: ["word-counter", "character-counter", "stopwatch-timer", "online-notepad"],
  },
  {
    slug: "random-name-picker", name: "Random Name Picker", category: "text", status: "live", trending: true,
    description: "Pick one or more random winners from a list of names. A fair, crypto-secure name selector for giveaways, raffles and classrooms — free, instant, in-browser.",
    keywords: ["random name picker", "random name selector", "pick a name", "name picker from list", "name picker wheel", "pick a random winner", "random winner generator", "winner name generator", "random picker", "raffle name picker"],
    answer: "A random name picker draws one or more winners at random from a list of names — ideal for giveaways, raffles, classroom turns and team assignments. Paste one name per line, choose how many winners to pick, and optionally remove winners after each draw. It uses the cryptographically-secure Web Crypto API and runs entirely in your browser.",
    intro: "Random Name Picker draws fair winners from any list of names using the cryptographically-secure Web Crypto API. Pick one winner or several, and optionally remove winners from the list between draws.",
    steps: ["Paste your names into the box, one per line.", "Set how many winners to pick and whether to remove winners after each draw.", "Hit Pick and copy the winners if you need them."],
    faqs: [
      { q: "Is the draw fair?", a: "Yes — winners are chosen with a shuffle powered by the cryptographically-secure Web Crypto API, so every name has an equal chance." },
      { q: "Can I run multiple rounds without repeat winners?", a: "Yes — tick 'Remove winners from the list after picking' and each draw excludes previous winners automatically." },
      { q: "Is my list of names uploaded?", a: "No — the picking happens entirely in your browser. Your list never leaves the page." },
    ],
    related: ["list-randomizer", "random-number-generator", "dice-roller", "word-counter"],
  },
  {
    slug: "sql-formatter", name: "SQL Formatter", category: "developer", status: "live", trending: true,
    description: "Format and beautify SQL queries with uppercase keywords and clean indentation, or minify to one line. Free, instant, in-browser SQL formatter — no upload.",
    keywords: ["sql formatter", "format sql", "sql beautifier", "sql minifier", "pretty print sql"],
    answer: "A SQL formatter rewrites messy queries into readable form: keywords are uppercased, each clause (SELECT, FROM, WHERE, JOIN) starts on its own line, and select-list columns are indented one per line. It can also minify a query to a single line. Everything runs in your browser; your SQL is never uploaded.",
    intro: "SQL Formatter beautifies queries with uppercase keywords, one clause per line and indented columns — or minifies them to a single line. String literals and comments are preserved exactly as written.",
    steps: ["Paste your SQL query or script.", "Click “Format” to beautify or “Minify” to compact.", "Copy the formatted result with one click."],
    faqs: [
      { q: "Which SQL dialects does it support?", a: "It formats standard SQL (SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, JOINs) and works fine with MySQL, PostgreSQL, SQLite and SQL Server queries." },
      { q: "Will it change my string literals or comments?", a: "No. Quoted strings, quoted identifiers and comments are tokenized first and passed through untouched — only whitespace and keyword casing change." },
      { q: "Is my SQL uploaded?", a: "No — formatting happens entirely in your browser. Queries never leave your device." },
    ],
    related: ["xml-formatter", "json-formatter", "css-minifier", "regex-tester"],
  },
  {
    slug: "xml-formatter", name: "XML Formatter & Validator", category: "developer", status: "live", trending: true,
    description: "Validate XML and pretty-print it with 2-space indentation, or minify it to one line. Free, instant, in-browser XML formatter — no upload, no sign-up.",
    keywords: ["xml formatter", "xml validator", "format xml", "xml beautifier", "xml minifier"],
    answer: "An XML formatter checks that your document is well-formed and pretty-prints it with two-space indentation, preserving comments, CDATA sections and declarations. Invalid XML shows the parser's error message so you can fix it fast. One click also minifies XML by stripping inter-tag whitespace. Everything runs locally in your browser.",
    intro: "XML Formatter & Validator checks your XML is well-formed, pretty-prints it with clean 2-space indentation, and can minify it back to a single line. Comments, CDATA and declarations are preserved.",
    steps: ["Paste your XML document.", "Click “Format / Validate” to beautify or “Minify” to compact.", "Read the valid/invalid status, then copy or download the result."],
    faqs: [
      { q: "How does validation work?", a: "The XML is parsed with your browser's native parser. If it isn't well-formed, the exact parser error message is shown so you can locate the problem." },
      { q: "Are comments and CDATA preserved?", a: "Yes — comments, CDATA sections, processing instructions and the XML declaration all pass through formatting unchanged." },
      { q: "Is my XML uploaded?", a: "No — validation and formatting run entirely in your browser." },
    ],
    related: ["sql-formatter", "json-formatter", "json-validator", "html-encoder"],
  },
  {
    slug: "contrast-checker", name: "Color Contrast Checker", category: "developer", status: "live", trending: true,
    description: "Check WCAG color contrast between text and background — exact ratio plus AA/AAA pass/fail for normal and large text. Free, instant, in-browser checker.",
    keywords: ["color contrast checker", "wcag contrast checker", "contrast ratio calculator", "accessibility contrast", "aa aaa contrast"],
    answer: "A color contrast checker computes the WCAG 2.1 contrast ratio between a text color and a background color. WCAG requires at least 4.5:1 for normal text (AA) and 7:1 for AAA; large text needs 3:1 and 4.5:1. This tool shows the exact ratio, pass/fail results and a live text preview instantly.",
    intro: "Color Contrast Checker computes the WCAG 2.1 contrast ratio between any two colors and shows pass/fail for AA and AAA levels, with a live preview of your text on your background.",
    steps: ["Pick or type a text color and a background color (hex).", "Read the contrast ratio and the AA/AAA pass/fail results.", "Adjust the colors (or swap them) until your combination passes."],
    faqs: [
      { q: "What contrast ratio do I need?", a: "WCAG AA requires 4.5:1 for normal text and 3:1 for large text (18pt+, or 14pt bold). AAA raises that to 7:1 and 4.5:1 respectively." },
      { q: "How is the ratio calculated?", a: "Using the WCAG 2.1 relative luminance formula: each color's luminance is computed from its sRGB values, then the ratio (L1 + 0.05) / (L2 + 0.05) is taken." },
      { q: "Are my colors sent anywhere?", a: "No — the ratio is computed instantly in your browser. Nothing is uploaded." },
    ],
    related: ["color-converter", "rgb-to-hex", "css-gradient-generator", "box-shadow-generator"],
  },
  {
    slug: "csv-to-excel", name: "CSV to Excel Converter", category: "developer", status: "live", trending: true,
    description: "Convert CSV files or pasted CSV text to Excel (.xlsx) for free, right in your browser. Handles quoted fields and embedded commas — no upload, no sign-up.",
    keywords: ["csv to excel", "csv to xlsx", "convert csv to excel", "csv converter", "csv to spreadsheet"],
    answer: "A CSV to Excel converter parses comma-separated values — including quoted fields with embedded commas and line breaks — and writes a proper .xlsx workbook you can open in Excel or Google Sheets. Choose a .csv file or paste CSV text, check the row and column counts, and download. Conversion happens entirely in your browser.",
    intro: "CSV to Excel Converter turns .csv files or pasted CSV text into downloadable Excel (.xlsx) workbooks. Quoted fields, embedded commas and multi-line values are handled correctly — all in your browser.",
    steps: ["Choose a .csv file or paste CSV text.", "Click Convert and check the row and column counts.", "Download the generated .xlsx file."],
    faqs: [
      { q: "Does it handle commas inside values?", a: "Yes — fields quoted per the CSV standard, including embedded commas, quotes and line breaks, are parsed correctly into separate cells." },
      { q: "Will the file open in Excel and Google Sheets?", a: "Yes — the output is a standard .xlsx workbook (Office Open XML) that opens in Excel, Google Sheets, Numbers and LibreOffice." },
      { q: "Is my CSV uploaded?", a: "No — parsing and conversion to .xlsx happen entirely in your browser." },
    ],
    related: ["excel-to-csv", "csv-to-json", "json-to-csv", "json-formatter"],
  },
  // ── Batch 19 — high-search-volume additions, wave 2 ────────────────────
  {
    slug: "png-to-pdf", name: "PNG to PDF", category: "pdf", status: "live", trending: true,
    description: "Convert PNG images to PDF for free, right in your browser. Combine one or many PNGs into a single PDF — no upload, no watermark.",
    keywords: ["png to pdf", "convert png to pdf", "png to pdf converter", "image to pdf", "combine png to pdf"],
    answer: "PNG to PDF turns one or more PNG images into a single PDF document — handy for submitting screenshots, scans and graphics as one file. Add your images, drag them into order and download the PDF. Everything runs in your browser with pdf-lib, so your images are never uploaded.",
    intro: "PNG to PDF combines your PNG images into one PDF document, in the order you choose — entirely in your browser, with transparency flattened cleanly onto white.",
    steps: ["Add one or more PNG images.", "Drag to reorder them if needed.", "Click Convert and download your PDF."],
    faqs: [
      { q: "Can I combine several PNGs into one PDF?", a: "Yes — add as many as you like and reorder them before converting; each image becomes a page." },
      { q: "What happens to transparent areas?", a: "PDF pages are white by default, so transparent regions are flattened onto a white background." },
      { q: "Are my images uploaded?", a: "No — the PDF is assembled entirely in your browser. Your images never leave your device." },
    ],
    related: ["jpg-to-pdf", "pdf-to-images", "merge-pdf", "compress-pdf"],
  },
  {
    slug: "pdf-to-jpg", name: "PDF to JPG", category: "pdf", status: "live", trending: true,
    description: "Convert PDF pages to JPG images for free, right in your browser. Pick the quality, render every page and download each JPG — no upload.",
    keywords: ["pdf to jpg", "pdf to jpeg", "convert pdf to jpg", "pdf to image", "pdf pages to jpg"],
    answer: "PDF to JPG renders every page of a PDF as a high-quality JPG image you can download individually. Choose a render quality up to 4× for crisp results, then save the pages you need. Rendering uses PDF.js entirely in your browser, so the document is never uploaded to a server.",
    intro: "PDF to JPG renders each page of your PDF as a downloadable JPG image at the quality you choose — all locally in your browser with PDF.js.",
    steps: ["Choose a PDF file.", "Pick a quality level (higher is sharper).", "Download each rendered page as a JPG."],
    faqs: [
      { q: "Can I control the image quality?", a: "Yes — the quality slider renders pages from 1× to 4× resolution; higher settings give sharper images with larger files." },
      { q: "Does it work for multi-page PDFs?", a: "Yes — every page is rendered and can be downloaded as its own JPG." },
      { q: "Is my PDF uploaded?", a: "No — pages are rendered in your browser with PDF.js. The document never leaves your device." },
    ],
    related: ["pdf-to-images", "jpg-to-pdf", "compress-pdf", "split-pdf"],
  },
  {
    slug: "html-to-pdf", name: "HTML to PDF Converter", category: "pdf", status: "live", trending: true,
    description: "Convert HTML to a crisp vector PDF in your browser — real selectable text, not a blurry screenshot. Free, private, no upload, no sign-up.",
    keywords: ["html to pdf converter", "convert html to pdf without losing quality", "html to pdf", "save html as pdf", "webpage to pdf"],
    answer: "An HTML to PDF converter turns HTML markup into a PDF document. This tool renders your HTML in a sandboxed preview and drives the browser's native print-to-PDF engine, so the output is true vector — crisp, selectable text at any zoom, never a blurry screenshot. Everything runs locally; your HTML is never uploaded.",
    intro: "HTML to PDF Converter renders your HTML live and saves it as a perfect-quality PDF using the browser's built-in print engine. Paste markup or open an .html file, pick a page size and margins, and export vector output with selectable text.",
    steps: ["Paste your HTML or open an .html file.", "Choose the page size (A4 or Letter) and margins.", "Click Save as PDF and pick 'Save as PDF' as the destination in the print dialog."],
    faqs: [
      { q: "Why is the PDF quality so good?", a: "Instead of taking a screenshot, the tool prints the rendered page with the browser's native PDF engine — the result is vector output with crisp, selectable text at any zoom level." },
      { q: "Can I control the page size and margins?", a: "Yes — choose A4 or Letter and default, narrow or no margins; the tool injects a matching @page CSS rule before printing." },
      { q: "Is my HTML uploaded?", a: "No — rendering and printing happen entirely in your browser; nothing is sent to a server." },
    ],
    related: ["html-preview", "jpg-to-pdf", "merge-pdf", "compress-pdf"],
  },
  {
    slug: "xml-to-json", name: "XML to JSON Converter", category: "developer", status: "live", trending: true,
    description: "Convert XML to JSON and JSON back to XML instantly, with attributes, arrays and clear errors. Free, private, in-browser converter.",
    keywords: ["xml to json", "json to xml", "xml to json converter", "convert xml to json online", "xml json converter"],
    answer: "An XML to JSON converter parses XML markup and outputs the equivalent JSON structure — attributes become @-prefixed keys, repeated tags become arrays and text-only elements collapse to strings. This tool converts in both directions and validates as you type. Everything runs in your browser; your data is never uploaded.",
    intro: "XML to JSON converts between XML and JSON in both directions, mapping attributes to @-prefixed keys and repeated tags to arrays, with clear errors for invalid input — handy for APIs, feeds and config files.",
    steps: ["Paste XML or JSON.", "Choose the conversion direction.", "Copy the result."],
    faqs: [
      { q: "How are attributes and repeated tags handled?", a: "Attributes become @-prefixed keys, element text becomes #text (or a plain string), and repeated sibling tags become JSON arrays — and the same mapping works in reverse." },
      { q: "What happens with invalid input?", a: "You get a clear parse error message instead of broken output." },
      { q: "Is my data uploaded?", a: "No — conversion runs entirely in your browser; nothing is sent to a server." },
    ],
    related: ["json-formatter", "json-to-yaml", "csv-to-json", "json-validator"],
  },
  {
    slug: "color-palette-generator", name: "Color Palette Generator", category: "developer", status: "live", trending: true,
    description: "Generate complementary, analogous, triadic and monochromatic palettes from any base colour. Free, instant, in-browser — click any swatch to copy.",
    keywords: ["color palette generator", "colour scheme generator", "complementary color generator", "color combinations", "hex color palette"],
    answer: "A color palette generator builds matching colour schemes from one base colour using colour-wheel maths: complementary (opposite hue), analogous (±30°), triadic, split-complementary, monochromatic lightness steps and tints & shades. Pick or randomize a base hex, then click any swatch to copy its code. Everything runs in your browser.",
    intro: "Color Palette Generator turns a single base colour into six ready-to-use schemes — complementary, analogous, triadic, split-complementary, monochromatic and tints & shades — with copyable hex codes for every swatch.",
    steps: ["Pick a base colour or hit Randomize.", "Browse the generated palettes.", "Click a swatch to copy its hex, or Copy all for a whole row."],
    faqs: [
      { q: "How are the palettes generated?", a: "By rotating the hue and adjusting lightness in HSL colour space — the same colour-wheel relationships designers use for harmonious schemes." },
      { q: "Can I copy a whole palette at once?", a: "Yes — every row has a Copy all button that copies its hex codes comma-separated." },
      { q: "Is anything uploaded?", a: "No — palettes are computed instantly in your browser; nothing is sent to a server." },
    ],
    related: ["color-converter", "css-gradient-generator", "contrast-checker", "rgb-to-hex"],
  },
  {
    slug: "scientific-calculator", name: "Scientific Calculator", category: "calculator", status: "live", trending: true,
    description: "Free scientific calculator online with trig, logarithms, powers, roots, factorials and a DEG/RAD toggle. Instant results, right in your browser.",
    keywords: ["scientific calculator online", "scientific calculator", "trigonometry calculator", "log calculator", "free scientific calculator"],
    answer: "A scientific calculator evaluates full expressions with the standard order of operations — powers, roots, trigonometry (sin, cos, tan and inverses), logarithms, factorials, π and e. This one supports DEG and RAD angle modes, an Ans key for chaining calculations and a click-to-reuse history, and runs entirely in your browser.",
    intro: "Scientific Calculator evaluates complete expressions — type them or use the button grid — with parentheses, powers, square roots, trig functions in degrees or radians, logarithms, factorials, percentages, π, e and an Ans key for the previous result.",
    steps: ["Type an expression or build it with the buttons.", "Pick DEG or RAD for trig functions.", "Press = (or Enter) and read the result; recent calculations stay in the history."],
    faqs: [
      { q: "What functions does it support?", a: "Basic arithmetic, parentheses, powers (^), square roots, sin/cos/tan and their inverses, log (base 10), ln, exp, factorial (n!), percent, π, e and Ans." },
      { q: "How do degrees and radians work?", a: "The DEG/RAD toggle sets how trig inputs and inverse-trig outputs are interpreted. DEG is the default, so sin(30) = 0.5." },
      { q: "Is my calculation sent anywhere?", a: "No. Expressions are parsed and evaluated entirely in your browser — nothing is uploaded or stored." },
    ],
    related: ["percentage-calculator", "average-calculator", "unit-converter", "random-number-generator"],
  },
  {
    slug: "fraction-calculator", name: "Fraction Calculator", category: "calculator", status: "live", trending: true,
    description: "Add, subtract, multiply and divide fractions and mixed numbers. See the simplified result, mixed number and decimal with worked steps. Free and instant.",
    keywords: ["fraction calculator", "adding fractions calculator", "mixed number calculator", "simplify fractions", "fraction to decimal"],
    answer: "A fraction calculator adds, subtracts, multiplies or divides two fractions or mixed numbers using exact integer arithmetic, then simplifies the result with the greatest common divisor. You get the answer as a reduced fraction, a mixed number and a decimal, plus the working shown step by step — all instantly in your browser.",
    intro: "Fraction Calculator works with proper fractions, improper fractions and mixed numbers. It computes exactly with integer math, reduces the answer with the GCD, and shows the common-denominator working so you can follow every step.",
    steps: ["Enter both fractions (add a whole part for mixed numbers).", "Choose + − × or ÷.", "Read the simplified fraction, mixed number, decimal and the worked steps."],
    faqs: [
      { q: "Does it simplify the result?", a: "Yes — the answer is always reduced to lowest terms using the greatest common divisor, and shown as a mixed number when it's improper." },
      { q: "Can I use mixed numbers like 1 2/3?", a: "Yes. Each side has an optional whole-number field; the calculator converts to an improper fraction before computing." },
      { q: "Is anything I enter stored?", a: "No. All the arithmetic happens in your browser — your numbers never leave your device." },
    ],
    related: ["decimal-to-fraction", "percentage-calculator", "average-calculator", "gpa-calculator"],
  },
  {
    slug: "subnet-calculator", name: "IP Subnet Calculator", category: "developer", status: "live", trending: true,
    description: "Free IP subnet calculator: enter an IPv4 address and CIDR prefix to get the network, broadcast, usable host range, masks and IP class. Instant, in-browser.",
    keywords: ["subnet calculator", "cidr calculator", "ip subnet calculator", "subnet mask calculator", "network address calculator"],
    answer: "A subnet calculator takes an IPv4 address and CIDR prefix (like 192.168.1.0/24) and derives the network and broadcast addresses, the first and last usable hosts, total and usable host counts, the subnet and wildcard masks and the IP class — including whether the address is private or public — instantly in your browser.",
    intro: "IP Subnet Calculator turns an IPv4 address and prefix into everything you need for network planning: network and broadcast addresses, the usable host range and counts, dotted and binary subnet masks, the wildcard mask, and the address class and scope.",
    steps: ["Enter an IPv4 address — pasting CIDR form like 10.0.0.0/8 works too.", "Pick the CIDR prefix / subnet mask if you didn't use the slash form.", "Read the network, broadcast, host range, masks and IP class instantly."],
    faqs: [
      { q: "How are usable hosts counted?", a: "For prefixes up to /30 it's total hosts minus the network and broadcast addresses. A /31 point-to-point link has 2 usable addresses (RFC 3021) and a /32 is a single host." },
      { q: "How does it tell private from public?", a: "It checks the RFC 1918 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16), plus loopback and link-local, and labels everything else public." },
      { q: "Is my network data uploaded?", a: "No. All subnet math runs locally in your browser — addresses you enter are never sent to a server." },
    ],
    related: ["number-base-converter", "binary-text-converter", "http-status-codes"],
  },
  {
    slug: "countdown-timer", name: "Countdown Timer", category: "calculator", status: "live", trending: true,
    description: "A free online countdown timer with hours, minutes and seconds, quick presets and an alarm at zero. Pause, resume and reset — runs in your browser, no sign-up.",
    keywords: ["countdown timer", "online timer", "timer with alarm", "5 minute timer", "set a timer"],
    answer: "A countdown timer counts down from a duration you set and alerts you at zero with a flash and an alarm sound. Set hours, minutes and seconds or tap a preset like 5 or 25 minutes, then start, pause, resume or reset. The remaining time also shows in your browser tab title.",
    intro: "Countdown Timer counts down from any duration — set hours, minutes and seconds or tap a quick preset (1, 5, 10, 25 or 60 minutes). It flashes and plays an alarm at zero, and shows the remaining time in your browser tab so you can switch tabs while it runs.",
    steps: ["Set hours, minutes and seconds, or tap a preset like 5 min or 25 min.", "Click Start — pause and resume whenever you need.", "At zero the display flashes and an alarm sounds."],
    faqs: [
      { q: "Does it stay accurate in a background tab?", a: "Yes — it counts down against a fixed end time rather than ticking, so it stays accurate even when your browser throttles the tab. The remaining time also appears in the tab title." },
      { q: "Does it alert me when time is up?", a: "Yes — the display flashes, shows \"Time's up!\" and plays a short alarm tone generated in your browser." },
      { q: "Is it private?", a: "Yes — the timer and the alarm sound run entirely in your browser. Nothing is uploaded." },
    ],
    related: ["stopwatch-timer", "pomodoro-timer", "time-duration-calculator"],
  },
  {
    slug: "sms-character-counter", name: "SMS Character Counter & Splitter", category: "text", status: "live", trending: true,
    description: "Count SMS characters, detect GSM-7 vs UCS-2 encoding and see how many segments your text message uses. Splits long messages into parts — free, in-browser.",
    keywords: ["sms character counter", "sms length calculator", "sms segment calculator", "160 character counter", "text message character limit"],
    answer: "An SMS character counter shows how many characters and message segments your text uses. GSM-7 messages fit 160 characters (153 per part when split); a single emoji or smart quote switches the message to UCS-2, cutting the limit to 70 (67 per part). It also flags the characters responsible.",
    intro: "SMS Character Counter & Splitter counts your message the way carriers do — detecting GSM-7 vs UCS-2 encoding, tallying segments and showing characters left in the current part. Long messages are split into numbered parts you can copy, and characters that force the shorter 70-character limit are flagged with suggested swaps.",
    steps: ["Type or paste your SMS message.", "Read the live character count, encoding and segment count.", "Copy the numbered parts if the message splits, or apply suggested swaps to stay in GSM-7."],
    faqs: [
      { q: "What is the difference between GSM-7 and UCS-2?", a: "GSM-7 is the standard SMS alphabet — 160 characters per message, 153 per part when split. If your text contains any character outside it (an emoji, smart quote or em dash), the whole message is sent as UCS-2 and the limit drops to 70 characters (67 per part). That's why one emoji can triple your segment count." },
      { q: "How are long messages split?", a: "Carriers split long messages into parts of 153 (GSM-7) or 67 (UCS-2) characters. This tool shows each part exactly, without splitting a two-septet extension character or an emoji across parts." },
      { q: "Is my message stored?", a: "No — counting and splitting run entirely in your browser; nothing is uploaded." },
    ],
    related: ["character-counter", "word-counter", "remove-line-breaks", "whitespace-remover"],
  },
  // ── Batch 20 — PDF editing & Word conversion ───────────────────────────
  {
    slug: "pdf-editor", name: "PDF Editor — Fill, Annotate & OCR", category: "pdf", status: "live", trending: true,
    description: "Edit a PDF online free — add text, whiteout, highlights, pen drawings, checkmarks and images, then run OCR to make scans searchable. 100% private, no upload.",
    keywords: ["pdf editor", "edit pdf online free", "fill pdf", "annotate pdf", "ocr pdf", "make scanned pdf searchable", "add text to pdf"],
    answer: "To edit a PDF, open it here and place text, whiteout, highlights, checkmarks, freehand pen strokes or images on any page — then move, resize, undo and zoom until it's right, and download. Built-in OCR extracts the text from scanned pages and can embed an invisible text layer that makes the downloaded PDF selectable and searchable. Everything runs in your browser.",
    intro: "PDF Editor lets you fill and annotate any PDF without installing software. Click to add multi-line text in the size and color you need, drag whiteout boxes to cover content, highlight passages, draw freehand with the pen, drop checkmarks and crosses, and stamp PNG or JPG images — then move, resize and edit anything with the Select tool, with full undo/redo and zoom. The built-in OCR reads every page, lets you copy the recognized text out, and can add an invisible text layer to the download so a scanned PDF becomes selectable and searchable. Every page is rendered and rebuilt locally, so your file is never uploaded.",
    steps: ["Choose a PDF file — every page appears in the editor.", "Pick a tool (Text, Whiteout, Highlight, Pen, Check, Cross or Image) and click or drag on a page; use Select to move, resize, edit or delete anything, with undo/redo and zoom.", "Optionally run “OCR — extract text” to copy text out of scanned pages or embed an invisible searchable text layer.", "Click “Download PDF” to save the edited file."],
    faqs: [
      { q: "Can it edit the PDF's existing text?", a: "For scanned documents, yes: run OCR, then use “Edit on page” to convert the recognized lines into editable text you can correct, move and restyle right on the page. For digitally-created PDFs it overlays new content — cover old text with Whiteout and type the replacement over it, the same approach most PDF fillers use." },
      { q: "Can I make a scanned PDF searchable?", a: "Yes. Run “OCR — extract text” and keep “Add invisible text layer” checked: the recognized words are embedded invisibly at their exact positions, so the downloaded PDF becomes selectable and searchable while looking identical. You can also copy the extracted text per page." },
      { q: "Can I fill out a form with it?", a: "Yes. Place Text directly over the form's fields and lines, tick boxes with the Check or Cross tool, and stamp a signature image with the Image tool. It works on any PDF, even ones without interactive form fields." },
      { q: "Is my document uploaded?", a: "No. The PDF is rendered, annotated, OCR'd and rebuilt entirely in your browser — it never leaves your device." },
    ],
    related: ["sign-pdf", "word-to-pdf", "pdf-to-text", "compress-pdf"],
  },
  {
    slug: "word-to-pdf", name: "Word to PDF Converter", category: "pdf", status: "live", trending: true,
    description: "Convert Word (.docx) documents to crisp vector PDF in your browser — real selectable text, not a screenshot. Free, private, no upload, no sign-up.",
    keywords: ["word to pdf", "docx to pdf", "convert word to pdf", "word to pdf converter free", "doc to pdf"],
    answer: "A Word to PDF converter turns a .docx document into a PDF. This tool converts your document to clean HTML and drives the browser's native print-to-PDF engine, so the output is true vector — crisp, selectable text with headings, lists, tables and images preserved. Complex layouts are simplified. Everything runs locally; your document is never uploaded.",
    intro: "Word to PDF Converter reads your .docx file, renders a live preview and saves it as a perfect-quality PDF using the browser's built-in print engine. Pick a page size and margins, then export vector output with selectable text — no upload, no watermark.",
    steps: ["Choose a Word document (.docx) — it converts and previews instantly.", "Pick the page size (A4 or Letter) and margins.", "Click Save as PDF and choose 'Save as PDF' as the destination in the print dialog."],
    faqs: [
      { q: "Is the formatting preserved?", a: "Text, headings, lists, tables, images and links carry over cleanly. Intricate layout features — text boxes, multi-column layouts, headers and footers — are simplified; the tool notes when content was adjusted." },
      { q: "Does it work with old .doc files?", a: "Only .docx (Office Open XML) is supported. For an old .doc file, open it in Word or Google Docs and save it as .docx first, then convert." },
      { q: "Is my document uploaded?", a: "No — conversion and printing happen entirely in your browser; your file never leaves your device." },
    ],
    related: ["word-editor", "pdf-to-word", "html-to-pdf", "merge-pdf"],
  },
  {
    slug: "markdown-to-pdf", name: "Markdown to PDF Converter", category: "pdf", status: "live", trending: true,
    description: "Convert Markdown to a clean, print-ready PDF in your browser — tables, code, task lists and images, in GitHub, serif or clean themes. Free, no upload.",
    keywords: ["markdown to pdf", "md to pdf", "convert markdown to pdf", "markdown to pdf converter", "readme to pdf"],
    answer: "A Markdown to PDF converter renders Markdown — headings, tables, fenced code, task lists, images and blockquotes — as a styled document and saves it via the browser's native print-to-PDF engine, so the output is true vector with crisp, selectable text. Paste or open a .md file, pick a theme, and everything runs in your browser with nothing uploaded.",
    intro: "Markdown to PDF Converter turns your Markdown into a polished, print-ready PDF — GitHub-flavoured tables, fenced code blocks, task lists, nested lists and images all render, with a live preview and a choice of GitHub, clean-sans or serif themes.",
    steps: ["Paste your Markdown or open a .md file.", "Pick a theme, page size and margins — the preview updates live.", "Click Save as PDF and choose 'Save as PDF' as the print destination."],
    faqs: [
      { q: "Which Markdown features are supported?", a: "GitHub-flavoured Markdown: headings, bold/italic/strikethrough, links and images, fenced code blocks with a language label, blockquotes, nested and ordered lists, task lists and pipe tables with column alignment." },
      { q: "Why is the PDF quality so good?", a: "Instead of a screenshot, the tool prints the rendered document with the browser's native PDF engine — the result is vector output with crisp, selectable text at any zoom." },
      { q: "Is my Markdown uploaded?", a: "No — parsing, rendering and printing all happen in your browser. Your content never leaves your device." },
    ],
    related: ["html-to-pdf", "markdown-preview", "html-to-markdown", "word-to-pdf"],
  },
  {
    slug: "word-editor", name: "Word Editor — Edit DOCX Online", category: "text", status: "live", trending: true,
    description: "Open, edit and format Word documents right in your browser — headings, lists, tables and links — then export a real .docx or PDF. Free, private, no upload.",
    keywords: ["word editor online", "edit docx online", "docx editor", "edit word document online free", "online document editor"],
    answer: "Word Editor opens a .docx with a local converter and lets you edit it like a document — headings, lists, tables, links and formatting. Export a real .docx file or a crisp vector PDF, or save as .txt or .html. Drafts autosave to this browser and nothing is ever uploaded.",
    intro: "Word Editor is a full document editor that runs entirely in your browser. Open a .docx and it converts to editable rich text — headings, lists, tables, links and images — or start from a blank page. Format with the toolbar while your draft autosaves locally, then download a real .docx that opens in Word or Google Docs, print a vector PDF, or save as .txt or .html — no upload, no watermark, no sign-up.",
    steps: ["Open a .docx file — it converts to editable text instantly — or just start typing on the blank page.", "Edit and format with the toolbar: headings, bold, italic, lists, alignment and links. Your draft autosaves to this device as you type.", "Download the result as a real .docx or a vector PDF (or as .txt / .html)."],
    faqs: [
      { q: "Is the original formatting preserved?", a: "Text, headings, lists, tables, links and basic styling carry over cleanly. Complex layouts — text boxes, multi-column pages, headers and footers — are simplified on import; the editor notes when content was adjusted." },
      { q: "Will the exported .docx open in Word or Google Docs?", a: "Yes. The editor builds a standard Office Open XML file, so it opens in Microsoft Word, Google Docs, LibreOffice and Pages with headings, lists, tables and hyperlinks intact." },
      { q: "Is my document uploaded, and where do drafts go?", a: "Nothing is uploaded — opening, editing and exporting all happen in your browser. Drafts autosave to this browser's local storage on your device; use Discard draft or New document to remove them." },
    ],
    related: ["word-to-pdf", "pdf-to-word", "online-notepad", "word-counter"],
  },

  // ── Batch 13: 2026 cluster expansion (resume, AI-text, metadata, media) ──
  {
    slug: "resume-checker", name: "ATS Resume Checker", category: "text", status: "live", trending: true,
    description: "Check your resume against ATS rules free — parse rate, sections, contact info, action verbs and keyword match vs a job description. No upload, fully private.",
    keywords: ["ats resume checker", "resume checker", "free resume checker", "ats resume test", "resume scanner", "check resume ats", "resume keywords checker", "ats friendly resume"],
    answer: "To check if your resume is ATS-friendly, open the PDF here — it's parsed the same way applicant tracking systems parse it, then scored on what ATS software actually needs: extractable text, standard section headings, contact info, dates, measurable results and action verbs. Paste the job description to see which of its keywords your resume covers. Unlike other resume checkers, your resume is analyzed entirely in your browser — it is never uploaded to a server.",
    intro: "ATS Resume Checker scores your resume the way an applicant tracking system reads it. It extracts the text from your PDF exactly as ATS parsers do, checks for the sections and signals recruiters' software looks for — contact details, standard headings, dates, quantified achievements, action verbs, sane length — and flags what would make a parser silently drop you. Add the job description and it shows precisely which keywords you're missing. Because a resume is one of the most sensitive documents you own, everything runs locally in your browser: no upload, no account, no resume database.",
    steps: ["Open your resume PDF (or paste the text).", "Optionally paste the job description you're applying to.", "Review your score, the section-by-section checks and the missing keywords, then fix and re-check."],
    faqs: [
      { q: "How do I check if my resume passes ATS?", a: "Run it through this checker — it parses your PDF like an ATS does and scores the result. If the text extracts cleanly, standard sections are found, and the job's keywords appear in your resume, you pass the mechanical screen most ATS software applies." },
      { q: "Is my resume uploaded anywhere?", a: "No. The PDF is parsed and scored entirely in your browser — it never leaves your device. Most resume checkers store your resume; this one can't, by design." },
      { q: "What does it check?", a: "Text extractability (image-only PDFs fail ATS), contact info, standard section headings (experience, education, skills), dates, resume length, measurable results (numbers/percentages), action verbs, and — if you paste a job description — keyword coverage against it." },
      { q: "Why did my PDF score badly on parse rate?", a: "Resumes exported from design tools (Canva, Photoshop) or scanned to PDF often have broken or missing text layers. Re-export from a word processor, or keep layouts to a single column without text boxes." },
      { q: "Does keyword matching really matter?", a: "Yes — recruiters search and filter by the job description's terms, and some ATS rank by them. Mirror the exact wording of skills you genuinely have (e.g. \"PostgreSQL\", not just \"databases\")." },
    ],
    related: ["word-counter", "pdf-to-text", "readability-checker", "keyword-extractor"], updated: "2026-07-14",
  },
  {
    slug: "text-behind-image", name: "Text Behind Image", category: "image", status: "live", trending: true,
    description: "Put text behind the subject of a photo — the viral depth effect — free in your browser. AI cuts out the subject; you style the text. No upload.",
    keywords: ["text behind image", "text behind subject", "text behind photo", "put text behind person in photo", "depth text effect", "text behind image editor free"],
    answer: "To put text behind a person or object in a photo, this tool uses an on-device AI model to cut out the subject, then layers your text between the background and the cut-out — the depth effect you see on viral posters and thumbnails. Type your text, set the font, size, colour and position, and download the PNG. The photo is processed entirely in your browser.",
    intro: "Text Behind Image creates the popular depth effect where a big word sits behind the subject of a photo but in front of the background — the look used on movie posters, YouTube thumbnails and viral social posts. An AI segmentation model running locally in your browser separates the subject, your text is placed between the layers, and you export a full-resolution PNG. No watermark, no sign-up, and the photo never leaves your device.",
    steps: ["Choose a photo with a clear subject (person, pet, product).", "Wait a few seconds while the on-device AI cuts out the subject.", "Type your text, style and position it, then download the PNG."],
    faqs: [
      { q: "How does the text go behind the subject?", a: "The image is split into two layers by an AI background-removal model: the full photo and the cut-out subject. Your text is drawn on top of the photo, and the subject is drawn back on top of the text — so the text appears behind them." },
      { q: "Which photos work best?", a: "Photos with a clearly defined subject — a person, animal or product — against a distinct background. Busy scenes with many overlapping subjects segment less cleanly." },
      { q: "Is my photo uploaded?", a: "No — the segmentation model downloads to your browser once (a few MB) and runs on your device. The photo itself never leaves your computer." },
      { q: "Is there a watermark?", a: "No. The exported PNG is clean and full resolution." },
    ],
    related: ["background-remover", "screenshot-beautifier", "meme-generator", "collage-maker"], updated: "2026-07-14",
  },
  {
    slug: "token-counter", name: "AI Token Counter & LLM Cost Calculator", category: "developer", status: "live", trending: true,
    description: "Count tokens in your prompt and estimate API cost across GPT, Claude and Gemini — with editable per-model pricing. Free, runs in your browser.",
    keywords: ["token counter", "llm token counter", "chatgpt token counter", "openai token counter", "claude token counter", "llm cost calculator", "api cost calculator", "gpt token count"],
    answer: "To count tokens, paste your prompt — it's tokenized locally with the same o200k encoding OpenAI's models use, giving exact counts for GPT models and close estimates for Claude and Gemini (which use their own tokenizers). The cost table then multiplies your input and expected output tokens by each model's per-million-token price, and every price is editable so you can keep it current or add your own models.",
    intro: "AI Token Counter tokenizes your text in the browser and shows what it costs to send to the popular LLM APIs. Counts are exact for OpenAI models (o200k_base encoding) and clearly-labelled estimates for Claude and Gemini, whose tokenizers aren't public — Claude typically tokenizes 10–20% higher than the GPT count. The built-in price table covers current GPT, Claude and Gemini models per million input/output tokens and is fully editable, so it never goes stale. Nothing you paste leaves your device — useful when the prompt you're costing is confidential.",
    steps: ["Paste your prompt or document.", "Read the token count, character and word stats.", "Set your expected output length and compare cost per model — edit any price to match current rates."],
    faqs: [
      { q: "How many tokens is my text?", a: "Paste it here — as a rule of thumb English text runs ~4 characters or ~0.75 words per token, but the exact count depends on the tokenizer; this tool computes it precisely with the o200k encoding used by current GPT models." },
      { q: "Are the counts exact for Claude and Gemini?", a: "No — Anthropic and Google don't publish their tokenizers. The tool shows the GPT-tokenizer count plus an adjusted estimate for Claude (typically 10–20% more tokens for the same text). For billing-accurate Claude counts, use Anthropic's count-tokens API endpoint." },
      { q: "How is cost calculated?", a: "Input tokens × the model's input price per million, plus your expected output tokens × the output price per million. Prices ship with current published rates and every cell is editable." },
      { q: "Is my prompt uploaded?", a: "No — tokenization happens entirely in your browser, so it's safe to paste confidential prompts and documents." },
    ],
    related: ["word-counter", "character-counter", "json-formatter", "prompt-generator"], updated: "2026-07-14",
  },
  {
    slug: "speech-to-text", name: "Speech to Text (Voice Typing)", category: "text", status: "live", trending: true, local: false,
    description: "Dictate and convert speech to text free in your browser — live voice typing with punctuation, in 60+ languages. Copy or download the transcript.",
    keywords: ["speech to text", "voice typing", "voice to text", "speech to text online free", "dictation online", "talk to text", "audio dictation"],
    answer: "To convert speech to text, click Start and talk — your words appear live as you speak, using the speech recognition built into your browser. Pick from 60+ languages and dialects, keep dictating across pauses, then copy or download the transcript. No app to install and no sign-up.",
    intro: "Speech to Text turns your voice into written text as you speak — a free online dictation tool for notes, drafts, messages and transcription. It uses the Web Speech API built into your browser, supports 60+ languages and dialects, shows interim results live, and keeps listening across natural pauses. Copy the result with one click or download it as a text file.",
    steps: ["Choose your language and click Start.", "Speak naturally — text appears live, and pauses are fine.", "Click Stop, then copy or download your transcript."],
    faqs: [
      { q: "How do I convert my voice to text for free?", a: "Open this page in Chrome, Edge or Safari, click Start and speak. The browser's built-in recognition transcribes live — free, with no time limit imposed by us." },
      { q: "Is my voice processed locally?", a: "Recognition uses your browser's speech engine: some browsers process on-device, while Chrome sends audio to the browser vendor's speech service for transcription. We never receive or store your audio or transcript — but if fully-offline matters, use a browser with on-device recognition." },
      { q: "Can I transcribe an audio file?", a: "This tool transcribes live microphone input. For a recording, play it near your microphone as a workaround, or record directly with the Voice Recorder tool first." },
      { q: "Which browsers work?", a: "Chrome and Edge have the best support; Safari works on recent versions. Firefox doesn't yet ship the Web Speech recognition API." },
    ],
    related: ["text-to-speech", "voice-recorder", "word-counter", "online-notepad"], updated: "2026-07-14",
  },
  {
    slug: "instagram-fonts", name: "Instagram Fonts Generator", category: "text", status: "live", trending: true,
    description: "Generate fancy fonts for your Instagram bio, captions and stories — bold, cursive, bubble and 25+ styles. Tap to copy and paste anywhere. Free.",
    keywords: ["instagram fonts", "instagram fonts generator", "ig fonts", "fonts for instagram bio", "instagram bio fonts", "cute fonts for instagram", "cursive font instagram", "copy paste fonts"],
    answer: "To get different fonts on Instagram, type your text here and copy any of the 25+ styles — bold, italic, cursive, bubble, gothic, small caps and more. They work because they're Unicode characters, not real fonts, so they paste into your bio, captions, comments and stories on any device without an app.",
    intro: "Instagram Fonts Generator converts your text into fancy Unicode styles you can paste straight into your Instagram bio, captions, story text and comments — and they work on TikTok, X, Discord and WhatsApp too. Type once and tap any style to copy: bold, italic, script/cursive, double-struck, bubble letters, gothic, small caps, fullwidth and more, with a live bio preview so you can see exactly how it will look.",
    steps: ["Type your text.", "Scroll the styles and tap any one to copy it.", "Paste it into your Instagram bio, caption or story."],
    faqs: [
      { q: "How do I change the font in my Instagram bio?", a: "Instagram doesn't have a font setting — instead, generate styled text here, copy it, and paste it into your bio in the app. It works because the styles are special Unicode characters that render everywhere." },
      { q: "Why do some styles show as boxes (□)?", a: "Very old devices or fonts may not include every Unicode range. The popular styles (bold, italic, script, bubble) render on virtually all modern phones." },
      { q: "Do these fonts hurt accessibility or reach?", a: "Screen readers can struggle with heavily-styled Unicode, so use it for accents (your name, a heading) rather than whole paragraphs. There's no evidence of reach penalties for moderate use." },
      { q: "Do they work outside Instagram?", a: "Yes — anywhere Unicode text is accepted: TikTok, X/Twitter, Discord, WhatsApp, YouTube, even email subject lines." },
    ],
    related: ["fancy-text-generator", "hashtag-generator", "emoji-translator", "case-converter"], updated: "2026-07-14",
  },
  {
    slug: "ocr-pdf", name: "OCR PDF — Scanned PDF to Text", category: "pdf", status: "live", trending: true,
    description: "Extract text from scanned PDFs with OCR, free and private — pages are recognized in your browser, never uploaded. Copy or download the text.",
    keywords: ["ocr pdf", "pdf ocr", "scanned pdf to text", "extract text from scanned pdf", "ocr pdf online free", "convert scanned pdf to text", "pdf ocr online"],
    answer: "To OCR a scanned PDF, open it here — each page is rendered and run through the Tesseract OCR engine compiled to WebAssembly, entirely in your browser. You get the recognized text per page, ready to copy or download as a .txt file. Because nothing is uploaded, it's safe for contracts, statements and IDs.",
    intro: "OCR PDF extracts the text from scanned documents — PDFs that are really just photographs of pages, where normal text extraction returns nothing. Each page is rendered to an image and recognized by the Tesseract OCR engine running locally via WebAssembly, with progress shown per page. Copy the result or download it as a text file. Select several scans to queue them all: each becomes its own .txt file and the OCR engine loads once and is reused for the whole run. Sensitive scans never leave your device.",
    steps: ["Choose one or more scanned PDFs (a few pages each works best — OCR is compute-heavy).", "Pick the document's language and start recognition; progress is shown per page.", "Copy the extracted text or download it as a .txt file — or “Download all” as a .zip for a batch."],
    faqs: [
      { q: "How do I extract text from a scanned PDF for free?", a: "Open the PDF on this page and run OCR — the recognition happens in your browser at no cost, with no page limits or sign-up. If your PDF already has selectable text, the faster PDF to Text tool reads it directly." },
      { q: "Can I OCR several scanned PDFs at once?", a: "Yes. Select multiple PDFs and they're queued and recognized one at a time, each producing its own .txt file. The OCR engine is loaded once and reused across the whole queue, so a batch is faster than running the files one by one. Expect it to take a while and keep the tab open." },
      { q: "Why is it slow on long documents?", a: "OCR is genuinely compute-intensive, and here it runs on your device rather than a server farm — that's the privacy trade-off. Expect a few seconds per page; very long scans are better processed in chunks (split the PDF first)." },
      { q: "Which languages are supported?", a: "English, Spanish, French, German, Portuguese, Italian and Hindi are offered in the picker; the underlying engine downloads the language model on first use." },
      { q: "How accurate is it?", a: "On clean 300-DPI scans of printed text, accuracy is high. Skewed, low-resolution or handwritten pages recognize poorly — no OCR engine handles handwriting reliably." },
      { q: "Is my PDF uploaded?", a: "No — rendering and recognition run entirely in your browser. The engine and language data download once; your document never leaves your device." },
    ],
    related: ["pdf-to-text", "image-to-text", "split-pdf", "compress-pdf"], updated: "2026-07-14",
  },
  {
    slug: "subtitle-converter", name: "Subtitle Converter (SRT ↔ VTT) & Resync", category: "media", status: "live",
    description: "Convert subtitles between SRT and VTT and fix timing — shift all subtitles earlier or later by any amount. Free, in your browser, no upload.",
    keywords: ["srt to vtt", "vtt to srt", "subtitle converter", "subtitle shifter", "resync subtitles", "subtitle time shift", "fix subtitle timing", "convert srt file"],
    answer: "To convert SRT to VTT (or back), open the subtitle file — it's parsed and re-written in the other format instantly. To fix subtitles that are ahead of or behind the audio, enter a shift in seconds (positive = later, negative = earlier) and every timestamp is moved by that amount. Download the corrected file; nothing is uploaded.",
    intro: "Subtitle Converter handles the two jobs every subtitle file eventually needs: converting between SubRip (.srt) and WebVTT (.vtt) — web players and HTML5 video need VTT, most editors and TVs speak SRT — and resyncing timing when the subtitles drift ahead of or behind the audio. Open a file, preview the cues, convert or shift, and download. It all runs in your browser.",
    steps: ["Open an .srt or .vtt file (or paste its contents).", "Convert to the other format, and/or enter a time shift in seconds (e.g. -2.5 to show subtitles 2.5s earlier).", "Download the converted, resynced file."],
    faqs: [
      { q: "How do I convert SRT to VTT?", a: "Open your .srt file here and download the .vtt — the header, timestamp format (comma vs dot) and cue structure are converted automatically. VTT is what HTML5 <track> elements and most web players require." },
      { q: "My subtitles are out of sync — how do I fix them?", a: "Enter how far off they are: if subtitles appear 3 seconds too late, shift by -3 to bring them earlier. Every cue's start and end time moves by the same amount, which fixes the common constant-offset drift." },
      { q: "What if the drift gets worse over time?", a: "Progressive drift means the frame rate differs between your video and the subtitles (e.g. 23.976 vs 25 fps) — a constant shift won't fix that. This tool handles constant offsets; frame-rate rescaling is a different operation." },
      { q: "Is my file uploaded?", a: "No — parsing, converting and shifting happen entirely in your browser." },
    ],
    related: ["trim-video", "video-to-gif", "mp4-to-mp3", "compress-video"], updated: "2026-07-14",
  },
  {
    slug: "rent-receipt-generator", name: "Rent Receipt Generator", category: "calculator", status: "live", trending: true,
    description: "Generate rent receipts for HRA claims free — fill tenant, landlord and rent details, get print-ready monthly receipts with revenue stamp space.",
    keywords: ["rent receipt generator", "rent receipt", "rent receipt format", "rent receipt for hra", "monthly rent receipt", "rent receipt online", "house rent receipt"],
    answer: "To generate rent receipts, enter the tenant and landlord names, the property address, monthly rent and the period — a numbered, print-ready receipt is created for every month, with space for a revenue stamp and the landlord's signature, and the landlord's PAN shown when annual rent requires it. Print them or save as PDF; nothing is uploaded.",
    intro: "Rent Receipt Generator creates the monthly rent receipts you need for HRA (house rent allowance) claims and records. Enter the details once and it produces a clean, numbered receipt for each month in the period — amount in words included, space for a revenue stamp and signature, and the landlord's PAN field (required in India when annual rent exceeds ₹1,00,000). Print the whole set or save it as a PDF via your browser. Everything stays on your device.",
    steps: ["Enter tenant name, landlord name (and PAN if needed), property address and monthly rent.", "Pick the period — a receipt is generated for every month.", "Print or save as PDF, then sign (and affix a revenue stamp where required)."],
    faqs: [
      { q: "How do I make a rent receipt for HRA?", a: "Fill in the fields here — a valid HRA rent receipt needs the tenant and landlord names, address of the rented property, amount, period, the landlord's signature, and the landlord's PAN when annual rent exceeds ₹1 lakh. This generator formats all of that for every month in one go." },
      { q: "When is a revenue stamp required?", a: "In India, a ₹1 revenue stamp is customary on receipts for cash payments above ₹5,000. Receipts for rent paid by bank transfer or UPI generally don't need one — the receipts include a marked space either way." },
      { q: "Is the landlord's PAN mandatory?", a: "For HRA claims, employers require the landlord's PAN when annual rent exceeds ₹1,00,000. Below that, name and signature suffice." },
      { q: "Is my data uploaded?", a: "No — the receipts are generated and printed entirely in your browser; the names, addresses and amounts never leave your device." },
    ],
    related: ["invoice-generator", "number-to-words", "gst-calculator", "sip-calculator"], updated: "2026-07-14",
  },
  {
    slug: "exif-editor", name: "Photo EXIF Editor — Change Date & GPS", category: "image", status: "live", trending: true,
    description: "Edit a photo's EXIF metadata — change the date taken, GPS location, camera fields or remove them — free and private in your browser. No upload.",
    keywords: ["exif editor", "change photo date", "edit exif data", "change date taken on photo", "edit photo metadata", "gps exif editor", "change photo location exif", "photo date changer"],
    answer: "To change a photo's date taken or GPS location, open the JPEG here — its EXIF fields load into an editable form. Set a new date and time, enter new coordinates (or clear them), edit artist and copyright, and download a copy with the updated metadata. The pixels aren't re-encoded, so image quality is untouched, and the photo never leaves your browser.",
    intro: "Photo EXIF Editor lets you correct the metadata inside a JPEG: fix a wrong \"date taken\" (a camera with the wrong clock, a scan of an old print), set or remove the GPS location, and update artist and copyright fields. It rewrites only the metadata segment — the image data itself is untouched, so there's zero quality loss. Together with the Metadata Viewer and Metadata Remover, it completes the set: inspect, strip, or edit. Everything runs locally in your browser.",
    steps: ["Choose a JPEG photo — its current EXIF loads into the form.", "Edit the date taken, GPS coordinates, artist or copyright — or clear individual fields.", "Download the copy with updated metadata (pixels untouched, no quality loss)."],
    faqs: [
      { q: "How do I change the date taken on a photo?", a: "Open the photo here, set the new date and time in the \"date taken\" field, and download. All three EXIF date fields (original, digitized, modified) are updated consistently so photo apps sort it correctly." },
      { q: "Does editing EXIF reduce image quality?", a: "No — only the metadata bytes are rewritten; the compressed image data is copied through untouched, unlike editors that re-save (and re-compress) the JPEG." },
      { q: "Can I add a GPS location to a photo that has none?", a: "Yes — enter latitude and longitude (decimal degrees, e.g. 40.7128, -74.0060) and they're written as proper EXIF GPS tags that map apps read." },
      { q: "Which formats are supported?", a: "JPEG, which is where EXIF lives for photos. PNG and WebP use different metadata schemes; for stripping those, use the Metadata Remover." },
      { q: "Is my photo uploaded?", a: "No — reading and writing EXIF happens entirely in your browser." },
    ],
    related: ["image-metadata-viewer", "image-metadata-remover", "compress-image", "heic-to-jpg"], updated: "2026-07-14",
  },
  {
    slug: "ai-text-cleaner", name: "AI Text Cleaner — Invisible Characters & Artifacts", category: "text", status: "live", trending: true,
    description: "Detect and remove invisible Unicode characters, smart quotes, em dashes and markdown artifacts from AI-generated text. Free, instant, in your browser.",
    keywords: ["invisible character detector", "remove invisible characters", "ai text cleaner", "hidden characters in text", "zero width space remover", "clean chatgpt text", "remove unicode characters", "smart quotes remover"],
    answer: "To find hidden characters in text, paste it here — zero-width spaces, non-breaking spaces, soft hyphens, directional marks and other invisible Unicode are detected, counted and highlighted so you can see exactly where they sit. One click removes them, and optional filters also normalize smart quotes to straight quotes, em dashes to regular dashes, and strip leftover markdown symbols. Everything runs locally.",
    intro: "AI Text Cleaner inspects text for the invisible Unicode characters and typographic artifacts that AI assistants and word processors leave behind: zero-width spaces and joiners, non-breaking spaces, soft hyphens, directional marks, curly \"smart\" quotes, em dashes and stray markdown syntax. These break code, corrupt data files, trip up form validation and reveal copy-pasting. The cleaner shows every hidden character in place — highlighted, named and counted — then removes or normalizes exactly the categories you choose. Nothing you paste leaves your browser.",
    steps: ["Paste your text — hidden characters are highlighted and counted immediately.", "Choose what to clean: invisible characters, smart quotes, em dashes, markdown artifacts.", "Copy the cleaned text."],
    faqs: [
      { q: "How do I find invisible characters in my text?", a: "Paste it here — every invisible or non-standard character is highlighted in place with its Unicode name (e.g. U+200B ZERO WIDTH SPACE), plus a per-type count, so you know exactly what's hiding in the text." },
      { q: "Where do these hidden characters come from?", a: "AI chat interfaces, word processors, web pages and messaging apps all insert them — non-breaking spaces from layout, zero-width joiners from emoji, soft hyphens from justification, smart quotes from autocorrect. They survive copy-paste invisibly." },
      { q: "Why do they matter?", a: "They break source code and JSON, cause \"invalid character\" errors in forms and compilers, corrupt CSV imports, defeat exact-match searches — and they're a well-known tell of pasted AI text." },
      { q: "Will cleaning change my actual words?", a: "No — only the characters in the categories you enable are removed or normalized (e.g. \" \" → \" \", “smart” → \"straight\"). The visible wording is untouched." },
      { q: "Is my text uploaded?", a: "No — detection and cleaning run entirely in your browser." },
    ],
    related: ["ai-content-detector", "whitespace-remover", "case-converter", "word-counter"], updated: "2026-07-14",
  },

  // ── Batch 22 — trending searches, July 2026 ─────────────────────────────
  {
    slug: "ai-humanizer", name: "AI Humanizer — Humanize AI Text", category: "text", status: "live", trending: true,
    description: "Humanize AI text for free: replace robotic AI buzzwords and filler, add contractions and make ChatGPT or Claude writing read naturally. In your browser, no upload.",
    keywords: ["ai humanizer", "humanize ai text", "humanize chatgpt text", "ai to human text converter", "make ai text sound human", "ai text humanizer", "humanize ai writing", "remove ai words"],
    answer: "To humanize AI text, paste it here — the tool rewrites the tell-tale patterns of AI writing: buzzwords like \"delve\", \"leverage\", \"pivotal\" and \"seamless\" become plain English, filler like \"it's important to note that\" is trimmed, stiff phrasing gains contractions, and em-dash overuse can be toned down. It's transparent rule-based rewriting that runs entirely in your browser — your text is never uploaded.",
    intro: "AI Humanizer rewrites the patterns that make AI-generated text sound like AI: the over-used buzzwords (\"delve\", \"leverage\", \"robust\", \"seamless\", \"tapestry\"), the filler phrases (\"it's important to note that\", \"in today's fast-paced world\"), the missing contractions and the em-dash habit. Unlike black-box humanizers, it uses transparent word-level rules and shows how many changes it made — so you stay in control of the final text. Everything runs locally in your browser.",
    steps: ["Paste your AI-generated text (from ChatGPT, Claude, Gemini…).", "Choose what to fix: buzzwords and filler, contractions, em-dashes.", "Click Humanize, review the result and copy it."],
    faqs: [
      { q: "How do I make AI text sound human?", a: "The fastest wins are removing the words AI over-uses (delve, leverage, pivotal, seamless, foster), cutting filler openers, using contractions, and varying sentence length. This tool applies the first three automatically and shows you every category it changed — then give it one human pass yourself." },
      { q: "Will this bypass AI detectors?", a: "It reduces the vocabulary signals detectors look for, but no honest tool can guarantee bypassing them — detectors also weigh sentence rhythm and structure. Treat the output as a strong first pass, then edit in your own voice. For checking, pair it with the AI Content Detector." },
      { q: "Is this an AI rewriting my text?", a: "No — it's a transparent, rule-based rewriter. Your text is transformed by a fixed list of word and phrase substitutions in your browser, which means it's fast, private and predictable, and never invents new content." },
      { q: "Does it change my meaning?", a: "The substitutions are meaning-preserving (e.g. \"utilize\" → \"use\"), and removed filler carries no content. Still, always review the result — especially trimmed sentence openers." },
      { q: "Is my text uploaded?", a: "No — humanizing runs entirely in your browser. Nothing you paste leaves your device." },
    ],
    related: ["paraphrasing-tool", "ai-text-cleaner", "ai-content-detector", "readability-checker"], updated: "2026-07-16",
  },
  {
    slug: "wordle-solver", name: "Wordle Solver & Helper", category: "text", status: "live", trending: true,
    description: "Solve today's Wordle: enter your green, yellow and gray letters and get every possible answer, best guesses first. Free, instant, in your browser.",
    keywords: ["wordle solver", "wordle helper", "wordle answer finder", "5 letter words", "five letter word finder", "wordle cheat", "todays wordle help", "word finder wordle"],
    answer: "A Wordle solver narrows down today's answer from your clues: type each guess into the board and tap the tiles to match Wordle's colours — gray for absent, yellow for a right letter in the wrong spot, green for a correct letter in the right spot. Every remaining word from the official 2,314-word answer list appears instantly, ranked so the best next guess comes first, and it all runs in your browser.",
    intro: "Wordle Solver turns your clues into the answer. Type each guess into the board and tap the tiles to match the colours Wordle gave you — green for a correct letter in the right spot, yellow for a right letter in the wrong spot, gray for a letter that isn't in the word. It filters the official Wordle answer list down to every word that still fits, sorted with the strongest next guesses first. Use it to rescue a streak on the last row or to learn better opening words.",
    steps: ["Type the word you guessed into the board.", "Tap each tile to match Wordle's colours — gray for absent, yellow for the wrong spot, green for the right spot.", "Pick your next guess from the ranked list, then add a row and repeat after each round."],
    faqs: [
      { q: "How do I solve today's Wordle?", a: "Type each guess you've already made into the board, then tap its tiles to match the colours Wordle showed — green, yellow or gray. The words that remain are the only possible answers, and the top-ranked ones make the best next guess." },
      { q: "What's a good Wordle starting word?", a: "Words that cover the most common letters — CRANE, SLATE, ADIEU and RAISE are popular. With no clues entered, this solver's ranked list shows exactly which words carry the most frequent letters." },
      { q: "What word list does it use?", a: "The official list of 2,314 five-letter Wordle answers, so every suggestion is a word that can actually be the solution — no obscure dictionary noise." },
      { q: "Does it handle repeated letters?", a: "Yes — a letter marked gray is only fully excluded if it isn't also marked green or yellow, matching how Wordle scores duplicate letters." },
      { q: "Is this cheating?", a: "That's between you and your streak — many people use it to learn, to verify a deduction, or only on the final guess. Nothing is tracked and nothing leaves your browser." },
    ],
    related: ["word-unscrambler", "random-name-picker", "word-counter", "list-randomizer"], updated: "2026-07-16",
  },
  {
    slug: "bracket-generator", name: "Bracket & Sweepstake Generator", category: "text", status: "live", trending: true,
    description: "Make a random tournament bracket or run a sweepstake draw: enter teams, get fair crypto-secure matchups or team assignments. Free, no sign-up, in your browser.",
    keywords: ["bracket generator", "tournament bracket maker", "sweepstake generator", "world cup sweepstake", "random bracket", "matchup generator", "office sweepstake draw", "knockout bracket generator"],
    answer: "A bracket generator draws a random single-elimination tournament from any list of teams or players — enter one per line and it shuffles them into fair matchups with byes handled automatically, from the first round to the final. Sweepstake mode instead deals the teams out evenly among the people in your office or family draw. Both use the cryptographically-secure Web Crypto API and run entirely in your browser.",
    intro: "Bracket & Sweepstake Generator sets up your competition in seconds. Bracket mode shuffles any list of teams or players into a random single-elimination bracket — quarter-finals, semi-finals and final — with byes placed automatically when the numbers don't divide evenly. Sweepstake mode runs the classic office draw: it deals the teams out fairly among your participants, perfect for a World Cup, March Madness or fantasy-league kickoff. Draws are powered by the cryptographically-secure Web Crypto API, so they're genuinely fair.",
    steps: ["Choose Bracket or Sweepstake mode.", "Paste your teams (and for a sweepstake, your people), one per line.", "Hit Draw, then copy the bracket or assignments to share."],
    faqs: [
      { q: "How do I run a World Cup sweepstake?", a: "Switch to Sweepstake mode, paste the teams in one box and the people taking part in the other, and hit Draw. Teams are dealt out round-robin after a crypto-secure shuffle, so counts differ by at most one and nobody can rig it. Copy the result and share it with the group." },
      { q: "What if my team count isn't a power of two?", a: "Bracket mode pads the field with byes up to the next bracket size (4, 8, 16, 32…), so an odd field like 6 or 12 teams still produces a clean knockout bracket." },
      { q: "Is the draw actually random?", a: "Yes — shuffles use the browser's Web Crypto API (the same randomness source used for cryptography), not a predictable pseudo-random trick." },
      { q: "Can I redo the draw?", a: "Hit Draw again for a fresh shuffle. If the group wants a witnessed draw, do it once on a shared screen — nothing is stored, so each draw is final unless you re-run it." },
      { q: "Is my list uploaded?", a: "No — the draw happens entirely in your browser. Your teams and names never leave your device." },
    ],
    related: ["random-name-picker", "list-randomizer", "random-number-generator", "dice-roller"], updated: "2026-07-16",
  },
  {
    slug: "video-prompt-builder", name: "AI Video Prompt Builder (Sora, Veo)", category: "text", status: "live", trending: true,
    description: "Build structured JSON prompts for Sora 2, Veo 3.1 and Nano Banana — scene, action, camera movement, lighting, audio and duration. Free, in your browser.",
    keywords: ["ai video prompt generator", "sora prompt generator", "veo 3 prompt", "json prompt generator", "nano banana prompt", "video generation prompt", "sora 2 prompts", "veo prompt builder"],
    answer: "An AI video prompt builder assembles a structured prompt for video models like Sora 2 and Veo 3.1: fill in the scene, action, shot type, camera movement, lighting, mood, audio and duration, and it outputs a clean JSON prompt — the format that gives these models the most reliable control — or a plain-text version. It also builds edit prompts for Nano Banana images. Everything runs in your browser.",
    intro: "AI Video Prompt Builder constructs detailed, structured prompts for today's video generators — Sora 2, Veo 3.1 — and for Nano Banana image generation and editing. Instead of guessing at magic words, you fill in the parts a video model actually parses: scene, action, shot type, camera movement, lighting, mood, audio cues, duration and aspect ratio. Get the result as a JSON prompt (the format prompt engineers use for repeatable, controllable output) or as plain text, ready to paste.",
    steps: ["Pick your model (Sora 2, Veo 3.1 or Nano Banana) and output format.", "Describe the scene and action, then set camera, lighting, mood, audio and duration.", "Copy the generated JSON or text prompt into your generator."],
    faqs: [
      { q: "Why use a JSON prompt for Sora or Veo?", a: "Structured prompts separate the scene, camera, lighting and audio into labelled fields, which makes the model follow each instruction more reliably and makes it easy to tweak one variable between generations. It's become the standard workflow for repeatable AI video output." },
      { q: "Does this generate the video?", a: "No — it only builds the prompt text. Paste it into Sora, Google Flow/Gemini (for Veo), or your Nano Banana image workflow." },
      { q: "What makes a good AI video prompt?", a: "Be concrete about one scene and one action, specify the shot type and a single camera movement, name the lighting, and keep the duration short (5–10 s). Contradictory instructions (two camera moves, day and night) are the most common cause of bad generations." },
      { q: "Can I write audio and dialogue cues?", a: "Yes — Sora 2 and Veo 3.1 generate synchronized audio, and the builder has an audio field for ambience, sound effects or short quoted dialogue." },
      { q: "Is anything uploaded?", a: "No — the prompt is assembled entirely in your browser." },
    ],
    related: ["image-prompt-builder", "prompt-generator", "token-counter", "video-to-gif"], updated: "2026-07-16",
  },
  {
    slug: "word-unscrambler", name: "Word Unscrambler & Anagram Solver", category: "text", status: "live", trending: true,
    description: "Unscramble letters into words: enter your tiles (with ? blanks) and get every valid word with Scrabble points, longest first. Free, instant, in your browser.",
    keywords: ["word unscrambler", "unscramble letters", "anagram solver", "unscramble words", "scrabble word finder", "words with friends helper", "jumble solver", "letters to words", "word finder from letters"],
    answer: "A word unscrambler finds every word you can make from a set of letters. Type your letters — including up to three ? wildcards for blank tiles — and all valid words from the 168,000-word ENABLE dictionary (the list used by Words with Friends) appear instantly, grouped by length with Scrabble points shown, longest and highest-scoring first. Filters for starts-with, ends-with, contains and exact length help you fit the board. Everything runs in your browser.",
    intro: "Word Unscrambler turns a rack of letters into every playable word. It checks your letters — blanks included — against the public-domain ENABLE dictionary of about 168,000 words, the same list Words with Friends uses, and ranks results longest first with Scrabble points beside each word. Board-fitting filters (starts with, ends with, contains, exact length) narrow the list to words that actually fit your game — Scrabble, Words with Friends, Wordscapes, Text Twist, anagrams or the daily Jumble.",
    steps: ["Type your letters (use ? for a blank tile — up to 3).", "Optionally filter by starts-with, ends-with, contains, or exact length.", "Pick a word — results are grouped by length with Scrabble points shown."],
    faqs: [
      { q: "How do I unscramble letters into words?", a: "Enter the letters on this page — every word that can be built from them is found instantly and grouped by length, highest-scoring first. Add filters like \"ends with\" to match your board." },
      { q: "Which dictionary does it use?", a: "ENABLE — a public-domain list of ~168,000 words that Words with Friends is based on and that overlaps heavily with Scrabble dictionaries. Some tournament-only Scrabble words may differ, so check your game's dictionary for competitive play." },
      { q: "How do blank tiles work?", a: "Type ? for each blank (up to three). The solver treats it as any letter and finds every word your rack can reach. Remember a blank scores 0 in Scrabble even though the shown points assume the real letter." },
      { q: "Does it work for Wordscapes, Text Twist and Jumble?", a: "Yes — those games draw from standard English word lists, so unscrambling your letters here finds the answers. Use the exact-length filter when the puzzle wants a specific word size." },
      { q: "Are my letters sent to a server?", a: "No — the dictionary downloads once from this site (about 500 KB) and all unscrambling runs in your browser. After the first visit it even works offline." },
    ],
    related: ["wordle-solver", "random-name-picker", "word-counter", "reverse-text"], updated: "2026-07-16",
  },
  {
    slug: "mesh-gradient-generator", name: "Mesh Gradient Generator", category: "image", status: "live", trending: true,
    description: "Create beautiful mesh gradient wallpapers and backgrounds — pick a palette, shuffle the composition and download up to 4K. Free, no watermark, in your browser.",
    keywords: ["mesh gradient generator", "gradient wallpaper", "gradient background generator", "aesthetic wallpaper maker", "4k gradient wallpaper", "blurry gradient background", "gradient maker"],
    answer: "A mesh gradient generator blends soft, overlapping color blobs into the smooth, aesthetic gradients used in wallpapers, hero backgrounds and app designs. Pick a palette, shuffle until you like the composition, add optional film grain, and download a watermark-free PNG at up to 4K (3840×2160) — or sized for your phone. Everything renders locally in your browser.",
    intro: "Mesh Gradient Generator creates the soft, blurry multi-color gradients you see in modern wallpapers, landing pages and app backgrounds. Choose from curated palettes, set how many color blobs to blend, shuffle until the composition feels right, and export a crisp PNG — desktop, 4K or phone-sized — with optional film grain for texture. No watermark, no sign-up, and it all renders in your browser.",
    steps: ["Pick a palette and the number of color blobs.", "Shuffle the composition until you like it (add film grain for texture).", "Choose a size — desktop, 4K or phone — and download the PNG."],
    faqs: [
      { q: "What is a mesh gradient?", a: "A gradient blended from multiple color points scattered across the canvas rather than a single linear fade — producing the soft, organic, out-of-focus look popular in wallpapers and UI design." },
      { q: "Can I use these commercially?", a: "Yes — the wallpapers you generate are yours, watermark-free, for personal or commercial use." },
      { q: "What sizes can I download?", a: "1920×1080, 2560×1440, 4K (3840×2160), phone (1170×2532) and square (2048×2048). The preview and the export share the same composition, so what you see is what you get." },
      { q: "Is anything uploaded?", a: "No — rendering happens entirely in your browser with the Canvas API." },
    ],
    related: ["css-gradient-generator", "color-palette-generator", "text-behind-image", "screenshot-beautifier"], updated: "2026-07-16",
  },
  // Batch 24 — UGC creator auto-fill cluster
  {
    slug: "google-form-filler", name: "Google Form Auto-Filler", category: "text", status: "live", trending: true,
    description: "Paste a Google Form link and get it pre-filled with your saved details — name, socials, UPI, PAN, bank info. Review, then submit. Details stay on your device.",
    keywords: ["google form auto filler", "autofill google form", "prefill google form", "google form prefill link", "auto fill forms online", "ugc creator form filler", "influencer collab form"],
    intro: "Google Form Auto-Filler is built for UGC creators and freelancers who type the same details into every brand collab form. Save your name, handles, follower counts, UPI, PAN and bank details once — stored only in your browser — then paste any Google Form link. We read the questions, match them to your saved details, and open the form pre-filled so you just review and hit Submit.",
    answer: "Save your details once (stored only in your browser), paste a Google Form link, and the tool matches each question to your saved info and generates Google's official pre-filled link. The form opens with answers already typed in — you review, complete anything left, and submit it yourself.",
    steps: [
      "Open “My details” and save the info you type into every form — name, email, socials, UPI, bank details.",
      "Paste the Google Form link (docs.google.com/forms or forms.gle) and click “Load form”.",
      "Review the auto-matched answers, edit or fill any the tool skipped.",
      "Click “Open pre-filled form” — the form opens with your answers typed in. Check it and press Submit.",
    ],
    faqs: [
      { q: "Does it submit the form for me?", a: "No — and that's deliberate. It opens the form with your answers already filled in using Google's official pre-fill link format. You review everything and press Submit yourself, so nothing is ever sent without your approval." },
      { q: "Where are my details stored?", a: "Only in your browser's local storage on your device. They are never uploaded, synced, or seen by us. Only the form's public link is sent to our server so we can read its questions — never your answers or personal data." },
      { q: "Which question types can be pre-filled?", a: "Short answer, paragraph, multiple choice, dropdown, checkboxes, linear scale, and date questions. File uploads, time questions and grids can't be pre-filled (a Google Forms limitation) — the tool flags those so you can answer them on the form." },
      { q: "Why does it say the form requires sign-in?", a: "Some forms are restricted to signed-in Google users or specific organisations. Those pages can't be read or pre-filled from outside — you'll need to open the form directly in your browser." },
      { q: "Does it work with forms.gle short links?", a: "Yes. Short links are resolved to the full form automatically." },
    ],
    related: ["invoice-filler", "invoice-generator", "rent-receipt-generator", "word-counter"],
    updated: "2026-07-23",
  },
  {
    slug: "invoice-filler", name: "Invoice Auto-Filler", category: "pdf", status: "live", trending: true,
    description: "Upload an invoice or contract (Word or PDF) and auto-fill your saved details — bank account, UPI, PAN, address — plus amount and invoice number. 100% in your browser.",
    keywords: ["invoice filler", "auto fill invoice", "fill docx online", "auto fill word document", "pdf form filler", "fill invoice template", "ugc creator invoice", "autofill documents"],
    intro: "Invoice Auto-Filler saves UGC creators and freelancers from retyping bank details into every invoice a brand sends. Save your details once — bank account, IFSC, UPI, PAN, GSTIN, address — then upload the brand's .docx or PDF invoice. The tool fills {{placeholders}}, “Label: ____” blanks, empty table cells and PDF form fields, shows you a preview, and gives you the filled file back. Nothing is uploaded — it all happens in your browser.",
    answer: "Save your bank account, UPI, PAN and address once (stored only in your browser), then upload a .docx or PDF invoice. The tool fills placeholders, blank fields and PDF form fields with your details plus the amount and invoice number, shows a preview, and downloads the filled file — entirely on your device.",
    steps: [
      "Open “My details” and save your bank account, IFSC, UPI, PAN and address once.",
      "Enter this document's specifics — client name, invoice number, date and amount.",
      "Upload the .docx or PDF invoice/contract the brand sent you.",
      "Click auto-fill, check the preview and the list of what was filled, then download the completed file.",
    ],
    faqs: [
      { q: "Is my invoice or bank information uploaded anywhere?", a: "No. The document is opened and filled entirely in your browser with JavaScript, and your saved details live only in your browser's local storage. Nothing ever reaches a server." },
      { q: "What can it fill in a Word document?", a: "Three patterns: placeholders like {{name}}, {{upi}} or [Account Number]; labels followed by blanks like “Bank Name: ______”; and invoice-style tables where a label cell (e.g. “IFSC Code”) is followed by an empty cell." },
      { q: "What about PDFs?", a: "If the PDF has fillable form fields, they're detected, matched to your saved details, and filled — with an option to flatten the result so values can't be changed. If a PDF has no form fields there's nothing to fill into; ask for the .docx version or use our PDF Editor to place text manually." },
      { q: "Does it change my document's formatting?", a: "Filling preserves the document's structure and styling. In rare cases where a placeholder is split across differently-formatted characters, that one line is normalised to a single style — the preview shows you exactly what you'll download." },
      { q: "Can I use it for contracts and collab agreements, not just invoices?", a: "Yes — it works on any .docx or fillable PDF. Anywhere your name, address, PAN or payment details belong, the same placeholder and label matching applies." },
    ],
    related: ["google-form-filler", "invoice-generator", "pdf-editor", "sign-pdf", "word-editor"],
    updated: "2026-07-24",
  },
];

// ── Derived helpers used across the site ──────────────────────────────────

export const LIVE_TOOLS = TOOLS.filter((t) => t.status === "live");

/** Newest / featured tools shown in the homepage "New & Trending" section. */
export const TRENDING_TOOLS = TOOLS.filter((t) => t.trending && t.status === "live");

/** Hand-picked high-traffic tools for the homepage "Popular" row. */
const POPULAR_SLUGS = [
  "merge-pdf", "compress-pdf", "background-remover", "resize-image",
  "qr-code-generator", "word-counter", "ai-content-detector", "password-generator",
  "paraphrasing-tool", "text-summarizer", "crypto-profit-calculator", "qr-code-reader",
  "ethereum-unit-converter", "mortgage-calculator", "password-strength-checker", "character-counter",
];
export const POPULAR_TOOLS = POPULAR_SLUGS
  .map((s) => TOOLS.find((t) => t.slug === s))
  .filter((t): t is Tool => !!t && t.status === "live");

/** A few sample tools per category for the homepage category overview. */
export function sampleTools(id: CategoryId, n = 4): Tool[] {
  return TOOLS.filter((t) => t.category === id && t.status === "live").slice(0, n);
}
export function liveCountByCategory(id: CategoryId): number {
  return TOOLS.filter((t) => t.category === id && t.status === "live").length;
}

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategory(id: CategoryId): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function toolsByCategory(id: CategoryId): Tool[] {
  return TOOLS.filter((t) => t.category === id);
}

/** The self-contained "quick answer" for a tool (falls back to its description). */
export function toolAnswer(tool: Tool): string {
  return tool.answer ?? tool.description;
}

/** ISO date this tool was last reviewed (falls back to the site-wide date). */
export function toolUpdated(tool: Tool): string {
  return tool.updated ?? LAST_REVIEWED;
}

/** Related tools for internal linking: explicit `related` slugs first (may
 *  cross categories), then filled out with other live tools in the same category. */
export function relatedTools(tool: Tool, limit = 4): Tool[] {
  const out: Tool[] = [];
  const seen = new Set<string>([tool.slug]);
  for (const slug of tool.related ?? []) {
    const t = getTool(slug);
    if (t && t.status === "live" && !seen.has(t.slug)) { out.push(t); seen.add(t.slug); }
  }
  for (const t of TOOLS) {
    if (out.length >= limit) break;
    if (t.category === tool.category && t.status === "live" && !seen.has(t.slug)) {
      out.push(t);
      seen.add(t.slug);
    }
  }
  return out.slice(0, limit);
}

/** Tools grouped A-Z by first letter, sorted — powers the index page. */
export function toolsAtoZ(): Record<string, Tool[]> {
  const groups: Record<string, Tool[]> = {};
  for (const t of [...TOOLS].sort((a, b) => a.name.localeCompare(b.name))) {
    const letter = t.name[0].toUpperCase();
    (groups[letter] ??= []).push(t);
  }
  return groups;
}
