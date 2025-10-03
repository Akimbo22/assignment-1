// Matthew Elliott - 301424215
// October 2nd, 2025
// Assignment #1

import project1 from '../images/project1.png'
import project2 from '../images/project2.png'
import project3 from '../images/project3.png'

export function Projects() {
    return (
        <>
            <h2>Projects</h2>

            {/* Below, I went through the process of inputting the images, which link to a larger version of them, 
            and a description of the project. */}
            <blockquote>
                Below, I would like to present 3 of my previous projects (click the images to 
                view a larger picture):
            </blockquote>

            <h3>JavaScript/HTML Clicker Game</h3>
            <a href={project1}><img src={project1} alt="JavaScript/HTML Project" width="50%"/></a>
            <blockquote>
                This project was for a JavaScript course. I was tasked to create a simple clicker game 
                where you have 60 seconds to click as many of the respawning enemies as you can. For mine, 
                I based it on the Donkey Kong Country games, and the enemies you click are moving images of the 
                character King K. Rool.
            </blockquote>
            <br/>

            <h3>Unity 3D Test Project</h3>
            <a href={project2}><img src={project2} alt="Unity 3D Project" width="50%"/></a>
            <blockquote>
                This group project tasked us in demonstrating our ability to create 3D assets, which are then 
                imported into Unity and used as characters. My education in 3D Unity is still growing, but the 
                process of creating 3D characters, animations, and C# scripts to control the characters demonstrates 
                my ability to make games in Unity.
            </blockquote>
            <br/>

            <h3>Original Game In Unity: Astrophobia</h3>
            <a href={project3}><img src={project3} alt="Unity 2D Project" width="50%"/></a>
            <blockquote>
                My most substantial project so far is my original game I created in Unity for a 
                final project in my first semester of 2025. This game is a 2D platformer where you 
                run and shoot enemies while collecting upgrades. It was based on games such as 
                Metroid and Castlevania, and includes many important features, such as health, 
                game progression, enemy AI, and the ability to edit settings such as sound effect 
                and music volume.
            </blockquote>
            <br/>
        </>
    )
}