import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Sparkles, ChevronLeft, ChevronRight, X, PlayCircle } from "lucide-react";
import "./premium-demo.css";

const steps = [
  {
    title: "Start at the executive dashboard",
    body: "Review the sample operating picture: order activity, shipment status, revenue overview and exceptions that need attention. Use the quick actions to jump into a business workflow.",
    hint: "Try: Dashboard → Create order"
  },
  {
    title: "Explore the operations control tower",
    body: "Open the Control Tower to inspect illustrative shipment lanes, dispatch exceptions, active loads and the shipment monitor. The map is a visual demo, not a live GPS feed.",
    hint: "Try: Control Tower → Active shipment monitor"
  },
  {
    title: "Work through the commercial lifecycle",
    body: "Visit Marketplace, create a sample enquiry, open that enquiry to create a quotation draft, then convert the quotation into an order draft. All transitions stay in this browser demo.",
    hint: "Try: Marketplace → Request a quote → Enquiries"
  },
  {
    title: "Inspect physical operations",
    body: "Review Shipments, Loads & Dispatch, Fleet, Drivers, Inventory and Warehouses. Open any sample row to inspect its record details and status actions.",
    hint: "Try: Shipments → open SHP-88291"
  },
  {
    title: "Preview finance, saved demo data and role-based navigation",
    body: "Inspect invoices and settlements. Switch roles to preview navigation, refresh the page to confirm sample records persist, or reset the sample data from the profile menu.",
    hint: "Try: Profile menu → Finance Manager"
  }
];

function DemoGuide() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  if (!open) return <button className="demo-guide-launcher" onClick={() => setOpen(true)}><Sparkles size={17}/> Guided product tour <PlayCircle size={15}/></button>;
  const current = steps[step];
  return <div className="demo-guide-overlay" role="dialog" aria-modal="true" aria-labelledby="demo-guide-title">
    <section className="demo-guide-card">
      <div className="demo-guide-top">
        <span className="demo-guide-kicker">IAPFSAI · PRODUCT WALKTHROUGH</span>
        <span className="demo-guide-step">STEP {step+1} / {steps.length}</span>
        <button className="icon-btn" aria-label="Close tour" onClick={() => setOpen(false)}><X size={18}/></button>
      </div>
      <h2 id="demo-guide-title">{current.title}</h2>
      <p>{current.body}</p>
      <p style={{marginTop:12,color:"#176d8c",fontWeight:700}}>{current.hint}</p>
      <div className="demo-guide-progress"><i style={{width:`${((step+1)/steps.length)*100}%`}}/></div>
      <div className="demo-guide-actions">
        <button className="demo-guide-dismiss" onClick={() => setOpen(false)}>Close tour</button>
        <div>
          <button className="btn secondary" disabled={step===0} onClick={() => setStep(v=>Math.max(0,v-1))}><ChevronLeft size={15}/> Back</button>
          {step<steps.length-1
            ? <button className="btn primary" onClick={() => setStep(v=>Math.min(steps.length-1,v+1))}>Next <ChevronRight size={15}/></button>
            : <button className="btn primary" onClick={() => {setOpen(false);setStep(0)}}>Finish tour <Sparkles size={15}/></button>}
        </div>
      </div>
    </section>
  </div>;
}

const host = document.createElement("div");
host.id = "iapfsai-demo-guide";
document.body.appendChild(host);
createRoot(host).render(<DemoGuide />);
