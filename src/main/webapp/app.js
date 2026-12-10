const STORAGE_KEY = "serviceTicketsV3";

const STATUS_TEXT = {
    "Open": "We have your ticket and it is in line for a technician.",
    "In Progress": "A technician is working on your device now.",
    "Waiting": "We are waiting on a part or a reply from you.",
    "Closed": "Your repair is finished. Your device is ready for pickup."
};

let tickets = loadTickets();
let currentNumber = null;
let sortKey = "created";
let sortDir = "desc";

function loadTickets() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    const seed = copySeed();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
}

function copySeed() {
    return JSON.parse(JSON.stringify(SEED_TICKETS));
}

function saveTickets() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function esc(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(iso) {
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function formatDateTime(iso) {
    return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function ageDays(ticket) {
    const end = ticket.status === "Closed" && ticket.closed ? new Date(ticket.closed) : new Date();
    return Math.max(0, Math.floor((end - new Date(ticket.created)) / 86400000));
}

function ageText(ticket) {
    const days = ageDays(ticket);
    return days === 1 ? "1 day" : days + " days";
}

function badge(status) {
    const cls = status.toLowerCase().replace(" ", "-");
    return `<span class="badge ${cls}">${status}</span>`;
}

function ticketLabel(ticket) {
    return "Service Ticket #" + ticket.number;
}

function fullName(ticket) {
    return ticket.firstName + " " + ticket.lastName;
}

function deviceName(ticket) {
    return (ticket.brand + " " + ticket.model).trim();
}

function contactValue(ticket) {
    return ticket.contactMethod === "email" ? ticket.email : ticket.phone;
}

function techName(id) {
    const tech = TECHNICIANS.find(t => t.id === id);
    return tech ? tech.name : "Unknown";
}

function techNames(ticket) {
    return ticket.technicians.length ? ticket.technicians.map(techName).join(", ") : "Unassigned";
}

function findTicket(input) {
    const number = input.replace(/\D/g, "");
    return tickets.find(t => t.number === number);
}

function nextNumber() {
    const max = tickets.reduce((m, t) => Math.max(m, parseInt(t.number)), 1000);
    return String(max + 1);
}

function showView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === name));
    document.querySelectorAll(".tab").forEach(b => {
        const active = b.dataset.view === name || (name === "detail" && b.dataset.view === "list");
        b.classList.toggle("active", active);
    });
    if (name === "list") {
        renderList();
    }
}

document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => showView(btn.dataset.view));
});

const intakeForm = document.getElementById("intakeForm");
const intakeResult = document.getElementById("intakeResult");

intakeForm.addEventListener("submit", e => {
    e.preventDefault();
    const form = new FormData(intakeForm);
    const ticket = {
        number: nextNumber(),
        firstName: form.get("firstName").trim(),
        lastName: form.get("lastName").trim(),
        email: form.get("email").trim(),
        phone: form.get("phone").trim(),
        contactMethod: form.get("contactMethod"),
        deviceType: form.get("deviceType"),
        brand: form.get("brand").trim(),
        model: form.get("model").trim(),
        problem: form.get("problem").trim(),
        status: "Open",
        created: new Date().toISOString(),
        technicians: [],
        customerNotes: [],
        internalNotes: []
    };
    logActivity(ticket, "Ticket created from the customer intake form.");
    tickets.push(ticket);
    saveTickets();
    intakeResult.innerHTML = `
        <h3>Thank you, ${esc(fullName(ticket))}.</h3>
        <p>Your service request for your ${esc(deviceName(ticket))} has been received. Your ticket number is:</p>
        <div class="big-number">${ticketLabel(ticket)}</div>
        <p>Please save this number. Use the <strong>Check Status</strong> tab with this number and your last name to see updates on your repair.</p>`;
    intakeResult.classList.remove("hidden");
    intakeForm.reset();
});

document.getElementById("lookupForm").addEventListener("submit", e => {
    e.preventDefault();
    const ticket = findTicket(document.getElementById("lookupInput").value);
    const lastName = document.getElementById("lookupLastName").value.trim().toLowerCase();
    const result = document.getElementById("lookupResult");
    if (!ticket || ticket.lastName.toLowerCase() !== lastName) {
        result.innerHTML = `<div class="card">We could not find a ticket with that number and last name. Please check both and try again.</div>`;
        return;
    }
    const notes = ticket.customerNotes.length
        ? ticket.customerNotes.map(n => `<li>${esc(n.text)}<small>${formatDateTime(n.date)}</small></li>`).join("")
        : "<li>No updates yet.</li>";
    result.innerHTML = `
        <div class="card">
            <h3>${ticketLabel(ticket)}</h3>
            <p><strong>${esc(deviceName(ticket))}</strong> (${esc(ticket.deviceType)})</p>
            <p>${esc(ticket.problem)}</p>
            <p>Status: ${badge(ticket.status)}</p>
            <p class="status-text">${STATUS_TEXT[ticket.status]}</p>
            <p class="hint">Dropped off ${formatDate(ticket.created)}</p>
            <h3>Updates from your technician</h3>
            <ul class="notes">${notes}</ul>
        </div>`;
});

document.getElementById("filterTech").innerHTML =
    `<option value="All">All</option><option value="none">Unassigned</option>` +
    TECHNICIANS.map(tech => `<option value="${tech.id}">${esc(tech.name)}</option>`).join("");

document.getElementById("filterStatus").value = "All";
document.getElementById("filterTech").value = "All";
document.getElementById("searchInput").value = "";
document.getElementById("filterStatus").addEventListener("change", renderList);
document.getElementById("filterTech").addEventListener("change", renderList);
document.getElementById("searchInput").addEventListener("input", renderList);

function matchesTech(ticket, techFilter) {
    if (techFilter === "All") {
        return true;
    }
    if (techFilter === "none") {
        return ticket.technicians.length === 0;
    }
    return ticket.technicians.includes(techFilter);
}

document.querySelectorAll("th.sortable").forEach(th => {
    th.addEventListener("click", () => {
        if (sortKey === th.dataset.sort) {
            sortDir = sortDir === "asc" ? "desc" : "asc";
        } else {
            sortKey = th.dataset.sort;
            sortDir = "desc";
        }
        renderList();
    });
});

function matchesSearch(ticket, query) {
    if (!query) {
        return true;
    }
    const digits = query.replace(/\D/g, "");
    return fullName(ticket).toLowerCase().includes(query) || (digits !== "" && ticket.number.includes(digits));
}

function sortValue(ticket) {
    return sortKey === "age" ? ageDays(ticket) : new Date(ticket.created).getTime();
}

function updateArrows() {
    document.querySelectorAll("th.sortable").forEach(th => {
        const arrow = th.querySelector(".arrow");
        const active = th.dataset.sort === sortKey;
        arrow.textContent = active ? (sortDir === "asc" ? "▲" : "▼") : "↕";
        arrow.classList.toggle("inactive", !active);
    });
}

function renderSummary(filter) {
    const groups = ["All", "Open", "In Progress", "Waiting", "Closed"];
    document.getElementById("statusSummary").innerHTML = groups.map(status => {
        const count = status === "All" ? tickets.length : tickets.filter(t => t.status === status).length;
        const label = status === "All" ? "All tickets" : status;
        return `<button class="${status === filter ? "active" : ""}" data-status="${status}"><strong>${count}</strong><span>${label}</span></button>`;
    }).join("");
}

document.getElementById("statusSummary").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (btn) {
        document.getElementById("filterStatus").value = btn.dataset.status;
        renderList();
    }
});

function renderList() {
    const filter = document.getElementById("filterStatus").value;
    renderSummary(filter);
    const techFilter = document.getElementById("filterTech").value;
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    let list = tickets.filter(t => (filter === "All" || t.status === filter) && matchesTech(t, techFilter) && matchesSearch(t, query));
    list.sort((a, b) => sortDir === "asc" ? sortValue(a) - sortValue(b) : sortValue(b) - sortValue(a));
    updateArrows();
    document.getElementById("ticketCount").textContent = list.length + " ticket(s)";
    const rows = document.getElementById("ticketRows");
    if (!list.length) {
        rows.innerHTML = `<tr><td colspan="8">No tickets match your search.</td></tr>`;
        return;
    }
    rows.innerHTML = list.map(t => `
        <tr data-number="${t.number}">
            <td><strong>#${t.number}</strong></td>
            <td>${esc(fullName(t))}</td>
            <td>${esc(t.brand)} ${esc(t.deviceType)}</td>
            <td class="clip" title="${esc(t.problem).replace(/"/g, "&quot;")}">${esc(t.problem)}</td>
            <td class="techs">${t.technicians.length ? t.technicians.map(id => esc(techName(id).split(" ")[0])).join(", ") : `<span class="hint">Unassigned</span>`}</td>
            <td>${badge(t.status)}</td>
            <td>${formatDate(t.created)}</td>
            <td>${ageText(t)}</td>
        </tr>`).join("");
    rows.querySelectorAll("tr").forEach(tr => {
        tr.addEventListener("click", () => openDetail(tr.dataset.number));
    });
}

function currentTicket() {
    return tickets.find(t => t.number === currentNumber);
}

function openDetail(number) {
    currentNumber = number;
    renderDetail();
    showView("detail");
}

function renderDetail() {
    const t = currentTicket();
    const contact = t.contactMethod === "email" ? "Email" : "Text message";
    document.getElementById("detailInfo").innerHTML = `
        <h2>${ticketLabel(t)} ${badge(t.status)}</h2>
        <div class="info-grid">
            <div><span>Customer</span>${esc(fullName(t))}</div>
            <div><span>Email</span>${esc(t.email)}</div>
            <div><span>Phone</span>${esc(t.phone)}</div>
            <div><span>Preferred contact</span>${contact}</div>
            <div><span>Device type</span>${esc(t.deviceType)}</div>
            <div><span>Brand</span>${esc(t.brand)}</div>
            <div><span>Model</span>${esc(t.model || "Not given")}</div>
            <div><span>Created</span>${formatDateTime(t.created)}</div>
            <div><span>Age</span>${ageText(t)}</div>
            <div><span>Assigned technicians</span>${esc(techNames(t))}</div>
            <div class="wide"><span>Problem description</span>${esc(t.problem)}</div>
        </div>`;
    document.getElementById("statusSelect").value = t.status;
    document.getElementById("customerNotes").innerHTML = noteItems(t.customerNotes);
    document.getElementById("internalNotes").innerHTML = noteItems(t.internalNotes);
    document.getElementById("techChecks").innerHTML = TECHNICIANS.map(tech => `
        <label class="inline">
            <input type="checkbox" value="${tech.id}" ${t.technicians.includes(tech.id) ? "checked" : ""}>
            <span>${esc(tech.name)}<small>${esc(tech.specialty)}</small></span>
        </label>`).join("");
}

function logActivity(ticket, text) {
    ticket.internalNotes.push({ text: text, date: new Date().toISOString(), auto: true });
}

document.getElementById("techChecks").addEventListener("change", () => {
    const t = currentTicket();
    const before = t.technicians;
    const after = [...document.querySelectorAll("#techChecks input:checked")].map(c => c.value);
    after.filter(id => !before.includes(id)).forEach(id => logActivity(t, techName(id) + " was assigned."));
    before.filter(id => !after.includes(id)).forEach(id => logActivity(t, techName(id) + " was unassigned."));
    t.technicians = after;
    saveTickets();
    renderDetail();
});

function noteItems(notes) {
    if (!notes.length) {
        return "<li class=\"hint\">No notes yet.</li>";
    }
    return notes.map(n => `<li class="${n.auto ? "auto" : ""}">${esc(n.text)}<small>${formatDateTime(n.date)}</small></li>`).join("");
}

document.getElementById("backBtn").addEventListener("click", () => showView("list"));

document.getElementById("statusForm").addEventListener("submit", e => {
    e.preventDefault();
    const t = currentTicket();
    const newStatus = document.getElementById("statusSelect").value;
    if (newStatus === t.status) {
        alert("The ticket already has this status.");
        return;
    }
    logActivity(t, `Status changed from ${t.status} to ${newStatus}.`);
    t.status = newStatus;
    if (newStatus === "Closed") {
        t.closed = new Date().toISOString();
    } else {
        delete t.closed;
    }
    saveTickets();
    renderDetail();
    showMessage(t, "status");
});

document.getElementById("noteForm").addEventListener("submit", e => {
    e.preventDefault();
    const t = currentTicket();
    const textBox = document.getElementById("noteText");
    const text = textBox.value.trim();
    if (!text) {
        return;
    }
    const type = document.querySelector("input[name=noteType]:checked").value;
    const note = { text: text, date: new Date().toISOString() };
    if (type === "customer") {
        t.customerNotes.push(note);
    } else {
        t.internalNotes.push(note);
    }
    saveTickets();
    textBox.value = "";
    renderDetail();
    if (type === "customer") {
        showMessage(t, "note", text);
    }
});

function showMessage(t, kind, noteText) {
    const firstName = t.firstName;
    const preview = document.getElementById("messagePreview");
    if (t.contactMethod === "email") {
        const subject = kind === "status"
            ? `${ticketLabel(t)} is now ${t.status}`
            : `New update on ${ticketLabel(t)}`;
        const main = kind === "status"
            ? `<p>The status of your repair ticket has changed to <strong>${t.status}</strong>.</p><p>${STATUS_TEXT[t.status]}</p>`
            : `<p>Your technician added a note to your repair ticket:</p><p><em>"${esc(noteText)}"</em></p>`;
        preview.innerHTML = `
            <div class="mock-label">Email preview - not sent</div>
            <div class="email-mock">
                <div class="email-head">
                    <div><strong>From:</strong> FixIt PC Repair &lt;updates@fixitpc.example&gt;</div>
                    <div><strong>To:</strong> ${esc(contactValue(t))}</div>
                    <div><strong>Subject:</strong> ${subject}</div>
                </div>
                <div class="email-body">
                    <p>Hi ${esc(firstName)},</p>
                    ${main}
                    <p>${ticketLabel(t)}<br>Device: ${esc(deviceName(t))}<br>Status: ${t.status}</p>
                    <p>You can check your status any time with your ticket number.</p>
                    <p>Thank you,<br>FixIt PC Repair</p>
                </div>
            </div>`;
    } else {
        const main = kind === "status"
            ? `${ticketLabel(t)} is now ${t.status}. ${STATUS_TEXT[t.status]}`
            : `new note on ${ticketLabel(t)}: "${esc(noteText)}"`;
        preview.innerHTML = `
            <div class="mock-label">Text message preview - not sent</div>
            <div class="phone">
                <div class="phone-top">To: ${esc(contactValue(t))}</div>
                <div class="bubble">FixIt PC Repair: Hi ${esc(firstName)}, ${main} Reply STOP to opt out.</div>
            </div>`;
    }
    document.getElementById("modal").classList.remove("hidden");
}

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modal").classList.add("hidden");
});

document.getElementById("modal").addEventListener("click", e => {
    if (e.target.id === "modal") {
        document.getElementById("modal").classList.add("hidden");
    }
});

document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("Reset all tickets back to the 15 demo tickets? Any changes will be lost.")) {
        return;
    }
    tickets = copySeed();
    saveTickets();
    currentNumber = null;
    intakeResult.classList.add("hidden");
    document.getElementById("lookupResult").innerHTML = "";
    document.getElementById("filterStatus").value = "All";
    document.getElementById("filterTech").value = "All";
    document.getElementById("searchInput").value = "";
    showView("list");
});
