const baseConfig = require('./webpack.base')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const path = require('path')

const PORT = 3000

const createPages = (pages) =>
  pages.map(({ filename, template, chunk }) => {
    return new HtmlWebpackPlugin({
      filename,
      template,
      inject: 'body',
      chunks: [chunk],
    })
  })

module.exports = {
  ...baseConfig,
  plugins: [
    ...createPages([
      {
        filename: 'index.html',
        template: path.resolve(__dirname, '../src/extension/views/devtools.ejs'),
        chunk: 'demo',
      },
    ]),
  ],
  devServer: {
    open: true,
    port: PORT,
    hot: true,
  },
}
