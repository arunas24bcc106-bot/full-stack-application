import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
import Main from './Component/Main';
//import First from './Component/First';
//import Javascript from './Component/Javascript';
//import Counter from './Component/Counter';
// import Register from './Component/Register';
//import Login from './Component/Login';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  {/* <App /> */}
  {/* <First/> */}
  {/* <Javascript/> */}
  {/* <Counter/> */}
  {/* <Register/> */}
  {/* <Login/> */}
  <Main/>
  </React.StrictMode>
  

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
