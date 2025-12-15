const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    entry: "./src/index.js",
    mode: "development",
    devServer: {
        port: 3000,
        historyApiFallback: true
    },
    output: {
        publicPath: "auto"
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                loader: "babel-loader",
                exclude: /node_modules/
            }
        ]
    },
    resolve: {
        extensions: [".js", ".jsx"]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "host",
            remotes: {
                products: "products@http://localhost:3001/remoteEntry.js",
                cart: "cart@http://localhost:3002/remoteEntry.js"
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: false
                },
                "react-dom": {
                    singleton: true,
                    requiredVersion: false
                }
            }
        }),
        new HtmlWebpackPlugin({
            template: "./public/index.html"
        })
    ]
};
