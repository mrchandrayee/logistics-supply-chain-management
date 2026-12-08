# IAPFSAI Enterprise Logistics & Supply Chain Management

**IAPFSAI’s interactive flagship product demonstration for connected logistics, trade, transportation and end-to-end supply-chain operations.**

Developed and maintained by **IAPFSAI Technologies Private Limited**.

[Repository](https://github.com/mrchandrayee/logistics-supply-chain-management) · [IAPFSAI Website](https://iapfsai.com) · [IAPFSAI Products](https://iapfsai.com/products)

---

## 1. Project overview

IAPFSAI Enterprise Logistics & Supply Chain Management is an interactive software demonstration that presents how a connected digital platform can support commercial and operational workflows across customers, suppliers, procurement, inventory, warehouses, transportation, fleet, delivery and finance.

The demonstration is designed for IAPFSAI sales presentations, website product showcases, stakeholder walkthroughs and early requirements discovery. It uses fictional sample records so visitors can explore screens and try selected interactions without connecting to real business systems. The product identity, logo and presentation belong to IAPFSAI Technologies Private Limited; the sample customer, supplier, driver and shipment records are illustrative only.

The solution is conceived as a modular platform. An implementation can be configured around the operating model of a logistics provider, freight operator, industrial trader, distributor, warehouse operator, marketplace or a combination of these businesses.

> **Product status:** This repository currently contains an interactive front-end demonstration owned and presented by IAPFSAI Technologies Private Limited. It is not a production logistics platform and does not represent a claim that every capability described in the wider solution concept has been implemented or deployed for a customer.

## 2. What the demo includes

The application is organized into the following work areas.

| Area | Demo sections | Purpose |
| --- | --- | --- |
| Executive overview | Dashboard, Control Tower, Analytics & Reports | Review sample KPIs, operating activity, shipment summaries and illustrative reports |
| Commercial operations | Marketplace, Enquiries, Quotations, Orders | Explore service listings and sample customer enquiry-to-order workflows |
| Business network | Customers, Suppliers, Procurement | Review sample account, supplier and purchase-order records |
| Logistics operations | Shipments, Loads & Dispatch, Fleet, Drivers | Explore sample shipment, load, vehicle and driver information |
| Inventory & warehousing | Inventory, Warehouses | Review sample stock levels, warehouse locations and capacity |
| Finance | Invoices & Payments, Settlements | Explore sample receivables, payables and partner settlement views |
| Governance | Documents, Users & Roles, Settings | Review sample document records, role-based navigation and workspace settings |

### 2.1 Dashboard

The dashboard presents a sample management overview, including order activity, shipment status, inventory catalogue counts, illustrative revenue, movement register, attention items and shortcuts to key sections. Order, shipment and inventory counts respond to the editable demo records; the revenue figure remains illustrative.

All figures displayed in the demo are sample values. They are not live business metrics.

### 2.2 Operations Control Tower

The Control Tower brings sample shipment and dispatch information into one view. It includes an illustrative route map, shipment progress indicators and a list of operational exceptions.

**Map disclaimer:** The map is a visual illustration using sample locations. It is not connected to GPS, telematics, a mapping route engine or live vehicle tracking.

### 2.3 Marketplace and commercial workflow

The Marketplace shows sample service categories such as road freight, warehouse storage, chemical logistics, heavy equipment movement, cross-border freight and last-mile delivery.

The Marketplace request-quote action creates a local sample enquiry. An enquiry can be converted into a quotation draft, and a quotation can be converted into an order draft. These transitions update browser-stored sample records; they do not create server-side transactions or notify external parties.

### 2.4 Transportation, fleet and delivery

The Shipments, Loads & Dispatch, Fleet and Drivers screens contain fictional operational records that can be inspected through the application.

### 2.5 Inventory and warehouse operations

The Inventory and Warehouses sections show example SKUs, stock and reorder levels, warehouse locations and capacity indicators. They do not connect to physical warehouse scanners or inventory systems.

### 2.6 Finance and administration

Invoices & Payments, Settlements, Documents, Users & Roles and Settings present sample data and interface concepts. No actual financial transaction, payment, settlement, document repository or identity-management service is connected.

## 3. Technology

The repository uses the following application stack:

| Layer | Technology |
| --- | --- |
| UI framework | React 18 |
| Build tool and development server | Vite 6 |
| Language | JavaScript (ES modules, JSX) |
| Icons | Lucide React |
| Styling | CSS |
| Package manager | npm |

The current demo is a client-side application. It does not include a backend service, database, API server or production authentication layer.

## 4. Getting started

### Requirements

- Node.js 18 or later
- npm
- Git

Check your installed versions:

```bash
node --version
npm --version
git --version
```

### Clone the repository

```bash
git clone https://github.com/mrchandrayee/logistics-supply-chain-management.git
cd logistics-supply-chain-management
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal. The default is usually:

```text
http://localhost:5173
```

### Create and preview a production build

```bash
npm run build
npm run preview
```

The build output is written to the `dist/` directory.

## 5. Exploring the demonstration

No login credentials are required for this front-end demo. Open the application and use the profile menu to switch the displayed workspace role.

Available demo roles:

- Group Admin
- Operations Manager
- Dispatcher
- Warehouse Manager
- Finance Manager
- Customer
- Driver

Try these interactions:

1. Open the Dashboard and review the sample operational indicators.
2. Open Control Tower and inspect the shipment monitor and sample exception list.
3. Browse Marketplace service cards and use the enquiry action.
4. Open Enquiries, Quotations and Orders to inspect the sample commercial records.
5. Open any record in a table to view its detail drawer.
6. Use the available status actions to change a record's displayed status.
7. Create a sample record in supported sections.
8. Use search and status filters to find records.
9. Switch the workspace country filter between India and UAE.
10. Open Users & Roles or the profile menu to preview role-specific navigation.
11. Use the **Guided product tour** control to walk through the principal demo areas.
12. Use **Export CSV** to download the currently filtered records.
13. Try Marketplace → Enquiry → Quotation → Order to demonstrate the local commercial lifecycle.
14. Resize the browser to review the responsive layout.

### Demo data and browser session

All names, organizations, contact details, IDs, amounts, routes, dates, vehicle registrations and operational records in the demo are fictional examples. Do not interpret them as real customers, partners, shipments or transactions.

Created or edited records are saved in the visitor’s browser using local storage, so a demo session can be refreshed without immediately losing its changes. The **Reset sample data** action in the profile menu restores the original fictional dataset. No records are sent to a server or database.

## 6. Repository structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── iapfsai-logo.svg
└── src/
    ├── main.jsx
    ├── styles.css
    ├── premium-demo.css
    ├── industrial-edition.css
    ├── industrial-components.css
    ├── demo-domain.js
    └── DemoGuide.jsx

 tests/
 └── demo-domain.test.js
```

- `index.html` — HTML document entry point and IAPFSAI page metadata.
- `public/iapfsai-logo.svg` — IAPFSAI brand symbol used in the application sidebar.
- `src/main.jsx` — React application, sample data, navigation and demo screens.
- `src/styles.css` — Main application layout and component styling.
- `src/premium-demo.css` — Motion effects, transitions and guided-tour presentation.
- `src/industrial-edition.css` — Industrial Edition visual system and module layouts.
- `src/industrial-components.css` — Component-level dashboard styling.
- `src/DemoGuide.jsx` — Client-facing guided product walkthrough.
- `src/demo-domain.js` — Shared domain helpers for record IDs, regional filtering, CSV generation and dashboard summaries.
- `tests/demo-domain.test.js` — Automated tests for the shared domain helpers.
- `package.json` — Application dependencies and scripts.
- `vite.config.js` — Vite configuration.
- `public/` — Static assets served by Vite.

## 7. Design principles

The interface follows a simple enterprise design direction:

- Clear navigation organized around business functions.
- Consistent page headings, tables, forms and status indicators.
- A restrained navy, blue and neutral colour palette.
- Responsive layouts for desktop, tablet and mobile.
- Subtle motion for navigation, page entry, cards, charts and dialogs.
- Reduced-motion support for visitors who prefer less animation.
- A visible distinction between sample/demo information and live operational data.

The objective is to make the software easy to understand in a client meeting. Animation is used to support orientation and feedback, not to interrupt operational tasks.

## 8. Current demo boundaries

This repository is intended to demonstrate interface direction and selected front-end interactions. The following capabilities are **not connected to live services** in the current demo:

| Capability | Current state |
| --- | --- |
| Backend and database | Not implemented |
| Persistent records | Browser local storage only; no server database |
| Real authentication and sessions | Not implemented |
| Enforced server-side role permissions | Not implemented; role preview changes visible navigation only |
| Live GPS / telematics | Not connected |
| Live maps, routing or ETA services | Not connected |
| Payment gateway and bank processing | Not connected |
| ERP or accounting integrations | Not connected |
| Email, SMS or WhatsApp delivery | Not connected |
| File upload and document storage | Not connected |
| Production AI / OCR services | Not connected |
| Production audit trail and monitoring | Not implemented |

CSV export downloads the currently filtered records as a file. Notifications are sample UI messages only. There is no live notification delivery, record sharing service, or production operation behind these actions.

## 9. Production implementation considerations

A production implementation requires discovery, architecture and engineering beyond this front-end demo. Depending on the approved scope, the next stages may include:

1. Business process discovery and detailed requirements.
2. Backend APIs, database schema and persistent workflows.
3. Secure authentication, authorization and server-side RBAC.
4. Organization, country, branch and data-ownership boundaries.
5. Enquiry, quotation, order, procurement and shipment lifecycle services.
6. Inventory and warehouse transaction controls.
7. Carrier, vehicle, driver and delivery workflows.
8. Finance, invoicing, payment-provider and reconciliation integrations.
9. Document storage, access controls and audit history.
10. Maps, routing, GPS and telematics integrations.
11. AI-assisted document extraction, search and operational assistance, where approved.
12. Automated tests, security review, monitoring, backups and deployment operations.

The selected architecture, integrations, security controls, compliance responsibilities, delivery plan, service levels and commercial terms must be agreed for each client engagement. No specific country compliance or tax treatment should be assumed from this demo.

## 10. Security and data handling

- Use only the fictional sample data supplied with this repository.
- Do not enter real personal data, confidential customer information, credentials or payment details.
- Do not use this demo to process real orders, shipments, invoices or payments.
- Before a production release, implement server-side validation and authorization, secure secret management, audit logging, data retention controls, backups and appropriate security testing.
- Review third-party service terms and data-processing requirements before enabling external integrations.

## 11. Ownership and copyright

**Copyright © IAPFSAI Technologies Private Limited. All rights reserved.**

The original application code, product concept, interface composition, product documentation, custom visual design, branding and other original materials created specifically for this repository are proprietary to **IAPFSAI Technologies Private Limited**, unless a separate written agreement states otherwise.

No licence or permission is granted by this README to reproduce, redistribute, publish, sublicense, sell, commercially exploit or create derivative works from IAPFSAI-owned materials without prior written authorization from IAPFSAI Technologies Private Limited.

This ownership statement does not claim ownership of third-party software, open-source dependencies, trademarks, libraries or other materials owned by their respective rights holders. Those materials remain subject to their own applicable licences and terms. Users must retain and comply with the notices and licence conditions that apply to those components.

The presence of this repository on GitHub does not, by itself, grant permission to reuse IAPFSAI-owned source code or creative assets.

For licensing or commercial permissions, contact IAPFSAI Technologies Private Limited through its official website:

[https://iapfsai.com](https://iapfsai.com)

## 12. About IAPFSAI Technologies

**IAPFSAI Technologies Private Limited** builds AI-driven enterprise software, SaaS platforms, workflow automation and custom digital products.

Website: [https://iapfsai.com](https://iapfsai.com)  
Project page: [Enterprise Logistics & Supply Chain Management Platform](https://iapfsai.com/projects/enterprise-logistics-supply-chain-management-platform-458)

---

**Built by IAPFSAI Technologies Private Limited.**  
**Copyright © IAPFSAI Technologies Private Limited. All rights reserved.**
