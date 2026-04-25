import { useState } from "react";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.message) {
            setError("All fields must be filled out");
            setSuccess("")
            return;
        }

        if (!form.email.includes("@")) {
            setError("Please enter a valid email address");
            setSuccess("");
            return;
        }

        setError("");
        setSuccess("Sent!")

        setForm({
            name: "",
            email: "",
            message: "",
        });
    };

    return(
        <div className="min-h-screen flex flex-col items-center bg-green-50 px-4">
            <div className="mb-10 text-center m-8">
                <h1 className="text-3xl font-bold mb-4">Get In Touch With Me</h1>
                <p className="text-gray-600 mb-2">
                    Email: LiamOrt0623@gmail.com
                </p>
                <p className="text-gray-600 mb-2">
                    Instagram: @Liamortiz_
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >
                <h1 className="text-2xl font-bold mb-6 text-center">
                    Contact Me!
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Your name here"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-3 border mb-3 rounded"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your email here"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-3 border mb-3 rounded"
                />

                <textarea
                    name="message"
                    placeholder="Write message here"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full p-3 border mb-3 rounded"
                />

                {error && <p className="text-red-500 mb-2">{error}</p>}
                {success && <p className="text-green-500 mb-2">{success}</p>}

                <button 
                    type="submit"
                    className="w-full bg-emerald-200 text-white py-3 rounded hover:bg-emerald-500"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}

export default Contact;