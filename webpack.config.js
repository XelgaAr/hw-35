import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getFilename,
  setCssLoaders,
  setJsLoaders,
  setOptimization,
  setPlugins,
  setResolve,
} from './webpack.helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isEnabled = (value) => value === true || value === 'true';

export default (env = {}, argv = {}) => {
  const mode = argv.mode === 'production' ? 'production' : 'development';
  const isDevelopment = mode === 'development';
  const shouldAnalyze = isEnabled(env.analyze);

  return {
    context: path.resolve(__dirname, 'src'),
    mode,
    target: 'web',
    entry: {
      main: './index.jsx',
      stat: './statistics.ts',
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      publicPath: 'auto',
      filename: getFilename('js', isDevelopment),
      chunkFilename: getFilename('js', isDevelopment),
      assetModuleFilename: 'assets/[name].[contenthash:8][ext][query]',
    },
    devServer: {
      port: 4200,
      hot: false,
      liveReload: true,
      open: true,
      compress: true,
      historyApiFallback: true,
      watchFiles: ['src/**/*'],
      client: {
        logging: 'info',
        overlay: {
          errors: true,
          warnings: false,
        },
      },
    },
    devtool: isDevelopment ? 'eval-source-map' : false,
    cache: isDevelopment
      ? {
          type: 'filesystem',
          buildDependencies: {
            config: [__filename, path.resolve(__dirname, 'webpack.helpers.js')],
          },
        }
      : false,
    resolve: setResolve(),
    optimization: setOptimization(isDevelopment),
    plugins: setPlugins({ isDevelopment, shouldAnalyze }),
    module: {
      rules: [
        {
          test: /\.m?js$/,
          exclude: /node_modules/,
          use: setJsLoaders(undefined, isDevelopment),
        },
        {
          test: /\.jsx$/,
          exclude: /node_modules/,
          use: setJsLoaders('@babel/preset-react', isDevelopment),
        },
        {
          test: /\.ts$/,
          exclude: /node_modules/,
          use: setJsLoaders('@babel/preset-typescript', isDevelopment),
        },
        {
          test: /\.css$/i,
          use: setCssLoaders(undefined, isDevelopment),
        },
        {
          test: /\.less$/i,
          use: setCssLoaders('less-loader', isDevelopment),
        },
        {
          test: /\.s[ac]ss$/i,
          use: setCssLoaders('sass-loader', isDevelopment),
        },
        {
          test: /\.(png|jpe?g|svg|gif|webp)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'assets/images/[name].[contenthash:8][ext]',
          },
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'assets/fonts/[name].[contenthash:8][ext]',
          },
        },
      ],
    },
  };
};
