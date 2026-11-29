import { TransactionRecord } from "./types";

export function exportTransactionsToCsv(recordsToExport: TransactionRecord[]) {
  const headers = [
    "SN",
    "Time",
    "Date",
    "Order ID",
    "Customer Name",
    "Customer Phone",
    "TrxID",
    "Method",
    "Claimed Amount",
    "Verified Amount",
    "Order Status",
    "Verification Status",
    "Receiving Account",
    "Admin Note",
  ];

  const rows = recordsToExport.map((t) => [
    t.sn,
    `"${t.time}"`,
    `"${t.date}"`,
    `"${t.orderId}"`,
    `"${t.customerName}"`,
    `"${t.customerPhone}"`,
    `"${t.trxId}"`,
    `"${t.method}"`,
    t.claimedAmount,
    t.verifiedAmount ?? 0,
    `"${t.orderStatus}"`,
    `"${t.verificationStatus}"`,
    `"${t.receivingAccount}"`,
    `"${t.adminNote || ""}"`,
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute(
    "download",
    `transactions_${new Date().toISOString().split("T")[0]}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
