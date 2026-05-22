import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();
  const nombreUsuario = localStorage.getItem('user_nombre') || 'Usuario';

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_nombre');
    navigate('/login');
  };

  const menuItems = [
    {
      label: 'Documentos',
      description: 'Gestión documental institucional',
      submenu: [
        {
          label: 'Emisión de Documentos',
          description: 'Registra y gestiona documentos administrativos',
          path: '/documents/emission',
          icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          ),
        },
        {
          label: 'Recepción de Documentos',
          description: 'Recepción y registro de documentos externos',
          path: null,
          icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75H6.912a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859M12 3v8.25m0 0l-3-3m3 3l3-3" />
            </svg>
          ),
        },
        {
          label: 'Seguimiento de Doc. Elaborados',
          description: 'Consulta el estado y trazabilidad de documentos',
          path: null,
          icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
          ),
        },
        {
          label: 'Emisión de Documentos Masivos',
          description: 'Generación masiva de documentos institucionales',
          path: null,
          icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m-6 3.75l3 3m0 0l3-3m-3 3V1.5m6 9h.75a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-7.5a2.25 2.25 0 01-2.25-2.25v-.75" />
            </svg>
          ),
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#f1f5f9' }}>

      {/* Header */}
      <header style={{ background: 'linear-gradient(135deg, #4A0E1A 0%, #6B1D2A 60%, #8B3A4A 100%)' }}
        className="shadow-lg">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.12)' }}>
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-white text-base tracking-tight">SGD – Contraloría</span>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>Sistema de Gestión Documental</p>
            </div>
          </div>

          {/* User + logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.1)' }}>
              <svg className="w-4 h-4" style={{ color: 'rgba(255,255,255,0.7)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span className="text-sm text-white font-medium">{nombreUsuario}</span>
            </div>
            <button
              id="btn-logout"
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 text-white border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Welcome */}
        <div className="mb-8 animate-[slide-up_0.4s_ease-out_both]">
          <h2 className="text-2xl font-bold text-slate-800">
            Bienvenido, <span style={{ color: '#6B1D2A' }}>{nombreUsuario}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Selecciona un módulo del sistema para comenzar.
          </p>
        </div>

        {/* Module groups */}
        {menuItems.map((group) => (
          <div key={group.label} className="mb-8">
            {/* Group header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 rounded-full" style={{ background: '#6B1D2A' }} />
              <h3 className="text-lg font-bold text-slate-800">{group.label}</h3>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {group.submenu.map((item, index) => {
                const isActive = !!item.path;
                return (
                  <button
                    key={item.label}
                    id={`menu-${item.label.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '')}`}
                    onClick={() => isActive && navigate(item.path)}
                    disabled={!isActive}
                    className={`
                      relative flex flex-col items-start text-left p-5 rounded-2xl border transition-all duration-300
                      animate-[slide-up_0.4s_ease-out_both]
                      ${isActive
                        ? 'bg-white border-slate-200 cursor-pointer shadow-sm hover:shadow-md hover:border-transparent'
                        : 'bg-white/60 border-slate-200/60 cursor-not-allowed'
                      }
                    `}
                    style={{
                      animationDelay: `${index * 0.08}s`,
                    }}
                    onMouseEnter={e => {
                      if (isActive) {
                        e.currentTarget.style.borderColor = '#6B1D2A';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {/* Icon */}
                    <div className={`mb-4 p-2.5 rounded-xl ${isActive ? '' : 'opacity-40'}`}
                      style={{ background: isActive ? 'rgba(107,29,42,0.08)' : '#f1f5f9', color: isActive ? '#6B1D2A' : '#94a3b8' }}>
                      {item.icon}
                    </div>

                    {/* Label */}
                    <span className={`text-sm font-semibold leading-snug ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>
                      {item.label}
                    </span>

                    {/* Description */}
                    <p className={`mt-1 text-xs leading-relaxed ${isActive ? 'text-slate-500' : 'text-slate-300'}`}>
                      {item.description}
                    </p>

                    {/* Coming soon badge */}
                    {!isActive && (
                      <span className="mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-400">
                        Próximamente
                      </span>
                    )}

                    {/* Active arrow */}
                    {isActive && (
                      <svg className="absolute right-4 top-4 w-4 h-4" style={{ color: '#6B1D2A', opacity: 0.4 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
