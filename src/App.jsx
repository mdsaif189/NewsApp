import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'

export default function App() {
    let [language, setLanguage] = useState("hi")
    let [search, setSearch] = useState("")

    function changeLanguage(input) {
        setLanguage(input)
    }
    function changeSearch(input) {
        setSearch(input)
    }

    return (
        <BrowserRouter>
            <Navbar changeLanguage={changeLanguage} changeSearch={changeSearch} />
            <br />
            <Routes>
                <Route path='' element={<Home search={search} language={language} q="All" />} />
                <Route path='/all' element={<Home search={search} language={language} q="All" />} />
                <Route path='/politics' element={<Home search={search} language={language} q="Politics" />} />
                <Route path='/crime' element={<Home search={search} language={language} q="Crime" />} />
                <Route path='/education' element={<Home search={search} language={language} q="Education" />} />
                <Route path='/entertainment' element={<Home search={search} language={language} q="entertainment" />} />
                <Route path='/science' element={<Home search={search} language={language} q="Science" />} />
                <Route path='/technology' element={<Home search={search} language={language} q="Technology" />} />
                <Route path='/sports' element={<Home search={search} language={language} q="Sports" />} />
                <Route path='/cricket' element={<Home search={search} language={language} q="Cricket" />} />
                <Route path='/olympics' element={<Home search={search} language={language} q="Olympics" />} />
                <Route path='/economics' element={<Home search={search} language={language} q="Economics" />} />
                <Route path='/health' element={<Home search={search} language={language} q="health" />} />
                <Route path='/wealth' element={<Home search={search} language={language} q="wealth" />} />
                <Route path='/world' element={<Home search={search} language={language} q="world" />} />
                <Route path='/jokes' element={<Home search={search} language={language} q="jokes" />} />



            </Routes>
            <br />
            <Footer />
        </BrowserRouter>
    )
}

