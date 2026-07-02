import { useAppContext } from "../context/AppContext"

const Pagination = function () {
    const { handleNext, handlePrev, totalPages, page,isFetching } = useAppContext()

    return (
        
        <div className="sticky bottom-0 w-full p-3 bg-white border-t border-gray-200 z-10">
            <div className="max-w-2xl flex justify-between items-center mx-auto">
                <div className="space-x-2"> {/* space-x-2 gives a nice gap between the buttons */}
                    
                    
                    <button 
                        className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
                        onClick={handlePrev}
                        disabled={page === 1 || isFetching} 
                    >
                        Previous
                    </button>
                    
                    
                    <button 
                        className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
                        onClick={handleNext}
                        disabled={page >= totalPages || isFetching}
                    >
                        Next
                    </button>

                </div>
                <p className="font-semibold text-gray-700">
                    Page {page} of {totalPages}
                </p>
            </div>
        </div>
    )
}

export default Pagination