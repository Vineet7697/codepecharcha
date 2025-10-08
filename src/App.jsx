import "./App.css"

import { BrowserRouter,Route, Routes } from "react-router-dom"
import Layout from "./Component/Layout/Layout"
import Home from "./pages/Home"
import Tutorials from "./pages/Tutorials"
import Blog from "./pages/Blog"
import Notes from "./pages/Notes"
import Books from "./pages/Books"
import Community from "./pages/Community"
import Roadmaps from "./pages/Roadmaps"
import Login from "./pages/Login"
import Courses from "./pages/Courses"



const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>} />
        <Route path="home" element={<Home/>} />
        <Route path="courses" element={<Courses/>} />
        <Route path="tutorials" element={<Tutorials/>} />
        <Route path="blog" element={<Blog/>} />
        <Route path="notes" element={<Notes/>} />
        <Route path="Books" element={<Books/>} />
        <Route path="community" element={<Community/>} />
        <Route path="roadmaps" element={<Roadmaps/>} />
        <Route path="login" element={<Login/>} />
        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App