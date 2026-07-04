import { useEffect } from "react"
import { useParams, useNavigate,useSearchParams } from "react-router"
import { useAppContext } from "../context/AppContext"
import BlogCardShimmer from "../components/BlogCardShimmer"
import BlogCard from "../components/BlogCard"
import Pagination from "../components/Pagination"

const CategoryPage = () => {

    const { categoryName } = useParams()
    const [searchParams] = useSearchParams()
    const { post, isFetching, fetchPost } = useAppContext()
    const navigate = useNavigate()

    const currentPage = Number(searchParams.get('page')) || 1


    useEffect(() => {

        fetchPost(null, categoryName, null, currentPage)

    }, [categoryName, currentPage])


    return (
        <>
        <div className="max-w-300 mx-auto w-full grow py-3">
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
                            <h1 className="text-2xl font-bold w-full">Blogs on <span className="text-blue-600 ">#{categoryName}</span></h1>
                        </div>
                        {post.map(post => <BlogCard key={post.id} {...post} />)}
                    </>
            }
        </div>
        </div>
        <Pagination/>
        </>
    )
}

export default CategoryPage