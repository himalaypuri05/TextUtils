import './App.css';
import Alert from './components/Alert';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light'); // Wheather dark mode is enabled or not

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.setAttribute('data-theme', 'dark');
      showAlert('Dark Mode has been enabled', 'success');
      document.title = 'TextUtils - Dark Mode';
    } else {
      setMode('light');
      document.body.setAttribute('data-theme', 'light');
      showAlert('Light Mode has been enabled', 'success');
      document.title = 'TextUtils - Light Mode';
    }
  };
  return (
    <>
      <Router> 
      <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      <div className="container my-3">
        <Switch>
            <Route path="/about">
              <About mode={mode}/>
            </Route>
            <Route path="/"> 
              <TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} />
          </Route> 
        </Switch> 
      </div>
      </Router>
    </>
  );
}

export default App;