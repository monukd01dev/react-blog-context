import { Link } from "react-router"

const BlogCard = (props) => {
    const {
        id,
        title,
        author,
        date,
        category,
        tags,
        content
    } = props

    return (

        <div className="max-w-2xl p-2.5  rounded-xl animate-fade-in">
            <Link to={`/blog/${id}`}>
                <h1 className="text-lg font-bold mb-2">{title}</h1>
            </Link>
            <p className="text-sm font-medium text-slate-600 mb-1">By <span className="italic">{author}</span> on <Link to={`/categories/${category}`}><span className="font-bold underline text-black">{category}</span></Link>
            </p>
            <p className="text-sm font-medium text-slate-600">Posted On {date}</p>
            <p className="text-justify mt-4">
                {content}
            </p>
            <div className="mt-3 flex gap-x-2 gap-y-2 flex-wrap">
                {
                    tags.map((tag) => (
                        <Link to={`/tags/${tag}`}>
                            <div className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 inset-ring inset-ring-blue-700/10 dark:bg-blue-400/10 dark:text-blue-400 dark:inset-ring-blue-400/30 cursor-pointer" key={tag}>{tag}</div>
                        </Link>
                    ))
                }
            </div>
        </div>

    )

}

export default BlogCard
