import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter as Router } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <> <h1 className='text-center'>Hello, Welcome to Crud products</h1>
  <br></br>
  <Router>
    <App />
  </Router>
  </>
);
