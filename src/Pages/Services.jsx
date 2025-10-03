// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import cSharp from '../images/cSharp.png'
import html from '../images/html.png'
import javascript from '../images/javascript.png'
import linux from '../images/linux.jpg'
import java from '../images/java.svg'

export function Services() {
    return (
        <>
            <h2>Services</h2>

            <blockquote>
                I can provide my important services when it comes to computer 
                programming. Here, I will go over each coding language I am 
                familiar with, and what I can do with each one.
            </blockquote>

            {/* Similarly to the Projects page, I imported the image of the logo, followed by a description 
            of the coding language */}
            <h3>C#</h3>
            <img src={cSharp} alt="C# logo" width="20%" />
            <blockquote>
                The language I am most familiar with is C#. A majority of my experience in C# is in 
                reference to video game creation, such as player controllers and building my own AIs 
                to control enemies, weapons, environment creation, music, among many more tasks that are 
                important to video game creation. I am also being educated in the general use of C#, which 
                has helped immensely in making my game creation more streamlined.
            </blockquote>
            <br />

            <h3>Website Building Languages</h3>
            <img src={html} alt="HTML logo" />
            <img src={javascript} alt="JavaScript logo" width="15%" />
            <blockquote>
                I am very well educated in the use of web building languages. This includes languages 
                such as HTML, JavaScript (seen above), and CSS. Mainly, I have used my education in these 
                languages in creating websites for projects such as articles and shop listings. I also have 
                experience in making a game in the past, as is shown in the <b>About Me </b> section.
            </blockquote>
            <br />
            
            <h3>Linux</h3>
            <img src={linux} alt="Linux logo" width="25%" />
            <blockquote>
                My experience in Linux involves the built-in terminal found on Linux OS. Here, I 
                mainly set up servers to run websites and transfer files between systems. This included 
                the use of softwares such as Samba, which was used to create a direct connection between 
                my Linux virtual machine and my Windows computer using the IP address.
            </blockquote>
            <br />

            <h3>Java</h3>
            <img src={java} alt="Java logo" width="10%" />
            <blockquote>
                The language where I have the least experience in currently is Java, as I am in the process 
                of just learning how it works. So far, I am learning how methods work in Java, and have used 
                JOptionPane to make interactable classes for multiple choice tests and a game where you have 
                to guess a number in five turns.
            </blockquote>
        </>
    )
}