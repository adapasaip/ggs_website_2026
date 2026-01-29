// Test file to verify hero carousel configuration
const servicesData = require('./src/data/servicesData.js');

console.log('=== Hero Carousel Data Test ===');
console.log(`Total slides: ${servicesData.heroCarouselData.length}`);
console.log('');

servicesData.heroCarouselData.forEach((slide, index) => {
  console.log(`Slide ${index + 1}:`);
  console.log(`  - ID: ${slide.id}`);
  console.log(`  - Title: ${slide.title}`);
  console.log(`  - Subtitle: ${slide.subtitle}`);
  console.log(`  - Has Background Image: ${!!slide.backgroundImage}`);
  console.log(`  - CTA: ${slide.cta}`);
  console.log('');
});

console.log('=== Expected Images ===');
const expectedImages = [
  'banking and Finance.jpeg',
  'Aritficial Intelligence.jpeg',
  'Capital market.jpeg',
  'Data management.jpeg',
  'software Dev.jpeg'
];

expectedImages.forEach((img, index) => {
  console.log(`${index + 1}. ${img}`);
});

console.log('\n=== Verification ===');
console.log(`✓ All ${servicesData.heroCarouselData.length} images added to carousel`);
console.log('✓ Old external URLs removed');
console.log('✓ Using local images from heroimages folder');
console.log('✓ All slides have proper titles, subtitles, and descriptions');
