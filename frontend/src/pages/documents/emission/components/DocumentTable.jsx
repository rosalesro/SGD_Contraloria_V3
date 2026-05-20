function DocumentTable({
  documents,
  selectedDocument,
  isLoadingDocuments,
  errorMessage,
  onSelectDocument,
}) {
  return (
    <section className="mt-6 rounded-2xl bg-white shadow-sm border border-slate-200">
      <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Detalle</h2>
          <p className="mt-1 text-sm text-slate-500">
            Documentos registrados en el Sistema de Gestión Documental.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {documents.length} documento(s)
        </span>
      </div>

      {errorMessage && (
        <div className="m-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">N°</th>
              <th className="px-4 py-3">Código</th>
              <th className="px-4 py-3">Nro. Expediente</th>
              <th className="px-4 py-3">Ref. Origen</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Tipo Doc.</th>
              <th className="px-4 py-3">Asunto</th>
              <th className="px-4 py-3">Destinatario</th>
              <th className="px-4 py-3">Emitido por</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Prioridad</th>
            </tr>
          </thead>

          <tbody>
            {isLoadingDocuments && (
              <tr className="border-t border-slate-200">
                <td className="px-4 py-6 text-slate-500" colSpan="11">
                  Cargando documentos...
                </td>
              </tr>
            )}

            {!isLoadingDocuments && documents.length === 0 && (
              <tr className="border-t border-slate-200">
                <td className="px-4 py-6 text-slate-500" colSpan="11">
                  No se encontraron documentos registrados.
                </td>
              </tr>
            )}

            {!isLoadingDocuments &&
              documents.map((document, index) => {
                const isSelected = selectedDocument?.id === document.id;

                return (
                  <tr
                    key={document.id}
                    onClick={() => onSelectDocument(document)}
                    className={
                      isSelected
                        ? "cursor-pointer border-t border-red-200 bg-red-50"
                        : "cursor-pointer border-t border-slate-200 hover:bg-slate-50"
                    }
                  >
                    <td className="px-4 py-3 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-3 font-semibold text-red-950">
                      {document.codigo_correlativo}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.numero_expediente}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.referencia_origen || "-"}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.fecha_emision}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.tipo_documento}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.asunto}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.destinatario}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {document.emitido_por}
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {document.estado}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {document.prioridad}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DocumentTable;