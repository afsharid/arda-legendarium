// Builds /tailwind.css, the utility classes the page uses:
//   npx tailwindcss@3.4.17 -i tailwind.src.css -o tailwind.css --minify
// Run it again after adding a class to index.html or legendarium-bundle.js.
module.exports = { content: ["./index.html", "./legendarium-bundle.js"] };
