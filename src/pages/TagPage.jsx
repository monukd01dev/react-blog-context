import { useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import { useAppContext } from "../context/AppContext"
import BlogCardShimmer from "../components/BlogCardShimmer"
import BlogCard from "../components/BlogCard"
const TagPage = () => {

    const { tagName } = useParams()
    const { post, isFetching, fetchPost, page } = useAppContext()
    const navigate = useNavigate()

    useEffect(() => {
        fetchPost(null, null, tagName)
    }, [tagName, page])

    return (
        <div className="max-w-2xl mx-auto p-2 flex flex-col gap-y-3 items-center">
            {
                (isFetching) ?
                    new Array(5).fill(1).map((_, index) => <BlogCardShimmer key={index} />) :
                    <>
                        <div className=" w-full flex justify-start gap-x-8 items-center">
                            <button
                                className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
                                onClick={() => navigate(-1)}
                            >
                                Back
                            </button>
                            <h1 className="text-2xl font-bold w-full">Blogs Tagged <span className="text-blue-600 ">#{tagName}</span></h1>
                        </div>
                        {post.map(post => <BlogCard key={post.id} {...post} />)}
                    </>
            }
        </div>
    )
}

export default TagPage