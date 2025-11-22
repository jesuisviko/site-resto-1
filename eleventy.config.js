module.exports = function (eleventyConfig) {
  // On dit à 11ty de copier directement les images vers la sortie
  // (Le CSS sera géré par Tailwind, mais on prépare le terrain)
  eleventyConfig.addPassthroughCopy("src/assets");

  return {
    dir: {
      input: "src",    // Où sont tes fichiers de travail
      output: "_site", // Où sera le site final (généré automatiquement)
      includes: "partials", // Où sont les bouts de code (header, footer)
      layouts: "layouts",   // Où sont les squelettes de page
      data: "data"          // Où sont les données json
    },
  };
};