# SouthConnect - CS 2205 Unit 3 Contact Form

SouthConnect is a semantic HTML contact form project for UoPeople CS 2205 Web Programming 1. It demonstrates accessible labels, required fields, radio buttons, a select control, client-side validation, a structured GET preview, and a local POST endpoint.

## Run locally

Run `node server.js`, then open `http://127.0.0.1:8767/`. The server confirms the POST request without storing personal data.

## Files

- `index.html` - semantic page and contact form
- `styles.css` - SouthConnect visual system and responsive layout
- `script.js` - validation, GET preview and POST submission behavior
- `server.js` - local static server and POST endpoint
- `TEST_REPORT.md` - executed verification record

The sample values are fictional. Browser and endpoint results in the test report reflect the local checks actually performed during development.

## Cloudflare Pages deployment

This project includes `functions/api/contact.js`, which provides the Cloudflare Pages POST endpoint. After authenticating with Wrangler and selecting an approved Cloudflare Pages project, deploy the folder with:

```text
npx wrangler pages deploy . --project-name <approved-project-name>
```

The project name and GitHub remote must be confirmed before publishing.
