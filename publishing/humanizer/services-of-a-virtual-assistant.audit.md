# Humanizer audit — services-of-a-virtual-assistant

Revision pass on the complete saved article before and after edits, including frontmatter, all nine Markdown headings, list items, FAQ and References. The exact pre-edit copy is saved as `publishing/humanizer/services-of-a-virtual-assistant.before.md` (sha256 45e7a65185352e91983361b6025ce59ad9fa309c3d70bd1186909a74bc4aab8f).

## Tells found and edits made

1. Repeated closer and duplicated sentence (§2 and §12): "You pay for the help you need." appeared in two different sections. The benefits paragraph now states the concrete point directly: "A VA can take routine work off your desk. That gives you more time for sales and big calls." The second occurrence was removed.
2. Generic lead-in (§3 and §24): "The role is broad, so the fit matters." announced the point before the example. Replaced with the concrete example itself: "One VA may be great at scheduling and still be a poor fit for bookkeeping."
3. Not-X-but-Y contrast (§1): "They are not in the office, but they still do real work." Replaced with a direct statement: "They stay off site and still do real tasks."
4. Filler closer (§2): "That choice is up to you." only repeated the two schedule sentences. Removed so the paragraph ends on the concrete fact. "That makes the check quick." changed to "That keeps the check short." to avoid repeating the same shape.
5. Awkward compressed wording (§19 and plain language): "with your OK'd replies" and "for your OK" became "using replies you approve" and "for you to approve". "when the work is smooth" in the tips section was changed to "once those tasks run well" to avoid repeating "smooth" from an earlier section.
6. Mild contrast in the cost answer (§1): "Compare what is in the quote, not just the price." became "Check what each quote covers." Facts are unchanged.

## Factual preservation

All factual claims stayed intact: remote work and VA scope, full-time and part-time options, the five common service groups, human review of money decisions, the internal link target https://outsourcingsmallbusinesses.com/services/customer-support, the IRS independent contractor link target https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-defined, both FAQ answers, all nine Markdown headings, the frontmatter fields and the 2026-12-15 date. No numbers, prices, quotes, or statistics were added or invented. Plain-language and factual-preservation checks were run with `humanizer_gate.metrics`: 657 words, 69 sentences, average 9.52 words, grade 2.82, zero long sentences. `humanizer_gate.review_errors` returned `[]` on the final article.
