import path from 'path'
import fs from 'fs-extra'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
// Sue Design Web has no antd theme helper

const getAlias = () => {
  const packagesDir = path.resolve(__dirname, '../../../packages/designable')
  const packages = fs.readdirSync(packagesDir)
  const pkg = fs.readJSONSync(path.resolve(__dirname, '../package.json'))
  const deps = Object.entries(pkg.dependencies).reduce((deps, [key]) => {
    if (key.includes('@designable/')) {
      return deps
    } else if (key.includes('react')) {
      deps[key] = require.resolve(key)
      return deps
    }
    deps[key] = key
    return deps
  }, {})
  const alias = packages
    .map((v) => path.join(packagesDir, v))
    .filter((v) => {
      return !fs.statSync(v).isFile()
    })
    .reduce((buf, _path) => {
      const name = path.basename(_path)
      return {
        ...buf,
        [`@designable/${name}$`]: `${_path}/src`,
      }
    }, deps)
  const schemaRoot = path.resolve(__dirname, '../../../packages')
  return {
    ...alias,
    '@sue/schema-extend-react$': path.join(schemaRoot, 'extend/react/src'),
  }
}
export default {
  mode: 'development',
  devtool: 'inline-source-map', // 嵌入到源文件中
  stats: {
    entrypoints: false,
    children: false,
  },
  entry: {
    playground: path.resolve(__dirname, '../src/main'),
    sandbox: path.resolve(__dirname, '../src/sandbox'),
  },
  output: {
    path: path.resolve(__dirname, '../dist'),
    filename: '[name].bundle.js',
  },
  resolve: {
    modules: ['node_modules'],
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    mainFields: ['browser', 'main', 'module'],
    alias: getAlias(),
  },
  externals: {
    '@sue/schema-reactive': 'Sue.Schema.Reactive',
    react: 'React',
    'react-dom': 'ReactDOM',
    '@sue/design-web-react': 'SueDesignWebReact',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        include: (fp: string) => /@monaco-editor[\\/]/.test(fp),
        use: [
          {
            loader: require.resolve('ts-loader'),
            options: {
              transpileOnly: true,
              compilerOptions: {
                allowJs: true,
                target: 'es5',
                module: 'esnext',
                esModuleInterop: true,
              },
            },
          },
        ],
      },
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
            loader: 'less-loader',
            options: {
              // modifyVars: getThemeVariables({
              //   dark: true // 开启暗黑模式
              // }),
              javascriptEnabled: true,
            },
          },
        ],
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
