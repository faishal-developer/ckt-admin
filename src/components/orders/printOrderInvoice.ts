import { OrderRecord } from "./orderDetailsTypes";

const escapeHtml = (value: string | number | undefined | null): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatTk = (amount: number): string =>
  `${Math.round(amount).toLocaleString("en-US")} Tk`;

const getPaymentDisplay = (order: OrderRecord) => {
  switch (order.paymentStatus.type) {
    case "Paid":
      return {
        label: "PAID",
        method: "Pre-Paid (Online / Digital)",
        pillBg: "#E8FFEA",
        pillBorder: "#25D366",
        pillText: "#15803D",
      };
    case "Partial":
      return {
        label: "PARTIAL PAYMENT",
        method: `Partial (${order.paymentStatus.formattedText})`,
        pillBg: "#F3E8FF",
        pillBorder: "#A855F7",
        pillText: "#7E22CE",
      };
    case "Delivery":
      return {
        label: "DELIVERY CHARGE PAID",
        method: "Delivery Paid + COD",
        pillBg: "#E0F2FE",
        pillBorder: "#0284C7",
        pillText: "#0369A1",
      };
    default:
      return {
        label: "CASH ON DELIVERY",
        method: "Cash on Delivery (COD)",
        pillBg: "#FFF8E1",
        pillBorder: "#E5B54B",
        pillText: "#A16207",
      };
  }
};

export function buildOrderInvoiceHtml(order: OrderRecord): string {
  const payment = getPaymentDisplay(order);
  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryZone = /dhaka/i.test(order.address)
    ? "Inside Dhaka City"
    : "Outside Dhaka";

  const computedDelivery = Math.max(
    0,
    order.grandTotalTk - (order.subtotalTk - order.discountTk)
  );

  const itemRows = order.items
    .map(
      (item, index) => `
      <tr>
        <td class="col-num">${index + 1}</td>
        <td class="col-desc">
          <div class="item-title">${escapeHtml(item.title)}</div>
          ${item.variants ? `<div class="item-meta">${escapeHtml(item.variants)}</div>` : ""}
        </td>
        <td class="col-qty">${item.quantity}</td>
        <td class="col-price">${escapeHtml(formatTk(item.unitPrice))}</td>
        <td class="col-total">${escapeHtml(formatTk(item.lineTotal))}</td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice - ${escapeHtml(order.orderNumber)}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html, body {
      width: 100%;
      height: 100%;
      background: #ffffff;
      color: #1f2937;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      position: relative;
      width: 100%;
      min-height: 297mm;
      display: flex;
      flex-direction: column;
      background: #ffffff;
    }
    .top-bar {
      width: 100%;
      height: 14px;
      background: #1877F2;
    }
    .content {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 34px 48px 36px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
    }
    .brand-title {
      font-size: 26px;
      font-weight: 800;
      color: #1877F2;
      letter-spacing: -0.02em;
      margin-bottom: 6px;
    }
    .brand-lines {
      font-size: 12px;
      line-height: 1.65;
      color: #4b5563;
    }
    .invoice-meta {
      text-align: right;
      min-width: 240px;
    }
    .invoice-title {
      font-size: 32px;
      font-weight: 800;
      color: #1877F2;
      letter-spacing: 0.02em;
      margin-bottom: 10px;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 10px;
    }
    .meta-table td {
      font-size: 12px;
      padding: 2px 0;
    }
    .meta-label {
      font-weight: 700;
      color: #111827;
      text-align: left;
      padding-right: 16px;
    }
    .meta-val {
      color: #374151;
      text-align: right;
    }
    .payment-pill {
      display: inline-block;
      min-width: 190px;
      text-align: center;
      padding: 5px 16px;
      border-radius: 999px;
      background: ${payment.pillBg};
      border: 1.2px solid ${payment.pillBorder};
      color: ${payment.pillText};
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
    }
    .divider {
      width: 100%;
      height: 2px;
      background: #1877F2;
      margin: 22px 0 26px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 30px;
    }
    .info-card {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 16px 20px;
    }
    .info-card-title {
      font-size: 11px;
      font-weight: 700;
      color: #1877F2;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      margin-bottom: 10px;
    }
    .customer-name {
      font-size: 14px;
      font-weight: 700;
      color: #111827;
      margin-bottom: 5px;
    }
    .customer-line {
      font-size: 12px;
      line-height: 1.55;
      color: #374151;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      padding: 3px 0;
    }
    .detail-label {
      color: #6b7280;
    }
    .detail-val {
      font-weight: 700;
      color: #111827;
      text-align: right;
    }
    table.items {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    table.items thead tr {
      background: #1877F2;
      color: #ffffff;
    }
    table.items th {
      font-size: 12px;
      font-weight: 700;
      padding: 10px 14px;
      text-align: left;
    }
    table.items th.col-num { width: 42px; text-align: center; }
    table.items th.col-qty { width: 70px; text-align: center; }
    table.items th.col-price { width: 120px; text-align: right; }
    table.items th.col-total { width: 125px; text-align: right; }
    table.items td {
      padding: 13px 14px;
      border-bottom: 1px solid #E2E8F0;
      font-size: 12px;
      vertical-align: middle;
    }
    table.items td.col-num {
      text-align: center;
      color: #6b7280;
    }
    .item-title {
      font-weight: 700;
      color: #111827;
      font-size: 12.5px;
    }
    .item-meta {
      font-size: 10.5px;
      color: #6b7280;
      margin-top: 2px;
    }
    table.items td.col-qty {
      text-align: center;
      color: #111827;
      font-weight: 500;
    }
    table.items td.col-price {
      text-align: right;
      color: #4b5563;
      white-space: nowrap;
    }
    table.items td.col-total {
      text-align: right;
      color: #111827;
      font-weight: 700;
      white-space: nowrap;
    }
    .summary-wrap {
      display: flex;
      justify-content: flex-end;
      margin-top: 4px;
    }
    .summary-box {
      width: 290px;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 14px 18px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12.5px;
      padding: 5px 0;
    }
    .summary-label {
      color: #4b5563;
    }
    .summary-val {
      font-weight: 700;
      color: #111827;
      white-space: nowrap;
    }
    .summary-discount {
      color: #059669;
    }
    .summary-divider {
      height: 1.5px;
      background: #1877F2;
      margin: 10px 0 10px;
    }
    .grand-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 15px;
      font-weight: 800;
    }
    .grand-label {
      color: #111827;
    }
    .grand-val {
      color: #1877F2;
      white-space: nowrap;
    }
    .footer {
      margin-top: auto;
      padding-top: 24px;
    }
    .footer-rule {
      width: 100%;
      height: 1px;
      background: #E2E8F0;
      margin-bottom: 18px;
    }
    .footer-grid {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
    }
    .footer-thanks {
      font-size: 13px;
      font-weight: 700;
      color: #111827;
      margin-bottom: 4px;
    }
    .footer-note {
      font-size: 11px;
      color: #6b7280;
      line-height: 1.55;
    }
    .sig-block {
      width: 210px;
      text-align: center;
    }
    .sig-line {
      width: 100%;
      height: 1px;
      background: #9ca3af;
      margin-bottom: 6px;
    }
    .sig-label {
      font-size: 10px;
      font-weight: 700;
      color: #4b5563;
      letter-spacing: 0.04em;
    }
    .computer-note {
      text-align: center;
      margin-top: 26px;
      font-size: 10.5px;
      color: #9ca3af;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="top-bar"></div>
    <div class="content">
      <div class="header">
        <div>
          <div class="brand-title">Circuit Point BD</div>
          <div class="brand-lines">
            <div>Robotics &amp; Electronics Store</div>
            <div>Dhaka, Bangladesh</div>
            <div>Phone: +880 1853-837981 &nbsp;|&nbsp; support@circuitpointbd.com</div>
            <div>Web: circuitpointbd.com</div>
          </div>
        </div>
        <div class="invoice-meta">
          <div class="invoice-title">INVOICE</div>
          <table class="meta-table">
            <tr>
              <td class="meta-label">Order ID:</td>
              <td class="meta-val">${escapeHtml(order.orderNumber)}</td>
            </tr>
            <tr>
              <td class="meta-label">Tracking:</td>
              <td class="meta-val">${escapeHtml(order.consignmentId)}</td>
            </tr>
            <tr>
              <td class="meta-label">Date:</td>
              <td class="meta-val">${escapeHtml(order.timestamp)}</td>
            </tr>
          </table>
          <span class="payment-pill">${escapeHtml(payment.label)}</span>
        </div>
      </div>

      <div class="divider"></div>

      <div class="info-grid">
        <div class="info-card">
          <div class="info-card-title">BILL / DELIVER TO</div>
          <div class="customer-name">${escapeHtml(order.customerName)}</div>
          <div class="customer-line">${escapeHtml(order.phone)}</div>
          <div class="customer-line">${escapeHtml(order.address)}</div>
        </div>
        <div class="info-card">
          <div class="info-card-title">ORDER DETAILS</div>
          <div class="detail-row">
            <span class="detail-label">Payment Method:</span>
            <span class="detail-val">${escapeHtml(payment.method)}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Delivery Method:</span>
            <span class="detail-val">Home Delivery</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Delivery Zone:</span>
            <span class="detail-val">${escapeHtml(deliveryZone)}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Total Items:</span>
            <span class="detail-val">${totalItems}</span>
          </div>
        </div>
      </div>

      <table class="items">
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th>Product Description</th>
            <th class="col-qty">Qty</th>
            <th class="col-price">Unit Price</th>
            <th class="col-total">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <div class="summary-wrap">
        <div class="summary-box">
          <div class="summary-row">
            <span class="summary-label">Subtotal:</span>
            <span class="summary-val">${escapeHtml(formatTk(order.subtotalTk))}</span>
          </div>
          ${
            order.discountTk > 0
              ? `<div class="summary-row">
                  <span class="summary-label">Discount:</span>
                  <span class="summary-val summary-discount">-${escapeHtml(formatTk(order.discountTk))}</span>
                </div>`
              : ""
          }
          <div class="summary-row">
            <span class="summary-label">Delivery Fee:</span>
            <span class="summary-val">${escapeHtml(formatTk(computedDelivery))}</span>
          </div>
          <div class="summary-divider"></div>
          <div class="grand-row">
            <span class="grand-label">Grand Total:</span>
            <span class="grand-val">${escapeHtml(formatTk(order.grandTotalTk))}</span>
          </div>
        </div>
      </div>

      <div class="footer">
        <div class="footer-rule"></div>
        <div class="footer-grid">
          <div>
            <div class="footer-thanks">Thank you for shopping with Circuit Point BD!</div>
            <div class="footer-note">Please keep this invoice for warranty claims and order tracking.</div>
            <div class="footer-note">Support: +880 1853-837981 &nbsp;|&nbsp; support@circuitpointbd.com</div>
          </div>
          <div class="sig-block">
            <div class="sig-line"></div>
            <div class="sig-label">AUTHORIZED SIGNATURE</div>
          </div>
        </div>
        <div class="computer-note">
          This is a computer-generated invoice and does not require a physical stamp.
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function printOrderInvoice(order: OrderRecord): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(buildOrderInvoiceHtml(order));
  doc.close();

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 500);
  };

  setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      cleanup();
    }
  }, 150);
}
