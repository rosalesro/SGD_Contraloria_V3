import React, { useEffect, useRef } from "react";
import DocumentTable from "./DocumentTable.jsx";

function DocumentResultsModal({
  isOpen,
  onClose,
  documents,
  selectedDocument,
  isLoadingDocuments,
  errorMessage,
  onSelectDocument,
}) {
  const modalRef = useRef(null);

  // Focus trap / Close on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scroll
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6 animate-[fade-in_0.2s_ease-out]">
      <div 
        ref={modalRef}
        className="relative flex w-full max-w-[95%] sm:max-w-[90%] lg:max-w-7xl h-[85vh] sm:h-[90vh] flex-col rounded-2xl bg-slate-50 shadow-2xl overflow-hidden animate-[slide-up_0.3s_ease-out_both]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Detalle de Documentos</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Seleccione un documento para realizar acciones sobre él.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            title="Cerrar modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content (Scrollable) */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-50/50">
          <DocumentTable
            documents={documents}
            selectedDocument={selectedDocument}
            isLoadingDocuments={isLoadingDocuments}
            errorMessage={errorMessage}
            onSelectDocument={onSelectDocument}
            compact={true}
          />
        </div>
      </div>
    </div>
  );
}

export default DocumentResultsModal;
