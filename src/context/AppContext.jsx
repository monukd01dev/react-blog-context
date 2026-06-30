import { createContext, useContext, useState } from "react";
import { BLOG_BASE_URL } from "../utils/constants";

const AppContext = createContext();

const AppContextProvider = ({ children }) => {

    const [page,setPage] = useState(1)
    const [post,setPost] = useState([])
    const [totalPages,setTotalPages] = useState(null)
    const [isFetching,setIsFetching] = useState(true)

    async function fetchPost() {
        setIsFetching(true)
        try{
            const response = await fetch(`${BLOG_BASE_URL}?page=${page}`);
            const data = await response.json();
            setPage(data.page)
            setPost(data.posts)
            setTotalPages(data.totalPages)
        }
        catch(error){
            console.log("Something went wrong while fetching posts",error)
            setPage(1)
            setPost([])
            setTotalPages(null)
        }finally{
            setIsFetching(false)
        }
        
    }

    const handleNext = () => {
        setPage(prev=>{
            if(prev < totalPages)
                return prev+1
            return prev
        })
        
    }
    const handlePrev = () => {
        setPage(prev=>{
            if(prev === 1)
                return prev

            return prev-1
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