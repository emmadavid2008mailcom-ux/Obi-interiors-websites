# FORMA Interiors — Premium Website Prototype

A responsive multi-page interior-design website concept built with plain HTML, CSS and JavaScript.

## Pages
- `index.html` — cinematic homepage with a video-led hero and selectable style scenes (Modern Homes, Vintage Homes, Offices, Mansions and Hospitality).
- `about.html` — brand story and design philosophy.
- `services.html` — interior design, bespoke furniture and fit-out services.
- `projects.html` — filterable public project gallery, image lightbox and a private studio access entry point.
- `process.html` — project journey.
- `faq.html` — frequently asked questions.
- `contact.html` — enquiry form demonstration.

## Run locally
Open `index.html` in a modern browser. All pages share the same navigation and visual identity and link to one another within this website.

## Important prototype notes
- FORMA Interiors is a fictional presentation brand. Contact details are deliberately invalid placeholders.
- The hero video is a Pexels stock-video embed/source reference; it needs an internet connection. The still-image poster remains as a fallback if video playback is unavailable. Video source: https://www.pexels.com/video/showcase-of-modern-home-interior-11630727/
- Hero style buttons change the featured scene and messaging within the homepage hero; they do not create separate websites or pages. Scene changes use long, approximately 2.5-second cross-fades, restrained still-image movement and a clean sharp image handoff. The transition avoids blur filters to keep room details crisp. All scene imagery is illustrative stock photography.
- Portfolio and hero images are illustrative stock visuals, not verified client projects. Replace them with approved project photography before presenting as a real business.
- The enquiry form validates fields in the browser but does not transmit or store submissions. Connect a secure form service before production use.
- Update page titles, descriptions, business details, social links, analytics and structured data to match the actual brand before launch.


## Cinematic hero video scenes
The homepage hero now has a separate looping video source for Modern Homes, Vintage Homes, Offices, Mansions and Hospitality. Two video layers alternate: the next clip is loaded and waits for its first decoded frame before a clean 2.6-second cross-fade begins. Each scene has a still-image poster fallback. The video clips and poster images are externally hosted, so an internet connection is required. If a third-party clip is unavailable, its poster image is shown instead.


## SEO, performance and API readiness upgrade
- Added unique page titles and meta descriptions, Open Graph and Twitter sharing metadata, and a basic Organization/WebSite JSON-LD graph on the homepage.
- Added `robots.txt` and `sitemap-template.xml`. Replace `YOUR-VERIFIED-DOMAIN` with the actual HTTPS domain, then add the sitemap URL to robots.txt and submit it in Google Search Console.
- Canonical URLs are intentionally not hard-coded because the real domain has not been supplied. Add a canonical URL to each page after the domain is confirmed.
- Added local `images/image-fallback.svg`; failed remote images and video playback fall back to a bundled visual. Remote image/video availability still depends on the third-party host and internet connection.
- Added skip navigation, visible keyboard focus, reduced-motion support and smoother hover/focus states.
- `site-config.js` holds public configuration only: `enquiryEndpoint`, `projectUploadEndpoint`, `analyticsMeasurementId`, and `siteUrl`. Do not place private API keys or secrets in frontend files.
- The enquiry form can POST JSON to a configured HTTPS endpoint. The showroom can POST multipart image data to a configured HTTPS endpoint. A real backend must validate inputs, authenticate studio administrators, limit file size/type, scan uploads, protect against spam and store media securely.
- Google Analytics 4 loads only when a valid Measurement ID is supplied. Add a privacy notice and consent mechanism appropriate to the business and applicable law before enabling analytics.
- SEO cannot guarantee rankings or traffic. Publish genuine project descriptions, location/service-area details, verified contact information, original images with descriptive alt text, and keep the Google Business Profile accurate.

## Before production launch
1. Replace the FORMA demo identity, invalid contact details and illustrative copy with the actual brand's verified information.
2. Replace stock images/video with authorised project photography and video; the current stock assets are examples and may be hosted externally.
3. Set the real domain, canonical URLs, sitemap and Search Console property.
4. Configure secure API endpoints and backend validation; never expose API secrets in `site-config.js`.
5. Configure analytics and consent only after the owner approves the privacy setup.


## Private showroom management prototype
- The public Projects page is view-only. Upload controls have been removed from the visitor-facing page.
- `studio-admin.html` is a private-portal design preview with Owner and Contributor permission descriptions. Sign-in is intentionally disabled in this static prototype; no credentials are collected or stored.
- Production implementation must use server-side authentication and authorization. The Owner role should manage all projects and contributor accounts; the Contributor role should be limited to approved project upload/edit actions. Every upload, edit, delete and publish API request must verify the authenticated user's role on the server.
- Store media in private cloud storage and publish only approved assets. Add file type/size validation, malware scanning, rate limits, audit logs, CSRF protection where applicable, secure session cookies and account recovery. Never rely on a hidden button, client-side role flag, localStorage or an unprotected admin URL as access control.
- `robots.txt` disallows the studio portal from crawlers only; this is not a security feature.
