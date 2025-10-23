import React from 'react';
import {useState} from 'react';

function LoginPage() {
    const [useCode,setUseCode] = useState(false);
  return (
    <>
      <div className="relative h-screen bg-[url('./images/netflix-background-new.jpg')] bg-center bg-cover flex items-center justify-center">
        {/* Netflix Logo */}
        <img
          src="/images/netflix-title-new.png"
          alt="Netflix Logo"
          className="absolute top-6 left-6 w-40"
        />
        {!useCode?(
        <div className="mt-20 bg-black bg-opacity-80 w-[450px] text-white p-10 rounded-lg">
          <h2 className="text-3xl py-5 font-bold">Sign In</h2>
          <form className="flex flex-col gap-5">
            <input
              placeholder="Email address or mobile number"
              type="email"
              className="p-4 bg-gray-700 rounded-lg placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-red-600"
            />
            <input
              placeholder="Password"
              type="password"
              className="p-4 bg-gray-700 rounded-lg placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-red-600"
            />
            <button className="bg-red-600 rounded-lg py-3 font-semibold hover:bg-red-500 transition duration-200">
              Sign In
            </button>
            <p className="text-center text-gray-300">OR</p>
            <button onClick={()=>setUseCode(true)} className="p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition duration-200">
              Use a sign-in code
            </button>
            <p className="text-center underline cursor-pointer hover:text-gray-200">
              Forgot Password?
            </p>

            <div className="flex justify-between items-center text-sm text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" /> Remember me
              </label>
            </div>

            <p className="text-gray-400">
              New to Netflix?{' '}
              <a href="#" className="font-semibold text-white hover:underline">
                Sign up now
              </a>
            </p>

            <p className="text-xs text-gray-400 mt-2">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <a href="#" className="underline text-blue-600">
                Learn more.
              </a>
            </p>
          </form>
        </div>
        ):(
            <>
            <div className="mt-20 bg-black bg-opacity-80 w-[450px] text-white p-10 rounded-lg">
          <h2 className="text-3xl py-5 font-bold">Sign In</h2>
          <form className="flex flex-col gap-5">
            <input
              placeholder="Email address or mobile number"
              type="email"
              className="p-4 bg-gray-700 rounded-lg placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-red-600"
            />
            <button className="bg-red-600 rounded-lg py-3 font-semibold hover:bg-red-500 transition duration-200">
              Send sign-in code
            </button>
            <p className="text-center text-gray-300">OR</p>
            <button onClick={()=>setUseCode(false)} className="p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition duration-200">
              Use password
            </button>
            <p className="text-center underline cursor-pointer hover:text-gray-200">
              Forgot email address or phone number?
            </p>

            <div className="flex justify-between items-center text-sm text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" /> Remember me
              </label>
            </div>

            <p className="text-gray-400">
              New to Netflix?{' '}
              <a href="#" className="font-semibold text-white hover:underline">
                Sign up now
              </a>
            </p>

            <p className="text-xs text-gray-400 mt-2">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <a href="#" className="underline text-blue-600">
                Learn more.
              </a>
            </p>
          </form>
        </div> 
        </>
        )
        }
      </div>
      <footer className='bg-black text-white py-20 px-20'>
        <div className='max-w-5xl mx-auto'>
            <p className='mb-6'>Questions? Call 000-800-919-1743 (free)</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-sm underline">
                <a href="#" className="hover:underline">FAQ</a>
                <a href="#" className="hover:underline">Help Centre</a>
                <a href="#" className="hover:underline">Terms of Use</a>
                <a href="#" className="hover:underline">Privacy</a>
                <a href="#" className="hover:underline">Cookie Preferences</a>
                <a href="#" className="hover:underline">Corporate Information</a>
          </div>
          <select
            className="mt-6 bg-black border border-gray-600 text-gray-300 px-4 py-2 rounded appearance-none"
          >
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>
      </footer>
    </>
  );
}

export default LoginPage;
