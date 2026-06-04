function PendingDocumentsCard({ pendingCount, onViewPending, isLoadingDocuments }) {
  if (pendingCount <= 0 || isLoadingDocuments) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm animate-[slide-up_0.3s_ease-out_both]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-900">Documentos pendientes por completar</h3>
            <p className="mt-1 text-xs text-amber-700">
              Tienes {pendingCount} documento{pendingCount !== 1 ? 's' : ''} en estado <strong>En Proyecto</strong>.
            </p>
            <p className="mt-0.5 text-xs text-amber-700/80">
              Complete la información pendiente usando la opción Editar.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onViewPending}
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-amber-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Ver pendientes
        </button>
      </div>
    </div>
  );
}

export default PendingDocumentsCard;
