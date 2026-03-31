const fs = require('fs');
const logPath = 'C:/Users/LENOVO/.gemini/antigravity/brain/b9e7b33d-f59e-47dc-ba6b-2eb2ca4587eb/.system_generated/logs/overview.txt';
const content = fs.readFileSync(logPath, 'utf8');
const startIdx = content.lastIndexOf('{"v":"5.7.0"');
if(startIdx > -1) {
    fs.mkdirSync('e:/3d-portfolio-main/src/assets', { recursive: true });
    let substring = content.substring(startIdx);
    const stopIdx = substring.indexOf('markers":[]}');
    if (stopIdx > -1) {
       substring = substring.substring(0, stopIdx + 12) + "}";
    }
    fs.writeFileSync('e:/3d-portfolio-main/src/assets/developer-animation.json', substring);
    console.log('Extracted successfully!');
} else {
    console.log('Could not find JSON bounds');
}
