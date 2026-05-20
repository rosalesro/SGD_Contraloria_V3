import { useNavigate } from "react-router-dom";

import { getAuthUser, logout } from "../../services/authService";

function DashboardPage() {
  const navigate = useNavigate();
  const user = getAuthUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-red-900">
              Sistema de Gestión Documental
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              Página Principal
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Salir
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Bienvenido al SGD
              </h2>

              <p className="mt-2 text-slate-600">
                Desde esta página se accederá a los módulos principales del
                sistema.
              </p>
            </div>

            {user && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <p className="font-semibold text-slate-800">
                  {user.full_name}
                </p>
                <p className="text-slate-500">{user.email}</p>
                <span className="mt-2 inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-900">
                  {user.role}
                </span>
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={() => navigate("/documents/emission")}
              className="rounded-2xl border border-red-900/20 bg-red-950 p-5 text-left text-white shadow-sm transition hover:bg-red-900"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-red-100">
                Módulo
              </p>
              <h3 className="mt-2 text-lg font-bold">Documentos</h3>
              <p className="mt-2 text-sm text-red-100">
                Acceder a Emisión de Documentos Administrativos.
              </p>
            </button>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Pendiente
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-800">
                Recepción
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Módulo fuera del alcance inicial.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Pendiente
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-800">
                Emisión Masiva
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Módulo reservado para una fase posterior.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DashboardPage;
