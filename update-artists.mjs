import fs from 'fs';
import path from 'path';

// The path to your artists collection
const directoryPath = './src/content/artists';

// Read all files in the directory
const files = fs.readdirSync(directoryPath);

files.forEach(file => {
  if (file.endsWith('.md')) {
    const filePath = path.join(directoryPath, file);
    const data = fs.readFileSync(filePath, 'utf8');

    // Find the frontmatter between the --- lines
    const match = data.match(/^---\n([\s\S]*?)\n---/);
    
    if (match) {
      const oldFrontmatter = match[1];
      // Keep any body content that might exist below the frontmatter
      const bodyContent = data.replace(/^---\n[\s\S]*?\n---\n*/, '');

      // Improved extractor that ignores existing inline comments just in case
      const extractValue = (key) => {
        const regex = new RegExp(`^${key}:\\s*([^#\n]+)`, 'm');
        const found = oldFrontmatter.match(regex);
        return found ? found[1].trim() : '';
      };

      // Extract existing data (or provide fallbacks if missing)
      const image = extractValue('image') || '""';
      const name = extractValue('name') || '""';
      const styles = extractValue('styles') || '[]';
      const instagram = extractValue('instagram') || '""';

      // Construct the brand new frontmatter block with inline comments
      const newFrontmatter = `---
order: 0 # Set 1-100 to pin, 0 to shuffle
image: ${image}
name: ${name}
styles: ${styles}
instagram: ${instagram}

status: "Resident" # Guest / Resident
dateJoined: "" # Shows as new if joined within 90 days. Format: "YYYY-MM-DD"
spotlight: false # true/false to turn on the spotlight star badge
spotlightEnd: "" # Set when to remove from Spotlight section. Format: "YYYY-MM-DD"
---
`;

      // Overwrite the file with the new structure + old body content
      fs.writeFileSync(filePath, newFrontmatter + bodyContent, 'utf8');
      console.log(`✅ Updated: ${file}`);
    }
  }
});

console.log('🎉 All artist files have been updated with guide comments!');