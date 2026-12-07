# Fundamentals

Fundamentals is a simple web app to help hawker stall owners and centre managers track daily bills, sales, and cash flow.

## 1. The Problem

Hawkers in Singapore work 12 to 14 hours a day under heavy cost pressure. Many spend over S$10,000 a month on rent, ingredients, and fees while taking home very small profits ([Hawkernomics, 2025](https://www.hack.gov.sg/2025/hawkernomics/)).

Because they do not have the time, budget, or tech background for complicated business software, most rely on paper notebooks and thermal receipts that fade over time.

When a successful hawker expands to multiple stalls and nears Singapore's [S$1 million mandatory GST limit](https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-registration-deregistration/do-i-need-to-register-for-gst), poor record-keeping puts them at risk of missing supplier overcharges, losing track of payouts, and facing heavy IRAS fines.

## 2. Who This App Is For

- **Main Users (Growing Multi-Stall Owners):** Second-generation "hawkerpreneurs" and owners running 2 to 4 stalls across hawker centres and coffee shops.
  - Why they need it: Running 2 to 4 stalls brings in S\$60,000 to S\$100,000+ a month, putting them close to IRAS's S\$1 million/year GST rule. However, their profit margins are still very tight, so they cannot afford S\$800+/month accountants or expensive corporate software.
- **Secondary Users (Single-Stall Owners & Centre Managers):**
  - Independent stall owners who want to catch hidden supplier price hikes and stop losing paper receipts.
  - Hawker centre managers who need a clear view of records across all stalls.

## 3. Real Pain Points We Are Solving

- **No Time for Paperwork:** After standing over a hot stove for up to 14 hours, hawkers are too tired at night to match paper receipts with [SGQR](https://www.mas.gov.sg/development/e-payments/sgqr) payouts and GrabFood statements ([Hawkernomics, 2025](https://www.hack.gov.sg/2025/hawkernomics/)).
- **Tight Budgets:** With monthly bills over S\$10,000 and take-home pay often under S\$2,000, paying S\$400–S\$800+ a month for a bookkeeper wipes out their earnings ([Hawkernomics, 2025](https://www.hack.gov.sg/2025/hawkernomics/)).
- **Hidden Cost Leaks:** Because wet market and wholesaler bills are kept on paper, hawkers often miss when ingredient prices quietly go up or when a supplier bills them twice ([MSE Parliamentary Response on Hawker Ingredient Costs](https://www.mse.gov.sg/latest-news/response-to-motion-on-hawker-culture-by-senior-minister-of-state-ministry-of-sustainability-and-the-environment-dr-koh-poh-koon/)).
- **Tax & Audit Risks When Growing:** Crossing S\$1 million in yearly sales means hawkers must register for [9% GST](https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-registration-deregistration/do-i-need-to-register-for-gst) and keep clear records for [5 years](https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/invoicing-price-display-and-record-keeping/keeping-records)—something shoeboxes full of faded receipts cannot support.

## 4. Setup and Run

1. Download and install [Node.js](https://nodejs.org/).
2. Open your terminal in the project folder and install the required packages:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser. Click any demo account on the side to log in, or type a demo username with the password `123`.

## 5. Current App Features

- **Role-Based Demo Login:** Log in as a centre manager (can see all stalls) or stall staff (can only see their own stall).
- **Cash-Flow Dashboard:** View total money coming in (receivables), money going out (payables), and net balance, complete with charts broken down by stall or month.
- **Searchable Record List:** Quickly find past bills and sales. Managers can edit or void active entries.
- **Easy Record Entry:** Add new income or expense records with built-in checks for valid dates and amounts, plus an option to attach a receipt file name.
- **Quick Filters:** Filter all numbers and charts by stall, year, and month.

> **Current Prototype Limits:** Right now, records are saved temporarily in browser memory and reset when the page is refreshed. Attached receipts only save the file name (not the actual image/file).

## 6. Pages and Navigation

- **Login (`App.js`):** Sign in using a demo account or username/password.

  ![Login page](documents/LoginPage.png)

- **Dashboard (`Dashboard.js`):** View cash-flow totals and charts. Use the top bar to filter by stall (managers only), year, and month.

  ![Dashboard page](documents/DashboardPage.png)

- **Records:** Search through all logged bills and sales. Managers can edit or void active records here. Click **Add Invoice** or **New Invoice** to log a new entry.

  ![Transaction records page](documents/TransactionPage.png)

- **New/Edit Invoice:** Fill in or update an income or expense record and return to the Records page. Click the app logo/brand button to return to the Dashboard, or **Log Out** to exit.

  ![Add invoice form](documents/AddInvoice.png)
  ![Edit invoice form](documents/EditInvoice.png)

## 7. Component Tree for Pages

![Component tree diagram](documents/ComponentTree.png)

## 8. Sample Data and Planned Database Structure

Right now, the app uses sample files in `src/data/`:

- `users.json` (1 manager and 4 stall staff accounts)
- `stalls.json` (4 sample hawker stalls)
- `invoices.json` (sample income and expense records)

When we build the real backend database, it will store:

- **User:** Username/email, secure password, display name, role (manager or staff), and assigned stall.
- **Stall:** Business registration number (UEN) and stall name.
- **Invoice:** Record ID, stall, item description, start/end dates, type (money in or money out), amount, receipt link, and status (active or voided).
- **Receipt (Optional):** Uploaded file details linked to its matching invoice.

## 9. Planned API Endpoints for CA2


| Method   | Endpoint                 | Description                                               | Access                            |
| :------- | :----------------------- | :-------------------------------------------------------- | :-------------------------------- |
| `POST`   | `/api/auth/login`        | Verify username/password and return user profile & token  | Public                            |
| `GET`    | `/api/stalls`            | Get list of all hawker stalls (UEN and stall name)        | Manager / Staff                   |
| `GET`    | `/api/invoices`          | Fetch invoices (supports filtering by stall, year, month) | Manager (All) / Staff (Own Stall) |
| `POST`   | `/api/invoices`          | Create a new receivable or payable invoice record         | Manager / Staff                   |
| `PATCH`  | `/api/invoices/:id/void` | Mark an active invoice as voided                          | Manager Only                      |                   |
| `POST`   | `/api/receipts`          | Upload receipt image/PDF and link it to an invoice        | Manager / Staff                   |

## 10. Teamwork Distribution and Individual Contribution Evidence

| Name | Contributed |
| :--- | :--- |
| `Benard` | Dashboard (`Dashboard.js`), Login (`Login.js`), Navbar (`Navbar.js`), App integration (`App.js`), Mock data (`src/data/`), and global styling (`App.css`) |
| `Hariz` | Records ledger (`TransactionList.js`), Add/Edit invoice form (`RecordForm.js`), Alert modals (`Alert.js`), and initial `App.js` skeleton |

