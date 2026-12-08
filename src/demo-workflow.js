import { nextRecordId } from "./demo-domain.js";

const prepend = (rows, row) => [row, ...(rows || [])];

/**
 * Runs a complete, deterministic sandbox scenario across the demo's domain records.
 * No external APIs, money movement, GPS hardware, OCR service or notifications are called.
 */
export function runConnectedScenario(source = {}, now = new Date()) {
  const data = Object.fromEntries(Object.entries(source).map(([key, rows]) => [key, Array.isArray(rows) ? [...rows] : rows]));
  const stamp = now.toISOString();
  const date = now.toLocaleDateString("en-IN");
  const customer = "Demo Industrial Buyer";
  const supplier = "NorthStar Chemicals";
  const carrier = "BlueRoute Logistics";
  const service = "Industrial chemical freight · 18 MT · Mundra to Bengaluru";

  const enquiry = { id: nextRecordId("ENQ", data.Enquiries), customer, requirement: service, received: stamp, status: "Quoted", source: "Connected sandbox scenario" };
  data.Enquiries = prepend(data.Enquiries, enquiry);

  const quotation = { id: nextRecordId("QT", data.Quotations), customer, service, value: "₹1,85,000", valid: date, status: "Accepted", enquiryId: enquiry.id, approval: "Sandbox auto-approved" };
  data.Quotations = prepend(data.Quotations, quotation);

  const order = { id: nextRecordId("ORD-2026", data.Orders), customer, type: "Chemical Supply", origin: "Mundra, IN", destination: "Bengaluru, IN", amount: quotation.value, status: "Confirmed", date, owner: "Demo workflow", quotationId: quotation.id, enquiryId: enquiry.id };
  data.Orders = prepend(data.Orders, order);

  const purchaseOrder = { id: nextRecordId("PO", data.Procurement), supplier, item: "Industrial Solvent A · 18,000 L", value: "₹4,80,000", date, status: "Sent to Supplier", orderId: order.id };
  data.Procurement = prepend(data.Procurement, purchaseOrder);

  const inventory = [...(data.Inventory || [])];
  const stockItem = inventory.find(row => row.id === "SKU-CH-104") || inventory[0];
  if (stockItem) {
    const reserved = { ...stockItem, reserved: "180 L", availableAfterReservation: "1,060 L", lastMovement: order.id, status: "Reserved for Order" };
    data.Inventory = inventory.map(row => row.id === stockItem.id ? reserved : row);
  }

  const warehouse = { id: nextRecordId("WH-TASK", data.WarehouseTasks), name: "Pick, pack & stage · Mundra WH-01", location: "Mundra Distribution Hub", capacity: "78%", manager: "Vikram Patel", status: "Ready for Dispatch", orderId: order.id, purchaseOrderId: purchaseOrder.id };
  data.WarehouseTasks = prepend(data.WarehouseTasks, warehouse);
  data.Warehouses = prepend(data.Warehouses, { ...warehouse, id: nextRecordId("WH", data.Warehouses), location: "Mundra, Gujarat, India", capacity: "78%", manager: "Vikram Patel" });

  const load = { id: nextRecordId("LD", data.Loads), route: "Mundra → Bengaluru", cargo: "Industrial chemicals · 18 MT", carrier, vehicle: "KA-51-MH-4821", status: "Dispatched", date, orderId: order.id, warehouseTaskId: warehouse.id };
  data.Loads = prepend(data.Loads, load);

  const shipment = { id: nextRecordId("SHP", data.Shipments), customer, route: "Mundra → Bengaluru", vehicle: "KA-51-MH-4821", carrier, eta: "Demo ETA · 6 hours", status: "In Transit", progress: 64, orderId: order.id, loadId: load.id, trackingMode: "Simulated milestones", lastEvent: "Departed Mundra demo hub" };
  data.Shipments = prepend(data.Shipments, shipment);

  data.Fleet = (data.Fleet || []).map(row => row.id === "KA-51-MH-4821" ? { ...row, status: "On Trip", location: "Demo checkpoint · NH-48", activeShipmentId: shipment.id } : row);
  data.Drivers = (data.Drivers || []).map(row => row.id === "DRV-101" ? { ...row, status: "On Trip", activeShipmentId: shipment.id, vehicle: "KA-51-MH-4821" } : row);

  const document = { id: nextRecordId("DOC", data.Documents), name: "Demo_POD_Review_Record.pdf", linked: shipment.id, type: "Proof of Delivery · pending", updated: stamp, status: "Pending Review", orderId: order.id, simulation: "Placeholder metadata only; no file or OCR result" };
  data.Documents = prepend(data.Documents, document);

  const invoice = { id: nextRecordId("INV", data.Invoices), party: customer, type: "Receivable", amount: quotation.value, due: date, status: "Pending", orderId: order.id, shipmentId: shipment.id };
  data.Invoices = prepend(data.Invoices, invoice);

  const settlement = { id: nextRecordId("SET", data.Settlements), partner: carrier, trips: "1", amount: "₹42,000", period: date, status: "Pending Approval", shipmentId: shipment.id, orderId: order.id };
  data.Settlements = prepend(data.Settlements, settlement);

  const event = {
    id: nextRecordId("EVT", data.WorkflowEvents),
    timestamp: stamp,
    scenario: "End-to-end industrial freight",
    status: "Completed",
    links: { enquiry: enquiry.id, quotation: quotation.id, order: order.id, purchaseOrder: purchaseOrder.id, warehouseTask: warehouse.id, load: load.id, shipment: shipment.id, document: document.id, invoice: invoice.id, settlement: settlement.id },
    note: "All changes are sandbox records in this browser. No third-party systems or external services were contacted."
  };
  data.WorkflowEvents = prepend(data.WorkflowEvents, event);
  return { data, event };
}

export function advanceDemoShipment(data, shipmentId, milestone) {
  const shipment = (data.Shipments || []).find(row => row.id === shipmentId);
  if (!shipment) return data;
  const progress = { "Picked Up": 20, "In Transit": 64, "Arrived at Destination": 88, "Delivered": 100 }[milestone] ?? shipment.progress ?? 0;
  const next = { ...data, Shipments: data.Shipments.map(row => row.id === shipmentId ? { ...row, status: milestone, progress, lastEvent: milestone } : row) };
  if (milestone === "Delivered") {
    next.Orders = (next.Orders || []).map(row => row.id === shipment.orderId ? { ...row, status: "Delivered" } : row);
    next.Documents = (next.Documents || []).map(row => row.linked === shipmentId ? { ...row, status: "POD Received", type: "Proof of Delivery" } : row);
    next.Invoices = (next.Invoices || []).map(row => row.shipmentId === shipmentId ? { ...row, status: "Issued" } : row);
    next.Fleet = (next.Fleet || []).map(row => row.id === shipment.vehicle ? { ...row, status: "Available", location: "Bengaluru demo hub", activeShipmentId: "" } : row);
    next.Drivers = (next.Drivers || []).map(row => row.vehicle === shipment.vehicle ? { ...row, status: "Available", activeShipmentId: "" } : row);
  }
  return next;
}
