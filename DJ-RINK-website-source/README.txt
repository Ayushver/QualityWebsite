DJ RINK — Website Source

Files
  index.html                  Complete website HTML, embedded CSS and JavaScript
  djrink-logo.png             Original logo
  djrink-main-banner.webp     Original mobile banner
  djrink-widescreen-banner.png Desktop/monitor banner

Run locally
  Extract all files into the same folder, then open index.html in a browser.
  Alternatively, run python -m http.server 8000 from the extracted folder and
  open http://localhost:8000.

Deployment
  Upload all four website files together to your static hosting project.
  Keep index.html at the project root.
  Internet access is needed for external fonts, Tailwind CDN, and some release artwork.

Booking
  The existing Spring Boot API endpoint remains configured in index.html.
  If hosting on a different origin, ensure the backend CORS configuration permits it.
  Live enquiry submission on the new origin has not been verified.

This package contains website frontend code, not the Spring Boot backend or database.
