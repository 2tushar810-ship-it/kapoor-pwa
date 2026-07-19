# Kapoor Lehenga & Saree PWA

Installable mobile PWA with Kapoor branding, promotional banner, offline caching and a customer registration form.

## Google Sheet connection

The destination Sheet is **Kapoor PWA Customer Registrations** and the backend code is in `google-apps-script/Code.gs`.

1. Open the Google Sheet and choose **Extensions → Apps Script**.
2. Replace the default script with `google-apps-script/Code.gs`.
3. Choose **Deploy → New deployment → Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**, then deploy.
5. Copy the `/exec` Web App URL into `config.js` as `registrationEndpoint`.

## Hosting and QR

Upload the contents of this folder to a public HTTPS host such as GitHub Pages. A final QR code must point to the resulting public HTTPS URL.

## Local preview

Run `python3 -m http.server 8080` inside this folder and open `http://localhost:8080`.
