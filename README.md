# Upraze

Angular 22.3.4 standalone application. Use Node 24.15 or newer in the 24.x line (nvm use), then run npm ci and npm start. Open http://localhost:4200/.

## GitHub Pages

In Settings → Pages, choose GitHub Actions as the publishing source and keep upraze.co.in as the custom domain. GitHub stores the domain in Pages settings independently of the CNAME file. Keep the existing DNS records.

Push to main to run .github/workflows/pages.yml. The workflow installs locked dependencies, builds the production app, checks the domain and runtime configuration, and publishes only dist/upraze/browser. To redeploy manually, use Actions → Deploy Angular to GitHub Pages → Run workflow on main.

For a local production build run npm run build. Hash URLs work without rewrite rules.

## Editing content

- config/site.json controls branding, contact email, navigation, hero, benefits, catalogue introduction, about and enquiry copy. Navigation order applies to the header and footer. Use paths such as products, products/gantry, about, enquiry or a section ID.
- config/products.json controls catalogue order, detail pages and enquiry options. Duplicate a product and give it a unique lowercase hyphenated ID. Keep existing IDs stable for shared links such as #!/products/gantry. For a standalone image, put it in assets, change image to its relative path and remove position. The sample images use four quadrants of one photo sheet.
- config/sections.json controls services and industries. Add a section with a unique ID, label, title and pairs of names and descriptions. Add its ID as a navigation path. Each item also becomes an enquiry option. Keep option names unique.

Use double quotes and no trailing commas. Check each file with python3 -m json.tool config/products.json. Refresh locally to review. Commit the updated JSON and images and push to main. GitHub Actions rebuilds and publishes automatically. The browser loads JSON at runtime. All configuration is public.

## Before publishing

Confirm the sales mailbox, product and service descriptions and rights to use the illustrative images from the linked concept. The form prepares a mailto draft and requires a configured email client. It stores no enquiries on the server.
