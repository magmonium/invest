# Invest

The finance app's language for building, checking and offering investment Strategies.

## Strategy lifecycle

**Strategy**:
A named portfolio recipe made of **Allocations** and an optional **Fallback**, which Users may subscribe to once it is **Published**.
_Avoid_: Portfolio (in this app's UI), plan

**Allocation**:
One entry of a **Strategy**'s composition with a minimum and maximum weight: either a **Sleeve** (GROUP) or a single Company (STANDALONE).
_Avoid_: Holding, position, component

**Sleeve**:
A reusable group of Companies selected by entry and exit roles, placed in a **Strategy** as one **Allocation**.
_Avoid_: Basket, bucket

**Fallback**:
The one Company that holds a **Strategy**'s unclaimed weight; without one, that weight is cash.

**Draft**:
A **Strategy** that is not **Published**, visible only to the app's Owner and collaborators; the only kind that may be changed or deleted.
_Avoid_: Stub, unpublished strategy

**Configured**:
A **Strategy** with at least one **Allocation** whose weights can reach 100%: the minimums sum to at most 100 and the maximums to at least 100.
_Avoid_: Complete, ready

**Tested**:
A **Strategy** whose current **Allocations** and **Fallback** passed a **Strategy Test**; any change to them makes it untested again.
_Avoid_: Validated, checked

**Strategy Test**:
The check that a **Configured** **Strategy** can be **Published**, failing with reasons when its weights cannot reach 100% or any of its **Sleeves** is untested.
_Avoid_: Backtest, validation

**Published**:
A **Strategy** offered to every User and frozen while offered; only a **Configured** and **Tested** **Strategy** may become one, and unpublishing returns it to **Draft**.
_Avoid_: Live, released, active

**Strategy Configuration**:
The page where the Owner or a collaborator edits a **Strategy**'s **Allocations** and **Fallback**, tests it and publishes it.
_Avoid_: Strategy editor, setup page
