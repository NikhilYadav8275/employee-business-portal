import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setLoginForm((oldData) => ({ ...oldData, [name]: value }));
  };

  const login = (e) => {
    e.preventDefault();

    axios.post('https://employee-crud-django-f1fl.onrender.com/login', loginForm)
      .then((res) => {
        console.log(res.data);
        alert('Login Successful!');
        navigate('/EmployeeDashboard');
      })
      .catch((err) => {
        console.log(err);
        alert('❌ Invalid user credentials!');
      });
  };

  return (
    <div
      className="relative flex justify-center items-center h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* 🔙 Back Button (Top-Left Corner) */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-5 left-5 bg-white/30 hover:bg-white/50 text-blue-800 font-semibold px-4 py-2 rounded-full shadow-md transition duration-300 backdrop-blur-md"
      >
        ⬅ Back
      </button>

      {/* Glass-effect Login Card */}
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-80 sm:w-96">
        <h2 className="text-2xl font-semibold text-black mb-6 text-center">
          Employee Login
        </h2>

        <form onSubmit={login} className="flex flex-col space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={loginForm.email}
            onChange={inputHandler}
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginForm.password}
            onChange={inputHandler}
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-white mt-4">
          Don’t have an account?{' '}
          <Link to={'/register'} className="text-blue-300 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
