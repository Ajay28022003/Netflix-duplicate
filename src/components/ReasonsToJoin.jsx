function ReasonsToJoin({Reasons}){
    return(
        <>
            <div className="sm:mx-5 max-w-5xl lg:ml-30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Reasons.map((reason)=>(
                <div key={reason.id} className="p-6 rounded-xl bg-gradient-to-br from-[#1a0033] via-[#2b005c] to-[#0a0014] text-white border border-violet-600 hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] transition-all duration-300">
                <div className="font-bold mb-5 text-2xl"><p>{reason.head}</p></div>
                <div className=""><p>{reason.content}</p></div>
                </div>
            ))}
            </div>
        </>
    );
}

export default ReasonsToJoin;