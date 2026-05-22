function AnnexPanel({
  selectedDocument,
  annexes,
  isLoadingAnnexes,
  isOpeningFile,
  onOpenAnnex,
  onOpenDocument,
}) {
  if (!selectedDocument) return null;

  const formatBytes = (bytes) => {
    if (!bytes) return '–';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden animate-[slide-up_0.35s_ease-out_both]">
      {/* Resumen del documento */}
      <div className="p-6 pb-2">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
              {selectedDocument.tipo_documento?.name || "Documento"}
            </p>
            <p className="text-sm text-slate-700 max-w-sm line-clamp-2" title={selectedDocument.asunto}>
              {selectedDocument.asunto}
            </p>
          </div>
          <button type="button" onClick={() => onOpenDocument(selectedDocument)} disabled={isOpeningFile}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-vino hover:text-[#6B1D2A] hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ borderColor: 'rgba(107,29,42,0.1)' }}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Abrir documento principal
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-6 pt-2">
        {isLoadingAnnexes && (
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Cargando anexos...
          </div>
        )}

        {!isLoadingAnnexes && annexes.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-8 text-slate-400">
            <div className="p-4 rounded-2xl bg-slate-50">
              <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32" />
              </svg>
            </div>
            <p className="text-sm text-slate-500">Este documento no tiene anexos registrados.</p>
          </div>
        )}

        {!isLoadingAnnexes && annexes.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100" style={{ background: '#f8fafc' }}>
                  {['N°', 'Nombre original', 'Extensión', 'Tamaño', 'Fecha carga', 'Acción'].map((col) => (
                    <th key={col} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {annexes.map((annex, index) => (
                  <tr key={annex.id} className="border-b border-slate-100 transition-colors duration-150 hover:bg-slate-50">
                    <td className="px-4 py-3 text-xs font-medium text-slate-400">{index + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 shrink-0" style={{ color: '#6B1D2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                        <span className="font-medium text-slate-800 truncate max-w-[200px]">{annex.nombre_original}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">{annex.extension}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500">{formatBytes(annex.tamano_bytes)}</td>
                    <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">{annex.fecha_carga}</td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => onOpenAnnex(annex)} disabled={isOpeningFile}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{ background: 'linear-gradient(135deg, #6B1D2A, #4A0E1A)' }}>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                        Abrir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AnnexPanel;