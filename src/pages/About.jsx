function About() {
    return (
        <div className="min-h-screen bg-green-50 px-6 py-16">
            <h1 className="text-4xl font-bold text-center mb-8">About Me</h1>
            <p className="text-center max-w-2xl mx-auto text-gray 600 mb-10">
                I am an amateur web designer and developer, growing proficiency in each discipline through my time as a 
                UCF Digital Media: Web Design student. My interests in this industry lean more towards the design aspect
                and I greatly enjoy designing with Figma.
            </p>

            <p className="text-center max-w-2xl mx-auto text-gray 600 mb-10">
                Outside of design and development, I enjoy watching soccer, Playing water polo, and a bit of gaming.
            </p>
            
            <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-semibold mb-4">Skills</h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {["HTML & CSS", "JavaScript", "PHP & MySQL", "React & React Native", "Git", "Figma"].map((skill) => (
                        <div
                            key={skill}
                            className="bg-green-200 p-3 rounded-lg text-center"
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default About;