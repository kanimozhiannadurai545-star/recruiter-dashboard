
let applications = [];

async function loadApplications() {
    const response = await fetch("/api/applications");
    applications = await response.json();

    // Update dashboard counts
    document.getElementById("totalCount").textContent = applications.length;

    document.getElementById("pendingCount").textContent =
        applications.filter(app => app.status === "pending").length;

    document.getElementById("openCount").textContent =
        applications.filter(app => app.status === "open").length;

    document.getElementById("closedCount").textContent =
        applications.filter(app => app.status === "closed").length;

    displayApplications(applications);
}

// Display application records

function displayApplications(data) {
    const table = document.getElementById("applicationTable");

    table.innerHTML = "";

    data.forEach(app => {
        const row = `
            <tr>
                <td>${app.application_id}</td>
                <td>${app.role}</td>
                <td>${app.status}</td>
                <td>${app.submitted_date}</td>
                <td>${app.reviewer_role}</td>
                <td>
                    <button onclick="viewApplication('${app.application_id}')">
                        View
                    </button>
                </td>
            </tr>
        `;

        table.innerHTML += row;
    });
}

function viewApplication(id) {
    const app = applications.find(item => item.application_id === id);

    document.getElementById("reviewId").textContent = app.application_id;
    document.getElementById("reviewRole").textContent = app.role;
    document.getElementById("reviewStatus").textContent = app.status;
    document.getElementById("reviewDate").textContent = app.submitted_date;
    document.getElementById("reviewerRole").textContent = app.reviewer_role;

    document.getElementById("reviewSection").style.display = "block";
}

document.getElementById("closeReview").addEventListener("click", function () {
    document.getElementById("reviewSection").style.display = "none";
});


// Filter applications by status
document.getElementById("statusFilter").addEventListener("change", function () {
    const selectedStatus = this.value;

    if (selectedStatus === "all") {
        displayApplications(applications);
    } else {
        const filteredApplications = applications.filter(
            app => app.status === selectedStatus
        );

        displayApplications(filteredApplications);
    }
});

// Load data when page opens
loadApplications();
