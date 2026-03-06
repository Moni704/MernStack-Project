const fs = require('fs');

// Map of institute names to their logo filenames
const logoMap = {
    "Billmon Academy": "billmon_academy_logo_1769245377897.png",
    "Tech Institute": "tech_institute_logo_1769245397705.png",
    "Skill Pro Academy": "skill_pro_academy_1769245413175.png",
    "NextGen Coders": "nextgen_coders_logo_1769245429257.png",
    "Elite Tech Solutions": "elite_tech_solutions_1769245444955.png",
    "Smart Learning Center": "smart_learning_center_1769245464068.png",
    "Apex IT Training": "apex_it_training_1769245492970.png",
    "TechnoSoft Institute": "technosoft_institute_logo_1769245510789.png",
    "Code Masters Institute": "code_masters_institute_1769245526627.png",
    "Digital Learning Hub": "digital_learning_hub_1769245544538.png",
    "Innovate Tech Academy": "innovate_tech_academy_1769245560816.png",
    "ProStack Academy": "prostack_academy_logo_1769245579865.png",
    "Future Tech Academy": "future_tech_academy_1769245608703.png",
    "Coding Bootcamp Chennai": "coding_bootcamp_chennai_1769245626940.png",
    "DevMasters Institute": "devmasters_institute_logo_1769245644962.png",
    "Cloud Tech Institute": "cloud_tech_institute_1769245664719.png"
};

// Read the seed file
let seedContent = fs.readFileSync('seedFull.js', 'utf8');

// Replace each logo URL
for (const [instituteName, logoFilename] of Object.entries(logoMap)) {
    // Find the old ui-avatars URL pattern for this institute
    const oldPattern = /logo: "https:\/\/ui-avatars\.com\/api\/\?name=[^"]+"/g;

    // We need to replace only the specific institute's logo
    // Find the institute block and replace its logo
    const instituteNamePattern = new RegExp(`name: "${instituteName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}",[\\s\\S]*?logo: "https:\\/\\/ui-avatars\\.com\\/api\\/\\?[^"]+"`);

    seedContent = seedContent.replace(instituteNamePattern, (match) => {
        return match.replace(/logo: "https:\/\/ui-avatars\.com\/api\/\?[^"]+"/, `logo: "/logos/${logoFilename}"`);
    });
}

// Write the updated content back
fs.writeFileSync('seedFull.js', seedContent);

console.log('✅ Logo URLs updated successfully!');
console.log('📝 Updated seedFull.js with local logo paths');
