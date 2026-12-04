
document.addEventListener("DOMContentLoaded", function () {

    // JANASEVA GOVERNMENT SCHEMES

    const schemes = [
        {
            name: "National Scholarship Portal",
            category: "Education",
            icon: "🎓",
            description: "Explore scholarships for eligible students to support their education.",
            link: "https://scholarships.gov.in/"
        },
        {
            name: "PM-KISAN",
            category: "Agriculture",
            icon: "🌾",
            description: "Financial assistance scheme for eligible farmer families.",
            link: "https://pmkisan.gov.in/"
        },
        {
            name: "MGNREGA",
            category: "Employment",
            icon: "💼",
            description: "Provides a legal guarantee of wage employment to eligible rural households.",
            link: "https://nrega.nic.in/"
        },
        {
            name: "Ayushman Bharat PM-JAY",
            category: "Healthcare",
            icon: "🏥",
            description: "Government-funded health coverage for eligible families.",
            link: "https://pmjay.gov.in/"
        },
        {
            name: "Pradhan Mantri Mudra Yojana",
            category: "Financial Assistance",
            icon: "💰",
            description: "Explore loans for eligible small business and micro-enterprise activities.",
            link: "https://www.mudra.org.in/"
        },
        {
            name: "PM Fasal Bima Yojana",
            category: "Agriculture",
            icon: "🌱",
            description: "Crop insurance scheme for eligible farmers.",
            link: "https://pmfby.gov.in/"
        }
    ];

    // DISPLAY SCHEMES

    const schemeList = document.getElementById("schemeList");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!schemeList || !searchInput || !categoryFilter) {
        console.error("JanaSeva: Required HTML elements are missing.");
        return;
    }

    function displaySchemes(list) {

        schemeList.innerHTML = "";

        if (list.length === 0) {
            schemeList.innerHTML =
                "<p class='no-results'>No schemes found. Try another search.</p>";
            return;
        }

        list.forEach(scheme => {

            const card = document.createElement("div");
            card.className = "scheme-card";

            const heading = document.createElement("h3");
            heading.textContent = scheme.icon + " " + scheme.name;

            const category = document.createElement("span");
            category.className = "scheme-category";
            category.textContent = scheme.category;

            const description = document.createElement("p");
            description.textContent = scheme.description;

            const link = document.createElement("a");
            link.href = scheme.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Official Website →";
            link.className = "scheme-link";

            card.appendChild(heading);
            card.appendChild(category);
            card.appendChild(description);
            card.appendChild(link);

            schemeList.appendChild(card);
        });
    }

    // SEARCH AND FILTER

    function filterSchemes() {

        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        const filtered = schemes.filter(scheme => {

            const matchesSearch =
                scheme.name.toLowerCase().includes(searchText) ||
                scheme.category.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                scheme.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        displaySchemes(filtered);
    }

    // EVENT LISTENERS

    searchInput.addEventListener("input", filterSchemes);
    categoryFilter.addEventListener("change", filterSchemes);

    // SHOW ALL SCHEMES INITIALLY

    displaySchemes(schemes);

    console.log("JanaSeva: Six schemes loaded successfully!");

});

