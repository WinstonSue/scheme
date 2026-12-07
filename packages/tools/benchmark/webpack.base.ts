import path from 'path'
import fs from 'fs-extra'
import { GlobSync } from 'glob'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import autoprefixer from 'autoprefixer'
// Sue Design Web has no antd theme helper

const getWorkspaceAlias = () => {
  const basePath = path.resolve(__dirname, '../../')
  const results = {}
  const workspaceFile = path.resolve(basePath, 'pnpm-workspace.yaml')
  const text = fs.existsSync(workspaceFile)
    ? fs.readFileSync(workspaceFile, 'utf8')
    : ''
  const patterns = [...text.matchAll(/-\s*['"]([^'"]+)['"]/g)].map(
    (match) => match[1]
  )
  ;(patterns.length ? patterns : ['packages/*', 'packages/*/*', 'apps/*']).forEach(
    (pattern) => {
      const { found } = new GlobSync(pattern, { cwd: basePath })
      found.forEach((name) => {
        const pkgJson = path.resolve(basePath, name, './package.json')
        const srcDir = path.resolve(basePath, name, './src')
        if (!fs.existsSync(pkgJson) || !fs.existsSync(srcDir)) return
        const pkg = fs.readJSONSync(pkgJson)
        results[pkg.name] = srcDir
      })
    }
  )
  return results
}

export default {
  mode: 'development',
  devtool: 'inline-source-map', // 嵌入到源文件中
  stats: {
    entrypoints: false,
    children: false,
  },
  entry: {
    index: path.resolve(__dirname, './src/index'),
  },
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: '[name].[contenthash].bundle.js',
  },
  resolve: {
    modules: ['node_modules'],
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: getWorkspaceAlias(),
  },
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
    '@w-sue/design-web-react': 'SueDesignWebReact',
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: require.resolve('ts-loader'),
            options: {
              transpileOnly: true,
            },
          },
        ],
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, require.resolve('css-loader')],
      },
      {
        test: /\.less$/,
        use: [
          MiniCssExtractPlugin.loader,
          { loader: 'css-loader' },
          {
            loader: 'postcss-loader',
            options: {
              plugins: () => autoprefixer(),
            },
          },
          {
            loader: 'less-loader',
            options: {
              // modifyVars: getThemeVariables({
              //   dark: true, // 开启暗黑模式
              // }),
              javascriptEnabled: true,
            },
          },
        ],
      },
      {
        test: /\.(woff|woff2|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        use: ['url-loader'],
      },
      {
        test: /\.html?$/,
        loader: require.resolve('file-loader'),
        options: {
          name: '[name].[ext]',
        },
      },
    ],
  },
}
