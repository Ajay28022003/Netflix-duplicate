import React from 'react'
import {useRef} from 'react';
function TrendingSlider({items}){
    const sliderRef = useRef(null)
    const scrollLeft = () =>{
        sliderRef.current.scrollBy({
            left:-300,
            behavior:'smooth'
        });
    };
    const scrollRight =() =>{
        sliderRef.current.scrollBy({
            left:300,
            behavior:'smooth'
        });
    };

    return(
        <>
            <div className="max-w-5xl lg:ml-32 lg:px-0 px-10 ">
                <div className=" text-white relative group">
                    <button onClick={scrollLeft} className="absolute left-6 bg-black top-1/2 -translate-y-1/2 bg-opacity-50 py-10 rounded-full z-10 hidden group-hover:block">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                        </svg>
                    </button>
                    <div  ref={sliderRef}className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth">
                        {
                            items.map((item)=>(
                                <div key={item.id} className="flex-shrink-0 w-32 sm:w-36 md:w-40 lg:w-44 rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-110">
                                <img  className="w-full h-full object-cover rounded-lg"src={item.image}/>
                                </div> 
                            ))
                        }
                    </div>
                    <button onClick={scrollRight} className="absolute right-2 bg-black top-1/2 -translate-y-1/2 bg-opacity-50 py-10 rounded-full z-10 hidden group-hover:block">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    )
}

export default TrendingSlider;