# Release v1.1.0 - Data Coupling & Updated Tariffs

## Added
- Special base delivery rate of 80.0 for "Kyiv" (alongside 50.0 for "Ivano-Frankivsk" and 110.0 for other cities).
- Explicit taxRate parameter with default value 0.20 passed directly to invoice calculation functions.

## Changed
- Updated weight delivery multiplier from 12.0 to 15.0 per kg.
- Refactored billing.js to Data Coupling by passing primitive parameters (`city`, weightKg, `taxRate`) instead of full objects or mutating global state.

## Breaking Changes
- Removed global mutable variable GLOBAL_TAX_RATE.
- Removed modeFlag control parameter and replaced processInvoice(...) with dedicated functions: processStandardInvoice(...) and processTaxExemptInvoice(...).
- Changed calculateDeliveryCost signature from accepting customerProfile to accepting (city, weightKg).
