import {useState} from 'react';

function Faq({faqs}){
    const [openIndex,setOpenIndex] = useState(null);
    const handleButton = (index) =>{
        setOpenIndex(openIndex == index ? null:index)
    }

    return(
    <div>
        <div>
            <div className="font-bold text-2xl ml-32">
                <p className='lg:pt-12 mb-4 '>Frequently Asked Questions</p>
                <div className=" max-w-5xl  space-y-2">
                    {faqs.map((faq,index) =>(
                        <div key={index} className="">
                            <button className="flex justify-between bg-gray-600 hover:bg-gray-300 gap-6 text-white hover:text-black w-full items-center text-left p-5" 
                                    onClick={()=>handleButton(index)}>
                                <span>{faq.question}</span>
                                <span className={`transform text-3xl transition-transform duration-200 ${openIndex == index ? "rotate-45": ""}`}>+</span>
                            </button>
                            <div className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${openIndex == index ? "max-h-96":"max-h-0"}`}>
                                <div className="p-5 pt-1 text-white border-t border-black bg-gray-600">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-20 text-center">
                <p>Ready to watch? Enter your email to create or restart your membership.</p>
            </div>
        </div>
        <div className="relative bg-black  overflow-hidden ">
            <div className='mt-5 flex justify-center items-center gap-2'>
                <input className="text-white bg-black py-3 pl-3 text-2xl w-2xl rounded-xl border-2 border-white " placeholder="Email"/>
                <button className="bg-red-600 px-8 py-4 rounded-xl">Get Started</button>
            </div>
        </div>
    </div>
    );
}
export default Faq;