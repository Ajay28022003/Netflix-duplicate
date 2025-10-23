import React from 'react'

function Hero() {
  return (
    <div className="text-center">
      <h1 className="text-7xl mb-3 text-white text-bold">
          <span className="">Unlimited movies, TV</span><br/>
          <span> shows and more</span>
      </h1>
      <h5 className="text-2xl text-white">Starts at ₹149. Cancel at any time.</h5>
      <br />
      <p className="text-xl text-white">Ready to watch? Enter your email to create or restart your membership.</p>
      <div className="mt-5">
        <input className="bg-black text-white mr-3 pl-2 pr-15 py-4 rounded-xl border-1 border-white text-2xl " placeholder="Email address" type="email" />
        <button className="bg-red-600 py-4 px-8 rounded-xl text-2xl">Get Started</button>
      </div>
    </div>
  )
}

export default Hero;