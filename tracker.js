const filters = document.querySelector("#tracker-filters");
const search = document.querySelector("#bill-search");
const topic = document.querySelector("#bill-topic");
const statusFilter = document.querySelector("#bill-status");
const message = document.querySelector("#tracker-message");
const table = document.querySelector("#tracker-results");
const rows = document.querySelector("#tracker-rows");
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\b(hb|sb) +(\d+)\b/g, "$1$2");
}

function formatDate(isoDate) {
  return dateFormat.format(new Date(isoDate));
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function billRow(bill) {
  const row = element("tr");
  row.setAttribute("role", "row");
  const identifier = element("th");
  identifier.scope = "row";
  identifier.setAttribute("role", "rowheader");
  const link = element("a", bill.billNumber, "tracker-id");
  link.href = bill.officialUrl;
  link.setAttribute("aria-label", `${bill.billNumber} on Texas Legislature Online`);
  identifier.append(link, element("p", bill.topic));

  const proposal = element("td");
  proposal.setAttribute("role", "cell");
  proposal.append(element("h3", bill.title), element("p", bill.summary));
  if (bill.authors.length) proposal.append(element("p", `Author: ${bill.authors.join(", ")}`, "tracker-meta"));

  const action = element("td");
  action.setAttribute("role", "cell");
  action.append(element("strong", bill.status || "Status unavailable"));
  if (bill.latestActionDate) {
    const date = element("time", formatDate(bill.latestActionDate));
    date.dateTime = bill.latestActionDate;
    const actionLabel = bill.latestAction && bill.latestAction !== bill.status ? `${bill.latestAction} · ` : "";
    const latest = element("p", `Latest action: ${actionLabel}`);
    latest.append(date);
    action.append(latest);
  }
  const verifiedDate = element("time", formatDate(bill.lastVerified));
  verifiedDate.dateTime = bill.lastVerified;
  const verified = element("p", "Verified: ", "tracker-meta");
  verified.append(verifiedDate);
  action.append(verified);
  row.append(identifier, proposal, action);
  return row;
}

function populateFilter(select, values) {
  for (const value of [...new Set(values.filter(Boolean))].sort()) {
    select.add(new Option(value, value));
  }
  select.closest("label").hidden = select.options.length < 3;
}

async function loadTracker() {
  try {
    const response = await fetch("../data/bills.json");
    if (!response.ok) throw new Error("Could not fetch bill records");
    const bills = await response.json();
    if (!bills.length) {
      message.textContent = "No bill records are available yet.";
      return;
    }
    const newest = bills.map(bill => bill.lastVerified).sort().at(-1);
    const entries = bills.map(bill => ({
      bill,
      keywords: normalize([bill.billNumber, bill.title, bill.summary, bill.topic, ...bill.authors].join(" ")),
    }));
    populateFilter(topic, bills.map(bill => bill.topic));
    populateFilter(statusFilter, bills.map(bill => bill.status));

    function render() {
      const terms = normalize(search.value).split(" ").filter(Boolean);
      const matches = entries.filter(({ bill, keywords }) =>
        (!topic.value || topic.value === bill.topic) &&
        (!statusFilter.value || statusFilter.value === bill.status) &&
        terms.every(term => keywords.includes(term))
      );
      rows.replaceChildren(...matches.map(({ bill }) => billRow(bill)));
      table.hidden = matches.length === 0;
      message.textContent = matches.length
        ? `${matches.length} of ${bills.length} bills · Records last checked ${formatDate(newest)}`
        : "No bills match your search. Try a different term or reset the filters.";
    }

    filters.addEventListener("input", render);
    filters.addEventListener("submit", event => event.preventDefault());
    filters.addEventListener("reset", event => {
      event.preventDefault();
      search.value = topic.value = statusFilter.value = "";
      render();
      search.focus();
    });
    render();
    filters.hidden = false;
  } catch {
    const source = element("a", "Texas Legislature Online");
    source.href = "https://capitol.texas.gov/";
    message.replaceChildren("The tracker is temporarily unavailable. Look up bills on ", source, ".");
  }
}

loadTracker();
