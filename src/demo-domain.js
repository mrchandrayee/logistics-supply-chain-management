export function dataKeyForPage(page) {
  return page === "Loads & Dispatch" ? "Loads" : page === "Invoices & Payments" ? "Invoices" : page;
}

export function nextRecordId(prefix, rows = []) {
  const max = Math.max(0, ...rows.map(row => Number(String(row.id || "").match(/(\d+)$/)?.[1] || 0)));
  return `${prefix}-${String(max + 1).padStart(4, "0")}`;
}

export function matchesRegion(row, country) {
  if (!country || country === "All Countries") return true;
  const text = Object.values(row || {}).join(" ").toLowerCase();
  if (country === "India") return /(india|, in\b|inr|₹|\+91|mundra|bengaluru|pune|hyderabad|dahej|chennai)/i.test(text);
  if (country === "UAE") return /(uae|dubai|jebel ali|abu dhabi|sharjah|aed|\+971)/i.test(text);
  return true;
}

export function buildCsv(rows = []) {
  if (!rows.length) return "";
  const headers = [...new Set(rows.flatMap(row => Object.keys(row)))];
  const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  return [headers.map(quote).join(","), ...rows.map(row => headers.map(key => quote(row[key])).join(","))].join("\r\n");
}

export function summarizeOperations(data) {
  const shipments = data?.Shipments || [];
  const loads = data?.Loads || [];
  const fleet = data?.Fleet || [];
  const inventory = data?.Inventory || [];
  const orders = data?.Orders || [];
  const invoices = data?.Invoices || [];
  const delivered = shipments.filter(row => row.status === "Delivered").length;
  return {
    orders: orders.length,
    activeShipments: shipments.filter(row => !["Delivered", "Cancelled"].includes(row.status)).length,
    delayedShipments: shipments.filter(row => String(row.status).toLowerCase().includes("delay")).length,
    activeLoads: loads.filter(row => !["Delivered", "Cancelled"].includes(row.status)).length,
    vehiclesOnRoad: fleet.filter(row => row.status === "On Trip").length,
    deliveryRate: shipments.length ? Math.round(delivered / shipments.length * 100) : 0,
    openInvoices: invoices.filter(row => !["Paid", "Cancelled"].includes(row.status)).length,
    stockAlerts: inventory.filter(row => ["Low Stock", "Reorder"].includes(row.status)).length,
    openExceptions:
      shipments.filter(row => String(row.status).toLowerCase().includes("delay")).length +
      inventory.filter(row => ["Low Stock", "Reorder"].includes(row.status)).length +
      orders.filter(row => row.status === "Pending Approval").length
  };
}
