import { useState } from "react";
import { login } from "../api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        const result = await login(email, password);

        if (result.token) {
            localStorage.setItem("token", result.token);
            alert("Успішний вхід!");
            window.location.href = "/";
        } else {
            setError(result.error || "Помилка входу");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Увійти</button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}
