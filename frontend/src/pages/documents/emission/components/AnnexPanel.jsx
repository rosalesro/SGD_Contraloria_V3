function AnnexPanel({
  selectedDocument,
  annexes,
  isLoadingAnnexes,
  isOpeningFile,
  onClose,
  onOpenAnnex,
}) {
  if (!selectedDocument) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Anexos del documento
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {selectedDocument.codigo_correlativo} —{" "}
            {selectedDocument.numero_expediente}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cerrar anexos
        </button>
      </div>

      <div className="mt-4">
        {isLoadingAnnexes && (
          <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Cargando anexos...
          </p>
        )}

        {!isLoadingAnnexes && annexes.length === 0 && (
          <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Este documento no tiene anexos registrados.
          </p>
        )}

        {!isLoadingAnnexes && annexes.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">N°</th>
                  <th className="px-4 py-3">Nombre original</th>
                  <th className="px-4 py-3">Extensión</th>
                  <th className="px-4 py-3">Tamaño</th>
                  <th className="px-4 py-3">Fecha carga</th>
                  <th className="px-4 py-3">Acción</th>
                </tr>
              </thead>

              <tbody>
                {annexes.map((annex, index) => (
                  <tr
                    key={annex.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-600">
                      {index + 1}
                    </td>

                    <td className="px-4 py-3 font-medium text-slate-800">
                      {annex.nombre_original}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {annex.extension}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {annex.tamano_bytes} bytes
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {annex.fecha_carga}
                    </td>

                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onOpenAnnex(annex)}
                        className="rounded-lg bg-red-950 px-3 py-2 text-xs font-semibold text-white hover:bg-red-900 disabled:opacity-60"
                        disabled={isOpeningFile}
                      >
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