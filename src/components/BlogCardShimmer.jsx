const BlogCardShimmer = () => {
    return (
        // Changed to neutral gray border and clean white background
        <div className="w-full max-w-2xl p-4 rounded-xl border border-gray-100 shadow-sm animate-pulse bg-white">
            
            {/* Title Shimmer: Switched to clean neutral gray-200 */}
            <div className="h-8 bg-gray-200 rounded-md w-11/12 mb-3"></div>
            
            {/* Author & Category Shimmer */}
            <div className="h-4 bg-gray-200 rounded-md w-3/4 mb-2"></div>
            
            {/* Date Shimmer */}
            <div className="h-4 bg-gray-200 rounded-md w-1/3 mb-5"></div>
            
            {/* Content Shimmer */}
            <div className="space-y-3">
                <div className="h-3.5 bg-gray-200 rounded-md w-full"></div>
                <div className="h-3.5 bg-gray-200 rounded-md w-full"></div>
                <div className="h-3.5 bg-gray-200 rounded-md w-full"></div>
                <div className="h-3.5 bg-gray-100 rounded-md w-5/6"></div> {/* Lighter gray for last line to fade out */}
            </div>
            
            {/* Tags Shimmer: Slightly darker gray-200 so they look like distinct pills */}
            <div className="mt-5 flex gap-x-2 gap-y-2 flex-wrap">
                <div className="h-6 w-20 bg-gray-200 rounded-md"></div>
                <div className="h-6 w-28 bg-gray-200 rounded-md"></div>
                <div className="h-6 w-16 bg-gray-200 rounded-md"></div>
                <div className="h-6 w-24 bg-gray-200 rounded-md"></div>
            </div>
            
        </div>
    )
}

export default BlogCardShimmer