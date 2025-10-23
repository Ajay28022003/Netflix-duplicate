function Footer(){

    const footer = [
    "FAQ",
    "Help Centre",
    "Account",
    "Media Centre",
    "Investor Relations",
    "Jobs",
    "Ways to Watch",
    "Terms of Use",
    "Privacy",
    "Cookie Preferences",
    "Corporate Information",
    "Contact Us",
    "Speed Test",
    "Legal Notices",
    "Only on Netflix",
    ];
    return(
        <>
        <div className="">
                <p className="text-white ml-32 pt-15 mb-8">Questions? Call{" "} 
                    <a href="tel:0008009191743" className="underline">
                        000-800-919-1743
                    </a>
                </p>
            <div className=" underline ml-32 grid grid-cols-2 sm:grid-cols-3 text-white md:grid-cols-4 gap-y-4">
                {footer.map((foot,index) =>(
                    <a key={index} className="" href="#">
                        {foot}
                    </a>
                ))}
            </div>
            <div className="ml-32 text-white">
                <select className=" mt-15 text-white px-4 py-2 bg-black appearance-none border-2 rounded-xl">
                    <option>English</option>
                    <option>हिन्दी</option>
                </select>
                <p className="mt-8">Netflix India</p>
                <p className="mt-8 text-gray-600 pb-10">This page is protected by Google reCAPTCHA to ensure you're not a bot. 
                    <a href="#" className="text-blue-600 underline">Learn more.</a> 
                </p>
            </div>
        </div>
        </>
    )
}

export default Footer;
