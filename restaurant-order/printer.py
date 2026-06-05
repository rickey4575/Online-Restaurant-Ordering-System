import time
import socket
from datetime import datetime
import gspread
from google.oauth2.service_account import Credentials

# ---- CONFIG ----
SPREADSHEET_ID = "your-google-sheet-id-here"  # your sheet id
SHEET_NAME = "Sheet1"

PRINTER_IP = "your-printer-ip-here"  # e.g. "192.168.1.100"
PRINTER_PORT = 9100

PRINTED_COLUMN_NAME = "Printed"  # must match your header
PRINTED_VALUE = "Yes"
CHECK_INTERVAL = 5  # seconds
# ----------------


def print_to_network_printer(lines: list[str]) -> None:
    """
    Sends ESC/POS + text over TCP (port 9100) to a network thermal printer.
    """
    data = b""
    data += b"\x1b@"       # ESC @ initialize
    data += b"\x1b!\x00"   # normal text

    for line in lines:
        data += line.encode("utf-8", errors="replace") + b"\n"

    # Feed enough paper BEFORE cutting
    data += b"\x1b\x64\x08"   # feed 24 lines (tune if needed)

    # Cut LAST
    data += b"\x1d\x56\x00"   # full cut

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(5)
        s.connect((PRINTER_IP, PRINTER_PORT))
        s.sendall(data)


def build_receipt(row: dict) -> list[str]:
    """
    Formats a receipt as lines of text.
    """
    printed_at = datetime.now().strftime("%Y-%m-%d %H:%M")

    return [
        "==============================",
        "        ALISAN ORIENTAL       ",
        "==============================",
        f"Printed: {printed_at}",
        "------------------------------",
        f"Order: {row.get('Order Number', '')}",
        f"Order ID: {row.get('Order ID', '')}",
        f"Name: {row.get('Name', '')}",
        f"Phone: {row.get('Phone', '')}",
        "------------------------------",
        f"CUSTOMER REQUESTED PICKUP: {row.get('Time', '')}",
        "------------------------------",
        str(row.get("Order Details", "")).strip(),
        "------------------------------",
        f"TOTAL: {row.get('Total', '')}",
        f"STATUS: {row.get('Status', '')}",
        "==============================",
    ]


def main():
    scopes = ["https://www.googleapis.com/auth/spreadsheets"]
    creds = Credentials.from_service_account_file("service_account.json", scopes=scopes)
    client = gspread.authorize(creds)

    sheet = client.open_by_key(SPREADSHEET_ID).worksheet(SHEET_NAME)

    print("🖨 Printer worker started (full run).")
    print(f"Printer: {PRINTER_IP}:{PRINTER_PORT}")
    print("Watching sheet for orders where Printed is blank...\n")

    while True:
        rows = sheet.get_all_records()  # list of dicts using row 1 as headers

        for idx, row in enumerate(rows, start=2):  # start=2 because row 1 is headers
            printed = str(row.get(PRINTED_COLUMN_NAME, "")).strip()

            if printed == "":
                receipt_lines = build_receipt(row)

                try:
                    print(f"Printing row {idx} for {row.get('Name','')} ...")
                    print_to_network_printer(receipt_lines)

                    # Mark as printed in column "Printed"
                    printed_col = list(rows[0].keys()).index(PRINTED_COLUMN_NAME) + 1 if rows else 8
                    sheet.update_cell(idx, printed_col, PRINTED_VALUE)

                    print(f"✅ Printed + marked Printed=Yes (row {idx})\n")

                except Exception as e:
                    print(f"❌ Failed to print row {idx}: {e}\n")
                    # Do NOT mark printed if it failed (so it retries next loop)

        time.sleep(CHECK_INTERVAL)


if __name__ == "__main__":
    main()
