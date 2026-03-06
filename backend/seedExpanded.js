const mongoose = require("mongoose");
const Course = require("./models/Course");
const Institute = require("./models/Institute");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

// Expanded Institute data - 6 institutes across 4 locations
const institutesData = [
    // Anna Nagar - 2 institutes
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
    // T Nagar - 1 institute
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
    },
    // Velachery - 2 institutes (NEW)
    {
        name: "Code Masters Institute",
        location: "Velachery, Chennai",
        logo: "https://ui-avatars.com/api/?name=Code+Masters&background=10B981&color=fff",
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
        logo: "https://ui-avatars.com/api/?name=Digital+Hub&background=F59E0B&color=fff",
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
    // Tambaram - 1 institute (NEW)
    {
        name: "Future Tech Academy",
        location: "Tambaram, Chennai",
        logo: "https://ui-avatars.com/api/?name=Future+Tech&background=8B5CF6&color=fff",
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

        // Comprehensive courses - ALL 6 institutes offer ALL 4 course types
        const coursesData = [
            // ========== MERN STACK COURSES (6 institutes) ==========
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
            {
                courseName: "MERN Stack",
                duration: "5 Months",
                minPrice: 38000,
                maxPrice: 68000,
                rating: 4.6,
                mode: "Hybrid",
                instituteId: instituteMap["Code Masters Institute"],
                instituteName: "Code Masters Institute",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Code+Masters&background=10B981&color=fff",
                domains: ["JavaScript", "Full Stack"],
                description: "Hands-on MERN Stack training with real-world projects.",
                syllabus: ["JavaScript Fundamentals", "Node.js", "Express.js", "MongoDB", "React.js"],
                demoVideo: "https://www.youtube.com/embed/7CqJlxBYj-M",
                studentsCompleted: 420
            },
            {
                courseName: "MERN Stack",
                duration: "6 Months",
                minPrice: 43000,
                maxPrice: 73000,
                rating: 4.5,
                mode: "Online",
                instituteId: instituteMap["Digital Learning Hub"],
                instituteName: "Digital Learning Hub",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Digital+Hub&background=F59E0B&color=fff",
                domains: ["JavaScript", "Web Development"],
                description: "Industry-focused MERN Stack program with placement support.",
                syllabus: ["ES6+ JavaScript", "Node.js & NPM", "Express Framework", "MongoDB", "React & Redux"],
                demoVideo: "https://www.youtube.com/embed/98BzS5Oz5E4",
                studentsCompleted: 395
            },
            {
                courseName: "MERN Stack",
                duration: "5 Months",
                minPrice: 41000,
                maxPrice: 71000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Future Tech Academy"],
                instituteName: "Future Tech Academy",
                location: "Tambaram, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Future+Tech&background=8B5CF6&color=fff",
                domains: ["JavaScript", "MongoDB"],
                description: "Modern MERN Stack course with microservices architecture.",
                syllabus: ["JavaScript", "Node.js", "Express.js", "MongoDB", "React.js", "Docker Basics"],
                demoVideo: "https://www.youtube.com/embed/7CqJlxBYj-M",
                studentsCompleted: 380
            },

            // ========== PYTHON FULL STACK COURSES (6 institutes) ==========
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
            {
                courseName: "Python Full Stack",
                duration: "6 Months",
                minPrice: 37000,
                maxPrice: 67000,
                rating: 4.6,
                mode: "Hybrid",
                instituteId: instituteMap["Code Masters Institute"],
                instituteName: "Code Masters Institute",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Code+Masters&background=10B981&color=fff",
                domains: ["Python", "Web Development"],
                description: "Python Full Stack with emphasis on Django and Flask frameworks.",
                syllabus: ["Python Programming", "Django", "Flask", "PostgreSQL", "React.js"],
                demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
                studentsCompleted: 370
            },
            {
                courseName: "Python Full Stack",
                duration: "5 Months",
                minPrice: 34000,
                maxPrice: 64000,
                rating: 4.5,
                mode: "Online",
                instituteId: instituteMap["Digital Learning Hub"],
                instituteName: "Digital Learning Hub",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Digital+Hub&background=F59E0B&color=fff",
                domains: ["Python", "Backend"],
                description: "Complete Python Full Stack development with modern frameworks.",
                syllabus: ["Python Core", "Django Framework", "REST APIs", "MySQL", "Vue.js"],
                demoVideo: "https://www.youtube.com/embed/t8pPdKYpowI",
                studentsCompleted: 340
            },
            {
                courseName: "Python Full Stack",
                duration: "6 Months",
                minPrice: 39000,
                maxPrice: 69000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Future Tech Academy"],
                instituteName: "Future Tech Academy",
                location: "Tambaram, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Future+Tech&background=8B5CF6&color=fff",
                domains: ["Python", "Full Stack"],
                description: "Professional Python Full Stack training with deployment skills.",
                syllabus: ["Python Advanced", "Django", "FastAPI", "PostgreSQL", "React", "AWS Basics"],
                demoVideo: "https://www.youtube.com/embed/rfscVS0vtbw",
                studentsCompleted: 360
            },

            // ========== JAVA FULL STACK COURSES (6 institutes) ==========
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
            },
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 43000,
                maxPrice: 73000,
                rating: 4.6,
                mode: "Hybrid",
                instituteId: instituteMap["Code Masters Institute"],
                instituteName: "Code Masters Institute",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Code+Masters&background=10B981&color=fff",
                domains: ["Java", "Spring Boot"],
                description: "Enterprise Java Full Stack with Spring Boot and microservices.",
                syllabus: ["Core Java", "Spring Framework", "Spring Boot", "JPA/Hibernate", "React.js"],
                demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
                studentsCompleted: 410
            },
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 41000,
                maxPrice: 71000,
                rating: 4.5,
                mode: "Online",
                instituteId: instituteMap["Digital Learning Hub"],
                instituteName: "Digital Learning Hub",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Digital+Hub&background=F59E0B&color=fff",
                domains: ["Java", "Full Stack"],
                description: "Complete Java Full Stack program with modern frameworks.",
                syllabus: ["Java Basics", "Spring Boot", "Hibernate ORM", "Angular", "REST APIs"],
                demoVideo: "https://www.youtube.com/embed/grEKMHGYyns",
                studentsCompleted: 375
            },
            {
                courseName: "Java Full Stack",
                duration: "6 Months",
                minPrice: 44000,
                maxPrice: 74000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Future Tech Academy"],
                instituteName: "Future Tech Academy",
                location: "Tambaram, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Future+Tech&background=8B5CF6&color=fff",
                domains: ["Java", "Enterprise"],
                description: "Advanced Java Full Stack with cloud deployment and DevOps.",
                syllabus: ["Java Advanced", "Spring Boot", "Hibernate", "React.js", "Docker & Kubernetes"],
                demoVideo: "https://www.youtube.com/embed/eIrMbAQSU34",
                studentsCompleted: 400
            },

            // ========== DATA SCIENCE FULL STACK COURSES (6 institutes) - NEW ==========
            {
                courseName: "Data Science Full Stack",
                duration: "6 Months",
                minPrice: 50000,
                maxPrice: 80000,
                rating: 4.8,
                mode: "Offline",
                instituteId: instituteMap["Billmon Academy"],
                instituteName: "Billmon Academy",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
                domains: ["Data Science", "Machine Learning", "AI"],
                description: "Comprehensive Data Science program covering ML, AI, and deployment.",
                syllabus: ["Python for Data Science", "Statistics & Probability", "Machine Learning", "Deep Learning", "Data Visualization", "Model Deployment"],
                demoVideo: "https://www.youtube.com/embed/ua-CiDNNj30",
                studentsCompleted: 320
            },
            {
                courseName: "Data Science Full Stack",
                duration: "7 Months",
                minPrice: 55000,
                maxPrice: 85000,
                rating: 4.9,
                mode: "Online",
                instituteId: instituteMap["Tech Institute"],
                instituteName: "Tech Institute",
                location: "Anna Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
                domains: ["Data Science", "AI", "Big Data"],
                description: "Advanced Data Science with AI/ML and Big Data technologies.",
                syllabus: ["Python & R", "Advanced Statistics", "Machine Learning Algorithms", "Deep Learning & NLP", "Big Data with Spark", "Cloud ML"],
                demoVideo: "https://www.youtube.com/embed/X3paOmcrTjQ",
                studentsCompleted: 290
            },
            {
                courseName: "Data Science Full Stack",
                duration: "6 Months",
                minPrice: 52000,
                maxPrice: 82000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Elite Tech Solutions"],
                instituteName: "Elite Tech Solutions",
                location: "T Nagar, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
                domains: ["Data Science", "Analytics"],
                description: "Professional Data Science training with real-world case studies.",
                syllabus: ["Python Programming", "Data Analysis", "Machine Learning", "Deep Learning", "Tableau & Power BI", "MLOps"],
                demoVideo: "https://www.youtube.com/embed/ua-CiDNNj30",
                studentsCompleted: 275
            },
            {
                courseName: "Data Science Full Stack",
                duration: "6 Months",
                minPrice: 48000,
                maxPrice: 78000,
                rating: 4.6,
                mode: "Hybrid",
                instituteId: instituteMap["Code Masters Institute"],
                instituteName: "Code Masters Institute",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Code+Masters&background=10B981&color=fff",
                domains: ["Data Science", "Machine Learning"],
                description: "Hands-on Data Science course with industry projects.",
                syllabus: ["Python & Libraries", "Statistics", "ML Algorithms", "Neural Networks", "Data Visualization", "Model Deployment"],
                demoVideo: "https://www.youtube.com/embed/ua-CiDNNj30",
                studentsCompleted: 310
            },
            {
                courseName: "Data Science Full Stack",
                duration: "7 Months",
                minPrice: 53000,
                maxPrice: 83000,
                rating: 4.5,
                mode: "Online",
                instituteId: instituteMap["Digital Learning Hub"],
                instituteName: "Digital Learning Hub",
                location: "Velachery, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Digital+Hub&background=F59E0B&color=fff",
                domains: ["Data Science", "AI"],
                description: "Complete Data Science program with AI and cloud integration.",
                syllabus: ["Python for DS", "Statistical Analysis", "Machine Learning", "Deep Learning & CV", "NLP", "AWS ML Services"],
                demoVideo: "https://www.youtube.com/embed/X3paOmcrTjQ",
                studentsCompleted: 265
            },
            {
                courseName: "Data Science Full Stack",
                duration: "6 Months",
                minPrice: 51000,
                maxPrice: 81000,
                rating: 4.7,
                mode: "Offline",
                instituteId: instituteMap["Future Tech Academy"],
                instituteName: "Future Tech Academy",
                location: "Tambaram, Chennai",
                instituteLogo: "https://ui-avatars.com/api/?name=Future+Tech&background=8B5CF6&color=fff",
                domains: ["Data Science", "Machine Learning", "Analytics"],
                description: "Industry-focused Data Science with end-to-end ML pipeline training.",
                syllabus: ["Python & Pandas", "Statistics & EDA", "ML & Feature Engineering", "Deep Learning", "MLOps & Docker", "Production Deployment"],
                demoVideo: "https://www.youtube.com/embed/ua-CiDNNj30",
                studentsCompleted: 295
            }
        ];

        const courses = await Course.insertMany(coursesData);
        console.log(`✅ ${courses.length} courses added`);

        console.log("\n✅ Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log(`   - Institutes: ${institutes.length}`);
        console.log(`   - Courses: ${courses.length}`);
        console.log(`   - Locations covered: Anna Nagar, T Nagar, Velachery, Tambaram`);
        console.log(`   - Course types: MERN Stack, Python Full Stack, Java Full Stack, Data Science Full Stack`);
        console.log("\n🔗 All courses are now properly linked to institutes across all locations!");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
}

seedDatabase();
