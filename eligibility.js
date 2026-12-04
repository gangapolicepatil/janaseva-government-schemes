
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const form = document.getElementById("eligibilityForm");
    const result = document.getElementById("eligibilityResult");

    const occupation = document.getElementById("occupation");
    const education = document.getElementById("education");
    const ageInput = document.getElementById("age");
    const incomeInput = document.getElementById("income");
    const categoryInput = document.getElementById("category");
    const stateInput = document.getElementById("state");

    const extraQuestions = document.getElementById("extraQuestions");
    const extraLabel = document.getElementById("extraLabel");
    const extraDetail = document.getElementById("extraDetail");

    if (!form || !result || !occupation || !education ||
        !extraQuestions || !extraLabel || !extraDetail) {
        console.error("Eligibility form elements are missing.");
        return;
    }

    // =====================================
    // 2. OCCUPATION QUESTIONS
    // =====================================

    const occupationQuestions = {

        "Student": {
            label: "Select your current course"
        },

        "Farmer": {
            label: "Do you own agricultural land?",
            options: [
                "Yes",
                "No",
                "Cultivating leased land"
            ]
        },

        "Self Employed": {
            label: "Select your business type",
            options: [
                "Small Business",
                "Shop",
                "Manufacturing",
                "Service Business",
                "Other"
            ]
        },

        "Unemployed": {
            label: "Where do you live?",
            options: [
                "Rural",
                "Urban"
            ]
        },

        "Private Employee": {
            label: "Select your employment type",
            options: [
                "Full Time",
                "Part Time",
                "Contract"
            ]
        },

        "Government Employee": {
            label: "Select your employment type",
            options: [
                "State Government",
                "Central Government",
                "Other"
            ]
        },

        "Other": {
            label: "Select your details",
            options: [
                "Other"
            ]
        }
    };

    // =====================================
    // 3. STUDENT COURSE OPTIONS
    // =====================================

    const courseOptions = {

        "Below 10th": [
            "School Education"
        ],

        "10th Pass": [
            "PUC / 11th-12th",
            "Diploma"
        ],

        "12th Pass": [
            "Diploma",
            "Engineering",
            "B.A.",
            "B.Sc.",
            "B.Com",
            "BCA",
            "Other"
        ],

        "Diploma": [
            "Diploma"
        ],

        "Undergraduate": [
            "Engineering",
            "B.A.",
            "B.Sc.",
            "B.Com",
            "BCA",
            "Other"
        ],

        "Postgraduate": [
            "M.Tech",
            "M.A.",
            "M.Sc.",
            "M.Com",
            "MBA",
            "Other"
        ],

        "Other": [
            "Other"
        ]
    };

    // =====================================
    // 4. UPDATE ADDITIONAL INFORMATION
    // =====================================

    function updateExtraQuestions() {

        const selected = occupationQuestions[occupation.value];

        extraDetail.innerHTML =
            '<option value="">Select an option</option>';

        if (!selected) {

            extraQuestions.style.display = "none";
            extraDetail.required = false;

            return;
        }

        extraQuestions.style.display = "block";

        extraLabel.textContent = selected.label;

        let options = selected.options || [];

        if (occupation.value === "Student") {

            options = courseOptions[education.value] || ["Other"];
        }

        options.forEach(function (option) {

            const item = document.createElement("option");

            item.value = option;
            item.textContent = option;

            extraDetail.appendChild(item);

        });

        extraDetail.required = true;
    }

    occupation.addEventListener("change", updateExtraQuestions);

    education.addEventListener("change", updateExtraQuestions);

    updateExtraQuestions();

    // =====================================
    // 5. HELPER FUNCTIONS
    // =====================================

    function matchesValue(schemeValue, userValue) {

        if (schemeValue === undefined ||
            schemeValue === null ||
            schemeValue === "" ||
            schemeValue === "All") {
            return true;
        }

        if (!userValue) return false;

        if (Array.isArray(schemeValue)) {

            return schemeValue.some(function (value) {
                return String(value).toLowerCase() ===
                       String(userValue).toLowerCase();
            });

        }

        return String(schemeValue).toLowerCase() ===
               String(userValue).toLowerCase();
    }

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[char];
        });
    }

    function getSchemes() {

        if (Array.isArray(window.schemes)) {
            return window.schemes;
        }

        if (typeof schemes !== "undefined" &&
            Array.isArray(schemes)) {
            return schemes;
        }

        return [];
    }

    // =====================================
    // 6. CHECK ELIGIBILITY
    // =====================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const age = Number(ageInput.value);
        const income = Number(incomeInput.value);

        const selectedOccupation = occupation.value;
        const selectedEducation = education.value;
        const selectedCategory = categoryInput.value;
        const selectedState = stateInput.value;
        const selectedCourse = extraDetail.value;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const allSchemes = getSchemes();

        if (allSchemes.length === 0) {

            result.innerHTML = `
                <h3>No scheme data found.</h3>
                <p>Please check your schemes.js file.</p>
            `;

            return;
        }

        // =================================
        // 7. FILTER MATCHING SCHEMES
        // =================================

        const matchingSchemes = allSchemes.filter(function (scheme) {

            // Occupation
            if (!matchesValue(
                scheme.occupation,
                selectedOccupation
            )) {
                return false;
            }

            // State
            if (!matchesValue(
                scheme.state,
                selectedState
            )) {
                return false;
            }

            // Category
            if (!matchesValue(
                scheme.categoryEligibility ?? scheme.applicableCategory,
                selectedCategory
            )) {
                return false;
            }

            // Education
            if (!matchesValue(
                scheme.education,
                selectedEducation
            )) {
                return false;
            }

            // Age limits
           // Age eligibility
if (scheme.minAge == null || scheme.maxAge == null) {
    return false;
}

if (age < Number(scheme.minAge) ||
    age > Number(scheme.maxAge)) {
    return false;
}

            // Income limits
            if (scheme.maxIncome != null &&
                income > Number(scheme.maxIncome)) {
                return false;
            }

            if (scheme.minIncome != null &&
                income < Number(scheme.minIncome)) {
                return false;
            }

            // Additional information
            const additionalRequirement =
                scheme.additionalInfo ??
                scheme.course ??
                scheme.businessType ??
                scheme.employmentType ??
                scheme.landOwnership ??
                scheme.residence;

            if (additionalRequirement &&
                !matchesValue(additionalRequirement, selectedCourse)) {
                return false;
            }

            return true;

        });

        // =================================
        // 8. NO MATCHING SCHEMES
        // =================================

        if (matchingSchemes.length === 0) {

            result.innerHTML = `
                <div style="
                    background:white;
                    padding:25px;
                    border-radius:12px;
                    box-shadow:0 4px 15px #0001;
                ">

                    <h3 style="color:#125b96;">
                        No Matching Schemes Found
                    </h3>

                    <p style="margin-top:10px;color:#64748b;">
                        Sorry! We could not find schemes matching
                        all the available eligibility criteria.
                    </p>

                    <p style="margin-top:10px;">
                        Please explore the Government Portals
                        for more opportunities.
                    </p>

                </div>
            `;

            return;
        }

        // =================================
        // 9. DISPLAY MATCHING SCHEMES
        // =================================

        result.innerHTML = `

            <h2 style="
                color:#125b96;
                margin-bottom:10px;
            ">
                Government Schemes For You
            </h2>

            <p style="
                color:#64748b;
                margin-bottom:20px;
            ">
                We found ${matchingSchemes.length}
                potential matching scheme(s).
                Verify the official eligibility rules before applying.
            </p>

            ${matchingSchemes.map(function (scheme) {

                const documents = Array.isArray(scheme.documents)
                    ? scheme.documents
                    : [];

                const officialLink = scheme.officialLink || "";

                return `

                    <div style="
                        background:white;
                        padding:22px;
                        margin:15px 0;
                        border-radius:12px;
                        box-shadow:0 4px 15px #0001;
                        text-align:left;
                    ">

                        <span style="
                            background:#fff4d6;
                            color:#946200;
                            padding:5px 10px;
                            border-radius:20px;
                            font-size:12px;
                        ">
                            Potential Match – Verify Eligibility
                        </span>

                        <h3 style="
                            color:#125b96;
                            margin-top:15px;
                        ">
                            ${escapeHTML(scheme.name)}
                        </h3>

                        <p style="margin-top:10px;">
                            <strong>Category:</strong>
                            ${escapeHTML(scheme.category)}
                        </p>

                        <p style="margin-top:10px;">
                            <strong>Benefits:</strong>
                            ${escapeHTML(scheme.benefits)}
                        </p>

                        <p style="margin-top:10px;">
                            <strong>Eligibility:</strong>
                            ${escapeHTML(scheme.eligibility)}
                        </p>

                        <p style="margin-top:10px;">
                            <strong>Required Documents:</strong>
                        </p>

                        <ul style="padding-left:22px;margin-top:8px;">
                            ${documents.map(function (doc) {
                                return `<li>${escapeHTML(doc)}</li>`;
                            }).join("")}
                        </ul>

                        ${officialLink.startsWith("https://") ||
                          officialLink.startsWith("http://")
                            ? `
                                <a href="${escapeHTML(officialLink)}"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   style="
                                       background:#125b96;
                                       color:white;
                                       padding:11px 18px;
                                       border-radius:7px;
                                       text-decoration:none;
                                       display:inline-block;
                                       margin-top:18px;
                                   ">
                                    Visit Official Website ↗
                                </a>
                            `
                            : ""
                        }

                    </div>

                `;

            }).join("")}

            <p style="
                font-size:13px;
                color:#64748b;
                margin-top:20px;
            ">
                These are suggested schemes, not confirmed eligibility.
                Please verify the official rules before applying.
            </p>

        `;

        result.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});
