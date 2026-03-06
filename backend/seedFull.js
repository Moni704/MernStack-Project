const mongoose = require("mongoose");
const Course = require("./models/Course");
const Institute = require("./models/Institute");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

// 16 institutes - 4 per location
const institutesData = [
    // ========== ANNA NAGAR - 4 INSTITUTES ==========
    {
        name: "Billmon Academy",
        location: "Anna Nagar, Chennai",
        logo: "/logos/billmon_academy_logo_1769245377897.png",
        locationsCount: 3,
        yearEstablished: 2015,
        officialPartners: ["Google", "Microsoft", "Amazon", "TCS", "Infosys"],
        rating: 4.7,
        reviewsCount: 1250,
        about: "Billmon Academy is a premier IT training institute established in 2015.",
        contactDetails: {
            phone: "+91 98765 43210",
            email: "info@billmonacademy.com",
            address: "123, Main Road, Anna Nagar, Chennai - 600040",
            website: "www.billmonacademy.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "123, Main Road, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Tech Institute",
        location: "Anna Nagar, Chennai",
        logo: "/logos/tech_institute_logo_1769245397705.png",
        locationsCount: 4,
        yearEstablished: 2012,
        officialPartners: ["IBM", "Wipro", "Cognizant", "Accenture"],
        rating: 4.8,
        reviewsCount: 1580,
        about: "Tech Institute has been a leader in IT education since 2012.",
        contactDetails: {
            phone: "+91 98765 43211",
            email: "contact@techinstitute.com",
            address: "234, Tech Park, Anna Nagar, Chennai - 600040",
            website: "www.techinstitute.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "234, Tech Park, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Skill Pro Academy",
        location: "Anna Nagar, Chennai",
        logo: "/logos/skill_pro_academy_1769245413175.png",
        locationsCount: 2,
        yearEstablished: 2019,
        officialPartners: ["Infosys", "Tech Mahindra", "Mphasis"],
        rating: 4.6,
        reviewsCount: 890,
        about: "Skill Pro Academy offers industry-relevant IT courses with 100% placement support.",
        contactDetails: {
            phone: "+91 98765 43217",
            email: "info@skillpro.com",
            address: "456, 2nd Avenue, Anna Nagar, Chennai - 600040",
            website: "www.skillpro.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "456, 2nd Avenue, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "NextGen Coders",
        location: "Anna Nagar, Chennai",
        logo: "/logos/nextgen_coders_logo_1769245429257.png",
        locationsCount: 3,
        yearEstablished: 2020,
        officialPartners: ["Capgemini", "LTI", "Hexaware"],
        rating: 4.5,
        reviewsCount: 650,
        about: "NextGen Coders focuses on modern tech stacks and hands-on project training.",
        contactDetails: {
            phone: "+91 98765 43218",
            email: "contact@nextgencoders.com",
            address: "789, 3rd Main Road, Anna Nagar, Chennai - 600040",
            website: "www.nextgencoders.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "789, 3rd Main Road, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },

    // ========== T NAGAR - 4 INSTITUTES ==========
    {
        name: "Elite Tech Solutions",
        location: "T Nagar, Chennai",
        logo: "/logos/elite_tech_solutions_1769245444955.png",
        locationsCount: 3,
        yearEstablished: 2014,
        officialPartners: ["HCL", "Tech Mahindra", "L&T Infotech"],
        rating: 4.7,
        reviewsCount: 1120,
        about: "Elite Tech Solutions provides premium IT training.",
        contactDetails: {
            phone: "+91 98765 43213",
            email: "info@elitetech.com",
            address: "456, Elite Tower, T Nagar, Chennai - 600017",
            website: "www.elitetech.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "456, Elite Tower, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Smart Learning Center",
        location: "T Nagar, Chennai",
        logo: "/logos/smart_learning_center_1769245464068.png",
        locationsCount: 2,
        yearEstablished: 2016,
        officialPartners: ["Oracle", "SAP", "Salesforce"],
        rating: 4.6,
        reviewsCount: 970,
        about: "Smart Learning Center specializes in enterprise technology training.",
        contactDetails: {
            phone: "+91 98765 43219",
            email: "info@smartlearning.com",
            address: "234, Usman Road, T Nagar, Chennai - 600017",
            website: "www.smartlearning.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "234, Usman Road, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Apex IT Training",
        location: "T Nagar, Chennai",
        logo: "/logos/apex_it_training_1769245492970.png",
        locationsCount: 3,
        yearEstablished: 2017,
        officialPartners: ["Mindtree", "Persistent", "Zensar"],
        rating: 4.5,
        reviewsCount: 780,
        about: "Apex IT Training offers comprehensive full-stack development courses.",
        contactDetails: {
            phone: "+91 98765 43220",
            email: "contact@apexit.com",
            address: "567, Pondy Bazaar, T Nagar, Chennai - 600017",
            website: "www.apexit.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "567, Pondy Bazaar, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "TechnoSoft Institute",
        location: "T Nagar, Chennai",
        logo: "/logos/technosoft_institute_logo_1769245510789.png",
        locationsCount: 2,
        yearEstablished: 2018,
        officialPartners: ["Virtusa", "Syntel", "Polaris"],
        rating: 4.6,
        reviewsCount: 820,
        about: "TechnoSoft Institute provides quality IT education with placement assistance.",
        contactDetails: {
            phone: "+91 98765 43221",
            email: "info@technosoft.com",
            address: "890, Ranganathan Street, T Nagar, Chennai - 600017",
            website: "www.technosoft.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "890, Ranganathan Street, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" }
        ]
    },

    // ========== VELACHERY - 4 INSTITUTES ==========
    {
        name: "Code Masters Institute",
        location: "Velachery, Chennai",
        logo: "/logos/code_masters_institute_1769245526627.png",
        locationsCount: 2,
        yearEstablished: 2016,
        officialPartners: ["Oracle", "SAP", "Adobe", "Salesforce"],
        rating: 4.6,
        reviewsCount: 980,
        about: "Code Masters Institute specializes in cutting-edge technology training.",
        contactDetails: {
            phone: "+91 98765 43214",
            email: "info@codemasters.com",
            address: "789, Phoenix Mall Road, Velachery, Chennai - 600042",
            website: "www.codemasters.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "789, Phoenix Mall Road, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Digital Learning Hub",
        location: "Velachery, Chennai",
        logo: "/logos/digital_learning_hub_1769245544538.png",
        locationsCount: 3,
        yearEstablished: 2017,
        officialPartners: ["Capgemini", "DXC Technology", "Mindtree"],
        rating: 4.5,
        reviewsCount: 850,
        about: "Digital Learning Hub offers comprehensive tech courses with industry partnerships.",
        contactDetails: {
            phone: "+91 98765 43215",
            email: "contact@digitalhub.com",
            address: "321, Vijaya Nagar, Velachery, Chennai - 600042",
            website: "www.digitalhub.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "321, Vijaya Nagar, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Innovate Tech Academy",
        location: "Velachery, Chennai",
        logo: "/logos/innovate_tech_academy_1769245560816.png",
        locationsCount: 2,
        yearEstablished: 2019,
        officialPartners: ["Zoho", "Freshworks", "Chargebee"],
        rating: 4.7,
        reviewsCount: 740,
        about: "Innovate Tech Academy focuses on practical, job-ready skills.",
        contactDetails: {
            phone: "+91 98765 43222",
            email: "info@innovatetech.com",
            address: "123, Velachery Main Road, Velachery, Chennai - 600042",
            website: "www.innovatetech.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "123, Velachery Main Road, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "ProStack Academy",
        location: "Velachery, Chennai",
        logo: "/logos/prostack_academy_logo_1769245579865.png",
        locationsCount: 3,
        yearEstablished: 2020,
        officialPartners: ["PayPal", "Stripe", "Razorpay"],
        rating: 4.4,
        reviewsCount: 620,
        about: "ProStack Academy specializes in full-stack development with modern frameworks.",
        contactDetails: {
            phone: "+91 98765 43223",
            email: "contact@prostack.com",
            address: "456, Taramani Link Road, Velachery, Chennai - 600042",
            website: "www.prostack.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "456, Taramani Link Road, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },

    // ========== TAMBARAM - 4 INSTITUTES ==========
    {
        name: "Future Tech Academy",
        location: "Tambaram, Chennai",
        logo: "/logos/future_tech_academy_1769245608703.png",
        locationsCount: 2,
        yearEstablished: 2018,
        officialPartners: ["Zoho", "Freshworks", "Chargebee", "PayPal"],
        rating: 4.7,
        reviewsCount: 720,
        about: "Future Tech Academy focuses on modern full-stack development and data science.",
        contactDetails: {
            phone: "+91 98765 43216",
            email: "info@futuretech.com",
            address: "567, GST Road, Tambaram, Chennai - 600045",
            website: "www.futuretech.com"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "567, GST Road, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Coding Bootcamp Chennai",
        location: "Tambaram, Chennai",
        logo: "/logos/coding_bootcamp_chennai_1769245626940.png",
        locationsCount: 2,
        yearEstablished: 2019,
        officialPartners: ["Amazon", "Flipkart", "Swiggy"],
        rating: 4.6,
        reviewsCount: 680,
        about: "Coding Bootcamp Chennai offers intensive, project-based learning programs.",
        contactDetails: {
            phone: "+91 98765 43224",
            email: "info@codingbootcamp.com",
            address: "234, East Tambaram, Tambaram, Chennai - 600045",
            website: "www.codingbootcamp.com"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "234, East Tambaram, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "DevMasters Institute",
        location: "Tambaram, Chennai",
        logo: "/logos/devmasters_institute_logo_1769245644962.png",
        locationsCount: 3,
        yearEstablished: 2017,
        officialPartners: ["TCS", "Infosys", "Wipro"],
        rating: 4.5,
        reviewsCount: 760,
        about: "DevMasters Institute provides comprehensive developer training programs.",
        contactDetails: {
            phone: "+91 98765 43225",
            email: "contact@devmasters.com",
            address: "789, West Tambaram, Tambaram, Chennai - 600045",
            website: "www.devmasters.com"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "789, West Tambaram, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Cloud Tech Institute",
        location: "Tambaram, Chennai",
        logo: "/logos/cloud_tech_institute_1769245664719.png",
        locationsCount: 2,
        yearEstablished: 2020,
        officialPartners: ["AWS", "Azure", "Google Cloud"],
        rating: 4.8,
        reviewsCount: 590,
        about: "Cloud Tech Institute specializes in cloud computing and modern development.",
        contactDetails: {
            phone: "+91 98765 43226",
            email: "info@cloudtech.com",
            address: "321, Chromepet Link Road, Tambaram, Chennai - 600045",
            website: "www.cloudtech.com"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "321, Chromepet Link Road, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    }
];

async function seedDatabase() {
    try {
        console.log("🗑️  Clearing existing data...");
        await Institute.deleteMany({});
        await Course.deleteMany({});

        console.log("📚 Seeding institutes...");
        const institutes = await Institute.insertMany(institutesData);
        console.log(`✅ ${institutes.length} institutes added`);

        // Create a map of institute names to IDs
        const instituteMap = {};
        institutes.forEach(inst => {
            instituteMap[inst.name] = inst._id;
        });

        console.log("📖 Seeding courses...");

        // Helper function to create course data
        const createCourse = (courseName, instituteName, location, logo, details) => ({
            courseName,
            instituteId: instituteMap[instituteName],
            instituteName,
            location,
            instituteLogo: logo,
            ...details
        });

        const coursesData = [];

        // Define course templates
        const courseTemplates = {
            "MERN Stack": {
                domains: ["JavaScript", "MongoDB", "Full Stack"],
                demoVideo: "https://www.youtube.com/embed/7CqJlxBYj-M",
                baseDescription: "Master the MERN stack and become a modern JavaScript full-stack developer.",
                baseSyllabus: ["JavaScript ES6+", "Node.js & Express", "MongoDB & Mongoose", "React.js & Hooks", "Redux"]
            },
            "Python Full Stack": {
                domains: ["Python", "Django", "Web Development"],
                demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
                baseDescription: "Complete Python Full Stack development course with Django and modern frameworks.",
                baseSyllabus: ["Python Fundamentals", "Django Framework", "Flask & REST APIs", "PostgreSQL", "React/Vue.js"]
            },
            "Java Full Stack": {
                domains: ["Java", "Spring Boot", "Enterprise"],
                demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
                baseDescription: "Master full-stack Java development with Spring Boot and modern frameworks.",
                baseSyllabus: ["Core Java & OOP", "Spring Framework", "Spring Boot", "Hibernate", "React.js/Angular"]
            },
            "Data Science Full Stack": {
                domains: ["Data Science", "Machine Learning", "AI"],
                demoVideo: "https://www.youtube.com/embed/ua-CiDNNj30",
                baseDescription: "Comprehensive Data Science program covering ML, AI, and deployment.",
                baseSyllabus: ["Python for Data Science", "Statistics & Probability", "Machine Learning", "Deep Learning", "Data Visualization", "Model Deployment"]
            }
        };

        // Price ranges for each course type
        const priceRanges = {
            "MERN Stack": { min: 38000, max: 75000 },
            "Python Full Stack": { min: 34000, max: 69000 },
            "Java Full Stack": { min: 40000, max: 75000 },
            "Data Science Full Stack": { min: 48000, max: 85000 }
        };

        // Generate all 64 courses (16 institutes × 4 courses)
        const courseNames = ["MERN Stack", "Python Full Stack", "Java Full Stack", "Data Science Full Stack"];
        const modes = ["Offline", "Online", "Hybrid"];
        const durations = {
            "MERN Stack": ["5 Months", "6 Months"],
            "Python Full Stack": ["5 Months", "6 Months"],
            "Java Full Stack": ["6 Months", "7 Months"],
            "Data Science Full Stack": ["6 Months", "7 Months"]
        };

        let courseIndex = 0;
        for (const inst of institutes) {
            for (const courseName of courseNames) {
                const template = courseTemplates[courseName];
                const priceRange = priceRanges[courseName];

                // Vary pricing slightly for each institute
                const priceVariation = Math.floor(Math.random() * 5000);
                const minPrice = priceRange.min + priceVariation;
                const maxPrice = priceRange.max + priceVariation;

                // Vary rating between 4.4 and 4.9
                const rating = 4.4 + Math.floor(Math.random() * 6) / 10;

                // Vary duration
                const duration = durations[courseName][courseIndex % 2];

                // Vary mode
                const mode = modes[courseIndex % 3];

                // Vary students completed
                const studentsCompleted = 250 + Math.floor(Math.random() * 350);

                coursesData.push(createCourse(
                    courseName,
                    inst.name,
                    inst.location,
                    inst.logo,
                    {
                        duration,
                        minPrice,
                        maxPrice,
                        rating,
                        mode,
                        domains: template.domains,
                        description: template.baseDescription,
                        syllabus: template.baseSyllabus,
                        demoVideo: template.demoVideo,
                        studentsCompleted
                    }
                ));

                courseIndex++;
            }
        }

        const courses = await Course.insertMany(coursesData);
        console.log(`✅ ${courses.length} courses added`);

        console.log("\n✅ Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log(`   - Institutes: ${institutes.length} (4 per location)`);
        console.log(`   - Courses: ${courses.length} (4 per institute)`);
        console.log(`   - Locations: Anna Nagar, T Nagar, Velachery, Tambaram`);
        console.log(`   - Course types: MERN Stack, Python Full Stack, Java Full Stack, Data Science Full Stack`);
        console.log(`\n🎯 Coverage: Each course+location combination has exactly 4 institutes!`);

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
}

seedDatabase();
