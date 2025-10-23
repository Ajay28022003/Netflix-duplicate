import React from 'react'
import {Link} from 'react-router-dom'
function NavBar(){
    return(
        <div className="flex justify-between items-center p-4 mb-20">
            <img className="w-40 ml-5" src="/images/netflix-title-new.png"/>
            <div className="space-x-2">
                <div className="relative inline-block">
                    <select className=" bg-black text-white appearance-none px-2 py-1.5 border-2 rounded-xl">
                        <option>English</option>
                        <option>हिन्दी</option>
                    </select>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 color-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                </div>
                <Link to="/login">
                <button className="bg-red-600 p-2 mr-5 rounded-xl">Sign In</button>
                </Link>
            </div>
        </div>
    );
}

export default NavBar;