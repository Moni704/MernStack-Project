// Script to analyze current database coverage
const mongoose = require("mongoose");
const Course = require("./models/Course");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

const locations = [
    "Anna Nagar, Chennai",
    "T Nagar, Chennai",
    "Velachery, Chennai",
    "Tambaram, Chennai"
];

const courses = [
    "MERN Stack",
    "Python Full Stack",
    "Java Full Stack",
    "Data Science Full Stack"
];

async function analyzeCoverage() {
    try {
        console.log("📊 Analyzing Database Coverage\n");
        console.log("=".repeat(80));

        const coverageMatrix = {};
        let totalCourses = 0;

        for (const location of locations) {
            coverageMatrix[location] = {};

            for (const courseName of courses) {
                const count = await Course.countDocuments({
                    location: location,
                    courseName: courseName
                });

                coverageMatrix[location][courseName] = count;
                totalCourses += count;
            }
        }

        // Display coverage matrix
        console.log("\n📋 Current Coverage Matrix:");
        console.log("=".repeat(80));
        console.log("\n" + " ".repeat(25) + courses.map(c => c.padEnd(25)).join(""));
        console.log("-".repeat(125));

        for (const location of locations) {
            const locationShort = location.split(",")[0].padEnd(20);
            const counts = courses.map(c => {
                const count = coverageMatrix[location][c];
                const display = `${count}/4`;
                return count < 4 ? `❌ ${display}`.padEnd(25) : `✅ ${display}`.padEnd(25);
            }).join("");
            console.log(locationShort + "     " + counts);
        }

        console.log("\n" + "=".repeat(80));
        console.log(`\n📈 Total Courses in Database: ${totalCourses}`);
        console.log(`🎯 Target: 64 courses (16 combinations × 4 institutes)`);
        console.log(`📊 Gap: ${64 - totalCourses} courses needed\n`);

        // List gaps
        console.log("🔍 Combinations needing more institutes:\n");
        for (const location of locations) {
            for (const courseName of courses) {
                const count = coverageMatrix[location][courseName];
                if (count < 4) {
                    console.log(`   ❌ ${courseName} in ${location}: ${count}/4 (need ${4 - count} more)`);
                }
            }
        }

        process.exit(0);
    } catch (error) {
        console.error("❌ Error:", error);
        process.exit(1);
    }
}

analyzeCoverage();
