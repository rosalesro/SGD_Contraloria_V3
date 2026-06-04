const ICONS = {
  "Nuevo": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  "Editar": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
    </svg>
  ),
  "Ver Documento": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  "Ver Anexos": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
    </svg>
  ),
  "Seguimiento": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  "Movimientos": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
    </svg>
  ),
  "Firma Documento": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
    </svg>
  ),
  "Salir": (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
  ),
};

function DocumentToolbar({
  onAction,
  isOpeningFile,
  isLoadingAnnexes,
  isLoadingMovements,
  isLoadingSignatures,
  selectedDocument,
}) {
  const menuItems = [
    "Nuevo",
    "Editar",
    "Ver Documento",
    "Ver Anexos",
    "Seguimiento",
    "Movimientos",
    "Firma Documento",
    "Salir",
  ];

  const getButtonText = (item) => {
    if (item === "Ver Documento" && isOpeningFile) return "Abriendo...";
    if (item === "Ver Anexos" && isLoadingAnnexes) return "Cargando...";
    if (item === "Seguimiento" && isLoadingMovements) return "Cargando...";
    if (item === "Movimientos" && isLoadingMovements) return "Cargando...";
    if (item === "Firma Documento" && isLoadingSignatures) return "Cargando...";
    return item;
  };

  const isButtonDisabled = (item) => {
    if (item === "Editar") {
      if (!selectedDocument) return true;
      return selectedDocument.estado?.toLowerCase() !== "en proyecto";
    }
    
    return (
      (item === "Ver Documento" && isOpeningFile) ||
      (item === "Ver Anexos" && isLoadingAnnexes) ||
      (item === "Seguimiento" && isLoadingMovements) ||
      (item === "Movimientos" && isLoadingMovements) ||
      (item === "Firma Documento" && isLoadingSignatures)
    );
  };

  const getButtonStyle = (item) => {
    if (item === "Editar" && isButtonDisabled(item)) {
      return "flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-400 cursor-not-allowed";
    }
    if (item === "Salir") {
      return "flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2 text-sm font-medium text-red-800 transition-all duration-200 hover:bg-red-100 hover:border-red-200 disabled:opacity-60 disabled:cursor-not-allowed";
    }
    return "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-transparent hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed";
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      {menuItems.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onAction(item)}
          disabled={isButtonDisabled(item)}
          className={getButtonStyle(item)}
          style={item !== 'Salir' && !isButtonDisabled(item) ? undefined : undefined}
          onMouseEnter={e => {
            if (item !== 'Salir' && !isButtonDisabled(item)) {
              e.currentTarget.style.borderColor = '#6B1D2A';
              e.currentTarget.style.color = '#4A0E1A';
            }
          }}
          onMouseLeave={e => {
            if (item !== 'Salir') {
              e.currentTarget.style.borderColor = '';
              e.currentTarget.style.color = '';
            }
          }}
        >
          <span style={{ color: (item === 'Editar' && isButtonDisabled(item)) ? '#94a3b8' : undefined }}>
            {ICONS[item]}
          </span>
          {getButtonText(item)}
        </button>
      ))}
    </div>
  );
}

export default DocumentToolbar;
