import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router"
import { useAppContext } from "../context/AppContext"
import { BLOG_PAGE_BASE_URL } from "../utils/constants"
import BlogCard from "../components/BlogCard"
import BlogCardShimmer from "../components/BlogCardShimmer"

const BlogPage = () => {

    const [pageData, setPageDate] = useState(null)
    const { blogId } = useParams()
    const navigate = useNavigate()




    useEffect(() => {

        async function fetchBlogData(blogId) {
            try {
                const response = await fetch(`${BLOG_PAGE_BASE_URL}${blogId}`);
                const data = await response.json();
                setPageDate(data)
            } catch (error) {
                console.log("Failed to fetch blog data")
            }
        }
        fetchBlogData(blogId)

    }, [blogId])

    return (
        <div className="max-w-300 mx-auto w-full grow py-3">
        <div className="max-w-2xl p-2 flex flex-col gap-y-3 items-center mx-auto">

            {
                !pageData ? new Array(5).fill(1).map((_, index) => <BlogCardShimmer key={index} />) :
                    <>
                        <div className=" w-full flex justify-start items-center mx-auto ">
                            <button
                                className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
                                onClick={() => navigate(-1)}
                            >
                                Back
                            </button>
                        </div>
                        <BlogCard {...pageData.blog} />
                        <h1 className="text-2xl font-bold text-left w-full mt-2">Related Blogs</h1>
                        {
                            pageData.relatedBlogs.map(blog=><BlogCard key={blog.id} {...blog}/>)
                        }
                    </>
            }


        </div>
</div>
    )
}

export default BlogPage