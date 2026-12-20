const esbuild = require("esbuild");
/* ebb: We need to add esbuild for transfering three.js functionality to your built website. */
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("_src/_includes/");
  eleventyConfig.addPassthroughCopy("./_src/CSS/");
  eleventyConfig.addPassthroughCopy("./_src/img/");
  eleventyConfig.on("eleventy.before", async () => {
    await esbuild.build({
      entryPoints: ["_src/js/my-three-scene.js"],
      bundle: true,
      minify: true,
      format: "esm",
      outdir: "_site/js",
      sourcemap: true,
    });
  });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@11ty/is-land/is-land.js": "js/is-land.js",
    "node_modules/petite-vue/dist/petite-vue.es.js": "js/petite-vue.es.js",
  });

  return {
    dir: {
      input: "_src",
      output: "_site",
    },
  };
};
