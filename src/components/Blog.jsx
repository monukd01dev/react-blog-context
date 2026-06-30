import { useEffect } from "react"
import { useAppContext } from "../context/AppContext"
import BlogCard from "./BlogCard"
import BlogCardShimmer from "./BlogCardShimmer"

const Blog = function () {
    const { post, isFetching, fetchPost, page } = useAppContext()
    
    useEffect(() => { fetchPost() }, [page])

    return (
        <div className="w-full p-2 flex flex-col gap-y-3 items-center">
            {
                (isFetching) ? 
                new Array(5).fill(1).map((_,index)=> <BlogCardShimmer key={index}/>) :
                post.map(post => <BlogCard key={post.id} {...post} />)
            }
        </div>
    )
}

export default Blog