# Restaurant Ordering System

A simple restaurant ordering system with:

- A customer ordering page
- A kitchen dashboard
- Google Sheets as the order database
- Google Apps Script for receiving orders and updating order status
- An optional Python printer worker for network receipt printers

This project is intended to be configured with your own Google account, Google Sheet, Apps Script deployment, API key, and optional printer.

## Project Structure

```text
restaurant-order/
  index.html                     Customer ordering page
  script.js                      Menu, basket, and order submission logic
  style.css                      Customer page styling
  kitchen.html                   Kitchen dashboard for viewing and completing orders
  apps_script_order_handler.gs   Google Apps Script backend
  printer.py                     Optional receipt printer worker
  service_account.example.json   Example Google service account credentials file
  assets/
    alisan-oriental-logo.png     Example restaurant logo

docs/
  index.html                     Copy of the customer page for GitHub Pages-style hosting
  script.js
  style.css
  assets/
```

## Required User Inputs

Before running your own copy, replace the placeholder values below with your own.

### Google Sheet ID

Used in:

- `restaurant-order/kitchen.html`
- `restaurant-order/printer.py`

Create a Google Sheet and copy the ID from its URL:

```text
https://docs.google.com/spreadsheets/d/YOUR_GOOGLE_SHEET_ID/edit
```

The default code expects a sheet tab named:

```text
Sheet1
```

You can either keep that tab name or update the code wherever `Sheet1` appears.

### Google Apps Script Web App URL

Used in:

- `restaurant-order/script.js`
- `docs/script.js`
- `restaurant-order/kitchen.html`

Create a Google Apps Script project attached to your Sheet, paste in the contents of:

```text
restaurant-order/apps_script_order_handler.gs
```

Deploy it as a web app and use the deployment URL as your order handler URL.

The web app is responsible for:

- Accepting new orders
- Writing orders to Google Sheets
- Checking whether online ordering is open
- Opening or closing online ordering
- Marking orders as completed
- Sending customer confirmation and ready-for-pickup emails

### Google API Key

Used in:

- `restaurant-order/kitchen.html`

The kitchen dashboard reads orders directly from the Google Sheets API. Create an API key in Google Cloud Console and enable:

```text
Google Sheets API
```

If you restrict the key, make sure the Sheets API is allowed and your kitchen dashboard URL is allowed by any HTTP referrer restrictions.

### Google Service Account Credentials

Used in:

- `restaurant-order/printer.py`

The printer worker uses a service account to read and update your Google Sheet.

Setup steps:

1. Create a service account in Google Cloud.
2. Generate a JSON key for that service account.
3. Share your Google Sheet with the service account email address.
4. Copy `restaurant-order/service_account.example.json` to:

```text
restaurant-order/service_account.json
```

5. Replace the placeholder values with the real values from your downloaded Google service account JSON.

Do not commit `service_account.json` to GitHub. It contains a private key.

### Printer IP and Port

Used in:

- `restaurant-order/printer.py`

Set these values for your own network receipt printer:

```text
PRINTER_IP = "your-printer-ip-here"
PRINTER_PORT = 9100
```

Port `9100` is common for ESC/POS network printers, but your printer may use a different port.

### Restaurant Branding and Menu

Replace the demo restaurant-specific values with your own:

- Restaurant name in HTML and Apps Script email text
- Logo images in `restaurant-order/assets/` and `docs/assets/`
- Menu items and prices in `restaurant-order/script.js` and `docs/script.js`
- Customer email wording in `restaurant-order/apps_script_order_handler.gs`

## Google Sheet Columns

The Apps Script creates and maintains these headers:

```text
Timestamp
Order Number
Order ID
Name
Phone
Email
Time
Order Details
Total
Status
Printed
Ready Email Sent
```

The kitchen dashboard and printer worker expect these headers to exist.

## Running the Customer Page

For local testing, open:

```text
restaurant-order/index.html
```

If you publish with GitHub Pages, the `docs/` folder can be used as the published customer-facing copy.

Make sure `docs/script.js` has the same Apps Script URL as `restaurant-order/script.js`.

## Running the Kitchen Dashboard

Open:

```text
restaurant-order/kitchen.html
```

The dashboard requires:

- A valid Google Sheet ID
- A valid Google API key
- A valid Apps Script web app URL
- Access to the Sheet through the Google Sheets API

## Running the Printer Worker

Install Python dependencies:

```bash
pip install gspread google-auth
```

Then run:

```bash
cd restaurant-order
python printer.py
```

The printer worker watches for rows where the `Printed` column is blank. After successfully printing, it marks the row as printed.

## Security Notes

Do not publish real secrets or private configuration:

- Do not commit `restaurant-order/service_account.json`
- Do not commit real private keys
- Be careful with unrestricted Google API keys
- Consider restricting API keys by API and HTTP referrer
- Consider adding authentication or a private admin token to the kitchen dashboard and Apps Script actions before using this in production

The current Apps Script web app URL can be used to toggle ordering and mark orders completed if someone has the URL. For a public production system, protect those admin actions.

## Before Publishing

Check that no real credentials remain:

```bash
rg "AIza|private_key|client_email|script.google.com|AKfy|192.168|SPREADSHEET_ID|your-google-sheet-id-here"
```

Placeholder values are fine. Real API keys, service account details, Sheet IDs, and deployment URLs should be removed before publishing.
