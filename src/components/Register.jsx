import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Register(){
  const [EmployeeReg, setEmployeeReg] = useState({
    name: '',
    email: '',
    password: '',
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setEmployeeReg((old) => ({ ...old, [name]: value }));
  };

  const register = (e) => {
    e.preventDefault();
    axios
      .post('https://employee-crud-django-f1fl.onrender.com/register', EmployeeReg)
      .then((res) => {
        console.log(res.data);
        alert('🎉 Registration Successful!');
        reset();
      })
      .catch((err) => {
        console.log(err);
        alert('⚠️ Something went wrong!');
      });
  };

  const reset = () => {
    setEmployeeReg({
      name: '',
      email: '',
      password: '',
    });
  };

  return (
    <div
      className="flex justify-center items-center h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-80 sm:w-96">
        <h2 className="text-2xl font-semibold text-black mb-6 text-center">
          Employee Registration
        </h2>

        <form onSubmit={register} className="flex flex-col space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={EmployeeReg.name}
            onChange={inputHandler}
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={EmployeeReg.email}
            onChange={inputHandler}
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={EmployeeReg.password}
            onChange={inputHandler}
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Register
          </button>
        </form>

        <p className="text-center text-white mt-4">
          Already have an account?{' '}
          <Link to={"/login"} className="text-blue-300 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
