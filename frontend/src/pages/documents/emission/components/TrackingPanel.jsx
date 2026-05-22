const formatDate = (dateString) => {
  if (!dateString) return '–';
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch (error) {
    return dateString;
  }
};

function TrackingPanel({
  selectedDocument,
  movements,
  signatures,
  isLoadingMovements,
  isLoadingSignatures,
  onOpenDocument,
  onOpenAnnexes,
  onOpenMovements,
}) {
  if (!selectedDocument) {
    return null;
  }

  const lastMovement = movements.length > 0 ? movements[0] : null;
  const lastSignature = signatures.length > 0 ? signatures[0] : null;

  const timelineItems = [
    {
      title: "Documento registrado",
      description: "El documento fue creado en el Sistema de Gestión Documental.",
      detail: selectedDocument.fecha_creacion || selectedDocument.fecha_emision,
      status: "Completado",
    },
    {
      title: "Archivo principal cargado",
      description: "El documento cuenta con archivo principal asociado al registro documental.",
      detail: selectedDocument.codigo_correlativo,
      status: "Completado",
    },
    {
      title: "Último movimiento",
      description: lastMovement
        ? lastMovement.accion
        : "Aún no se han registrado movimientos para este documento.",
      detail: lastMovement
        ? `${lastMovement.usuario} — ${formatDate(lastMovement.fecha_movimiento)}`
        : "Sin movimientos",
      status: lastMovement ? "Registrado" : "Pendiente",
    },
    {
      title: "Firma lógica",
      description: lastSignature
        ? `Estado de firma: ${lastSignature.estado_firma}`
        : "Aún no se ha registrado una firma lógica para este documento.",
      detail: lastSignature
        ? `${lastSignature.usuario_firmante} — ${formatDate(lastSignature.fecha_firma)}`
        : "Sin firma",
      status: lastSignature ? "Registrado" : "Pendiente",
    },
  ];

  return (
    <div className="animate-[fade-in_0.3s_ease-out_both] flex flex-col min-h-full">
      <div className="p-6 space-y-6">
        {/* Detalles del documento */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Datos del documento
          </h3>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-slate-500">Código</dt>
                <dd className="font-semibold" style={{ color: '#6B1D2A' }}>
                  {selectedDocument.codigo_correlativo}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Expediente</dt>
                <dd className="font-medium text-slate-800">
                  {selectedDocument.numero_expediente}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-slate-500">Tipo documento</dt>
                <dd className="font-medium text-slate-800">
                  {selectedDocument.tipo_documento}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Fecha de emisión</dt>
                <dd className="font-medium text-slate-800">
                  {formatDate(selectedDocument.fecha_emision)}
                </dd>
              </div>
            </div>
            <div>
              <dt className="text-slate-500">Asunto</dt>
              <dd className="font-medium text-slate-800">
                {selectedDocument.asunto}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Destinatario</dt>
              <dd className="font-medium text-slate-800">
                {selectedDocument.destinatario}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Emitido por</dt>
              <dd className="font-medium text-slate-800">
                {selectedDocument.emitido_por}
              </dd>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {selectedDocument.estado}
              </span>
              <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                {selectedDocument.prioridad}
              </span>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onOpenDocument}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all"
              style={{ background: 'linear-gradient(135deg, #4A0E1A 0%, #6B1D2A 100%)' }}
            >
              Abrir archivo principal
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenAnnexes}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50"
              >
                Ver anexos
              </button>
              <button
                type="button"
                onClick={onOpenMovements}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50"
              >
                Ver movimientos
              </button>
            </div>
          </div>
        </div>

        {/* Línea de tiempo */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Línea de tiempo institucional
            </h3>
            {(isLoadingMovements || isLoadingSignatures) && (
              <span className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 border border-slate-200">
                <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Actualizando datos...
              </span>
            )}
          </div>

          <div className="mt-6 space-y-0">
            {timelineItems.map((item, index) => (
              <div key={item.title} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div
                    className={
                      item.status === "Pendiente"
                        ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-xs font-bold text-slate-400 transition-colors group-hover:border-slate-300"
                        : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
                    }
                    style={item.status !== "Pendiente" ? { background: '#6B1D2A' } : {}}
                  >
                    {item.status === "Pendiente" ? (
                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                       </svg>
                    ) : (
                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                       </svg>
                    )}
                  </div>
                  {index < timelineItems.length - 1 && (
                    <div className="my-2 h-full min-h-[2.5rem] w-0.5 bg-slate-100 group-hover:bg-slate-200 transition-colors" />
                  )}
                </div>

                <div className="flex-1 pb-6">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors group-hover:border-slate-200 group-hover:bg-slate-50">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <h4 className="font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      <span
                        className={
                          item.status === "Pendiente"
                            ? "w-fit rounded-full bg-white border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wide shadow-sm"
                            : "w-fit rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-700 uppercase tracking-wide shadow-sm"
                        }
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                      {item.detail !== "Sin firma" && item.detail !== "Sin movimientos" && item.detail.includes("T") ? formatDate(item.detail) : item.detail}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackingPanel;
