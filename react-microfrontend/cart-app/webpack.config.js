const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    entry: "./src/index.js",
    mode: "development",
    devServer: {
        port: 3002,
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
            name: "cart",
            filename: "remoteEntry.js",
            exposes: {
                "./CartList": "./src/CartList"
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
