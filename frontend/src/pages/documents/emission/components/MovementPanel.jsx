function MovementPanel({
  selectedDocument,
  statuses,
  movements,
  movementForm,
  isLoadingMovements,
  isSavingMovement,
  onClose,
  onMovementFormChange,
  onCreateMovement,
}) {
  if (!selectedDocument) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Seguimiento del documento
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
          Cerrar seguimiento
        </button>
      </div>

      <form
        className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4"
        onSubmit={onCreateMovement}
      >
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
          Registrar movimiento
        </h3>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Acción
            </label>
            <input
              name="accion"
              value={movementForm.accion}
              onChange={onMovementFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
              placeholder="Documento derivado"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Observación
            </label>
            <input
              name="observacion"
              value={movementForm.observacion}
              onChange={onMovementFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
              placeholder="Detalle del movimiento"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Estado anterior
            </label>
            <select
              name="estado_anterior_id"
              value={movementForm.estado_anterior_id}
              onChange={onMovementFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Sin estado anterior</option>
              {statuses.map((statusItem) => (
                <option key={statusItem.id} value={statusItem.id}>
                  {statusItem.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Estado nuevo
            </label>
            <select
              name="estado_nuevo_id"
              value={movementForm.estado_nuevo_id}
              onChange={onMovementFormChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Sin estado nuevo</option>
              {statuses.map((statusItem) => (
                <option key={statusItem.id} value={statusItem.id}>
                  {statusItem.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isSavingMovement}
            className="rounded-xl bg-red-950 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSavingMovement ? "Registrando..." : "Registrar movimiento"}
          </button>
        </div>
      </form>

      <div className="mt-5">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
          Historial
        </h3>

        {isLoadingMovements && (
          <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Cargando seguimiento...
          </p>
        )}

        {!isLoadingMovements && movements.length === 0 && (
          <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Este documento no tiene movimientos registrados.
          </p>
        )}

        {!isLoadingMovements && movements.length > 0 && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">N°</th>
                  <th className="px-4 py-3">Acción</th>
                  <th className="px-4 py-3">Usuario</th>
                  <th className="px-4 py-3">Estado anterior</th>
                  <th className="px-4 py-3">Estado nuevo</th>
                  <th className="px-4 py-3">Observación</th>
                  <th className="px-4 py-3">Fecha</th>
                </tr>
              </thead>

              <tbody>
                {movements.map((movement, index) => (
                  <tr
                    key={movement.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-3 font-medium text-slate-800">
                      {movement.accion}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {movement.usuario}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {movement.estado_anterior || "-"}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {movement.estado_nuevo || "-"}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {movement.observacion || "-"}
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {movement.fecha_movimiento}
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

export default MovementPanel;