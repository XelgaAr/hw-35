import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import CopyWebpackPlugin from 'copy-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import CssMinimizerWebpackPlugin from 'css-minimizer-webpack-plugin';
import TerserWebpackPlugin from 'terser-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const IS_DEV = process.env.NODE_ENV === 'development';
export const IS_PROD = !IS_DEV;

export const getFilename = (ext) =>
  `assets/${ext}/[name]${IS_DEV ? '' : '.[fullhash]'}.${ext}`;

export const setCssLoaders = (extra) => {
  const loaders = [MiniCssExtractPlugin.loader, 'css-loader'];

  if (extra) {
    loaders.push(extra);
  }

  return loaders;
};

export const setJsLoaders = (extra) => {
  const loaders = {
    loader: 'babel-loader',
    options: {
      presets: ['@babel/preset-env'],
    },
  };

  if (extra) {
    loaders.options.presets.push(extra);
  }

  return loaders;
};

export const setPlugins = () => {
  const plugins = [
    new HtmlWebpackPlugin({
      filename: 'index.html',
      template: './index.html',
      title: 'Webpack Class App',
    }),
    new CleanWebpackPlugin(),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'src', 'favicon.png'),
          to: path.resolve(__dirname, 'dist'),
        },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: getFilename('css'),
    }),
  ];

  if (IS_PROD) {
    // code here
  }

  return plugins;
};

export const setResolve = () => ({
  extensions: ['.js', '.json', '.jsx', '.ts', '.tsx'],
  alias: {
    '@model': path.resolve(__dirname, 'src/scripts/model'),
    '@css': path.resolve(__dirname, 'src/css'),
    '@less': path.resolve(__dirname, 'src/less'),
    '@sass': path.resolve(__dirname, 'src/sass'),
    '@assets': path.resolve(__dirname, 'src/assets'),
    '@': path.resolve(__dirname, 'src'),
  },
});

export const setOptimization = () => {
  const config = {
    splitChunks: {
      chunks: 'all',
    },
    minimizer: [new CssMinimizerWebpackPlugin(), new TerserWebpackPlugin()],
  };

  if (IS_PROD) {
    // code here
  }

  return config;
};
