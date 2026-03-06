const mongoose = require("mongoose");
const Course = require("./models/Course");
const Institute = require("./models/Institute");

mongoose.connect("mongodb://127.0.0.1:27017/billmon");

async function queryData() {
    try {
        console.log("=== COURSES DATA ===\n");
        const courses = await Course.find().limit(3);
        courses.forEach((course, index) => {
            console.log(`\nCourse ${index + 1}:`);
            console.log(JSON.stringify(course, null, 2));
        });

        console.log("\n\n=== INSTITUTES DATA ===\n");
        const institutes = await Institute.find().limit(3);
        institutes.forEach((institute, index) => {
            console.log(`\nInstitute ${index + 1}:`);
            console.log(JSON.stringify(institute, null, 2));
        });

        console.log("\n\n=== SUMMARY ===");
        const totalCourses = await Course.countDocuments();
        const totalInstitutes = await Institute.countDocuments();
        console.log(`Total Courses: ${totalCourses}`);
        console.log(`Total Institutes: ${totalInstitutes}`);

        mongoose.connection.close();
    } catch (error) {
        console.error("Error:", error);
        mongoose.connection.close();
    }
}

queryData();
