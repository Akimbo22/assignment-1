// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import { Navbar } from "./Navbar"
import { Outlet } from "react-router-dom"
import pageLogo from './assets/logo.png'

// This Layout function takes the logo and navbar and creates a layout which is then imported into App.jsx for all pages
export function Layout() {
    return (
        <>
            <img src={pageLogo} className="logo" alt="Page Logo of Initials" />
            <h1>My Portfolio</h1>
            <Navbar/>
            <main>
                <Outlet/>
            </main>
        </>
    )
}