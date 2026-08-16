import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  IS_DEV,
  getFilename,
  setCssLoaders,
  setJsLoaders,
  setPlugins,
  setResolve,
  setOptimization,
} from './webpack.helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  context: path.resolve(__dirname, 'src'),
  mode: 'development',
  entry: {
    main: './index.jsx',
    stat: './statistics.ts',
  },
  target: 'web',
  devServer: {
    port: 4200,
    hot: false,
  },
  devtool: IS_DEV ? 'source-map' : false,
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: getFilename('js'),
  },
  resolve: setResolve(),
  optimization: setOptimization(),
  plugins: setPlugins(),
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: setJsLoaders(),
      },
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: setJsLoaders('@babel/preset-typescript'),
      },
      {
        test: /\.jsx$/,
        exclude: /node_modules/,
        use: setJsLoaders('@babel/preset-react'),
      },
      {
        test: /\.css$/i,
        use: setCssLoaders(),
      },
      {
        test: /\.less/i,
        use: setCssLoaders('less-loader'),
      },
      {
        test: /\.s[ac]ss/i,
        use: setCssLoaders('sass-loader'),
      },
      {
        test: /\.(png|jpe?g|svg|gif|webp)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name].[contenthash][ext]',
        },
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name].[contenthash][ext]',
        },
      },
    ],
  },
};
