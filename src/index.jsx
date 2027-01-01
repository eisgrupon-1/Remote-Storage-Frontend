import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import { unregister } from './serviceWorker';

ReactDOM.render(<App />, document.getElementById('root'));

// Keep the previous application behavior: no offline service worker.
unregister();
