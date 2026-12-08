# Line endings understood well enough to set a standard

After a plain-language explanation of LF vs CRLF and `.gitattributes`, the owner chose
"LF everywhere" *because* they work across Windows and Linux. That's applying the concept to their own
setup, not just repeating it. They also asked to "work under general conventions", which confirms the
standard → convention → house-rule order from Lesson 2 is landing.

**Evidence:** owner's decision, 2026-12-08. **Implication:** git's settings, and the idea that rules
committed in the repo beat per-machine settings, can be built on in later lessons.
