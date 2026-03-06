const mongoose = require("mongoose");
const Course = require("./models/Course");
const Institute = require("./models/Institute");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

// First, seed institutes
const institutes = [
    {
        name: "Billmon Academy",
        location: "Anna Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Billmon+Academy&background=FF6B35&color=fff",
        locationsCount: 3,
        yearEstablished: 2015,
        officialPartners: ["Google", "Microsoft", "Amazon", "TCS", "Infosys"],
        rating: 4.7,
        reviewsCount: 1250,
        about: "Billmon Academy is a premier IT training institute established in 2015. We specialize in full-stack development, data science, and emerging technologies. Our mission is to bridge the gap between academic learning and industry requirements by providing hands-on, project-based training. With over 5000+ successful placements, we are committed to transforming careers.",
        contactDetails: {
            phone: "+91 98765 43210",
            email: "info@billmonacademy.com",
            address: "123, Main Road, Anna Nagar, Chennai - 600040",
            website: "www.billmonacademy.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "123, Main Road, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" },
            { city: "T Nagar, Chennai", address: "456, Pondy Bazaar, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "789, Velachery Main Road, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Tech Institute",
        location: "Anna Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Tech+Institute&background=4F46E5&color=fff",
        locationsCount: 4,
        yearEstablished: 2012,
        officialPartners: ["IBM", "Wipro", "Cognizant", "Accenture", "Capgemini"],
        rating: 4.8,
        reviewsCount: 1580,
        about: "Tech Institute has been a leader in IT education since 2012. We offer comprehensive training programs in software development, cloud computing, and artificial intelligence. Our industry-expert trainers and state-of-the-art infrastructure ensure students receive world-class education. We have trained over 8000+ professionals.",
        contactDetails: {
            phone: "+91 98765 43211",
            email: "contact@techinstitute.com",
            address: "234, Tech Park, Anna Nagar, Chennai - 600040",
            website: "www.techinstitute.com"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "234, Tech Park, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" },
            { city: "T Nagar, Chennai", address: "567, Usman Road, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "890, Phoenix Mall Road, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "Tambaram, Chennai", address: "321, GST Road, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Code Academy",
        location: "Anna Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Code+Academy&background=06B6D4&color=fff",
        locationsCount: 2,
        yearEstablished: 2018,
        officialPartners: ["Oracle", "SAP", "Adobe", "Salesforce"],
        rating: 4.6,
        reviewsCount: 890,
        about: "Code Academy is a modern coding bootcamp focused on practical, industry-relevant skills. Established in 2018, we have quickly become one of Chennai's most trusted training institutes. Our curriculum is designed in collaboration with industry leaders to ensure students learn the latest technologies and best practices.",
        contactDetails: {
            phone: "+91 98765 43212",
            email: "hello@codeacademy.in",
            address: "345, Coding Street, Anna Nagar, Chennai - 600040",
            website: "www.codeacademy.in"
        },
        locations: [
            { city: "Anna Nagar, Chennai", address: "345, Coding Street, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "678, IT Corridor, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Elite Tech Solutions",
        location: "T Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Elite+Tech&background=EC4899&color=fff",
        locationsCount: 3,
        yearEstablished: 2014,
        officialPartners: ["HCL", "Tech Mahindra", "L&T Infotech", "Mindtree"],
        rating: 4.7,
        reviewsCount: 1120,
        about: "Elite Tech Solutions provides premium IT training with a focus on enterprise technologies. Since 2014, we have been delivering excellence in education with personalized mentorship and career guidance. Our strong industry connections ensure high placement rates for our students.",
        contactDetails: {
            phone: "+91 98765 43213",
            email: "info@elitetech.com",
            address: "456, Elite Tower, T Nagar, Chennai - 600017",
            website: "www.elitetech.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "456, Elite Tower, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Anna Nagar, Chennai", address: "789, North Avenue, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" },
            { city: "Tambaram, Chennai", address: "234, Main Road, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Digital Learning Hub",
        location: "T Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Digital+Hub&background=8B5CF6&color=fff",
        locationsCount: 2,
        yearEstablished: 2016,
        officialPartners: ["Zoho", "Freshworks", "PayPal", "Flipkart"],
        rating: 4.8,
        reviewsCount: 1340,
        about: "Digital Learning Hub specializes in online and hybrid learning models. Founded in 2016, we leverage technology to provide flexible, accessible education. Our interactive online platform and live sessions make learning convenient for working professionals and students alike.",
        contactDetails: {
            phone: "+91 98765 43214",
            email: "support@digitalhub.com",
            address: "567, Digital Plaza, T Nagar, Chennai - 600017",
            website: "www.digitalhub.com"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "567, Digital Plaza, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "890, Tech Park, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Pro Coders Institute",
        location: "T Nagar, Chennai",
        logo: "https://ui-avatars.com/api/?name=Pro+Coders&background=10B981&color=fff",
        locationsCount: 3,
        yearEstablished: 2013,
        officialPartners: ["Dell", "HP", "Cisco", "VMware"],
        rating: 4.9,
        reviewsCount: 1670,
        about: "Pro Coders Institute is renowned for its rigorous curriculum and exceptional placement record. Established in 2013, we have consistently maintained a 95%+ placement rate. Our alumni work at top tech companies worldwide. We focus on building strong fundamentals and problem-solving skills.",
        contactDetails: {
            phone: "+91 98765 43215",
            email: "admissions@procoders.in",
            address: "678, Pro Tower, T Nagar, Chennai - 600017",
            website: "www.procoders.in"
        },
        locations: [
            { city: "T Nagar, Chennai", address: "678, Pro Tower, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Anna Nagar, Chennai", address: "345, Coder Street, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" },
            { city: "Tambaram, Chennai", address: "567, IT Hub, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "NextGen Academy",
        location: "Velachery, Chennai",
        logo: "https://ui-avatars.com/api/?name=NextGen&background=F59E0B&color=fff",
        locationsCount: 2,
        yearEstablished: 2017,
        officialPartners: ["Infosys", "TCS", "Wipro", "HCL"],
        rating: 4.6,
        reviewsCount: 980,
        about: "NextGen Academy focuses on next-generation technologies including AI, ML, and blockchain. Since 2017, we have been at the forefront of emerging tech education. Our hands-on approach and industry projects prepare students for the future of technology.",
        contactDetails: {
            phone: "+91 98765 43216",
            email: "info@nextgenacademy.com",
            address: "789, NextGen Building, Velachery, Chennai - 600042",
            website: "www.nextgenacademy.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "789, NextGen Building, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "Tambaram, Chennai", address: "234, Tech Street, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Smart Coders",
        location: "Velachery, Chennai",
        logo: "https://ui-avatars.com/api/?name=Smart+Coders&background=EF4444&color=fff",
        locationsCount: 3,
        yearEstablished: 2015,
        officialPartners: ["Amazon", "Google", "Microsoft", "Facebook"],
        rating: 4.7,
        reviewsCount: 1190,
        about: "Smart Coders is dedicated to creating smart, industry-ready developers. Established in 2015, we combine theoretical knowledge with practical application. Our mentorship program connects students with industry professionals for real-world guidance and networking opportunities.",
        contactDetails: {
            phone: "+91 98765 43217",
            email: "contact@smartcoders.in",
            address: "890, Smart Plaza, Velachery, Chennai - 600042",
            website: "www.smartcoders.in"
        },
        locations: [
            { city: "Velachery, Chennai", address: "890, Smart Plaza, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "T Nagar, Chennai", address: "123, Coder Lane, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Tambaram, Chennai", address: "456, Dev Center, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Future Skills Institute",
        location: "Velachery, Chennai",
        logo: "https://ui-avatars.com/api/?name=Future+Skills&background=3B82F6&color=fff",
        locationsCount: 2,
        yearEstablished: 2019,
        officialPartners: ["Adobe", "Salesforce", "Oracle", "SAP"],
        rating: 4.8,
        reviewsCount: 750,
        about: "Future Skills Institute is a new-age training center focusing on future-ready skills. Founded in 2019, we emphasize soft skills, communication, and technical excellence. Our holistic approach ensures students are well-rounded professionals ready to excel in global companies.",
        contactDetails: {
            phone: "+91 98765 43218",
            email: "hello@futureskills.com",
            address: "123, Future Tower, Velachery, Chennai - 600042",
            website: "www.futureskills.com"
        },
        locations: [
            { city: "Velachery, Chennai", address: "123, Future Tower, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "Anna Nagar, Chennai", address: "456, Skills Street, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Apex Learning Center",
        location: "Tambaram, Chennai",
        logo: "https://ui-avatars.com/api/?name=Apex+Learning&background=DC2626&color=fff",
        locationsCount: 3,
        yearEstablished: 2016,
        officialPartners: ["Cognizant", "Accenture", "Capgemini", "DXC"],
        rating: 4.7,
        reviewsCount: 1050,
        about: "Apex Learning Center provides comprehensive IT training with a student-centric approach. Since 2016, we have helped thousands of students achieve their career goals. Our flexible batch timings and personalized attention make us a preferred choice for learners.",
        contactDetails: {
            phone: "+91 98765 43219",
            email: "info@apexlearning.com",
            address: "234, Apex Building, Tambaram, Chennai - 600045",
            website: "www.apexlearning.com"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "234, Apex Building, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "567, Learning Lane, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "T Nagar, Chennai", address: "890, Education Street, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "Skill Masters Academy",
        location: "Tambaram, Chennai",
        logo: "https://ui-avatars.com/api/?name=Skill+Masters&background=7C3AED&color=fff",
        locationsCount: 2,
        yearEstablished: 2017,
        officialPartners: ["IBM", "Dell", "HP", "Lenovo"],
        rating: 4.6,
        reviewsCount: 920,
        about: "Skill Masters Academy is committed to mastering skills that matter. Established in 2017, we offer intensive bootcamps and long-term courses. Our focus on practical skills and project-based learning ensures students are job-ready from day one.",
        contactDetails: {
            phone: "+91 98765 43220",
            email: "admissions@skillmasters.in",
            address: "345, Masters Plaza, Tambaram, Chennai - 600045",
            website: "www.skillmasters.in"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "345, Masters Plaza, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" },
            { city: "Anna Nagar, Chennai", address: "678, Skill Road, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    },
    {
        name: "TechPro Institute",
        location: "Tambaram, Chennai",
        logo: "https://ui-avatars.com/api/?name=TechPro&background=059669&color=fff",
        locationsCount: 4,
        yearEstablished: 2014,
        officialPartners: ["Google", "Amazon", "Microsoft", "Apple"],
        rating: 4.8,
        reviewsCount: 1420,
        about: "TechPro Institute is a professional training organization with a proven track record. Since 2014, we have maintained excellence in IT education. Our state-of-the-art labs, experienced faculty, and industry partnerships make us a top choice for aspiring tech professionals.",
        contactDetails: {
            phone: "+91 98765 43221",
            email: "info@techpro.in",
            address: "456, TechPro Tower, Tambaram, Chennai - 600045",
            website: "www.techpro.in"
        },
        locations: [
            { city: "Tambaram, Chennai", address: "456, TechPro Tower, Tambaram, Chennai - 600045", mapLink: "https://maps.google.com" },
            { city: "Velachery, Chennai", address: "789, Pro Street, Velachery, Chennai - 600042", mapLink: "https://maps.google.com" },
            { city: "T Nagar, Chennai", address: "123, Tech Lane, T Nagar, Chennai - 600017", mapLink: "https://maps.google.com" },
            { city: "Anna Nagar, Chennai", address: "456, Institute Road, Anna Nagar, Chennai - 600040", mapLink: "https://maps.google.com" }
        ]
    }
];

async function seedDatabase() {
    try {
        // Clear existing data
        console.log("🗑️  Clearing existing data...");
        await Institute.deleteMany({});
        await Course.deleteMany({});

        // Seed institutes first
        console.log("📚 Seeding institutes...");
        const insertedInstitutes = await Institute.insertMany(institutes);
        console.log(`✅ ${insertedInstitutes.length} institutes added`);

        // Now seed courses - this will be imported from the existing seed.js
        // For now, just run the course seed separately
        console.log("\n✅ Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log(`   - Institutes: ${insertedInstitutes.length}`);
        console.log("   - Run 'node seed.js' to seed courses");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
}

seedDatabase();
