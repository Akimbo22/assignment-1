// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import { Link } from "react-router-dom"

// This Navbar function takes the links created in App.jsx and creates a set of buttons that direct the user to said pages
export function Navbar() {
    return (
        <>
            <Link to="/">
                <button>Home</button>
            </Link>
            <Link to="about-me">
                <button>About Me</button>
            </Link>
            <Link to="projects">
                <button>Projects</button>
            </Link>
            <Link to="services">
                <button>Services</button>
            </Link>
            <Link to="contact-me">
                <button>Contact Me</button>
            </Link>
        </>
    )
}