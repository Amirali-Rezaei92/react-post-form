import { useState } from "react";
import "./PostForm.css";

function PostForm({ API, onPostCreated }) {
    const [formData, setFormData] = useState({
        author: "",
        title: "",
        body: "",
        public: false,
    });

    const [alert, setAlert] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            console.log("POST SUCCESS:", data);

            setAlert("Post inviato con successo!");

            setFormData({
                author: "",
                title: "",
                body: "",
                public: false,
            });

            onPostCreated(); // refetch

            setTimeout(() => setAlert(""), 2000);
        } catch (error) {
            console.error("POST ERROR:", error);
            setAlert("Errore nell'invio del post");
        }
    };

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <h2>Create New Post</h2>

            {alert && <div className="alert">{alert}</div>}

            <label>
                Author:
                <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    required
                />
            </label>

            <label>
                Title:
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </label>

            <label>
                Body:
                <textarea
                    name="body"
                    value={formData.body}
                    onChange={handleChange}
                    required
                ></textarea>
            </label>

            <label className="checkbox">
                <input
                    type="checkbox"
                    name="public"
                    checked={formData.public}
                    onChange={handleChange}
                />
                Public Post
            </label>

            <button type="submit">Send Post</button>
        </form>
    );
}

export default PostForm;
