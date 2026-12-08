import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard, ShoppingBag, ClipboardList, Package, Warehouse, Truck,
  MapPinned, Users, Handshake, Wallet, ChartNoAxesCombined, ShieldCheck,
  Settings, Bell, Search, Plus, ChevronDown, ChevronRight, Menu, X,
  CircleHelp, Download, Filter, MoreHorizontal, ArrowUpRight, ArrowDownRight,
  Clock3, CheckCircle2, AlertTriangle, Boxes, Building2, FileText, UserRound,
  MapPin, CalendarDays, Fuel, PackageCheck, Eye, Pencil, Trash2, LogOut,
  Sparkles, Activity, Globe2, CircleDollarSign, ClipboardCheck, Route,
  RefreshCw, SlidersHorizontal, ExternalLink, Check, Send, CreditCard,
  FileSpreadsheet, TruckIcon, BadgeCheck, Zap, PanelLeftClose, PanelLeftOpen
} from "lucide-react";
import "./styles.css";
import "./premium-demo.css";
import "./industrial-edition.css";
import "./industrial-components.css";
import "./DemoGuide.jsx";

const initialData = {
  Orders: [
    {id:"ORD-2026-1048", customer:"Apex Industrial Supplies", type:"Chemical Supply", origin:"Mundra, IN", destination:"Bengaluru, IN", amount:"₹8,45,000", status:"In Transit", date:"08 Dec 2026", owner:"Rahul Mehta"},
    {id:"ORD-2026-1047", customer:"IAPFSAI Technologies", type:"Bulk Freight", origin:"Jebel Ali, UAE", destination:"Abu Dhabi, UAE", amount:"AED 42,500", status:"Confirmed", date:"08 Dec 2026", owner:"Sara Khan"},
    {id:"ORD-2026-1046", customer:"BuildCore Projects", type:"Heavy Equipment", origin:"Pune, IN", destination:"Hyderabad, IN", amount:"₹3,20,000", status:"Pending Approval", date:"07 Dec 2026", owner:"Arjun Rao"},
    {id:"ORD-2026-1045", customer:"NorthStar Chemicals", type:"Chemical Supply", origin:"Dahej, IN", destination:"Chennai, IN", amount:"₹12,80,000", status:"Delivered", date:"06 Dec 2026", owner:"Rahul Mehta"},
    {id:"ORD-2026-1044", customer:"Gulf Materials LLC", type:"Warehouse + Freight", origin:"Dubai, UAE", destination:"Sharjah, UAE", amount:"AED 18,750", status:"Processing", date:"05 Dec 2026", owner:"Sara Khan"}
  ],
  Shipments: [
    {id:"SHP-88291", customer:"Apex Industrial Supplies", route:"Mundra → Bengaluru", vehicle:"KA-51-MH-4821", carrier:"BlueRoute Logistics", eta:"Today, 16:30", status:"In Transit", progress:72},
    {id:"SHP-88290", customer:"IAPFSAI Technologies", route:"Jebel Ali → Abu Dhabi", vehicle:"DXB-TR-2198", carrier:"DesertLine Transport", eta:"Today, 14:15", status:"On Schedule", progress:84},
    {id:"SHP-88289", customer:"BuildCore Projects", route:"Pune → Hyderabad", vehicle:"MH-12-AX-0912", carrier:"Prime Haulage", eta:"Tomorrow, 09:00", status:"Delayed", progress:46},
    {id:"SHP-88288", customer:"NorthStar Chemicals", route:"Dahej → Chennai", vehicle:"GJ-05-RS-2281", carrier:"WestLink Cargo", eta:"Delivered", status:"Delivered", progress:100}
  ],
  Loads: [
    {id:"LD-2608", route:"Mundra → Bengaluru", cargo:"Industrial chemicals · 18 MT", carrier:"BlueRoute Logistics", vehicle:"KA-51-MH-4821", status:"Dispatched", date:"08 Dec 2026"},
    {id:"LD-2607", route:"Pune → Hyderabad", cargo:"Heavy equipment · 2 units", carrier:"Prime Haulage", vehicle:"MH-12-AX-0912", status:"Awaiting Carrier", date:"08 Dec 2026"},
    {id:"LD-2606", route:"Jebel Ali → Abu Dhabi", cargo:"Palletized goods · 12 pallets", carrier:"DesertLine Transport", vehicle:"DXB-TR-2198", status:"In Transit", date:"07 Dec 2026"}
  ],
  Inventory: [
    {id:"SKU-CH-104", name:"Industrial Solvent A", category:"Chemicals", warehouse:"Mundra WH-01", stock:"1,240 L", reorder:"500 L", status:"Healthy"},
    {id:"SKU-CH-208", name:"Polymer Resin B", category:"Raw Materials", warehouse:"Dahej WH-02", stock:"320 MT", reorder:"400 MT", status:"Low Stock"},
    {id:"SKU-HE-021", name:"Hydraulic Assembly", category:"Heavy Equipment", warehouse:"Bengaluru WH-01", stock:"42 Units", reorder:"15 Units", status:"Healthy"},
    {id:"SKU-PK-550", name:"Industrial Packaging", category:"Packaging", warehouse:"Dubai WH-03", stock:"85 Packs", reorder:"100 Packs", status:"Reorder"}
  ],
  Warehouses: [
    {id:"WH-IN-001", name:"Mundra Distribution Hub", location:"Mundra, Gujarat, India", capacity:"78%", manager:"Vikram Patel", status:"Operational"},
    {id:"WH-IN-002", name:"Dahej Industrial Store", location:"Dahej, Gujarat, India", capacity:"64%", manager:"Neha Shah", status:"Operational"},
    {id:"WH-IN-003", name:"Bengaluru Central WH", location:"Bengaluru, Karnataka, India", capacity:"91%", manager:"Kiran Rao", status:"Near Capacity"},
    {id:"WH-UAE-01", name:"Dubai Logistics Centre", location:"Jebel Ali, Dubai, UAE", capacity:"52%", manager:"Omar Hassan", status:"Operational"}
  ],
  Fleet: [
    {id:"KA-51-MH-4821", name:"Volvo FH 460 · 32T", driver:"Ramesh Kumar", carrier:"BlueRoute Logistics", location:"NH-48, Karnataka", status:"On Trip"},
    {id:"MH-12-AX-0912", name:"Tata Signa · 25T", driver:"Imran Shaikh", carrier:"Prime Haulage", location:"Solapur, Maharashtra", status:"Available"},
    {id:"DXB-TR-2198", name:"Mercedes Actros · 18T", driver:"Ahmed Nasser", carrier:"DesertLine Transport", location:"E11, Abu Dhabi", status:"On Trip"},
    {id:"GJ-05-RS-2281", name:"Ashok Leyland · 20T", driver:"Suresh Parmar", carrier:"WestLink Cargo", location:"Chennai, Tamil Nadu", status:"Maintenance"}
  ],
  Customers: [
    {id:"CUS-001", name:"Apex Industrial Supplies", contact:"procurement@apex.example", country:"India", orders:"28", status:"Active"},
    {id:"CUS-002", name:"IAPFSAI Technologies", contact:"ops@iapfsai.example", country:"UAE", orders:"16", status:"Active"},
    {id:"CUS-003", name:"BuildCore Projects", contact:"sourcing@buildcore.example", country:"India", orders:"9", status:"Active"},
    {id:"CUS-004", name:"Gulf Materials LLC", contact:"supply@gulfmaterials.example", country:"UAE", orders:"12", status:"Review"}
  ],
  Suppliers: [
    {id:"SUP-001", name:"NorthStar Chemicals", category:"Chemical Supplier", country:"India", rating:"4.8 / 5", status:"Approved"},
    {id:"SUP-002", name:"WestLink Cargo", category:"Transport Partner", country:"India", rating:"4.6 / 5", status:"Approved"},
    {id:"SUP-003", name:"DesertLine Transport", category:"Transport Partner", country:"UAE", rating:"4.7 / 5", status:"Approved"},
    {id:"SUP-004", name:"Gulf Industrial Trading", category:"Industrial Supplier", country:"UAE", rating:"—", status:"Under Review"}
  ],
  Procurement: [
    {id:"PO-6108", supplier:"NorthStar Chemicals", item:"Industrial Solvent A · 8,000 L", value:"₹4,80,000", date:"08 Dec 2026", status:"Pending Approval"},
    {id:"PO-6107", supplier:"Gulf Industrial Trading", item:"Industrial Packaging · 400 packs", value:"AED 12,400", date:"07 Dec 2026", status:"Sent to Supplier"},
    {id:"PO-6106", supplier:"WestLink Cargo", item:"Freight service · 6 trips", value:"₹2,10,000", date:"06 Dec 2026", status:"Received"}
  ],
  Invoices: [
    {id:"INV-26091", party:"Apex Industrial Supplies", type:"Receivable", amount:"₹8,45,000", due:"15 Dec 2026", status:"Partially Paid"},
    {id:"INV-26090", party:"BlueRoute Logistics", type:"Payable", amount:"₹1,24,000", due:"12 Dec 2026", status:"Pending"},
    {id:"INV-26089", party:"IAPFSAI Technologies", type:"Receivable", amount:"AED 42,500", due:"18 Dec 2026", status:"Paid"},
    {id:"INV-26088", party:"NorthStar Chemicals", type:"Payable", amount:"₹4,80,000", due:"10 Dec 2026", status:"Overdue"}
  ],
  Quotations: [
    {id:"QT-4308", customer:"BuildCore Projects", service:"Heavy equipment movement", value:"₹3,20,000", valid:"12 Dec 2026", status:"Awaiting Response"},
    {id:"QT-4307", customer:"Gulf Materials LLC", service:"Warehouse + local freight", value:"AED 18,750", valid:"14 Dec 2026", status:"Sent"},
    {id:"QT-4306", customer:"Apex Industrial Supplies", service:"Chemical freight", value:"₹1,85,000", valid:"11 Dec 2026", status:"Accepted"}
  ],
  Drivers: [
    {id:"DRV-101", name:"Ramesh Kumar", phone:"+91 98XXXXXX21", vehicle:"KA-51-MH-4821", trips:"12", status:"On Trip"},
    {id:"DRV-102", name:"Imran Shaikh", phone:"+91 97XXXXXX12", vehicle:"MH-12-AX-0912", trips:"8", status:"Available"},
    {id:"DRV-103", name:"Ahmed Nasser", phone:"+971 5X XXX 7712", vehicle:"DXB-TR-2198", trips:"19", status:"On Trip"}
  ],
  Enquiries: [
    {id:"ENQ-921", customer:"BuildCore Projects", requirement:"2 heavy equipment units · Pune to Hyderabad", received:"Today, 09:42", status:"New"},
    {id:"ENQ-920", customer:"Apex Industrial Supplies", requirement:"18 MT chemical freight · Mundra to Bengaluru", received:"Yesterday", status:"Quoted"},
    {id:"ENQ-919", customer:"Gulf Materials LLC", requirement:"Warehouse storage · 3 months", received:"06 Dec 2026", status:"In Review"}
  ],
  Documents: [
    {id:"DOC-8001", name:"Apex_PO_1048.pdf", linked:"ORD-2026-1048", type:"Purchase Order", updated:"08 Dec 2026", status:"Verified"},
    {id:"DOC-8002", name:"KA51_Insurance.pdf", linked:"KA-51-MH-4821", type:"Vehicle Insurance", updated:"07 Dec 2026", status:"Expiring Soon"},
    {id:"DOC-8003", name:"NorthStar_Invoice.pdf", linked:"INV-26088", type:"Supplier Invoice", updated:"06 Dec 2026", status:"Pending Review"}
  ]
};

const menu = [
  {section:"OVERVIEW", items:[["Dashboard",LayoutDashboard],["Control Tower",Activity],["Analytics & Reports",ChartNoAxesCombined]]},
  {section:"COMMERCE", items:[["Marketplace",ShoppingBag],["Enquiries",Send],["Quotations",FileText],["Orders",ClipboardList],["Customers",Users],["Suppliers",Handshake],["Procurement",ClipboardCheck]]},
  {section:"OPERATIONS", items:[["Shipments",MapPinned],["Loads & Dispatch",Truck],["Fleet",TruckIcon],["Drivers",UserRound],["Inventory",Boxes],["Warehouses",Warehouse],["Documents",FileText]]},
  {section:"FINANCE", items:[["Invoices & Payments",Wallet],["Settlements",CreditCard]]},
  {section:"ADMINISTRATION", items:[["Users & Roles",ShieldCheck],["Settings",Settings]]}
];

const descriptions = {
  "Control Tower":"Operational overview of shipments, dispatches, exceptions and pending actions.",
  "Analytics & Reports":"Commercial, operational, inventory and financial performance insights.",
  "Marketplace":"Browse and manage services, product listings and business opportunities.",
  "Enquiries":"Capture customer requirements and convert them into quotations and bookings.",
  "Quotations":"Prepare, revise, approve and track commercial offers.",
  "Orders":"Manage confirmed customer orders from acceptance through fulfilment.",
  "Customers":"Manage customer organizations, contacts and account activity.",
  "Suppliers":"Manage supplier and logistics partner onboarding, compliance and performance.",
  "Procurement":"Manage purchase requests, supplier quotations and purchase orders.",
  "Shipments":"Track shipment journeys, milestones, ETA and delivery exceptions.",
  "Loads & Dispatch":"Plan loads, assign carriers and dispatch transport jobs.",
  "Fleet":"Manage vehicles, availability, maintenance and utilization.",
  "Drivers":"Manage driver profiles, assignments and trip activity.",
  "Inventory":"Monitor stock levels, reservations, replenishment and stock movement.",
  "Warehouses":"Manage warehouse locations, capacity and operating status.",
  "Documents":"Track operational documents, verification and expiry status.",
  "Invoices & Payments":"Manage receivables, payables, invoice status and collections.",
  "Settlements":"Review carrier and driver settlements and payment batches.",
  "Users & Roles":"Manage application users, role assignments and access policies.",
  "Settings":"Configure demo organization, regional preferences and notifications."
};

const columns = {
  Orders:["Order ID","Customer","Type","Origin","Destination","Amount","Status","Date"],
  Shipments:["Shipment ID","Customer","Route","Vehicle","Carrier","ETA","Status"],
  Loads:["Load ID","Route","Cargo","Carrier","Vehicle","Status","Date"],
  Inventory:["SKU","Item","Category","Warehouse","Stock","Reorder Level","Status"],
  Warehouses:["Warehouse ID","Name","Location","Capacity","Manager","Status"],
  Fleet:["Vehicle No.","Vehicle","Driver","Carrier","Last Location","Status"],
  Customers:["Customer ID","Customer","Contact","Country","Orders","Status"],
  Suppliers:["Supplier ID","Supplier","Category","Country","Rating","Status"],
  Procurement:["PO Number","Supplier","Items / Services","Value","Created","Status"],
  Invoices:["Invoice ID","Party","Type","Amount","Due Date","Status"],
  Quotations:["Quote ID","Customer","Service","Value","Valid Until","Status"],
  Drivers:["Driver ID","Driver","Phone","Assigned Vehicle","Trips","Status"],
  Enquiries:["Enquiry ID","Customer","Requirement","Received","Status"],
  Documents:["Document ID","File Name","Linked Record","Type","Updated","Status"]
};

function statusClass(status="") {
  const s=status.toLowerCase();
  if (["delivered","paid","approved","verified","active","healthy","operational","accepted","received"].some(x=>s.includes(x))) return "success";
  if (["pending","review","awaiting","low","reorder","expiring","processing","quoted","sent"].some(x=>s.includes(x))) return "warning";
  if (["delay","overdue","maintenance","blocked","rejected","failed"].some(x=>s.includes(x))) return "danger";
  return "info";
}
function getVal(row, key) {
  const map = {
    "Order ID":"id","Shipment ID":"id","Load ID":"id","SKU":"id","Warehouse ID":"id","Vehicle No.":"id",
    "Customer ID":"id","Supplier ID":"id","PO Number":"id","Invoice ID":"id","Quote ID":"id","Driver ID":"id",
    "Enquiry ID":"id","Document ID":"id","Customer":"customer","Type":"type","Origin":"origin","Destination":"destination",
    "Amount":"amount","Status":"status","Date":"date","Route":"route","Vehicle":"vehicle","Carrier":"carrier","ETA":"eta",
    "Cargo":"cargo","Item":"name","Category":"category","Warehouse":"warehouse","Stock":"stock","Reorder Level":"reorder",
    "Name":"name","Location":"location","Capacity":"capacity","Manager":"manager","Contact":"contact","Country":"country",
    "Orders":"orders","Supplier":"supplier","Rating":"rating","Items / Services":"item","Value":"value","Created":"date",
    "Party":"party","Type":"type","Due Date":"due","Service":"service","Valid Until":"valid","Driver":"name",
    "Phone":"phone","Assigned Vehicle":"vehicle","Trips":"trips","Requirement":"requirement","Received":"received",
    "File Name":"name","Linked Record":"linked","Updated":"updated"
  };
  return row[map[key] || key] ?? "—";
}

function App(){
  const [active,setActive]=useState("Dashboard");
  const [sidebarOpen,setSidebarOpen]=useState(true);
  const [mobileNav,setMobileNav]=useState(false);
  const [role,setRole]=useState("Group Admin");
  const [data,setData]=useState(initialData);
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("All");
  const [modal,setModal]=useState(null);
  const [selected,setSelected]=useState(null);
  const [toast,setToast]=useState("");
  const [notifications,setNotifications]=useState(true);
  const [showNotifications,setShowNotifications]=useState(false);
  const [showProfile,setShowProfile]=useState(false);
  const [globalSearch,setGlobalSearch]=useState("");
  const [country,setCountry]=useState("All Countries");

  const notify=(msg)=>{setToast(msg);setTimeout(()=>setToast(""),2600)};
  const dataKey=active==="Loads & Dispatch"?"Loads":active==="Invoices & Payments"?"Invoices":active;
  const records=data[dataKey] || [];
  const filtered=useMemo(()=>records.filter(r=>{
    const text=Object.values(r).join(" ").toLowerCase();
    const matches=text.includes(query.toLowerCase());
    const matchesStatus=filter==="All" || (r.status||"").toLowerCase()===filter.toLowerCase();
    const matchesCountry=country==="All Countries" || Object.values(r).join(" ").toLowerCase().includes(country==="India"?"india":country.toLowerCase());
    return matches && matchesStatus && matchesCountry;
  }),[records,query,filter,country,active]);

  const addRecord=(form)=>{
    const idPrefix=active==="Orders"?"ORD-2026-":active==="Shipments"?"SHP-":active==="Loads"?"LD-":active==="Enquiries"?"ENQ-":active==="Quotations"?"QT-":active==="Procurement"?"PO-":active==="Invoices & Payments"?"INV-": "NEW-";
    const id=idPrefix+String(Math.floor(1000+Math.random()*8999));
    const row={id,...form};
    const key=active==="Invoices & Payments"?"Invoices":active==="Loads & Dispatch"?"Loads":active;
    setData(prev=>({...prev,[key]:[row,...(prev[key]||[])]}));
    setModal(null);notify(`${active} record created successfully`);
  };
  const updateStatus=(record,newStatus)=>{
    const key=active==="Invoices & Payments"?"Invoices":active==="Loads & Dispatch"?"Loads":active;
    setData(prev=>({...prev,[key]:(prev[key]||[]).map(r=>r.id===record.id?{...r,status:newStatus}:r)}));
    setSelected({...record,status:newStatus});notify(`Status updated to ${newStatus}`);
  };

  const currentRole = role==="Driver" ? ["Dashboard","Shipments","Documents","Settings"] :
    role==="Customer" ? ["Dashboard","Marketplace","Enquiries","Quotations","Orders","Shipments","Invoices & Payments","Documents","Settings"] :
    role==="Warehouse Manager" ? ["Dashboard","Inventory","Warehouses","Orders","Documents","Settings"] :
    role==="Dispatcher" ? ["Dashboard","Control Tower","Shipments","Loads & Dispatch","Fleet","Drivers","Documents","Settings"] :
    role==="Finance Manager" ? ["Dashboard","Invoices & Payments","Settlements","Analytics & Reports","Documents","Settings"] :
    menu.flatMap(s=>s.items.map(i=>i[0]));
  const visibleMenu=menu.map(section=>({...section,items:section.items.filter(i=>currentRole.includes(i[0]))})).filter(s=>s.items.length);

  const openPage=(p)=>{setActive(p);setQuery("");setFilter("All");setMobileNav(false);setSelected(null);};

  return <div className="app-shell">
    {mobileNav && <div className="mobile-scrim" onClick={()=>setMobileNav(false)} />}
    <aside className={`sidebar ${sidebarOpen?"":"collapsed"} ${mobileNav?"mobile-open":""}`}>
      <div className="brand-row">
        <div className="brand-mark"><img src="/iapfsai-logo.svg" alt="IAPFSAI Technologies" /></div>
        {sidebarOpen && <div className="brand-copy"><b>IAPFSAI</b><span>LOGISTICS CLOUD</span></div>}
        <button className="icon-btn collapse-btn" onClick={()=>setSidebarOpen(!sidebarOpen)} title="Toggle sidebar">{sidebarOpen?<PanelLeftClose size={17}/>:<PanelLeftOpen size={17}/>}</button>
      </div>
      <div className="workspace-switch"><div className="workspace-icon"><Building2 size={17}/></div>{sidebarOpen&&<><div className="workspace-text"><b>IAPFSAI Technologies</b><span>Enterprise Workspace</span></div><ChevronDown size={15}/></>}</div>
      <nav className="nav-list">
        {visibleMenu.map(group=><div className="nav-group" key={group.section}>
          {sidebarOpen&&<div className="nav-label">{group.section}</div>}
          {group.items.map(([name,Icon])=><button key={name} className={`nav-item ${active===name?"active":""}`} onClick={()=>openPage(name)} title={name}>
            <Icon size={18}/>{sidebarOpen&&<span>{name}</span>}
            {sidebarOpen&&name==="Control Tower"&&<i className="nav-pulse"/>}
          </button>)}
        </div>)}
      </nav>
      {sidebarOpen&&<div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need assistance?</b><p>Explore the demo workspace and test the workflows.</p><button onClick={()=>notify("Demo guide: use the sidebar, create records and open any row for details.")}>Open demo guide <ArrowUpRight size={13}/></button></div><div className="sidebar-foot">IAPFSAI Technologies · Demo v1.0</div></div>}
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="top-left">
          <button className="icon-btn mobile-menu-btn" onClick={()=>setMobileNav(true)}><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={13}/> <b>{active}</b></div>
        </div>
        <div className="top-actions">
          <div className="global-search"><Search size={15}/><input value={globalSearch} onChange={e=>setGlobalSearch(e.target.value)} placeholder="Search anything..." onKeyDown={e=>e.key==="Enter"&&notify(`Search requested: ${globalSearch}`)}/><kbd>⌘ K</kbd></div>
          <select className="country-select" value={country} onChange={e=>setCountry(e.target.value)}><option>All Countries</option><option>India</option><option>UAE</option></select>
          <div className="relative"><button className="icon-btn notification-btn" onClick={()=>setShowNotifications(!showNotifications)}><Bell size={18}/><i/></button>
            {showNotifications&&<div className="popover notifications"><b>Notifications</b><div className="notification-item"><span className="dot red"/>Shipment SHP-88289 is delayed</div><div className="notification-item"><span className="dot amber"/>Invoice INV-26088 is overdue</div><div className="notification-item"><span className="dot blue"/>New enquiry ENQ-921 received</div><button className="text-action" onClick={()=>{setShowNotifications(false);notify("All notifications marked as read")}}>Mark all as read</button></div>}
          </div>
          <div className="relative"><button className="profile-btn" onClick={()=>setShowProfile(!showProfile)}><div className="avatar">CR</div><div className="profile-meta"><b>IAPFSAI Admin</b><span>{role}</span></div><ChevronDown size={14}/></button>
            {showProfile&&<div className="popover profile-pop"><b>Demo user</b><label>Switch role to preview access</label><select value={role} onChange={e=>{setRole(e.target.value);setShowProfile(false);openPage("Dashboard")}}><option>Group Admin</option><option>Operations Manager</option><option>Dispatcher</option><option>Warehouse Manager</option><option>Finance Manager</option><option>Customer</option><option>Driver</option></select><button className="text-action" onClick={()=>notify("This is a demo workspace. No real account session.")}><LogOut size={14}/> Demo session</button></div>}
          </div>
        </div>
      </header>

      <div className="page-content">
        {active==="Dashboard" ? <Dashboard data={data} onNavigate={openPage} notify={notify}/> :
         active==="Control Tower" ? <ControlTower data={data} onNavigate={openPage} notify={notify}/> :
         active==="Analytics & Reports" ? <Analytics data={data}/> :
         active==="Marketplace" ? <Marketplace notify={notify} onNavigate={openPage}/> :
         active==="Settlements" ? <Settlements notify={notify}/> :
         active==="Users & Roles" ? <UsersRoles role={role} setRole={setRole} notify={notify}/> :
         active==="Settings" ? <SettingsPage country={country} setCountry={setCountry} notify={notify}/> :
         <DataPage title={active} rows={filtered} allRows={records} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter}
          onAdd={()=>setModal({type:"add"})} onSelect={setSelected} notify={notify} onNavigate={openPage}/>}
      </div>
    </main>

    {selected&&<DetailDrawer record={selected} title={active} onClose={()=>setSelected(null)} onStatus={s=>updateStatus(selected,s)} notify={notify}/>}
    {modal&&<RecordModal title={active} onClose={()=>setModal(null)} onSave={addRecord}/>}
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    <div className="demo-watermark">DEMO ENVIRONMENT · SAMPLE DATA</div>
  </div>
}

function PageHeading({eyebrow,title,description,actions}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow||"IAPFSAI / ENTERPRISE"}</div><h1>{title}</h1><p>{description}</p></div><div className="heading-actions">{actions}</div></div>
}
function Metric({label,value,change,icon:Icon,tone="blue",foot}) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={change?.startsWith("-")?"negative":"positive"}>{change}</span><span>{foot}</span></div></div>
}
function Dashboard({data,onNavigate,notify}) {
  const shipmentCount=data.Shipments.length;
  const delayed=data.Shipments.filter(s=>s.status==="Delayed").length;
  const orderCount=data.Orders.length;
  const lanes=[
    {code:"IN-WEST / IN-SOUTH",name:"Mundra → Bengaluru",volume:"18 MT",state:"IN TRANSIT",progress:72,accent:"blue",eta:"16:30 IST"},
    {code:"UAE / DOMESTIC",name:"Jebel Ali → Abu Dhabi",volume:"12 pallets",state:"ON SCHEDULE",progress:84,accent:"cyan",eta:"14:15 GST"},
    {code:"IN-WEST / IN-CENTRAL",name:"Pune → Hyderabad",volume:"2 units",state:"DELAYED",progress:46,accent:"orange",eta:"Tomorrow · 09:00"}
  ];
  return <div className="industrial-dashboard">
    <div className="idash-masthead">
      <div className="idash-title">
        <div className="idash-kicker"><span/> IAPFSAI TECHNOLOGIES <i/> NETWORK INTELLIGENCE <i/> 08 DEC 2026</div>
        <h1>Supply chain,<br/><em>in motion.</em></h1>
        <p>One operating picture across commerce, freight, inventory and financial performance.</p>
      </div>
      <div className="idash-actions">
        <button className="idash-quiet" onClick={()=>notify("Management report prepared in demo mode")}><Download size={15}/> Export brief</button>
        <button className="idash-primary" onClick={()=>onNavigate("Orders")}><Plus size={16}/> New order</button>
      </div>
      <div className="idash-index"><b>01</b><span>EXECUTIVE<br/>OVERVIEW</span></div>
    </div>

    <section className="idash-command">
      <div className="idash-command-label"><span className="idash-live-dot"/> NETWORK PULSE <span className="idash-command-rule"/></div>
      <div className="idash-command-main">
        <div><small>OPERATING FOOTPRINT</small><b>India <i/> UAE</b></div>
        <div><small>ACTIVE SHIPMENTS</small><b>{shipmentCount+82}<span> / 86 planned</span></b></div>
        <div><small>OPEN EXCEPTIONS</small><b className="idash-alert-value">{delayed+3}<span> require attention</span></b></div>
        <button onClick={()=>onNavigate("Control Tower")}>ENTER CONTROL TOWER <ArrowUpRight size={15}/></button>
      </div>
    </section>

    <section className="idash-metrics" aria-label="Executive performance indicators">
      <article className="idash-metric idash-metric-featured"><div className="idash-metric-head"><span>01 / COMMERCIAL</span><ClipboardList size={17}/></div><small>TOTAL ORDERS</small><strong>1,284</strong><div className="idash-metric-foot"><b>+12.8%</b><span>month on month</span></div><div className="idash-sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
      <article className="idash-metric"><div className="idash-metric-head"><span>02 / LOGISTICS</span><Truck size={17}/></div><small>ACTIVE SHIPMENTS</small><strong>86</strong><div className="idash-metric-foot"><b>+8.2%</b><span>week on week</span></div><div className="idash-mini-track"><i style={{width:"72%"}}/></div></article>
      <article className="idash-metric"><div className="idash-metric-head"><span>03 / INVENTORY</span><Boxes size={17}/></div><small>INVENTORY VALUE</small><strong>₹4.82<sup>Cr</sup></strong><div className="idash-metric-foot"><b>+4.6%</b><span>across 4 locations</span></div><div className="idash-mini-track green"><i style={{width:"64%"}}/></div></article>
      <article className="idash-metric"><div className="idash-metric-head"><span>04 / FINANCE</span><CircleDollarSign size={17}/></div><small>REVENUE · MTD</small><strong>₹2.46<sup>Cr</sup></strong><div className="idash-metric-foot"><b>+18.4%</b><span>month to date</span></div><div className="idash-mini-track orange"><i style={{width:"81%"}}/></div></article>
    </section>

    <section className="idash-analysis">
      <article className="idash-panel idash-revenue">
        <div className="idash-panel-head"><div><span>PERFORMANCE / 2026</span><h2>Commercial throughput</h2><p>Revenue and order volume across the operating network</p></div><button onClick={()=>onNavigate("Analytics & Reports")}>FULL ANALYSIS <ArrowUpRight size={14}/></button></div>
        <div className="idash-chart-legend"><span><i className="legend-revenue"/> REVENUE</span><span><i className="legend-orders"/> ORDER VOLUME</span><small>ILLUSTRATIVE MONTHLY INDEX</small></div>
        <div className="idash-chart">
          <div className="idash-ylabels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
          <div className="idash-chart-plot">
            <div className="idash-gridline"/><div className="idash-gridline"/><div className="idash-gridline"/><div className="idash-gridline"/>
            {[["JUN",44,28],["JUL",57,37],["AUG",48,32],["SEP",68,45],["OCT",61,40],["NOV",83,58],["DEC",92,65]].map(([m,a,b])=><div className="idash-bar-group" key={m}><div className="idash-bars"><i style={{height:a+"%"}}/><i style={{height:b+"%"}}/></div><span>{m}</span></div>)}
          </div>
        </div>
        <div className="idash-revenue-foot"><div><small>REVENUE THIS MONTH</small><b>₹2,46,80,500</b></div><div><small>ORDER VOLUME</small><b>1,284</b></div><div><small>AVERAGE ORDER</small><b>₹19,221</b></div></div>
      </article>
      <article className="idash-panel idash-shipment-health">
        <div className="idash-panel-head"><div><span>NETWORK / LIVE SAMPLE</span><h2>Shipment health</h2><p>Current distribution by milestone</p></div><button className="idash-icon-link" onClick={()=>onNavigate("Shipments")}><ArrowUpRight size={16}/></button></div>
        <div className="idash-health-total"><strong>86</strong><span>SHIPMENTS<br/>IN NETWORK</span></div>
        <div className="idash-health-bars">
          {[["Delivered",32,"#62a88b"],["In transit",38,"#2879cf"],["Pending",12,"#e2aa51"],["Delayed",4,"#e4774e"]].map(([n,v,c])=><div className="idash-health-row" key={n}><span><i style={{background:c}}/>{n}</span><b>{v}</b><div><i style={{width:(v/86*100)+"%",background:c}}/></div></div>)}
        </div>
        <button className="idash-text-link" onClick={()=>onNavigate("Control Tower")}>VIEW NETWORK STATUS <ArrowUpRight size={14}/></button>
      </article>
    </section>

    <section className="idash-operations">
      <article className="idash-panel idash-lanes">
        <div className="idash-panel-head"><div><span>TRANSPORT / MOVEMENT REGISTER</span><h2>Priority shipment lanes</h2><p>Selected movements requiring operational visibility</p></div><button onClick={()=>onNavigate("Shipments")}>ALL SHIPMENTS <ArrowUpRight size={14}/></button></div>
        <div className="idash-lane-list">{lanes.map((lane,i)=><div className="idash-lane" key={lane.name}><div className="idash-lane-index">0{i+1}</div><div className="idash-lane-route"><small>{lane.code}</small><b>{lane.name}</b><span>{lane.volume} <i/> ROAD FREIGHT</span></div><div className="idash-lane-progress"><div><span>{lane.state}</span><b>{lane.progress}%</b></div><i><span className={lane.accent} style={{width:lane.progress+"%"}}/></i></div><div className="idash-lane-eta"><small>EST. ARRIVAL</small><b>{lane.eta}</b></div><button className="idash-row-open" onClick={()=>onNavigate("Shipments")}><ArrowUpRight size={15}/></button></div>)}</div>
      </article>
      <article className="idash-panel idash-attention">
        <div className="idash-panel-head"><div><span>EXCEPTIONS / ACTION QUEUE</span><h2>Needs attention</h2><p>Priority actions across operations</p></div><b className="idash-open-count">04 OPEN</b></div>
        <div className="idash-alert-list">
          <button onClick={()=>onNavigate("Shipments")}><i className="alert-orange"><AlertTriangle size={15}/></i><span><b>Shipment delayed</b><small>SHP-88289 · Pune → Hyderabad</small></span><ArrowUpRight size={14}/></button>
          <button onClick={()=>onNavigate("Orders")}><i className="alert-amber"><Clock3 size={15}/></i><span><b>Approval required</b><small>ORD-2026-1046 · ₹3.20L</small></span><ArrowUpRight size={14}/></button>
          <button onClick={()=>onNavigate("Invoices & Payments")}><i className="alert-blue"><Wallet size={15}/></i><span><b>Invoice overdue</b><small>INV-26088 · NorthStar Chemicals</small></span><ArrowUpRight size={14}/></button>
          <button onClick={()=>onNavigate("Inventory")}><i className="alert-green"><Boxes size={15}/></i><span><b>Stock below threshold</b><small>Polymer Resin B · Dahej WH-02</small></span><ArrowUpRight size={14}/></button>
        </div>
      </article>
    </section>
    <div className="idash-footerline"><span>IAPFSAI / LOGISTICS CLOUD</span><span>EXECUTIVE DATA VIEW <i/> FICTIONAL DEMO DATA</span><span>INDIA · UAE</span></div>
  </div>
}
function Status({status}){return <span className={`status ${statusClass(status)}`}><i/>{status}</span>}
function ControlTower({data,onNavigate,notify}) {
  return <div><PageHeading title="Operations Control Tower" eyebrow="OPERATIONS MONITOR / CONTROL TOWER" description="A consolidated view of shipments, dispatches, fleet activity and operational exceptions." actions={<button className="btn primary" onClick={()=>notify("Control tower refreshed") }><RefreshCw size={15}/> Refresh data</button>}/>
    <div className="metrics-grid four"><Metric label="Active Loads" value="42" change="+6 today" foot="dispatches" icon={Truck}/><Metric label="Vehicles on Road" value="31" change="72% utilization" foot="active fleet" icon={TruckIcon} tone="purple"/><Metric label="On-time Delivery" value="94.2%" change="+2.4%" foot="this month" icon={CheckCircle2} tone="green"/><Metric label="Open Exceptions" value="07" change="3 high priority" foot="needs review" icon={AlertTriangle} tone="gold"/></div>
    <div className="dashboard-grid"><section className="panel map-panel"><div className="panel-head"><div><h3>Network visibility</h3><p>Illustrative India–UAE shipment lanes · sample data</p></div><span className="live-label"><i/> SAMPLE VIEW</span></div><div className="map-art"><div className="map-grid"/><div className="map-land land-a"/><div className="map-land land-b"/><svg viewBox="0 0 700 300" preserveAspectRatio="none"><path d="M95 195 Q250 50 420 165 T620 85" fill="none" stroke="#2e9cc0" strokeWidth="2.5" strokeDasharray="7 7"/><path d="M190 80 Q330 250 560 205" fill="none" stroke="#d5a33e" strokeWidth="2.5" strokeDasharray="7 7"/></svg><div className="map-pin pin-a"><MapPin/><span>Mundra</span></div><div className="map-pin pin-b"><MapPin/><span>Bengaluru</span></div><div className="map-pin pin-c"><MapPin/><span>Dubai</span></div><div className="map-pin pin-d"><MapPin/><span>Abu Dhabi</span></div><div className="map-caption">ILLUSTRATIVE ROUTE MAP · NOT LIVE GPS</div></div><div className="map-stats"><span><i className="d-blue"/> India network <b>64 shipments</b></span><span><i className="d-amber"/> UAE network <b>22 shipments</b></span></div></section>
      <section className="panel"><div className="panel-head"><div><h3>Priority exceptions</h3><p>Action required</p></div></div><div className="attention-list"><div className="attention-item"><div className="attention-icon red"><AlertTriangle size={16}/></div><div><b>Delivery delay</b><span>SHP-88289 · ETA +4h</span></div><button onClick={()=>onNavigate("Shipments")}>Open</button></div><div className="attention-item"><div className="attention-icon amber"><Clock3 size={16}/></div><div><b>Carrier not assigned</b><span>LD-2607 · Pune → Hyderabad</span></div><button onClick={()=>onNavigate("Loads & Dispatch")}>Open</button></div><div className="attention-item"><div className="attention-icon blue"><FileText size={16}/></div><div><b>Document expiring</b><span>KA-51-MH-4821 · Insurance</span></div><button onClick={()=>onNavigate("Documents")}>Open</button></div></div></section></div>
    <section className="panel table-panel"><div className="panel-head"><div><h3>Active shipment monitor</h3><p>Sample shipment milestones</p></div><button className="text-action" onClick={()=>onNavigate("Shipments")}>All shipments <ArrowUpRight size={14}/></button></div><div className="shipment-monitor">{data.Shipments.map(s=><div className="shipment-line" key={s.id}><div><b>{s.id}</b><span>{s.customer}</span></div><div className="route-cell"><b>{s.route}</b><div className="progress"><i style={{width:`${s.progress}%`}}/></div></div><div><span className="muted">Vehicle</span><b>{s.vehicle}</b></div><div><span className="muted">ETA</span><b>{s.eta}</b></div><Status status={s.status}/></div>)}</div></section>
  </div>
}
function Analytics({data}) {
  return <div><PageHeading title="Analytics & Reports" eyebrow="BUSINESS INTELLIGENCE" description="Performance insights across commercial, logistics, inventory and finance operations." actions={<button className="btn secondary"><Download size={15}/> Export analytics</button>}/>
    <div className="metrics-grid"><Metric label="Gross Revenue" value="₹2.46 Cr" change="+18.4%" foot="month to date" icon={CircleDollarSign}/><Metric label="Gross Margin" value="18.6%" change="+1.2%" foot="vs previous month" icon={ChartNoAxesCombined} tone="green"/><Metric label="Avg. Delivery Time" value="2.8 days" change="-6.4%" foot="vs previous month" icon={Clock3} tone="purple"/><Metric label="Customer Satisfaction" value="4.7 / 5" change="+0.3" foot="based on demo data" icon={Users} tone="gold"/></div>
    <div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h3>Monthly revenue trend</h3><p>Illustrative revenue in ₹ lakh</p></div></div><div className="bar-chart large">{[["Jul",45],["Aug",52],["Sep",63],["Oct",59],["Nov",76],["Dec",88]].map(([m,v])=><div className="bar-group" key={m}><div className="bars"><i style={{height:`${v}%`}}/></div><span>{m}</span></div>)}</div></section><section className="panel"><div className="panel-head"><div><h3>Business mix</h3><p>Revenue by vertical · sample</p></div></div><div className="mix-list">{[["Transportation",48,"#236f9a"],["Chemical Trading",27,"#28a17c"],["Warehousing",15,"#d8a53f"],["Other Services",10,"#8b7ac8"]].map(([n,v,c])=><div className="mix-row" key={n}><div><b>{n}</b><span>{v}%</span></div><div className="mix-bar"><i style={{width:`${v}%`,background:c}}/></div></div>)}</div></section></div>
    <section className="panel table-panel"><div className="panel-head"><div><h3>Operational KPI scorecard</h3><p>Illustrative metrics – confirm business definitions and targets</p></div></div><div className="kpi-grid">{[["On-time delivery","94.2%","Target 95%"],["Order fulfilment","97.1%","Target 98%"],["Inventory accuracy","98.4%","Target 99%"],["Quote conversion","32.8%","Target 35%"],["Fleet utilization","72.0%","Target 75%"],["Invoice collection","86.5%","Target 90%"]].map(([n,v,t])=><div className="kpi-card" key={n}><span>{n}</span><b>{v}</b><small>{t}</small></div>)}</div></section>
  </div>
}
function Marketplace({notify,onNavigate}) {
  const [tab,setTab]=useState("All Services");
  const cards=[["Road Freight","FTL / LTL transportation","From ₹18 / km","Available across India",Truck],["Warehouse Storage","Managed storage & handling","From ₹22 / sq.ft","India & UAE hubs",Warehouse],["Chemical Logistics","Industrial cargo movement","Request a quote","Specialized handling options",Package],["Heavy Equipment","Oversized and project cargo","Custom pricing","Project-based transport",Boxes],["Cross-border Freight","India–UAE logistics services","Request a quote","Subject to route & compliance",Globe2],["Last-mile Delivery","Regional distribution","From ₹450 / trip","Selected service zones",Route]];
  return <div><PageHeading title="Marketplace" eyebrow="BUSINESS NETWORK" description="Discover services, raise enquiries and connect with approved service providers." actions={<button className="btn primary" onClick={()=>onNavigate("Enquiries")}><Plus size={15}/> New enquiry</button>}/>
    <div className="market-banner"><div><span className="eyebrow">IAPFSAI CONNECTED COMMERCE</span><h2>Find the right logistics service for your business.</h2><p>Explore demo listings across transport, warehousing, industrial cargo and distribution.</p></div><div className="market-graphic"><Globe2 size={92}/><Truck size={54}/></div></div>
    <div className="tabs">{["All Services","Transportation","Warehousing","Industrial"].map(t=><button className={tab===t?"selected":""} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>
    <div className="market-grid">{cards.filter(c=>tab==="All Services"||(tab==="Transportation"&&["Road Freight","Cross-border Freight","Last-mile Delivery"].includes(c[0]))||(tab==="Warehousing"&&c[0]==="Warehouse Storage")||(tab==="Industrial"&&["Chemical Logistics","Heavy Equipment"].includes(c[0]))).map(([name,desc,price,tag,Icon])=><article className="market-card" key={name}><div className="market-card-top"><div className="market-icon"><Icon size={22}/></div><span className="status success"><i/>Available</span></div><h3>{name}</h3><p>{desc}</p><b className="market-price">{price}</b><small>{tag}</small><button className="btn secondary full" onClick={()=>{notify(`${name} enquiry started`);onNavigate("Enquiries")}}>Request a quote <ArrowUpRight size={14}/></button></article>)}</div>
  </div>
}
function DataPage({title,rows,allRows,query,setQuery,filter,setFilter,onAdd,onSelect,notify,onNavigate}) {
  const cols=columns[title==="Loads & Dispatch"?"Loads":title==="Invoices & Payments"?"Invoices":title]||[];
  const statuses=["All",...new Set(allRows.map(r=>r.status).filter(Boolean))];
  const addLabel=title==="Invoices & Payments"?"Create invoice":title==="Loads & Dispatch"?"Create load":title==="Orders"?"Create order":title==="Shipments"?"Create shipment":title==="Procurement"?"Create purchase order":`Add ${title.slice(0,-1).toLowerCase()}`;
  return <div><PageHeading title={title} eyebrow={`IAPFSAI / ${title.toUpperCase()}`} description={descriptions[title]||"Manage records and activity in this workspace."} actions={<><button className="btn secondary" onClick={()=>notify("CSV export prepared in demo mode")}><Download size={15}/> Export</button><button className="btn primary" onClick={onAdd}><Plus size={15}/>{addLabel}</button></>}/>
    <div className="metrics-grid compact-metrics"><Metric label={`Total ${title}`} value={String(allRows.length+ (title==="Orders"?1279:0)).padStart(2,"0")} change="+8.4%" foot="demo records" icon={ClipboardList}/><Metric label="Active / Open" value={String(allRows.filter(r=>!["Delivered","Paid","Approved","Received"].includes(r.status)).length)} change="Current" foot="records" icon={Activity} tone="purple"/><Metric label="Needs attention" value={String(allRows.filter(r=>["Delayed","Overdue","Low Stock","Pending Approval","Expiring Soon"].includes(r.status)).length)} change="Action required" foot="exceptions" icon={AlertTriangle} tone="gold"/></div>
    <section className="panel table-panel"><div className="table-toolbar"><div className="table-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${title.toLowerCase()}...`}/></div><div className="toolbar-right"><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All statuses</option>{statuses.filter(s=>s!=="All").map(s=><option key={s}>{s}</option>)}</select><button className="btn secondary small" onClick={()=>{setQuery("");setFilter("All")}}><SlidersHorizontal size={14}/> Reset</button></div></div>
      <div className="table-wrap"><table><thead><tr>{cols.map(c=><th key={c}>{c}</th>)}<th/></tr></thead><tbody>{rows.map(row=><tr key={row.id} onClick={()=>onSelect(row)}>{cols.map((c,i)=><td key={c}>{c==="Status"?<Status status={getVal(row,c)}/>:c==="Amount"||c==="Value"?<b className="amount">{getVal(row,c)}</b>:i===0?<b className="id-cell">{getVal(row,c)}</b>:<span>{getVal(row,c)}</span>}</td>)}<td><button className="icon-btn row-more" onClick={e=>{e.stopPropagation();onSelect(row)}}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>
      {rows.length===0&&<div className="empty-state"><Search size={28}/><b>No records found</b><span>Try changing your search or filters.</span></div>}</div>
      <div className="table-footer"><span>Showing <b>{rows.length}</b> of <b>{allRows.length}</b> sample records</span><span>Demo data · Click any row to view details</span></div>
    </section>
    <div className="tip-strip"><Sparkles size={17}/><span><b>Demo tip:</b> Open any record to view its details and update its status. Use “{addLabel}” to add a new sample record.</span></div>
  </div>
}
function DetailDrawer({record,title,onClose,onStatus,notify}) {
  const [tab,setTab]=useState("Overview");
  const fields=Object.entries(record).filter(([k])=>k!=="id");
  return <><div className="drawer-scrim" onClick={onClose}/><aside className="detail-drawer"><div className="drawer-head"><div><span className="eyebrow">{title.toUpperCase()} / RECORD DETAILS</span><h2>{record.id}</h2></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div>
    <div className="drawer-status"><Status status={record.status||"Active"}/><button className="text-action" onClick={()=>notify("Record changes are stored in this browser session only")}><Pencil size={13}/> Edit record</button></div>
    <div className="tabs drawer-tabs">{["Overview","Activity","Documents"].map(t=><button className={tab===t?"selected":""} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>
    {tab==="Overview"?<><div className="detail-grid">{fields.map(([k,v])=><div className="detail-field" key={k}><span>{k.replace(/([A-Z])/g," $1")}</span><b>{String(v)}</b></div>)}</div><div className="drawer-section"><h3>Update record status</h3><div className="status-actions">{["Pending","Processing","In Transit","Delivered","On Hold"].map(s=><button key={s} onClick={()=>onStatus(s)}>{s}</button>)}</div></div></>:tab==="Activity"?<div className="timeline"><div><i/><b>Record created</b><span>Sample activity · 08 Dec 2026, 09:30</span></div><div><i/><b>Assigned to operations</b><span>Sample activity · 08 Dec 2026, 10:15</span></div><div><i/><b>Last updated</b><span>Demo environment · Today</span></div></div>:<div className="document-placeholder"><FileText size={28}/><b>Linked documents</b><span>Document records are represented with sample data in this demo.</span><button className="btn secondary" onClick={()=>notify("Sample document preview is not connected to file storage")}>View document list</button></div>}
    <div className="drawer-bottom"><button className="btn secondary" onClick={()=>notify("Share link copied (demo only)")}>Share record</button><button className="btn primary" onClick={()=>notify("Action completed in demo session")}>Confirm action</button></div>
  </aside></>
}
function RecordModal({title,onClose,onSave}) {
  const [form,setForm]=useState({status:"New"});
  const [saving,setSaving]=useState(false);
  const fieldsByTitle={
    Orders:[["customer","Customer name"],["type","Order type"],["origin","Origin"],["destination","Destination"],["amount","Order value"],["owner","Account owner"]],
    Shipments:[["customer","Customer"],["route","Route"],["vehicle","Vehicle number"],["carrier","Carrier"],["eta","Estimated arrival"]],
    "Loads & Dispatch":[["route","Route"],["cargo","Cargo details"],["carrier","Carrier"],["vehicle","Vehicle number"],["date","Dispatch date"]],
    Enquiries:[["customer","Customer"],["requirement","Requirement"],["received","Received date"]],
    Quotations:[["customer","Customer"],["service","Service"],["value","Quotation value"],["valid","Valid until"]],
    Procurement:[["supplier","Supplier"],["item","Items / services"],["value","Purchase value"],["date","Created date"]],
    "Invoices & Payments":[["party","Customer / supplier"],["type","Receivable or payable"],["amount","Invoice amount"],["due","Due date"]]
  };
  const fields=fieldsByTitle[title]||[["name","Name"],["category","Category"],["country","Country"]];
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  return <div className="modal-scrim" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">CREATE NEW RECORD</span><h2>{title}</h2><p>Enter sample information to add a record to this demo workspace.</p></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div><div className="form-grid">{fields.map(([k,label])=><label key={k}>{label}<input value={form[k]||""} onChange={e=>set(k,e.target.value)} placeholder={`Enter ${label.toLowerCase()}`} /></label>)}<label>Status<select value={form.status||"New"} onChange={e=>set("status",e.target.value)}><option>New</option><option>Pending Approval</option><option>Processing</option><option>Confirmed</option></select></label></div><div className="modal-foot"><span>Demo only · Data is not sent to a server</span><button className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" disabled={saving} onClick={()=>{setSaving(true);onSave(form)}}><Plus size={15}/> Create record</button></div></div></div>
}
function Settlements({notify}) {
  return <div><PageHeading title="Settlements" eyebrow="FINANCE / PARTNER PAYOUTS" description="Review carrier, supplier and driver settlement batches." actions={<button className="btn primary" onClick={()=>notify("Settlement batch created in demo mode")}><Plus size={15}/> New settlement</button>}/><div className="metrics-grid"><Metric label="Pending Settlements" value="₹8.42 L" change="12 batches" foot="awaiting approval" icon={Wallet}/><Metric label="Processed This Month" value="₹32.8 L" change="+11.2%" foot="vs last month" icon={CheckCircle2} tone="green"/><Metric label="On Hold" value="₹1.24 L" change="3 items" foot="document checks" icon={Clock3} tone="gold"/></div><div className="panel table-panel"><div className="panel-head"><div><h3>Settlement batches</h3><p>Illustrative payout data</p></div></div><div className="table-wrap"><table><thead><tr><th>Batch ID</th><th>Partner</th><th>Trips</th><th>Amount</th><th>Period</th><th>Status</th><th/></tr></thead><tbody>{[["SET-1082","BlueRoute Logistics","18","₹4,82,000","01–07 Dec","Pending"],["SET-1081","DesertLine Transport","12","AED 18,400","01–07 Dec","Approved"],["SET-1080","Prime Haulage","9","₹2,16,500","24–30 Nov","On Hold"]].map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{i===5?<Status status={v}/>:i===0?<b className="id-cell">{v}</b>:v}</td>)}<td><button className="icon-btn" onClick={()=>notify(`Opened ${r[0]} settlement details`)}><Eye size={16}/></button></td></tr>)}</tbody></table></div></div></div>
}
function UsersRoles({role,setRole,notify}) {
  const users=[["IAPFSAI Admin","admin@iapfsai.example","Group Admin","Active"],["Rahul Mehta","rahul@iapfsai.example","Operations Manager","Active"],["Sara Khan","sara@iapfsai.example","Finance Manager","Active"],["Vikram Patel","vikram@iapfsai.example","Warehouse Manager","Active"],["Ramesh Kumar","ramesh@iapfsai.example","Driver","Active"]];
  return <div><PageHeading title="Users & Roles" eyebrow="ADMINISTRATION / ACCESS CONTROL" description="Manage demo users and preview role-specific workspaces." actions={<button className="btn primary" onClick={()=>notify("Invite user form is available in production scope") }><Plus size={15}/> Invite user</button>}/><div className="role-preview"><div><ShieldCheck size={24}/><div><b>Role-based access preview</b><span>Switch roles from the profile menu to see a different navigation experience.</span></div></div><select value={role} onChange={e=>setRole(e.target.value)}><option>Group Admin</option><option>Operations Manager</option><option>Dispatcher</option><option>Warehouse Manager</option><option>Finance Manager</option><option>Customer</option><option>Driver</option></select></div><div className="panel table-panel"><div className="panel-head"><div><h3>Workspace users</h3><p>Sample user directory</p></div></div><div className="table-wrap"><table><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th/></tr></thead><tbody>{users.map(u=><tr key={u[1]}><td><b>{u[0]}</b></td><td>{u[1]}</td><td>{u[2]}</td><td><Status status={u[3]}/></td><td><button className="icon-btn" onClick={()=>notify(`User ${u[0]} selected`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></div></div>
}
function SettingsPage({country,setCountry,notify}) {
  return <div><PageHeading title="Workspace Settings" eyebrow="ADMINISTRATION / CONFIGURATION" description="Configure demo workspace preferences and regional settings."/><div className="settings-grid"><section className="panel settings-card"><div className="settings-icon"><Building2/></div><h3>Organization profile</h3><p>IAPFSAI Technologies · Enterprise Workspace</p><label>Primary operating region<select value={country} onChange={e=>setCountry(e.target.value)}><option>All Countries</option><option>India</option><option>UAE</option></select></label><label>Default currency<select><option>INR – Indian Rupee</option><option>AED – UAE Dirham</option></select></label><button className="btn primary" onClick={()=>notify("Organization settings saved in demo session")}>Save changes</button></section><section className="panel settings-card"><div className="settings-icon"><Bell/></div><h3>Notifications</h3><p>Manage sample operational notification preferences.</p><label className="toggle-row">Shipment delay alerts <input type="checkbox" defaultChecked/></label><label className="toggle-row">Invoice due reminders <input type="checkbox" defaultChecked/></label><label className="toggle-row">Inventory threshold alerts <input type="checkbox" defaultChecked/></label><button className="btn secondary" onClick={()=>notify("Notification preferences saved")}>Update preferences</button></section><section className="panel settings-card"><div className="settings-icon"><ShieldCheck/></div><h3>Security & access</h3><p>Demo configuration overview.</p><div className="setting-line"><span>Role-based access</span><Status status="Enabled"/></div><div className="setting-line"><span>Audit history</span><Status status="Enabled"/></div><div className="setting-line"><span>Multi-country workspace</span><Status status="Enabled"/></div></section><section className="panel settings-card"><div className="settings-icon"><Zap/></div><h3>Integrations</h3><p>Integration points shown for solution demonstration.</p>{["Maps & Routing","Payment Gateway","ERP / Accounting","GPS / Telematics","Email / SMS"].map(n=><div className="setting-line" key={n}><span>{n}</span><Status status="Demo / Not Connected"/></div>)}</section></div></div>
}

createRoot(document.getElementById("root")).render(<App/>);
