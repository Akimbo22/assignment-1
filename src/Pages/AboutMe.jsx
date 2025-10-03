// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import picOfMe from '../images/pic_of_me.jpg'
import resume from '../images/resume.pdf'

export function AboutMe() {
    return (
        <>
            <h2>About Me</h2>
            <img src={picOfMe} alt="Photo of me" width="25%"/>
            <h3>Matthew Elliott</h3>

            <blockquote>
                I am a hardworking and highly motivated individual. When given a task, 
                I put my all into completing it to the best of my abilities. I have been 
                working in computer programming since January 2025. I specialize in 
                video game programming, but I am gaining education in many different 
                coding languages, which will be covered in further detail in the <b>Services </b>  
                 section.
            </blockquote>
            {/* Below is the link to my current pdf resume: */}
            <h3><a href={resume}>Click Here To View My Resume</a></h3>
        </>
    )
}