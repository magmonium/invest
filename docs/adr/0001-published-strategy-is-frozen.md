# A Published Strategy is frozen

Any change to a Strategy's Allocations or Fallback makes it untested again, so changing a Published Strategy would leave subscribers holding a recipe that never passed a Strategy Test. We decided a Published Strategy cannot be changed at all: to change it, the Owner or a collaborator unpublishes it back to Draft, changes it, tests it and publishes it again. The backend enforces this; the UI only hides the editing actions.

## Considered Options

- **Stay Published, flagged as having untested changes**: rejected, because subscribers would follow an untested composition until someone ran the test again.
- **Return to Draft automatically on any change**: rejected, because one edit would silently take the Strategy away from every subscriber.
