import React from 'react';
import Welcome from './components/Welcome';
import Login from './components/Login';
import UpdatePage from './components/UpdatePage';
import EmployeeDashboard from './components/EmployeeDashboard';
import Register from './components/Register';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/EmployeeDashboard" element={<EmployeeDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/update/:id" element={<UpdatePage/>}/>
      </Routes>
  );
}

export default App;
