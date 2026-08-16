import Post from '@model/post.js';
import '@css/style.css';
import '@less/style.less';
import '@sass/style.sass';
import '@sass/style.scss';
import Data from '@assets/data.json';
import logoImg from '@assets/icon-square-big.png';
import $ from 'jquery';
import {createRoot} from 'react-dom/client';

const App = () => {
  return (
    <div className="container">
      <h1>Webpack training</h1>
      <div className="logo" />
      <pre />
      <div className="less-demo">
        <h2>Less</h2>
      </div>
      <div className="sass-demo">
        <h2>Sass</h2>
      </div>
      <div className="scss-demo">
        <h2>Scss</h2>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);

const post = new Post('Webpack Post Title', logoImg);

setTimeout(() => {
  $('pre').addClass('code').html(post.toString());
}, 2000);

console.log('Data:', Data);

async function start() {
  return await new Promise((r) => setTimeout(() => r('Async done.'), 2000));
}

start().then((res) => console.log(res));
