import { useState } from "react";
import { NavBar } from "./sharedComponents/NavBar";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await login(username, password);
      setMessage("✅ Inicio de sesión exitoso 🎉");
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <NavBar />

      <main>
        <div className="bg-white">
          <div className="text-center mb-4">
            <img
              src="/images/Next.png"
              alt="Logo NextMove"
            />
            <h2>Iniciar Sesión</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Usuario
              </label>
              <input
                type="text"
                id="username"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Verificando..." : "Iniciar Sesión"}
            </button>
          </form>

          {message && (
            <p className="mt-3" style={{
              color: message.startsWith("✅") ? "green" : "red"
            }}>
              {message}
            </p>
          )}
        </div>
      </main>
    </div>
  );
};