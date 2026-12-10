import babel from "@rollup/plugin-babel";
import terser from "@rollup/plugin-terser";
import htmlTemplate from "rollup-plugin-generate-html-template";

const plugins = [
	babel({
		babelHelpers: "bundled",
		exclude: "node_modules/**"
	}),
	htmlTemplate({
		template: "src/index.html",
		target: "index.html"
	})
];

if (process.env.NODE_ENV === "production") {
	plugins.push(terser());
}

export default {
	input: "src/sketch.js",
	output: {
		file: "bundle.js",
		format: "cjs"
	},
	plugins
};
