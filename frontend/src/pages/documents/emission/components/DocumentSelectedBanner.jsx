function DocumentSelectedBanner({ selectedDocument, onClearSelection }) {
  if (!selectedDocument) {
    return (
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        <div className="p-1.5 rounded-lg bg-slate-200">
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
          </svg>
        </div>
        <p className="text-sm text-slate-500">
          Selecciona una fila de la tabla para usar las opciones del menú.
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-4 flex flex-col gap-2 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between animate-[slide-down_0.25s_ease-out_both]"
      style={{ background: 'rgba(107,29,42,0.04)', borderColor: 'rgba(107,29,42,0.2)', borderLeftWidth: '4px', borderLeftColor: '#6B1D2A' }}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg" style={{ background: 'rgba(107,29,42,0.1)', color: '#6B1D2A' }}>
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#6B1D2A', opacity: 0.7 }}>
            Documento seleccionado
          </p>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">
            <span style={{ color: '#6B1D2A' }}>{selectedDocument.codigo_correlativo}</span>
            {selectedDocument.numero_expediente && (
              <span className="text-slate-500 font-normal"> — {selectedDocument.numero_expediente}</span>
            )}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClearSelection}
        className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300 sm:shrink-0"
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        Quitar selección
      </button>
    </div>
  );
}

export default DocumentSelectedBanner;
