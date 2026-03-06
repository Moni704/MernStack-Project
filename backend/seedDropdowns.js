const mongoose = require("mongoose");
const Location = require("./models/Location");
const CourseType = require("./models/CourseType");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

async function seedDropdowns() {
    try {
        console.log("🌱 Seeding dropdown collections...\n");

        // Clear existing data
        await Location.deleteMany({});
        await CourseType.deleteMany({});
        console.log("✅ Cleared existing dropdown data\n");

        // Seed Locations
        const locations = [
            { name: "Anna Nagar, Chennai", city: "Chennai", isActive: true },
            { name: "T Nagar, Chennai", city: "Chennai", isActive: true },
            { name: "Velachery, Chennai", city: "Chennai", isActive: true },
            { name: "Tambaram, Chennai", city: "Chennai", isActive: true }
        ];

        await Location.insertMany(locations);
        console.log("✅ Seeded Locations:");
        locations.forEach(loc => console.log(`   - ${loc.name}`));
        console.log();

        // Seed Course Types
        const courseTypes = [
            { name: "Java Full Stack", isActive: true },
            { name: "Python Full Stack", isActive: true },
            { name: "MERN Stack", isActive: true },
            { name: "Data Science Full Stack", isActive: true }
        ];

        await CourseType.insertMany(courseTypes);
        console.log("✅ Seeded Course Types:");
        courseTypes.forEach(course => console.log(`   - ${course.name}`));
        console.log();

        console.log("🎉 Dropdown seeding completed successfully!");

        mongoose.connection.close();
    } catch (error) {
        console.error("❌ Error seeding dropdowns:", error);
        mongoose.connection.close();
    }
}

seedDropdowns();
