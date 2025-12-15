import { useState } from "react";
import { NavBar } from "./sharedComponents/NavBar";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export const RegistroPage = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (!firstname || !lastname || !username || !password) {
      setMessage(" Todos los campos son obligatorios");
      return;
    }
    if (password.length < 6) {
      setMessage(" La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);
      await register({ firstname, lastname, username, password });
      setMessage(" Registro exitoso. Redirigiendo...");
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Error en el registro";
      setMessage(`⚠️ ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registro-page">
      <NavBar />

      <main>
        <div className="bg-white">
          <h2>Registro</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Apellido</label>
              <input
                type="text"
                className="form-control"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Usuario</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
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
              {loading ? "Registrando..." : "Registrarse"}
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