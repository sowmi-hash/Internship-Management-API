
let internships = [];

// Get HTML elements
const clearSearch = document.getElementById("clearSearch");
const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const resultCount = document.getElementById("resultCount");
// Load internship data from JSON
async function loadInternships() {
    internshipList.innerHTML =
        '<p class="no-results" role="status">Loading internships...</p>';

    try {
        const response = await fetch("http://localhost:3000/api/internships?limit=100");

        if (!response.ok) {
            throw new Error("Unable to load internship data");
        }

        const data = await response.json();

if (!data.success || !Array.isArray(data.data)) {
    throw new Error("Invalid internship data");
}
internships = data.data;

populateInternshipDropdown();

displayInternships(internships);

    } catch (error) {
    internshipList.innerHTML = `
        <p class="no-results" role="alert">
            Unable to load internships.
            <button onclick="loadInternships()">Retry</button>
        </p>
    `;

    console.error(error);
    }
}
// Populate application dropdown
function populateInternshipDropdown() {
    const internshipSelect = document.getElementById("internshipId");

    internshipSelect.innerHTML =
        '<option value="">Choose an internship</option>';

    const availableInternships = internships.filter(internship =>
        internship.applications_open === 1 &&
        internship.openings > 0
    );

    availableInternships.forEach(internship => {
        const option = document.createElement("option");

        option.value = internship.id;
        option.textContent = internship.title;

        internshipSelect.appendChild(option);
    });
}
// Display internship cards

// Display internship cards
function displayInternships(data) {
    internshipList.innerHTML = "";

    resultCount.textContent =
        `Showing ${data.length} internship${data.length !== 1 ? "s" : ""}`;

    if (data.length === 0) {
        internshipList.innerHTML =
            '<p class="no-results" role="status">No internships found. Try another search.</p>';
        return;
    }

    data.forEach(internship => {
        const card = document.createElement("div");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const id = document.createElement("p");
        id.textContent = "ID: " + internship.id;

        const domain = document.createElement("p");
        domain.textContent = "Domain: " + internship.domain;

        const mode = document.createElement("span");
        mode.className =
            "mode-badge mode-" + internship.mode.toLowerCase().replace(/\s+/g, "-");
        mode.textContent = internship.mode;

        const location = document.createElement("p");
        location.textContent = "Location: " + internship.location;

        const skills = document.createElement("p");
        const skillList = JSON.parse(internship.skills || "[]");
        skills.textContent = "Skills: " + skillList.join(", ");

        const openings = document.createElement("p");
        openings.textContent = "Openings: " + internship.openings;

        const status = document.createElement("p");
        status.textContent = internship.applications_open === 1 &&
            internship.openings > 0
            ? "Applications: Open"
            : "Applications: Closed";

        card.append(
            title,
            id,
            domain,
            mode,
            location,
            skills,
            openings,
            status
        );

        internshipList.appendChild(card);
    });
}
// Search and filter internships
function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filteredData = internships.filter(internship => {

        const skills = JSON.parse(internship.skills || "[]");

        const searchableText = [
            internship.id,
            internship.title,
            internship.domain,
            internship.mode,
            internship.location,
            skills.join(" "),
            internship.openings,
            internship.applications_open === 1 ? "open" : "closed"
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredData);
}
// Listen for user actions
searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);
clearSearch.addEventListener("click", function () {
    searchInput.value = "";
    domainFilter.value = "all";
    filterInternships();
});

// Load data when page opens
loadInternships();
const applicationForm = document.getElementById("applicationForm");
const applicationMessage = document.getElementById("applicationMessage");

applicationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const internshipId = document.getElementById("internshipId").value;
    const applicantName = document.getElementById("applicantName").value.trim();
    const applicantEmail = document.getElementById("applicantEmail").value.trim();

    applicationMessage.textContent = "Submitting application...";

    try {
        const response = await fetch("http://localhost:3000/api/applications", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                internship_id: internshipId,
                applicant_name: applicantName,
                applicant_email: applicantEmail
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Application failed");
        }

        applicationMessage.textContent = data.message;
        applicationForm.reset();

    } catch (error) {
        applicationMessage.textContent = error.message;
    }
});
