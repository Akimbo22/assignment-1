// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

// Using the Link to send the user back to the homepage
import { Link } from "react-router-dom"

export function ContactMe() {
    return (
        <>
            <h2>Contact Me</h2>
            <blockquote>
                Below, you can fill in the form to send me a message. Alternatively, you 
                can contact me directly by emailing my at:
            </blockquote>
            <table>
                <tr>
                    <th>Name:</th>
                    <th>Email:</th>
                    <th>Phone Number:</th>
                </tr>
                <tr>
                    <td>Matthew Elliott</td>
                    <td>mellio35@my.centennialcollege.ca</td>
                    <td>249-359-9665</td>
                </tr>
            </table>

            {/* Below, I built a form to enter data and send the user back to the homepage */}
                    <form>
                        <label>Your Name: 
                        <input
                            type="text"
                            name="name" 
                        />
                        </label>
                        <br />

                        <label>Phone Number: 
                        <input
                            type="text"
                            name="phone" 
                        />
                        </label>
                        <br />

                        <label>Email Address: 
                        <input
                            type="text"
                            name="email" 
                        />
                        </label>
                        <br />

                        <label>Your Message: 
                        <textarea />
                        </label>
                        <br />
                    </form>

                    <Link to="/">
                        <button>Submit</button>
                    </Link>

        </>
    )
}