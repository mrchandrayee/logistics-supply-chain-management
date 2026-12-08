import test from "node:test";
import assert from "node:assert/strict";
import { runConnectedScenario, advanceDemoShipment } from "../src/demo-workflow.js";

const sample = {
  Enquiries: [], Quotations: [], Orders: [], Procurement: [], Inventory: [{ id: "SKU-CH-104", name: "Industrial Solvent A", stock: "1,240 L", status: "Healthy" }],
  Loads: [], Shipments: [], Fleet: [{ id: "KA-51-MH-4821", status: "Available" }], Drivers: [{ id: "DRV-101", vehicle: "KA-51-MH-4821", status: "Available" }],
  Documents: [], Invoices: [], Settlements: []
};

test("connected scenario creates linked commercial, warehouse, transport and finance records", () => {
  const { data, event } = runConnectedScenario(sample, new Date("2026-12-08T10:00:00.000Z"));
  const { enquiry, quotation, order, purchaseOrder, warehouseTask, load, shipment, document, invoice, settlement } = event.links;
  assert.equal(data.Enquiries[0].id, enquiry);
  assert.equal(data.Quotations[0].enquiryId, enquiry);
  assert.equal(data.Orders[0].quotationId, quotation);
  assert.equal(data.Orders[0].id, order);
  assert.equal(data.Procurement[0].orderId, order);
  assert.equal(data.WarehouseTasks[0].purchaseOrderId, purchaseOrder);
  assert.equal(data.Loads[0].warehouseTaskId, warehouseTask);
  assert.equal(data.Shipments[0].loadId, load);
  assert.equal(data.Shipments[0].orderId, order);
  assert.equal(data.Documents[0].linked, shipment);
  assert.equal(data.Invoices[0].shipmentId, shipment);
  assert.equal(data.Settlements[0].shipmentId, shipment);
  assert.equal(data.WorkflowEvents[0].status, "Completed");
  assert.equal(data.Fleet[0].activeShipmentId, shipment);
  assert.equal(data.Drivers[0].activeShipmentId, shipment);
});

test("delivered milestone closes linked order and releases assigned fleet in demo data", () => {
  const { data, event } = runConnectedScenario(sample, new Date("2026-12-08T10:00:00.000Z"));
  const delivered = advanceDemoShipment(data, event.links.shipment, "Delivered");
  assert.equal(delivered.Shipments[0].progress, 100);
  assert.equal(delivered.Orders[0].status, "Delivered");
  assert.equal(delivered.Documents[0].status, "POD Received");
  assert.equal(delivered.Invoices[0].status, "Issued");
  assert.equal(delivered.Fleet[0].status, "Available");
});

test("scenario leaves source data unchanged", () => {
  const original = structuredClone(sample);
  runConnectedScenario(sample, new Date("2026-12-08T10:00:00.000Z"));
  assert.deepEqual(sample, original);
});
