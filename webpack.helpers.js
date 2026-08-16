import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import CopyWebpackPlugin from 'copy-webpack-plugin';
import CssMinimizerWebpackPlugin from 'css-minimizer-webpack-plugin';
import ESLintWebpackPlugin from 'eslint-webpack-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import TerserWebpackPlugin from 'terser-webpack-plugin';
import webpackBundleAnalyzer from 'webpack-bundle-analyzer';

const { BundleAnalyzerPlugin } = webpackBundleAnalyzer;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getFilename = (extension, isDevelopment) =>
  `assets/${extension}/[name]${isDevelopment ? '' : '.[contenthash:8]'}.${extension}`;

export const setCssLoaders = (preprocessor, isDevelopment) => {
  const loaders = [
    {
      loader: MiniCssExtractPlugin.loader,
      options: {
        publicPath: '../../',
      },
    },
    {
      loader: 'css-loader',
      options: {
        importLoaders: preprocessor ? 1 : 0,
        sourceMap: isDevelopment,
      },
    },
  ];

  if (preprocessor) {
    loaders.push({
      loader: preprocessor,
      options: {
        sourceMap: isDevelopment,
      },
    });
  }

  return loaders;
};

export const setJsLoaders = (extraPreset, isDevelopment) => {
  const presets = ['@babel/preset-env'];

  if (extraPreset === '@babel/preset-react') {
    presets.push([
      extraPreset,
      {
        development: isDevelopment,
        runtime: 'automatic',
      },
    ]);
  }

  if (extraPreset === '@babel/preset-typescript') {
    presets.push(extraPreset);
  }

  return {
    loader: 'babel-loader',
    options: {
      cacheCompression: false,
      cacheDirectory: true,
      presets,
      sourceMaps: isDevelopment,
    },
  };
};

export const setPlugins = ({ isDevelopment, shouldAnalyze }) => {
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
          to: 'favicon.png',
        },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: getFilename('css', isDevelopment),
      chunkFilename: getFilename('css', isDevelopment),
    }),
    new ESLintWebpackPlugin({
      cache: true,
      configType: 'flat',
      context: path.resolve(__dirname, 'src'),
      cwd: __dirname,
      extensions: ['js', 'jsx'],
      failOnError: true,
      failOnWarning: false,
      files: '**/*.{js,jsx}',
      overrideConfigFile: path.resolve(__dirname, 'eslint.config.js'),
    }),
  ];

  if (shouldAnalyze) {
    plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: 'static',
        defaultSizes: 'gzip',
        generateStatsFile: true,
        openAnalyzer: false,
        reportFilename: 'bundle-report.html',
        statsFilename: 'bundle-stats.json',
        statsOptions: {
          source: false,
        },
      }),
    );
  }

  return plugins;
};

export const setResolve = () => ({
  extensions: ['.mjs', '.js', '.jsx', '.ts', '.tsx', '.json'],
  alias: {
    '@model': path.resolve(__dirname, 'src/scripts/model'),
    '@css': path.resolve(__dirname, 'src/css'),
    '@less': path.resolve(__dirname, 'src/less'),
    '@sass': path.resolve(__dirname, 'src/sass'),
    '@assets': path.resolve(__dirname, 'src/assets'),
    '@': path.resolve(__dirname, 'src'),
  },
});

export const setOptimization = (isDevelopment) => ({
  minimize: !isDevelopment,
  minimizer: [new CssMinimizerWebpackPlugin(), new TerserWebpackPlugin()],
  runtimeChunk: 'single',
  splitChunks: {
    chunks: 'all',
  },
});
