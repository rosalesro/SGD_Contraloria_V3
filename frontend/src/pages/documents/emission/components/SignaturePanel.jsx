function SignaturePanel({
  selectedDocument,
  signatures,
  signatureForm,
  isLoadingSignatures,
  isSavingSignature,
  onClose,
  onSignatureFormChange,
  onCreateSignature,
}) {
  if (!selectedDocument) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Firma del documento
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
          Cerrar firmas
        </button>
      </div>

      <form
        className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4"
        onSubmit={onCreateSignature}
      >
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
          Registrar firma lógica
        </h3>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Estado de firma
            </label>
            <select
              name="estado_firma"
              value={signatureForm.estado_firma}
              onChange={onSignatureFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="Firmado">Firmado</option>
              <option value="Observado">Observado</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Observación
            </label>
            <input
              name="observacion"
              value={signatureForm.observacion}
              onChange={onSignatureFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
              placeholder="Documento firmado lógicamente."
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isSavingSignature}
            className="rounded-xl bg-red-950 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSavingSignature ? "Registrando..." : "Registrar firma"}
          </button>
        </div>
      </form>

      <div className="mt-5">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
          Historial de firmas
        </h3>

        {isLoadingSignatures && (
          <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Cargando firmas...
          </p>
        )}

        {!isLoadingSignatures && signatures.length === 0 && (
          <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Este documento no tiene firmas registradas.
          </p>
        )}

        {!isLoadingSignatures && signatures.length > 0 && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">N°</th>
                  <th className="px-4 py-3">Firmante</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Observación</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Activo</th>
                </tr>
              </thead>

              <tbody>
                {signatures.map((signature, index) => (
                  <tr
                    key={signature.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-600">
                      {index + 1}
                    </td>

                    <td className="px-4 py-3 font-medium text-slate-800">
                      {signature.usuario_firmante}
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        {signature.estado_firma}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {signature.observacion || "-"}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {signature.fecha_firma}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {signature.activo ? "Sí" : "No"}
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

export default SignaturePanel;