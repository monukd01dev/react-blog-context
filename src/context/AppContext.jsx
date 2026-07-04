import { createContext, useContext, useState } from "react";
import {BLOGS_BASE_URL, BLOG_PAGE_BASE_URL} from "../utils/constants";

const AppContext = createContext();

const AppContextProvider = ({ children }) => {

    const [page, setPage] = useState(1)
    const [post, setPost] = useState([])
    const [totalPages, setTotalPages] = useState(null)
    const [isFetching, setIsFetching] = useState(true)

    async function fetchPost(blogId, categoryName, tagName) {
        setIsFetching(true)
        let url = `${BLOGS_BASE_URL}${page}`;

        if (categoryName) {
            url = `${BLOGS_BASE_URL}${page}&category=${encodeURIComponent(categoryName)}`
        } else if (tagName) {
            url = `${BLOGS_BASE_URL}${page}&tag=${encodeURIComponent(tagName)}`
        }
        try {
            const response = await fetch(url);
            const data = await response.json();
            setPage(data.page)
            setPost(data.posts)
            setTotalPages(data.totalPages)
        }
        catch (error) {
            console.log("Something went wrong while fetching posts", error)
            setPage(1)
            setPost([])
            setTotalPages(null)
        } finally {
            setIsFetching(false)
        }

    }

    const handleNext = () => {
        setPage(prev => {
            if (prev < totalPages)
                return prev + 1
            return prev
        })

    }
    const handlePrev = () => {
        setPage(prev => {
            if (prev === 1)
                return prev

            return prev - 1
        })

    }

    const value = {
        page,
        post,
        totalPages,
        isFetching,
        fetchPost,
        handleNext,
        handlePrev
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    const context = useContext(AppContext)
    if (context === undefined) {
        throw new Error('useAppContext must be used within a AppContextProvider');
    }
    return context;
}

export default AppContextProvider