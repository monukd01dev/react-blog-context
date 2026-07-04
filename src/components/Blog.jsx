import { useEffect } from "react"
import { useAppContext } from "../context/AppContext"
import { useSearchParams } from "react-router"
import BlogCard from "./BlogCard"
import BlogCardShimmer from "./BlogCardShimmer"
import Pagination from "./Pagination"

const Blog = function () {
    const { post, isFetching, fetchPost, page } = useAppContext()
    const [searchParams] = useSearchParams()

    const currentPage = Number(searchParams.get('page')) || 1;
    useEffect(() => {

        fetchPost(null, null, null, currentPage);

    }, [currentPage])

    return (
        <>
        <div className="max-w-300 mx-auto w-full grow py-3">
            <div className="w-full p-2 flex flex-col gap-y-3 items-center">
                {
                    (isFetching) ?
                        new Array(5).fill(1).map((_, index) => <BlogCardShimmer key={index} />) :
                        post.map(post => <BlogCard key={post.id} {...post} />)
                }
            </div>
        </div>
            <Pagination />
        </>
    )
}

export default Blog