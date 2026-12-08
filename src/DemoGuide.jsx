import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sparkles, ChevronLeft, ChevronRight, X, PlayCircle, Bot, FileSearch,
  Layers3, CheckCircle2, AlertTriangle, ArrowUpRight, Upload, ShieldCheck,
  Truck, Package, Warehouse, Wallet, Globe2, ClipboardList, BrainCircuit
} from "lucide-react";
import { runConnectedScenario, advanceDemoShipment } from "./demo-workflow.js";
import "./premium-demo.css";
import "./client-demo-center.css";

const steps = [
  { title: "Executive command", body: "Start with the operating overview. Review sample orders, shipment milestones, stock alerts and finance queues. Figures are calculated from the demonstration dataset unless explicitly marked illustrative.", hint: "Dashboard → review KPIs and attention items" },
  { title: "Commercial lifecycle", body: "Browse service listings, raise a sample enquiry, prepare a quotation draft and convert it into an order draft. Each step changes the browser's demonstration records.", hint: "Marketplace → Enquiries → Quotations → Orders" },
  { title: "Supply-chain execution", body: "Inspect dispatch, fleet, drivers, inventory and warehouse workspaces. Open records to review details and update demonstration statuses.", hint: "Control Tower → Shipments → Loads & Dispatch" },
  { title: "Finance and governance", body: "Review invoice and settlement records, export CSV files, and switch workspace roles to preview role-specific navigation. This is a UI permission preview, not server-enforced security.", hint: "Invoices & Payments → Settlements → Users & Roles" },
  { title: "AI and integration readiness", body: "Use the Demo Lab to inspect sample-data insights and the documented integration roadmap. GPS, payment gateways, ERP, messaging and OCR are not connected in this demo.", hint: "Open AI Copilot and Capability Map" }
];

const capabilityGroups = [
  { name: "Commercial & network", icon: ClipboardList, items: [
    ["Business accounts & CRM", "Interactive sample records"],
    ["Marketplace & service catalogue", "Interactive sample listings"],
    ["Enquiry, RFQ & quotations", "Working local workflow"],
    ["Contracts & commercial approvals", "Concept / discovery"],
    ["Procurement & supplier scorecards", "Sample records; advanced scoring is illustrative"]
  ]},
  { name: "Inventory & execution", icon: Package, items: [
    ["Inventory & stock ledger", "Interactive sample records"],
    ["Warehouse management (WMS)", "Sample workflow; no scanner connection"],
    ["Transportation management (TMS)", "Interactive shipment and load records"],
    ["Fleet, carrier & driver", "Interactive sample records"],
    ["Distribution & delivery", "Milestone demonstration"],
    ["Control tower & exceptions", "Sample-data monitoring; no live GPS"]
  ]},
  { name: "Finance & governance", icon: Wallet, items: [
    ["Invoices, payments & settlements", "Status workflow only; no money movement"],
    ["Risk, compliance & documents", "Sample records; no external repository"],
    ["Analytics & performance", "Derived sample metrics; some illustrative charts"],
    ["Role workspaces", "Navigation preview; not authentication/RBAC security"],
    ["India–UAE operating model", "Regional filter and currency examples; tax rules not configured"]
  ]},
  { name: "Intelligence & integrations", icon: BrainCircuit, items: [
    ["AI operations copilot", "Demo Lab insights from browser sample data"],
    ["Document OCR / extraction", "Not connected; integration required"],
    ["Demand forecasting", "Illustrative concept; historical data required"],
    ["Dispatch recommendations", "Concept; optimization engine not connected"],
    ["Maps, GPS, payments, ERP, email/SMS/WhatsApp", "Integration-ready roadmap; not connected"],
    ["Customer / driver iOS & Android apps", "Responsive web demo only; native apps not delivered"]
  ]}
];

function readDemoData() {
  try { return JSON.parse(localStorage.getItem("iapfsai-logistics-demo-v1") || "{}"); }
  catch { return {}; }
}
function DemoCenter() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Journey");
  const [step, setStep] = useState(0);
  const [question, setQuestion] = useState("Which shipments need attention?");
  const [answer, setAnswer] = useState("");
  const [fileName, setFileName] = useState("");
  const [docType, setDocType] = useState("Purchase Order");
  const [docRef, setDocRef] = useState("");
  const [docNote, setDocNote] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const [workflowRun, setWorkflowRun] = useState(0);
  const [workflowResult, setWorkflowResult] = useState(null);
  const [shipmentId, setShipmentId] = useState("");
  const data = useMemo(readDemoData, [open, tab, reviewed, workflowRun]);
  const stats = useMemo(() => {
    const shipments=data.Shipments||[], inventory=data.Inventory||[], invoices=data.Invoices||[], orders=data.Orders||[];
    return {
      orders:orders.length, active:shipments.filter(x=>!["Delivered","Cancelled"].includes(x.status)).length,
      delayed:shipments.filter(x=>String(x.status).toLowerCase().includes("delay")).length,
      stock:inventory.filter(x=>["Low Stock","Reorder"].includes(x.status)).length,
      openInvoices:invoices.filter(x=>!["Paid","Cancelled"].includes(x.status)).length
    };
  }, [data]);
  const askCopilot = () => {
    const q=question.toLowerCase(), shipments=data.Shipments||[], inventory=data.Inventory||[], invoices=data.Invoices||[];
    let result;
    if (q.includes("shipment") || q.includes("delay") || q.includes("attention")) {
      const delayed=shipments.filter(x=>String(x.status).toLowerCase().includes("delay"));
      result = delayed.length ? `I found ${delayed.length} delayed sample shipment(s): ${delayed.map(x=>x.id+" ("+x.route+")").join(", ")}. Review the milestone and assign an owner. This answer is calculated from the browser's sample records.` : "No delayed shipment is currently marked in the sample dataset. Check pending pickups and unconfirmed delivery milestones.";
    } else if (q.includes("stock") || q.includes("inventory")) {
      const low=inventory.filter(x=>["Low Stock","Reorder"].includes(x.status));
      result = low.length ? `${low.length} sample stock alert(s): ${low.map(x=>x.name+" — "+x.stock+" (reorder "+x.reorder+")").join("; ")}. Validate availability before confirming new orders.` : "No low-stock or reorder status is currently present in the sample inventory.";
    } else if (q.includes("invoice") || q.includes("payment") || q.includes("finance")) {
      result = `${stats.openInvoices} sample invoice(s) remain open. The demo does not connect to a payment gateway or bank, so no payment can be initiated or verified here.`;
    } else if (q.includes("order")) {
      result = `The browser dataset contains ${stats.orders} sample orders and ${stats.active} active sample shipments. Open Orders or Shipments to inspect individual records.`;
    } else {
      result = `Sample-data snapshot: ${stats.orders} orders, ${stats.active} active shipments, ${stats.delayed} delayed shipments, ${stats.stock} stock alerts and ${stats.openInvoices} open invoices. I can summarize only the records stored in this browser demo; no external system or live feed is queried.`;
    }
    setAnswer(result);
  };
  const chooseFile = e => { const f=e.target.files?.[0]; if(f){setFileName(f.name);setReviewed(false);setDocNote("File selected locally. No upload or OCR service is connected.");} };
  const runWorkflow = () => {
    const { data: next, event } = runConnectedScenario(readDemoData());
    try { localStorage.setItem("iapfsai-logistics-demo-v1", JSON.stringify(next)); } catch {}
    window.dispatchEvent(new CustomEvent("iapfsai-demo-data-updated", { detail: next }));
    setWorkflowResult(event);
    setShipmentId(event.links.shipment);
    setWorkflowRun(v => v + 1);
  };
  const advanceShipment = milestone => {
    const next = advanceDemoShipment(readDemoData(), shipmentId, milestone);
    try { localStorage.setItem("iapfsai-logistics-demo-v1", JSON.stringify(next)); } catch {}
    window.dispatchEvent(new CustomEvent("iapfsai-demo-data-updated", { detail: next }));
    setWorkflowRun(v => v + 1);
  };
  const close = () => { setOpen(false); setAnswer(""); };
  return <>
    <button className="demo-guide-launcher client-demo-launcher" onClick={()=>setOpen(true)}><Sparkles size={17}/> Client Demo Lab <ArrowUpRight size={15}/></button>
    {open && <div className="client-demo-overlay" role="dialog" aria-modal="true" aria-labelledby="client-demo-title">
      <section className="client-demo-panel">
        <header className="client-demo-header">
          <div><span className="client-demo-kicker">IAPFSAI TECHNOLOGIES · REGALIS SOLUTION WALKTHROUGH</span><h2 id="client-demo-title">Enterprise Demo Lab</h2><p>Explore working sample workflows and clearly identified integration scope.</p></div>
          <button className="icon-btn" onClick={close} aria-label="Close demo lab"><X size={19}/></button>
        </header>
        <div className="client-demo-trust"><ShieldCheck size={16}/><span>Transparent demo: sample records are browser-local. No live GPS, external OCR, payment processing or production user accounts are connected.</span></div>
        <nav className="client-demo-tabs">{["Journey","Connected Workflow","AI Copilot","Document Intake","Capability Map"].map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</nav>
        <div className="client-demo-content">
          {tab==="Journey" && <div className="demo-journey">
            <div className="demo-step-count">GUIDED CLIENT WALKTHROUGH <b>0{step+1} / 0{steps.length}</b></div>
            <div className="demo-step-progress"><i style={{width:`${(step+1)/steps.length*100}%`}}/></div>
            <div className="demo-step-card"><span className="demo-step-icon"><PlayCircle size={23}/></span><h3>{steps[step].title}</h3><p>{steps[step].body}</p><div className="demo-hint">{steps[step].hint}</div></div>
            <div className="demo-journey-actions"><button className="btn secondary" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}><ChevronLeft size={15}/> Previous</button><button className="btn primary" onClick={()=>step===steps.length-1?setTab("Capability Map"):setStep(v=>Math.min(steps.length-1,v+1))}>{step===steps.length-1?"View capability map":"Next step"} <ChevronRight size={15}/></button></div>
          </div>}
          {tab==="Connected Workflow" && <div className="demo-connected-flow">
            <div className="capability-summary"><Truck size={22}/><div><h3>End-to-end logistics scenario</h3><p>Run one transaction through commercial, procurement, warehouse, transport, document and finance workspaces. All records are created in this browser sandbox.</p></div></div>
            <div className="connected-flow-steps">{[["01","Customer enquiry","Enquiries"],["02","Quotation & approval","Quotations"],["03","Sales order","Orders"],["04","Supplier purchase order","Procurement"],["05","Stock reservation","Inventory"],["06","Warehouse pick & stage","Warehouse tasks"],["07","Load & dispatch","Loads & Dispatch"],["08","Shipment & fleet assignment","Shipments / Fleet"],["09","POD document review","Documents"],["10","Customer invoice","Invoices & Payments"],["11","Carrier settlement","Settlements"]].map(([n,label,area])=><div key={n}><b>{n}</b><span>{label}</span><small>{area}</small></div>)}</div>
            <button className="btn primary" onClick={runWorkflow}><PlayCircle size={16}/> Run complete connected scenario</button>
            {workflowResult&&<div className="connected-result"><b><CheckCircle2 size={17}/> Scenario created successfully</b><p>Linked demo records have been written to the shared workspace dataset. Open each module in the sidebar to inspect the same record references.</p><div className="connected-links">{Object.entries(workflowResult.links).map(([key,value])=><span key={key}><small>{key}</small><b>{value}</b></span>)}</div>
              <div className="milestone-simulator"><b>Shipment milestone simulator · {shipmentId}</b><p>Advance the demo shipment. Delivery updates the linked order, POD status, invoice and vehicle availability.</p><div>{["Picked Up","In Transit","Arrived at Destination","Delivered"].map(m=><button key={m} onClick={()=>advanceShipment(m)}>{m}</button>)}</div></div>
            </div>}
            <div className="capability-note"><ShieldCheck size={17}/><span>Sandbox simulation only: no live GPS device, payment gateway, OCR vendor, ERP or messaging provider is called. Financial records are workflow examples; no money is moved.</span></div>
          </div>}
          {tab==="AI Copilot" && <div className="demo-copilot">
            <div className="copilot-intro"><span><Bot size={22}/></span><div><h3>Operations Copilot</h3><p>Ask a question about this browser's sample operations dataset.</p></div></div>
            <div className="copilot-snapshot">{[["Orders",stats.orders],["Active shipments",stats.active],["Delayed",stats.delayed],["Stock alerts",stats.stock],["Open invoices",stats.openInvoices]].map(([k,v])=><div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
            <label className="copilot-question">Ask a question<input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==="Enter"&&askCopilot()} placeholder="e.g. Which items are low in stock?"/></label>
            <div className="copilot-suggestions">{["Show delayed shipments","Which items are low in stock?","Summarize open invoices"].map(q=><button key={q} onClick={()=>setQuestion(q)}>{q}</button>)}</div>
            <button className="btn primary" onClick={askCopilot}><Sparkles size={15}/> Analyze sample records</button>
            {answer&&<div className="copilot-answer"><b><Bot size={16}/> Demo insight</b><p>{answer}</p><small>Rule-based demonstration response · Not an external AI model or live system connection</small></div>}
          </div>}
          {tab==="Document Intake" && <div className="demo-document">
            <div className="document-intro"><FileSearch size={24}/><div><h3>Document intake preview</h3><p>Select a sample file to demonstrate the review screen. This preview does not upload or run OCR.</p></div></div>
            <label className="demo-upload"><Upload size={22}/><b>{fileName||"Choose a local document"}</b><span>PDF, image or office file · selected in this browser only</span><input type="file" onChange={chooseFile}/></label>
            <div className="demo-document-fields"><label>Document type<select value={docType} onChange={e=>setDocType(e.target.value)}><option>Purchase Order</option><option>Supplier Invoice</option><option>Bill of Lading</option><option>Proof of Delivery</option><option>Vehicle Insurance</option><option>Rate Confirmation</option></select></label><label>Linked record reference<input value={docRef} onChange={e=>setDocRef(e.target.value)} placeholder="e.g. ORD-2026-1048"/></label></div>
            {fileName&&<div className="document-review"><AlertTriangle size={17}/><div><b>Manual review required</b><p>{docNote} Add the document type and linked reference, then confirm this as a review-only demo item.</p></div></div>}
            <button className="btn primary" disabled={!fileName||!docRef.trim()} onClick={()=>{setReviewed(true);setDocNote(`${docType} review prepared for ${docRef}. No OCR result is asserted.`);}}><CheckCircle2 size={15}/> {reviewed?"Review prepared":"Prepare review record"}</button>
            {reviewed&&<p className="demo-confirmation">{docNote}</p>}
          </div>}
          {tab==="Capability Map" && <div className="demo-capabilities">
            <div className="capability-summary"><Layers3 size={22}/><div><h3>Requirements coverage & delivery boundaries</h3><p>Coverage is classified honestly so a discussion prototype is not mistaken for a production commitment.</p></div></div>
            {capabilityGroups.map(group=><section className="capability-group" key={group.name}><h4><group.icon size={17}/>{group.name}</h4>{group.items.map(([name,status])=><div className="capability-row" key={name}><span>{name}</span><small>{status}</small></div>)}</section>)}
            <div className="capability-note"><Globe2 size={17}/><span>India–UAE tax, customs, data-residency and compliance rules require client validation and specialist review before production configuration.</span></div>
          </div>}
        </div>
        <footer className="client-demo-footer"><span><CheckCircle2 size={14}/> IAPFSAI · Interactive product demonstration</span><button onClick={close}>Close Demo Lab</button></footer>
      </section>
    </div>}
  </>;
}

const host = document.createElement("div");
host.id = "iapfsai-demo-guide";
document.body.appendChild(host);
createRoot(host).render(<DemoCenter />);
