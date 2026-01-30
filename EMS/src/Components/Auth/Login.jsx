import React, { useState } from 'react';

const Login = ({ handlelogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    handlelogin(email, password);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black px-4">
      
      {/* Card */}
      <div className="w-full max-w-md border border-emerald-600/40 rounded-3xl p-8 sm:p-10 backdrop-blur-md bg-black/60 shadow-xl shadow-emerald-600/30">
        
        <h1 className="text-4xl font-bold text-emerald-400 text-center mb-8 tracking-wide">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Enter your credentials to access your dashboard
        </p>

        <form onSubmit={submitHandler} className="flex flex-col gap-5">
          
          {/* Email Input */}
          <div className="relative">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full border border-emerald-500/50 rounded-full py-3 px-5 text-white bg-transparent outline-none placeholder:text-gray-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40 transition duration-200"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-emerald-500/50 rounded-full py-3 px-5 text-white bg-transparent outline-none placeholder:text-gray-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40 transition duration-200"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-3 rounded-xl shadow-md shadow-emerald-500/50 transition-transform duration-200 active:scale-95"
          >
            Log In
          </button>

        </form>


      </div>
    </div>
  );
};

export default Login;
