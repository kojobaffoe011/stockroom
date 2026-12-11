# Domain rules

Business rules the code must obey. Tests should be named after these rules. Schema is intentionally NOT defined here yet; design it in task 1.3 / 2.x with the owner of the project.

## Roles
- **Owner**: everything, including void/edit, adjustments approval, purchase approval, cost/profit/supplier/audit views.
- **Employee**: search availability (with quantities), record sales, see own sales today. Never sees cost price, profit, supplier balances, audit log.
- The owner can also record sales using the same sales screen.

## Units
- Every product has a base unit (bottle) and a pack size (bottles per crate, e.g. 12 or 24).
- Store and compute everything in base units. Convert only at the edges (input/display).
- Display as "N crates + M bottles". Input accepts crates and/or bottles.
- Pack size is a positive integer. Changing pack size of a product with history must not rewrite old movements.

## Money
- Integer pesewas. GH₵ 12.50 = 1250. Format only in the UI layer.
- Rounding rule: any division (e.g. weighted average cost) rounds half up to the nearest pesewa, in one place only (`domain/money`).

## Stock ledger
- Append-only movements: `opening`, `purchase` (approved receipt), `sale`, `adjustment` (+/-), `void` (reverses a sale), `stocktake_correction`.
- Current stock = sum of movements. No editable quantity column.
- Corrections are new movements referencing the original. Rows are never updated or deleted.
- Selling more than current stock is blocked for employees. Owner may override; the override is audited.

## Sales
- A sale has lines (product, quantity in base units, unit price, cost snapshot) and a payment method: `cash`, `momo`, `credit`.
- Cost snapshot = weighted average cost at the time of sale. Profit for past sales never changes.
- Employees choose wholesale or retail price only. Any other price requires owner, or is saved flagged "custom price" and appears in the owner review list.
- Credit sale requires a customer and increases that customer's balance.
- Void/edit: owner only, reverses stock and any ledger effect, writes audit entry with reason.

## Credit (both directions)
- Customer ledger (receivables): credit sale = debit, payment = credit. Balance = sum. Installments are just multiple payments; no schedule engine.
- Supplier ledger (payables): approved delivery on credit = debit, payment to supplier = credit.
- Opening balances are entered as ledger entries of type `opening`.
- "Who owes me" shows balance and age of the oldest unpaid amount (FIFO allocation of payments).

## Purchasing
- Purchase order states: `pending` → `received` → `approved` (or `rejected`).
- On receive: staff/owner enter actual quantities. The system shows discrepancy vs ordered (short/over per line).
- Only on owner approval: stock movements are created, supplier ledger updated, weighted average cost recalculated.
- Pending and received-but-unapproved orders do NOT count as available stock.

## Weighted average cost
`new_avg = (old_qty × old_avg + recv_qty × recv_cost) / (old_qty + recv_qty)`, rounded per Money rule. If old_qty ≤ 0, new_avg = recv_cost.
Stock value = Σ(current_qty × avg_cost).

## Theft / shortage detection
- Stocktake: count a subset of products (default: fastest movers). Variance = counted − expected. Variance creates a `stocktake_correction` movement and a variance report row.
- Every sale, adjustment, void, edit and receipt records `user_id` and timestamp.
- Adjustments require a reason: `broken`, `expired`, `counted_wrong`, `other` (+ note).
- End-of-day: expected cash = Σ cash sales + customer payments in cash; expected MoMo similarly. User enters counted amounts; difference is stored.
- Wording in UI: "shop variance", not accusations against a person.

## Audit log
Append-only. Records who, when, action, entity, before/after summary. Owner-only read.

## Multi-shop readiness
`shop_id` on every tenant table and in every query. Derived from session, never from client input. No super-admin UI in MVP.
