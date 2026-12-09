// Service Status Filter

const statusFilter = document.getElementById("statusFilter");

const serviceRows = document.querySelectorAll("#serviceTable tr");

statusFilter.addEventListener("change", function () {

    const selectedStatus = statusFilter.value;

    serviceRows.forEach(function (row) {

        const serviceStatus = row.getAttribute("data-status");

        if (selectedStatus === "All" || selectedStatus === serviceStatus) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});


// Incident Report Form

const incidentForm = document.getElementById("incidentForm");

