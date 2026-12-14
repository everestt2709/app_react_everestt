
import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

function PostForm({ post, onSubmit, onCancel }) {

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setTitle(post?.title || "");
        setBody(post?.body || "");
        setErrors({});
    }, [post]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!title.trim()) {
            newErrors.title = "El título es obligatorio.";
        }

        if (!body.trim()) {
            newErrors.body = "El contenido es obligatorio.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        onSubmit({
            title: title.trim(),
            body: body.trim(),
        });
    };

    return (
        <div className="modal-overlay">

            <div className="modal-card">

                <div className="modal-header">
                    <div>
                        <span className="eyebrow">
                            {post ? "ACTUALIZACIÓN" : "NUEVO REGISTRO"}
                        </span>

                        <h2>
                            {post ? "Editar publicación" : "Crear publicación"}
                        </h2>
                    </div>

                    <button
                        type="button"
                        className="close-button"
                        onClick={onCancel}
                    >
                        <X size={21} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate>

                    <div className="form-group">
                        <label htmlFor="post-title">Título *</label>

                        <input
                            id="post-title"
                            type="text"
                            placeholder="Escribe el título..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className={errors.title ? "input-error" : ""}
                        />

                        {errors.title && (
                            <small className="field-error">
                                {errors.title}
                            </small>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="post-body">Contenido *</label>

                        <textarea
                            id="post-body"
                            rows="6"
                            placeholder="Escribe el contenido..."
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            className={errors.body ? "input-error" : ""}
                        />

                        {errors.body && (
                            <small className="field-error">
                                {errors.body}
                            </small>
                        )}
                    </div>

                    <div className="form-actions">

                        <button
                            type="button"
                            className="button-secondary"
                            onClick={onCancel}
                        >
                            Cancelar
                        </button>

                        <button type="submit" className="button-primary">
                            <Save size={17} />
                            {post ? "Guardar cambios" : "Crear publicación"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default PostForm;
