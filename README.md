# snhealthpolicy.github.io
Official website of the Student Network for Health Policy, served by GitHub Pages.

## Maintain the Texas legislative tracker

The Policy & Legislation page reads `data/bills.json`. Use a local HTTP server to preview it, since opening the HTML directly with `file://` can block the data request.

1. Confirm the chamber, bill number, and session in [Texas Legislature Online](https://capitol.texas.gov/). Read the filed or latest relevant text and check the official history for the author, current status, and latest action date.
2. Keep one record per bill, including related House and Senate proposals. Use a unique ID such as `texas-90r-hb-195`, write a plain-language title and summary, and link to the bill's official history.
3. Record action and verification dates separately in `YYYY-MM-DD` format. Use `null` for unknown status, committee, or action dates. The verification date is when someone checked the record.
4. Add only records ready for the public site. Keep editorial drafts separate from the published data, and omit organizational positions unless expressly approved.
5. Review the tracker at desktop and mobile widths. Search by bill number, author, and keyword, filter by topic, and check the reset, no-results state, and official link.

The launch dataset covers Texas's 90th regular session. The site updates when a maintainer edits the file and publishes the change.
