function DocumentSelectedBanner({ selectedDocument, onClearSelection }) {
  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      {selectedDocument ? (
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Documento seleccionado:
            </p>
            <p className="text-sm text-slate-600">
              {selectedDocument.codigo_correlativo} —{" "}
              {selectedDocument.numero_expediente}
            </p>
          </div>

          <button
            type="button"
            onClick={onClearSelection}
            className="mt-2 rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-white md:mt-0"
          >
            Quitar selección
          </button>
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          Selecciona una fila de la tabla para usar las opciones Ver Documento,
          Ver Anexos, Seguimiento o Firma Documento.
        </p>
      )}
    </div>
  );
}

export default DocumentSelectedBanner;
