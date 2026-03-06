const http = require('http');

function makeRequest(path) {
    return new Promise((resolve, reject) => {
        http.get(`http://localhost:5000${path}`, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(new Error(`Failed to parse JSON: ${data}`));
                }
            });
        }).on('error', reject);
    });
}

async function testAPIs() {
    try {
        console.log('Testing Dropdown APIs...\n');

        // Test locations endpoint
        console.log('1. Testing /api/dropdowns/locations');
        const locations = await makeRequest('/api/dropdowns/locations');
        console.log('✅ Locations API Response:');
        console.log(JSON.stringify(locations, null, 2));
        console.log(`   Found ${locations.length} locations\n`);

        // Test courses endpoint
        console.log('2. Testing /api/dropdowns/courses');
        const courses = await makeRequest('/api/dropdowns/courses');
        console.log('✅ Courses API Response:');
        console.log(JSON.stringify(courses, null, 2));
        console.log(`   Found ${courses.length} course types\n`);

        console.log('🎉 All API tests passed!');
    } catch (error) {
        console.error('❌ API Test Failed:', error.message);
    }
}

testAPIs();
