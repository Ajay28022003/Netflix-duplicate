import React from 'react'
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import TrendingSlider from '../components/TrendingSlider';
import TrendingData from '../data/TrendingData'
import ReasonsToJoin from '../components/ReasonsToJoin';
import Reasons from '../data/ReasonsToJoin';
import Faq from '../components/Faq';
import Faqs from '../data/Faqs';
import Footer from '../components/Footer'
function InitialPage() {

    return (
        <>
            <div className="relative h-screen overflow-hidden ">
                <div className=" absolute inset-0 bg-[url('./images/netflix-background-new.jpg')] bg-cover bg-center "></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_60%,rgba(0,0,0,0.9)_100%)]"></div>
                <div className="relative z-10">
                    <NavBar/>
                    <Hero/>
                </div> 
            </div>
            <div>
                <div className="absolute bottom-[-48px] left-0 w-full h-[100px]
                rounded-t-[95%_100%]
                bg-gradient-to-t from-black via-black to-[#3b0079]             
                border-t-3 border-red-600">
                </div>
                <div className=" bg-black">
                <p className="lg:ml-32 ml-8 relative font-semibold text-2xl text-white mb-2">Trending Now</p>
                <div className="">
                    <TrendingSlider items={TrendingData}/>
                </div>  
                <br/>
                <br/>
                <p className="lg:ml-32 sm:ml-8 mb-2 font-semibold text-2xl mt-5 text-white">More Reasons to join</p>
                <ReasonsToJoin Reasons={Reasons}/>
                </div>      
                <div className="bg-black text-white">
                    <Faq faqs={Faqs}/>
                </div>                
                <div className=" bg-black">
                   <Footer/>
                </div>
                       
            </div>
        </>

    );
}

export default InitialPage;