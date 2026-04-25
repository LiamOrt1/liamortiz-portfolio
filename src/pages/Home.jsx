import headshot from "../assets/images/headshot.png";
import { motion } from "framer-motion";

function Home() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="min-h-screen flex flex-col justify-center items-center text-center bg-green-50 px-4">
                <img 
                    src={headshot}
                    alt="Headshot of Liam Ortiz"
                    className="w-64 h-64 md:w-80 md:h-80 object-cover m-10 rounded-full shadow-lg"
                />
                <h1 className="text-5xl font-bold">
                    Hello, I'm Liam
                </h1>
                <p className="mt-4 text-lg">
                    Welcome to my portfolio
                </p>

            </div>
        </motion.div>
    );
}

export default Home;