import React from 'react';
import Login from './Login';
import Main from './Main';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Login} />
        <Route path={['/main', '/files', '/upload-files']} component={Main} />
      </Switch>
    </Router>
  );
}

export default App;
