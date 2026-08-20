const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  // Set the environment mode
  mode: "development",

  // The entry point of your application
  entry: "./src/index.js",

  // The output location for compiled assets
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true, // Cleans the dist folder before every build
  },

  // Plugins configuration
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // Path to your source HTML file
      filename: "index.html", // Name of the output file in /dist
    }),
  ],

  // Loaders configuration to handle non-JS files
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"], // Processed from right to left
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/i,
        type: "asset/resource",
      },
    ],
  },
};
