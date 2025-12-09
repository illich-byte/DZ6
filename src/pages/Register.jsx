import { useState } from "react";
import { register } from "../api";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async () => {
        const result = await register(email, password);

        if (result.success) {
            alert("Реєстрація успішна!");
            window.location.href = "/login";
        } else {
            setError(result.error || "Помилка реєстрації");
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
            <button onClick={handleRegister}>Створити акаунт</button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}
