const mongoose = require("mongoose");
const Course = require("./models/Course");
const Institute = require("./models/Institute");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

// Institute data
const institutesData = [
    {
        name: "Billmon Academy",
        location: "Anna Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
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
        logo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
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
        name: "Elite Tech Solutions",
        location: "T Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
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

        // Comprehensive courses - ALL 3 institutes offer ALL 3 course types
        // This ensures every search returns 3 different institutes
        const coursesData = [
            // ========== MERN STACK COURSES ==========
            // Billmon Academy - MERN Stack
            {
                courseName: "MERN Stack",
                duration: "5 Months",
                minPrice: 40000,
                maxPrice: 70000,
                rating: 4.8,
                mode: "Offline",
                instituteId: instituteMap["Billmon Academy"],
                instituteName: "Billmon Academy",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
                domains: ["JavaScript", "MongoDB"],
                description: "Master the MERN stack and become a modern JavaScript full-stack developer.",
                syllabus: ["JavaScript ES6+", "Node.js & Express", "MongoDB & Mongoose", "React.js & Hooks", "Redux"],
                demoVideo: "https://www.youtube.com/embed/7CqJlxBYj-M",
                studentsCompleted: 465
            },
            // Tech Institute - MERN Stack
            {
                courseName: "MERN Stack",
                duration: "6 Months",
                minPrice: 45000,
                maxPrice: 75000,
                rating: 4.9,
                mode: "Online",
                instituteId: instituteMap["Tech Institute"],
                instituteName: "Tech Institute",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
                domains: ["Full Stack", "Cloud"],
                description: "Comprehensive MERN Stack course with cloud deployment.",
                syllabus: ["TypeScript", "Advanced Node.js", "Express.js", "MongoDB", "Next.js"],
                demoVideo: "https://www.youtube.com/embed/98BzS5Oz5E4",
                studentsCompleted: 540
            },
            // Elite Tech Solutions - MERN Stack
            {
                courseName: "MERN Stack",
                duration: "5 Months",
                minPrice: 42000,
                maxPrice: 72000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Elite Tech Solutions"],
                instituteName: "Elite Tech Solutions",
                location: "T Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
                domains: ["JavaScript", "MongoDB"],
                description: "Complete MERN Stack development course.",
                syllabus: ["JavaScript", "Node.js & Express", "MongoDB", "React.js", "Redux Toolkit"],
                demoVideo: "https://www.youtube.com/embed/7CqJlxBYj-M",
                studentsCompleted: 480
            },

            // ========== PYTHON FULL STACK COURSES ==========
            // Billmon Academy - Python Full Stack
            {
                courseName: "Python Full Stack",
                duration: "5 Months",
                minPrice: 35000,
                maxPrice: 65000,
                rating: 4.6,
                mode: "Offline",
                instituteId: instituteMap["Billmon Academy"],
                instituteName: "Billmon Academy",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
                domains: ["Web Development", "Data Science"],
                description: "Complete Python Full Stack development course.",
                syllabus: ["Python Fundamentals", "Django Framework", "Flask & REST APIs", "PostgreSQL", "Vue.js"],
                demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
                studentsCompleted: 410
            },
            // Tech Institute - Python Full Stack
            {
                courseName: "Python Full Stack",
                duration: "6 Months",
                minPrice: 38000,
                maxPrice: 68000,
                rating: 4.9,
                mode: "Online",
                instituteId: instituteMap["Tech Institute"],
                instituteName: "Tech Institute",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
                domains: ["Backend", "Machine Learning"],
                description: "Advanced Python Full Stack program with AI/ML integration.",
                syllabus: ["Advanced Python", "Django REST", "FastAPI", "React", "Machine Learning"],
                demoVideo: "https://www.youtube.com/embed/t8pPdKYpowI",
                studentsCompleted: 385
            },
            // Elite Tech Solutions - Python Full Stack
            {
                courseName: "Python Full Stack",
                duration: "5 Months",
                minPrice: 36000,
                maxPrice: 66000,
                rating: 4.5,
                mode: "Offline",
                instituteId: instituteMap["Elite Tech Solutions"],
                instituteName: "Elite Tech Solutions",
                location: "T Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
                domains: ["Python", "Django"],
                description: "Comprehensive Python Full Stack course with Django framework.",
                syllabus: ["Python Basics", "Django Web Framework", "Django REST", "PostgreSQL", "JavaScript"],
                demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
                studentsCompleted: 355
            },

            // ========== JAVA FULL STACK COURSES ==========
            // Billmon Academy - Java Full Stack
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 45000,
                maxPrice: 75000,
                rating: 4.5,
                mode: "Offline",
                instituteId: instituteMap["Billmon Academy"],
                instituteName: "Billmon Academy",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
                domains: ["Web Development", "Database"],
                description: "Master full-stack Java development with hands-on projects.",
                syllabus: ["Core Java & OOP", "Spring Framework", "Spring Boot", "React.js", "Microservices"],
                demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
                studentsCompleted: 340
            },
            // Tech Institute - Java Full Stack
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 40000,
                maxPrice: 70000,
                rating: 4.8,
                mode: "Online",
                instituteId: instituteMap["Tech Institute"],
                instituteName: "Tech Institute",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
                domains: ["Backend", "Frontend"],
                description: "Comprehensive online Java Full Stack course with live sessions.",
                syllabus: ["Java Fundamentals", "Spring Boot", "Hibernate", "React & Redux", "Microservices"],
                demoVideo: "https://www.youtube.com/embed/grEKMHGYyns",
                studentsCompleted: 520
            },
            // Elite Tech Solutions - Java Full Stack
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 42000,
                maxPrice: 72000,
                rating: 4.6,
                mode: "Offline",
                instituteId: instituteMap["Elite Tech Solutions"],
                instituteName: "Elite Tech Solutions",
                location: "T Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
                domains: ["Enterprise Java", "Spring"],
                description: "Professional Java Full Stack training with enterprise applications.",
                syllabus: ["Java SE", "Spring Core & MVC", "Spring Boot", "Hibernate", "Angular"],
                demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
                studentsCompleted: 390
            }
        ];

        const courses = await Course.insertMany(coursesData);
        console.log(`✅ ${courses.length} courses added`);

        console.log("\n✅ Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log(`   - Institutes: ${institutes.length}`);
        console.log(`   - Courses: ${courses.length}`);
        console.log("\n🔗 All courses are now properly linked to institutes!");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
}

seedDatabase();
