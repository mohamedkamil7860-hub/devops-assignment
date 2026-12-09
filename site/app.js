const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("serviceTable");
const filter = document.getElementById("statusFilter");
const emptyState = document.getElementById("emptyState");

function renderServices(selectedStatus = "all") {

    let filtered = services;

    if (selectedStatus !== "all") {
        filtered = services.filter(
            service => service.status === selectedStatus
        );
    }

    tableBody.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }

    filtered.forEach(service => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.name}</td>
            <td>
                <span class="badge ${service.status.toLowerCase()}">
                    ${service.status}
                </span>
            </td>
            <td>${service.update}</td>
        `;

        tableBody.appendChild(row);
    });
}

renderServices();

filter.addEventListener("change", () => {
    renderServices(filter.value);
});

const form = document.getElementById("incident-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const service = document.getElementById("service").value;
    const summary = document.getElementById("summary").value.trim();

    const serviceError = document.getElementById("serviceError");
    const summaryError = document.getElementById("summaryError");
    const message = document.getElementById("message");

    serviceError.textContent = "";
    summaryError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (!service) {
        serviceError.textContent = "Please select a service.";
        valid = false;
    }

    if (
        summary.length < 10 ||
        summary.length > 120
    ) {
        summaryError.textContent =
            "Summary must be between 10 and 120 characters.";
        valid = false;
    }

    if (!valid) {
        return;
    }

    message.style.color = "green";
    message.textContent =
        `Demo report accepted for ${service}`;

    form.reset();
});