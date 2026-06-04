function DocumentResultsSummary({ documentsCount, selectedDocument, isLoadingDocuments, onOpenResults }) {
  if (isLoadingDocuments) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 animate-pulse">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="h-6 w-48 bg-slate-200 rounded-md"></div>
          <div className="h-10 w-32 bg-slate-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 animate-[fade-in_0.3s_ease-out]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-slate-800">Detalle de Documentos</h2>
            <span className="inline-flex items-center justify-center rounded-full bg-slate-100 px-2.5 py-0.5 text-sm font-medium text-slate-600">
              {documentsCount} {documentsCount === 1 ? "documento" : "resultados"}
            </span>
          </div>
          
          <div className="mt-2 text-sm text-slate-500">
            {selectedDocument ? (
              <p>
                Documento seleccionado: <strong className="text-slate-800">{selectedDocument.codigo_correlativo}</strong> — {selectedDocument.numero_expediente}
              </p>
            ) : (
              <p>Haga clic en &quot;Ver documentos&quot; para explorar los resultados y seleccionar un registro.</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenResults}
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-slate-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 011.875 1.875v11.25a1.875 1.875 0 01-1.875 1.875H5.625a1.875 1.875 0 01-1.875-1.875V6.375c0-1.036.84-1.875 1.875-1.875z" />
          </svg>
          Ver documentos
        </button>
      </div>
    </div>
  );
}

export default DocumentResultsSummary;
