const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200";
const selectClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 appearance-none";
const selectStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px', paddingRight: '36px' };
function focusStyle(e) { e.target.style.borderColor = '#6B1D2A'; e.target.style.boxShadow = '0 0 0 3px rgba(107,29,42,0.08)'; e.target.style.background = '#fff'; }
function blurStyle(e)  { e.target.style.borderColor = ''; e.target.style.boxShadow = ''; e.target.style.background = ''; }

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

function MovementPanel({
  selectedDocument,
  statuses,
  movements,
  movementForm,
  isLoadingMovements,
  isSavingMovement,
  onMovementFormChange,
  onCreateMovement,
}) {
  if (!selectedDocument) return null;

  return (
    <div className="animate-[fade-in_0.3s_ease-out_both] flex flex-col min-h-full">
      {/* Resumen del documento */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
              Estado: <span className="text-blue-700">{selectedDocument.estado}</span>
            </p>
            <p className="text-sm text-slate-700 font-medium">
              Prioridad: {selectedDocument.prioridad}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Register movement form */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
            <svg className="w-3.5 h-3.5" style={{ color: '#6B1D2A' }} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v2.5h-2.5a.75.75 0 000 1.5h2.5v2.5a.75.75 0 001.5 0v-2.5h2.5a.75.75 0 000-1.5h-2.5v-2.5z" clipRule="evenodd" />
            </svg>
            Registrar movimiento
          </h3>
          <form onSubmit={onCreateMovement} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Acción</label>
                <input name="accion" value={movementForm.accion} onChange={onMovementFormChange}
                  placeholder="Documento derivado" className={inputClass} onFocus={focusStyle} onBlur={blurStyle} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Observación</label>
                <input name="observacion" value={movementForm.observacion} onChange={onMovementFormChange}
                  placeholder="Detalle del movimiento" className={inputClass} onFocus={focusStyle} onBlur={blurStyle} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Estado anterior</label>
                <select name="estado_anterior_id" value={movementForm.estado_anterior_id} onChange={onMovementFormChange}
                  className={selectClass} style={selectStyle} onFocus={focusStyle} onBlur={blurStyle}>
                  <option value="">Sin estado anterior</option>
                  {statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Estado nuevo</label>
                <select name="estado_nuevo_id" value={movementForm.estado_nuevo_id} onChange={onMovementFormChange}
                  className={selectClass} style={selectStyle} onFocus={focusStyle} onBlur={blurStyle}>
                  <option value="">Sin estado nuevo</option>
                  {statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button type="submit" disabled={isSavingMovement}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: isSavingMovement ? '#8B3A4A' : 'linear-gradient(135deg, #6B1D2A, #4A0E1A)' }}>
                {isSavingMovement ? (
                  <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Registrando...</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>Registrar movimiento</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* History */}
        <div>
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
            <svg className="w-3.5 h-3.5" style={{ color: '#6B1D2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Historial de movimientos
          </h3>

          {isLoadingMovements && (
            <div className="flex items-center justify-center gap-2 text-sm text-slate-400 py-8">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Cargando movimientos...
            </div>
          )}

          {!isLoadingMovements && movements.length === 0 && (
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-8 text-center text-sm text-slate-400">
              Este documento no tiene movimientos registrados.
            </div>
          )}

          {!isLoadingMovements && movements.length > 0 && (
            <div className="relative pl-5">
              {/* Timeline line */}
              <div className="absolute left-2 top-2 bottom-2 w-px bg-slate-200" />
              <div className="space-y-4">
                {movements.map((movement, index) => (
                  <div key={movement.id} className="relative flex gap-4 animate-[fade-in_0.3s_ease-out_both]"
                    style={{ animationDelay: `${index * 0.05}s` }}>
                    {/* Dot */}
                    <div className="absolute -left-3 top-3 w-2.5 h-2.5 rounded-full border-2 border-white"
                      style={{ background: '#6B1D2A' }} />
                    {/* Card */}
                    <div className="ml-2 flex-1 rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 transition-colors">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{movement.accion}</span>
                        <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">{formatDate(movement.fecha_movimiento)}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Por: <span className="font-semibold text-slate-700">{movement.usuario}</span></p>
                      
                      {(movement.estado_anterior || movement.estado_nuevo) && (
                        <div className="mt-3 flex items-center gap-2 flex-wrap">
                          {movement.estado_anterior && (
                            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 border border-slate-200">{movement.estado_anterior}</span>
                          )}
                          {movement.estado_anterior && movement.estado_nuevo && (
                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                          )}
                          {movement.estado_nuevo && (
                            <span className="inline-flex items-center rounded-md px-2 py-1 text-xs font-bold border" style={{ background: '#f0fdfa', color: '#0f766e', borderColor: '#ccfbf1' }}>{movement.estado_nuevo}</span>
                          )}
                        </div>
                      )}
                      
                      {movement.observacion && (
                        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600 border border-slate-100 italic">
                          "{movement.observacion}"
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovementPanel;