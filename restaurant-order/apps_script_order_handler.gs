/**
 * Handle incoming POST requests from the website when a customer submits an order.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    if (!isOrderingOpen()) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "closed", message: "Ordering is currently closed." }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
    const data = JSON.parse(e.postData.contents);

    ensureHeaders(sheet);

    const identifiers = createDailyOrderIdentifiers(sheet);
    const orderItems = data.cart
      .map((i) => `${i.qty}x ${i.name} (${formatPrice(i.price * i.qty)})`)
      .join("\n");

    const total = data.total || data.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    sheet.appendRow([
      new Date(),
      identifiers.orderNumber,
      identifiers.orderId,
      data.name || "",
      data.phone || "",
      data.email || "",
      data.time || "",
      orderItems,
      formatPrice(total),
      "New",
      "",
      "",
    ]);

    if (data.email) {
      sendCustomerConfirmationEmail(data, identifiers, orderItems, total);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", orderNumber: identifiers.orderNumber, orderId: identifiers.orderId }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Handle GET requests for marking an order as completed from the kitchen dashboard.
 * Example URL:
 * https://script.google.com/macros/s/AKfycbw123/exec?row=5&status=Completed
 */
function doGet(e) {
  try {
    const action = e.parameter.action;

    if (action === "status") {
      return jsonResponse({ orderingOpen: isOrderingOpen() });
    }

    if (action === "setOrdering") {
      const open = e.parameter.open === "true";
      setOrderingOpen(open);
      return jsonResponse({ orderingOpen: open });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
    const rowIndex = parseInt(e.parameter.row, 10);
    const status = e.parameter.status;

    if (!rowIndex || !status) {
      return ContentService.createTextOutput(
        "Alisan Oriental order handler is running. Use POST for new orders or GET with row and status to update an order."
      );
    }

    ensureHeaders(sheet);

    const statusColumn = getHeaderColumn(sheet, "Status");
    sheet.getRange(rowIndex, statusColumn).setValue(status);

    if (status === "Completed") {
      sendReadyEmailIfNeeded(sheet, rowIndex);
    }

    return ContentService.createTextOutput("Updated");
  } catch (err) {
    Logger.log(err);
    return ContentService.createTextOutput("Error: " + err.message);
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function isOrderingOpen() {
  return PropertiesService.getScriptProperties().getProperty("ORDERING_OPEN") !== "false";
}

function setOrderingOpen(open) {
  PropertiesService.getScriptProperties().setProperty("ORDERING_OPEN", open ? "true" : "false");
}

function sendCustomerConfirmationEmail(data, identifiers, orderItems, total) {
  const restaurantName = "Alisan Oriental";
  const subject = `${restaurantName} order confirmation #${identifiers.orderNumber}`;

  const body = [
    `Hi ${data.name || "there"},`,
    "",
    `Thank you for your order with ${restaurantName}.`,
    "",
    `Order Number: ${identifiers.orderNumber}`,
    `Order ID: ${identifiers.orderId}`,
    "",
    `Pickup/Delivery Time: ${data.time || ""}`,
    "",
    "Order Details:",
    orderItems,
    "",
    `Total: ${formatPrice(total)}`,
    "",
    "We have received your order and will prepare it for your selected time.",
    "",
    restaurantName,
  ].join("\n");

  MailApp.sendEmail(data.email, subject, body);
}

function sendReadyEmailIfNeeded(sheet, rowIndex) {
  const readyEmailSentColumn = getHeaderColumn(sheet, "Ready Email Sent");
  const alreadySent = sheet.getRange(rowIndex, readyEmailSentColumn).getValue();

  if (alreadySent) {
    return;
  }

  const order = getRowObject(sheet, rowIndex);

  if (!order.Email) {
    return;
  }

  sendReadyForPickupEmail(order);
  sheet.getRange(rowIndex, readyEmailSentColumn).setValue(new Date());
}

function sendReadyForPickupEmail(order) {
  const restaurantName = "Alisan Oriental";
  const subject = `${restaurantName} order #${order["Order Number"]} is ready`;
  const body = [
    `Hi ${order.Name || "there"},`,
    "",
    `Your order is ready to be picked up from ${restaurantName}.`,
    "",
    `Order Number: ${order["Order Number"] || ""}`,
    `Order ID: ${order["Order ID"] || ""}`,
    "",
    "Please give your order number at collection.",
    "",
    "Thank you.",
    "",
    restaurantName,
  ].join("\n");

  MailApp.sendEmail(order.Email, subject, body);
}

function ensureHeaders(sheet) {
  const desiredHeaders = [
    "Timestamp",
    "Order Number",
    "Order ID",
    "Name",
    "Phone",
    "Email",
    "Time",
    "Order Details",
    "Total",
    "Status",
    "Printed",
    "Ready Email Sent",
  ];

  let currentHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), desiredHeaders.length)).getValues()[0];
  const hasHeaders = currentHeaders.some((value) => value);

  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, desiredHeaders.length).setValues([desiredHeaders]);
    return;
  }

  currentHeaders = ensureColumnAfter(sheet, currentHeaders, "Order Number", "Timestamp");
  currentHeaders = ensureColumnAfter(sheet, currentHeaders, "Order ID", "Order Number");
  currentHeaders = ensureColumnAfter(sheet, currentHeaders, "Email", "Phone");
  currentHeaders = ensureColumnAfter(sheet, currentHeaders, "Ready Email Sent", "Printed");

  sheet.getRange(1, 1, 1, desiredHeaders.length).setValues([desiredHeaders]);
}

function ensureColumnAfter(sheet, headers, headerName, afterHeaderName) {
  if (headers.indexOf(headerName) !== -1) {
    return headers;
  }

  const afterIndex = headers.indexOf(afterHeaderName);
  const insertAfterColumn = afterIndex === -1 ? sheet.getLastColumn() : afterIndex + 1;
  sheet.insertColumnAfter(insertAfterColumn);
  sheet.getRange(1, insertAfterColumn + 1).setValue(headerName);

  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
}

function getHeaderColumn(sheet, headerName) {
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const index = headers.indexOf(headerName);

  if (index === -1) {
    throw new Error(`Missing header: ${headerName}`);
  }

  return index + 1;
}

function formatPrice(value) {
  return `€${Number(value).toFixed(2)}`;
}

function getRowObject(sheet, rowIndex) {
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const values = sheet.getRange(rowIndex, 1, 1, lastColumn).getValues()[0];
  const row = {};

  headers.forEach((header, index) => {
    if (header) {
      row[header] = values[index];
    }
  });

  return row;
}

function createDailyOrderIdentifiers(sheet) {
  const now = new Date();
  const datePart = Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyyMMdd");
  const orderNumberColumn = getHeaderColumn(sheet, "Order Number");
  const orderIdColumn = getHeaderColumn(sheet, "Order ID");
  const timestampColumn = getHeaderColumn(sheet, "Timestamp");
  const lastRow = sheet.getLastRow();
  let highestOrderNumber = 0;

  if (lastRow > 1) {
    const rowCount = lastRow - 1;
    const orderNumbers = sheet.getRange(2, orderNumberColumn, rowCount, 1).getValues();
    const orderIds = sheet.getRange(2, orderIdColumn, rowCount, 1).getValues();
    const timestamps = sheet.getRange(2, timestampColumn, rowCount, 1).getValues();
    const prefix = `AO-${datePart}-`;

    orderIds.forEach((row, index) => {
      const orderId = String(row[0] || "");

      if (orderId.indexOf(prefix) === 0) {
        const orderNumber = Number(orderId.slice(prefix.length));

        if (orderNumber > highestOrderNumber) {
          highestOrderNumber = orderNumber;
        }

        return;
      }

      const timestamp = timestamps[index][0];

      if (timestamp instanceof Date) {
        const timestampDatePart = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), "yyyyMMdd");

        if (timestampDatePart === datePart) {
          const orderNumber = Number(orderNumbers[index][0]);

          if (orderNumber > highestOrderNumber) {
            highestOrderNumber = orderNumber;
          }
        }
      }
    });
  }

  const orderNumber = highestOrderNumber + 1;

  return {
    orderNumber,
    orderId: `AO-${datePart}-${String(orderNumber).padStart(3, "0")}`,
  };
}
