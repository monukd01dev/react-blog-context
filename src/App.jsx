import Blog from "./components/Blog"
import Pagination from "./components/Pagination"
import { Route,Routes } from "react-router"
import {BlogPage,TagPage,CategoryPage} from './pages'
function App() {
  return (
    // Added flex and flex-col
    <div className="min-h-screen  flex flex-col">

      <nav className="w-full text-center bg-slate-50 shadow-sm sticky top-0 z-20">
        <h1 className="text-3xl font-bold text-slate-900 py-4">
          KD.Dev Blogs
        </h1>
      </nav>

      <div className="max-w-300 mx-auto w-full grow py-3">
        
        {/* Here we do the configuration of our routes */}
        <Routes>
          <Route index  element={<Blog/>}/>
          <Route path="/blog/:blogId" element={<BlogPage/>}/>
          <Route path="/categories/:categoryName" element={<CategoryPage/>}/>
          <Route path="/tags/:tagName" element={<TagPage/>}/>
        </Routes>
      </div>
      <Pagination />

      {/* Footer will now ALWAYS sit at the bottom */}
      <footer className="w-full bg-gray-800 text-white text-center py-2">
        Made with ❤️ by <a href="https://github.com/monukd01dev" target="_blank" >@monukd01dev</a>
      </footer>
    </div>
  )
}

export default App