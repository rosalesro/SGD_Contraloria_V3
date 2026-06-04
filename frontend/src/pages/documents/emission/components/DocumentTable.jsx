// Helper: Badge de estado
function StatusBadge({ value }) {
  const v = (value || '').toLowerCase();
  if (v.includes('borrador') || v.includes('draft')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">{value}</span>;
  }
  if (v.includes('proceso') || v.includes('revision') || v.includes('revisión') || v.includes('pendiente')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">{value}</span>;
  }
  if (v.includes('aprobado') || v.includes('completado') || v.includes('firmado') || v.includes('activo')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">{value}</span>;
  }
  if (v.includes('rechazado') || v.includes('anulado') || v.includes('cancelado')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border border-red-100">{value}</span>;
  }
  return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-slate-100 text-slate-600">{value}</span>;
}

// Helper: Badge de prioridad
function PriorityBadge({ value }) {
  const v = (value || '').toLowerCase();
  if (v.includes('alta') || v.includes('urgente') || v.includes('crítica')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border border-red-100">{value}</span>;
  }
  if (v.includes('media') || v.includes('normal')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">{value}</span>;
  }
  if (v.includes('baja') || v.includes('low')) {
    return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">{value}</span>;
  }
  return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-slate-100 text-slate-600">{value}</span>;
}

function DocumentTable({
  documents,
  selectedDocument,
  isLoadingDocuments,
  errorMessage,
  onSelectDocument,
  compact = false,
}) {
  const containerClasses = compact
    ? "bg-white overflow-hidden"
    : "rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden animate-[slide-up_0.45s_ease-out_both]";

  return (
    <section className={containerClasses}>
      {/* Header */}
      {!compact && (
      <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg" style={{ background: 'rgba(107,29,42,0.08)', color: '#6B1D2A' }}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75V8.25" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Detalle de Documentos</h2>
            <p className="text-xs text-slate-400 mt-0.5">Documentos registrados en el SGD</p>
          </div>
        </div>
        <span className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: 'rgba(107,29,42,0.08)', color: '#6B1D2A' }}>
          {documents.length} documento{documents.length !== 1 ? 's' : ''}
        </span>
      </div>
      )}

      {/* Error */}
      {errorMessage && (
        <div className="mx-5 mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
          </svg>
          {errorMessage}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100" style={{ background: '#f8fafc' }}>
              {['N°', 'Código', 'Nro. Expediente', 'Ref. Origen', 'Fecha', 'Tipo Doc.', 'Asunto', 'Destinatario', 'Emitido por', 'Estado', 'Prioridad'].map((col) => (
                <th key={col} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {/* Loading */}
            {isLoadingDocuments && (
              <tr>
                <td colSpan="11" className="px-4 py-10 text-center">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span className="text-sm">Cargando documentos...</span>
                  </div>
                </td>
              </tr>
            )}

            {/* Empty */}
            {!isLoadingDocuments && documents.length === 0 && (
              <tr>
                <td colSpan="11" className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <div className="p-4 rounded-2xl bg-slate-50">
                      <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600">No se encontraron documentos</p>
                      <p className="text-xs text-slate-400 mt-1">Ajusta los criterios de búsqueda o presiona &ldquo;Buscar&rdquo;</p>
                    </div>
                  </div>
                </td>
              </tr>
            )}

            {/* Rows */}
            {!isLoadingDocuments && documents.map((document, index) => {
              const isSelected = selectedDocument?.id === document.id;
              return (
                <tr
                  key={document.id}
                  onClick={() => onSelectDocument(document)}
                  className="border-b border-slate-100 cursor-pointer transition-colors duration-150"
                  style={{
                    background: isSelected ? 'rgba(107,29,42,0.04)' : undefined,
                    borderLeft: isSelected ? '3px solid #6B1D2A' : '3px solid transparent',
                  }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = '#f8fafc'; }}
                  onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = ''; }}
                >
                  <td className="px-4 py-3 text-xs font-medium text-slate-400">{index + 1}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-xs tracking-wide" style={{ color: '#6B1D2A' }}>
                      {document.codigo_correlativo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">{document.numero_expediente}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{document.referencia_origen || '–'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{document.fecha_emision}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{document.tipo_documento}</td>
                  <td className="px-4 py-3 text-sm text-slate-700 max-w-[200px] truncate" title={document.asunto}>{document.asunto}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{document.destinatario}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{document.emitido_por}</td>
                  <td className="px-4 py-3"><StatusBadge value={document.estado} /></td>
                  <td className="px-4 py-3"><PriorityBadge value={document.prioridad} /></td>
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