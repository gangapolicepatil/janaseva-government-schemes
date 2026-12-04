
const governmentSchemes = [

    // 1. National Scholarship Portal
    {
        id: 1,
        name: "National Scholarship Portal",
        category: "Education",
        occupation: "Student",

        // Example filters only; verify individual scholarship rules
        minAge: 18,
        maxAge: 30,
        education: ["Undergraduate"],
        eligibleCourses: ["Engineering", "BCA"],

        benefits: "Provides access to various government scholarship opportunities.",

        eligibility: "Eligibility depends on the individual scholarship.",

        documents: [
            "Aadhaar card",
            "Educational marks card",
            "Bank account details",
            "Income certificate, if required"
        ],

        officialLink: "https://scholarships.gov.in/"
    },

    // 2. PM-KISAN
    {
        id: 2,
        name: "PM-KISAN",
        category: "Agriculture",
        occupation: "Farmer",

        minAge: 18,
        maxAge: 100,

        benefits: "Eligible farmer families receive financial assistance of ₹6,000 per year.",

        eligibility: "Eligible landholding farmer families, subject to scheme exclusions.",

        documents: [
            "Aadhaar card",
            "Land records",
            "Bank account details"
        ],

        officialLink: "https://pmkisan.gov.in/"
    },

    // 3. PM Fasal Bima Yojana
    {
        id: 3,
        name: "PM Fasal Bima Yojana",
        category: "Agriculture",
        occupation: "Farmer",

        minAge: 18,
        maxAge: 100,

        benefits: "Provides crop insurance protection against specified crop losses.",

        eligibility: "Eligibility depends on notified crops, areas and applicable scheme rules.",

        documents: [
            "Aadhaar card",
            "Land or tenancy documents, as applicable",
            "Bank account details",
            "Sowing details"
        ],

        officialLink: "https://pmfby.gov.in/"
    },

    // 4. Pradhan Mantri Mudra Yojana
    {
        id: 4,
        name: "Pradhan Mantri Mudra Yojana",
        category: "Business",
        occupation: "Self Employed",

        minAge: 18,
        maxAge: 100,

        benefits: "Provides business loans through participating lending institutions.",

        eligibility: "For eligible non-corporate, non-farm small and micro enterprises.",

        documents: [
            "Identity proof",
            "Address proof",
            "Business details",
            "Bank documents"
        ],

        officialLink: "https://www.mudra.org.in/"
    }

];

// Make schemes available to eligibility.js
window.schemes = governmentSchemes;
