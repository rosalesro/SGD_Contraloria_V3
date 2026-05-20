import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login, saveAuthSession } from "../../services/authService";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setIsLoading(true);

    try {
      const authData = await login(username, password);

      saveAuthSession(authData);

      navigate("/dashboard");
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(
        detail || "No se pudo iniciar sesión. Verifica tus credenciales."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-red-900">
            Sistema de Gestión Documental
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Iniciar sesión
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Acceso académico al sistema de gestión documental.
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900 focus:ring-2 focus:ring-red-900/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="admin123"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900 focus:ring-2 focus:ring-red-900/20"
            />
          </div>

          {errorMessage && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-red-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">Usuarios de prueba:</p>
          <p className="mt-1">admin / admin123</p>
          <p>emisor01 / emisor123</p>
          <p>firmante01 / firmante123</p>
          <p>consulta01 / consulta123</p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;