import deckedFigma from "../assets/images/deckedFigma.png";
import exerciseApp from "../assets/images/exerciseApp.png";
import quizApp from "../assets/images/quizApp.png";
import { motion } from "framer-motion";

function Projects() {
    const projectList = [
        {
            title: "Decked App Figma",
            description: "This Figma design file was part of a final project for my User-Centered Design class. The project was to go through the iterative design process as a group to develop an app or website to serve a specific user demographic. My group decided to develop an app for trading card enthusiasts to buy, sell, and/or trade their cards with other users.",
            image: deckedFigma,
            link: "https://www.figma.com/proto/BNZoyRqRxIO0wTnGhHXKjW/Final-Prototype?t=58I7mgX6UXAtNHfx-1",
        },

        {
            title: "React Native Exercise App",
            description: "To display my skills in React Native, I was tasked with developing an exercise app that utilized multiple screens for tracking exercises and their repetitions or duration. I was also tasked with including features like a suggested exercise button on each screen and a home button.",
            image: exerciseApp,
            link: "https://github.com/LiamOrt1/react-native-exercise-app.git",
        },

        {
            title: "React Native Quiz App",
            description: "Similar to the exercise app, this project was also to demonstrate my skills with React Native. I was tasked with supporting three different answer types: true/false, multiple choice, and multiple answer.",
            image: quizApp,
            link: "https://github.com/LiamOrt1/quiz-app",
        },
    ];

    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-mad overflow-hidden"
        >
            <div className="min-h-screen bg-green-50 px-6 py-16">
                <h1 className="text-4xl font-bold text-center mb-10">My Projects</h1>

                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {projectList.map((project, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                        >
                            <div className="relative group">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-48 object-cover"
                                />
                            </div>

                            <h2 className="text-2xl font-semibold mb-2">
                                {project.title}
                            </h2>

                            <p className="text-gray-600 mb-4">
                                {project.description}
                            </p>

                            <a
                                href={project.link}
                                target="_blank"
                                className="text-blue-600 hover:underline"
                            >
                                View Project
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export default Projects;