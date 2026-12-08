import test from "node:test";
import assert from "node:assert/strict";
import { dataKeyForPage, nextRecordId, matchesRegion, buildCsv, summarizeOperations } from "../src/demo-domain.js";

test("page labels resolve to their data collections", () => {
  assert.equal(dataKeyForPage("Loads & Dispatch"), "Loads");
  assert.equal(dataKeyForPage("Invoices & Payments"), "Invoices");
  assert.equal(dataKeyForPage("Settlements"), "Settlements");
});

test("record IDs increment from the largest existing suffix", () => {
  assert.equal(nextRecordId("ORD", [{id:"ORD-0002"},{id:"ORD-0010"}]), "ORD-0011");
  assert.equal(nextRecordId("CUS", []), "CUS-0001");
});

test("regional filters recognize Indian and UAE sample records", () => {
  assert.equal(matchesRegion({origin:"Mundra, IN",amount:"₹8,000"},"India"), true);
  assert.equal(matchesRegion({route:"Jebel Ali → Abu Dhabi",amount:"AED 400"},"UAE"), true);
  assert.equal(matchesRegion({route:"Mundra → Bengaluru"},"UAE"), false);
  assert.equal(matchesRegion({route:"Mundra → Bengaluru"},"All Countries"), true);
});

test("CSV export quotes commas, quotes and line breaks safely", () => {
  const csv=buildCsv([{id:"1",name:'ACME, "North"'},{id:"2",name:"Line\nBreak"}]);
  assert.match(csv,/""North""/);
  assert.match(csv,/ACME,/);
  assert.match(csv,/Line\nBreak/);
});

test("operational summaries are derived from the supplied demo records", () => {
  const result=summarizeOperations({
    Orders:[{status:"Pending Approval"},{status:"Confirmed"}],
    Shipments:[{status:"Delayed"},{status:"Delivered"}],
    Loads:[{status:"Dispatched"}],
    Fleet:[{status:"On Trip"}],
    Inventory:[{status:"Low Stock"}],
    Invoices:[{status:"Overdue"},{status:"Paid"}]
  });
  assert.equal(result.orders,2);
  assert.equal(result.activeShipments,1);
  assert.equal(result.deliveryRate,50);
  assert.equal(result.openExceptions,3);
  assert.equal(result.openInvoices,1);
  assert.equal(result.vehiclesOnRoad,1);
});
