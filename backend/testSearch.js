// Quick test script to verify search results
const axios = require('axios');

const API_URL = 'http://localhost:5000/api/courses/search';

const testCases = [
    { course: 'Data Science Full Stack', place: 'Velachery, Chennai', expected: 2 },
    { course: 'MERN Stack', place: 'Tambaram, Chennai', expected: 1 },
    { course: 'Java Full Stack', place: 'Anna Nagar, Chennai', expected: 2 },
    { course: 'Python Full Stack', place: 'T Nagar, Chennai', expected: 1 },
    { course: 'Data Science Full Stack', place: 'Anna Nagar, Chennai', expected: 2 },
    { course: 'MERN Stack', place: 'Velachery, Chennai', expected: 2 }
];

async function runTests() {
    console.log('🧪 Testing Search Functionality\n');
    console.log('='.repeat(80));

    let passed = 0;
    let failed = 0;

    for (const test of testCases) {
        try {
            const response = await axios.get(API_URL, {
                params: {
                    course: test.course,
                    place: test.place
                }
            });

            const count = response.data.length;
            const status = count >= test.expected ? '✅ PASS' : '❌ FAIL';

            if (count >= test.expected) {
                passed++;
            } else {
                failed++;
            }

            console.log(`\n${status}`);
            console.log(`  Course: ${test.course}`);
            console.log(`  Place: ${test.place}`);
            console.log(`  Results: ${count} institutes found (expected at least ${test.expected})`);

            if (response.data.length > 0) {
                console.log(`  Institutes:`);
                response.data.forEach((course, idx) => {
                    console.log(`    ${idx + 1}. ${course.instituteName}`);
                });
            }
        } catch (error) {
            failed++;
            console.log(`\n❌ ERROR`);
            console.log(`  Course: ${test.course}`);
            console.log(`  Place: ${test.place}`);
            console.log(`  Error: ${error.message}`);
        }
    }

    console.log('\n' + '='.repeat(80));
    console.log(`\n📊 Test Summary: ${passed} passed, ${failed} failed out of ${testCases.length} tests\n`);

    process.exit(failed > 0 ? 1 : 0);
}

runTests();
