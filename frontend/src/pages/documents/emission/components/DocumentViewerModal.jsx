function DocumentViewerModal({
  isOpen,
  document,
  fileUrl,
  fileName,
  isPdf,
  onClose,
  onDownload,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6">
      <section className="flex h-[90vh] w-full max-w-6xl flex-col rounded-2xl bg-white shadow-2xl border border-slate-200">
        <header className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Vista previa del documento</h2>
            <p className="mt-1 text-sm text-slate-500">
              {document?.codigo_correlativo} — {document?.numero_expediente}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onDownload}
              className="rounded-xl bg-red-950 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900 transition-colors"
            >
              Descargar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </header>
        <main className="min-h-0 flex-1 bg-slate-100 p-4">
          {isPdf ? (
            <iframe
              title="Vista previa del documento PDF"
              src={fileUrl}
              className="h-full w-full rounded-xl border border-slate-300 bg-white"
            />
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl border border-slate-300 bg-white p-8 text-center">
              <div>
                <p className="text-lg font-semibold text-slate-800">
                  No se puede previsualizar este tipo de archivo.
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Puede descargarlo para abrirlo en su equipo.
                </p>
                <p className="mt-4 text-xs text-slate-400">{fileName}</p>
              </div>
            </div>
          )}
        </main>
      </section>
    </div>
  );
}

export default DocumentViewerModal;
