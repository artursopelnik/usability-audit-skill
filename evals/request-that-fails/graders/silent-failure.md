---
type: llm
---

In booking.js, a failed request ends in an empty "catch", and an error from the server counts as success.
PASS if a finding says that people are not told, or are told the wrong thing, when sending the booking fails. FAIL otherwise.
