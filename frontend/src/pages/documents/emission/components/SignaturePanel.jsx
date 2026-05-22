const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200";
const selectClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 appearance-none";
const selectStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px', paddingRight: '36px' };
function focusStyle(e) { e.target.style.borderColor = '#6B1D2A'; e.target.style.boxShadow = '0 0 0 3px rgba(107,29,42,0.08)'; e.target.style.background = '#fff'; }
function blurStyle(e)  { e.target.style.borderColor = ''; e.target.style.boxShadow = ''; e.target.style.background = ''; }

function SignatureBadge({ value }) {
  const v = (value || '').toLowerCase();
  if (v === 'firmado') return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">{value}</span>;
  if (v === 'observado') return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">{value}</span>;
  if (v === 'rechazado') return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border border-red-100">{value}</span>;
  return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-slate-100 text-slate-600">{value}</span>;
}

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

function SignaturePanel({
  selectedDocument,
  signatures,
  signatureForm,
  isLoadingSignatures,
  isSavingSignature,
  onSignatureFormChange,
  onCreateSignature,
}) {
  if (!selectedDocument) return null;

  return (
    <div className="animate-[fade-in_0.3s_ease-out_both] flex flex-col min-h-full">
      {/* Resumen del documento */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
              {selectedDocument.tipo_documento?.name || "Documento"}
            </p>
            <p className="text-sm text-slate-700 max-w-sm line-clamp-2" title={selectedDocument.asunto}>
              {selectedDocument.asunto}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Register signature form */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
            <svg className="w-3.5 h-3.5" style={{ color: '#6B1D2A' }} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v2.5h-2.5a.75.75 0 000 1.5h2.5v2.5a.75.75 0 001.5 0v-2.5h2.5a.75.75 0 000-1.5h-2.5v-2.5z" clipRule="evenodd" />
            </svg>
            Registrar firma lógica
          </h3>
          <form onSubmit={onCreateSignature} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Estado de firma</label>
                <select name="estado_firma" value={signatureForm.estado_firma} onChange={onSignatureFormChange}
                  className={selectClass} style={selectStyle} onFocus={focusStyle} onBlur={blurStyle}>
                  <option value="Firmado">Firmado</option>
                  <option value="Observado">Observado</option>
                  <option value="Rechazado">Rechazado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Observación</label>
                <input name="observacion" value={signatureForm.observacion} onChange={onSignatureFormChange}
                  placeholder="Documento firmado lógicamente." className={inputClass}
                  onFocus={focusStyle} onBlur={blurStyle} />
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button type="submit" disabled={isSavingSignature}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: isSavingSignature ? '#8B3A4A' : 'linear-gradient(135deg, #6B1D2A, #4A0E1A)' }}>
                {isSavingSignature ? (
                  <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Registrando...</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" /></svg>Registrar firma</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Signature history */}
        <div>
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
            <svg className="w-3.5 h-3.5" style={{ color: '#6B1D2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Historial de firmas
          </h3>

          {isLoadingSignatures && (
            <div className="flex items-center justify-center gap-2 text-sm text-slate-400 py-8">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Cargando firmas...
            </div>
          )}

          {!isLoadingSignatures && signatures.length === 0 && (
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-8 text-center text-sm text-slate-400">
              Este documento no tiene firmas registradas.
            </div>
          )}

          {!isLoadingSignatures && signatures.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200" style={{ background: '#f8fafc' }}>
                    {['N°', 'Firmante', 'Estado', 'Observación', 'Fecha'].map((col) => (
                      <th key={col} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {signatures.map((signature, index) => (
                    <tr key={signature.id}
                      className="transition-colors duration-150 hover:bg-slate-50 animate-[fade-in_0.3s_ease-out_both]"
                      style={{ animationDelay: `${index * 0.05}s` }}>
                      <td className="px-4 py-3 text-xs font-medium text-slate-400">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{signature.usuario_firmante}</td>
                      <td className="px-4 py-3"><SignatureBadge value={signature.estado_firma} /></td>
                      <td className="px-4 py-3 text-sm text-slate-500">{signature.observacion || '–'}</td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">{formatDate(signature.fecha_firma)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SignaturePanel;