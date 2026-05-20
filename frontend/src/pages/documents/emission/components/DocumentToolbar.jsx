function DocumentToolbar({
  onAction,
  isOpeningFile,
  isLoadingAnnexes,
  isLoadingMovements,
  isLoadingSignatures,
}) {
  const menuItems = [
    "Nuevo",
    "Editar",
    "Ver Documento",
    "Ver Anexos",
    "Seguimiento",
    "Firma Documento",
    "Salir",
  ];

  const getButtonText = (item) => {
    if (item === "Ver Documento" && isOpeningFile) {
      return "Abriendo...";
    }

    if (item === "Ver Anexos" && isLoadingAnnexes) {
      return "Cargando...";
    }

    if (item === "Seguimiento" && isLoadingMovements) {
      return "Cargando...";
    }

    if (item === "Firma Documento" && isLoadingSignatures) {
      return "Cargando...";
    }

    return item;
  };

  const isButtonDisabled = (item) => {
    return (
      item === "Editar" ||
      (item === "Ver Documento" && isOpeningFile) ||
      (item === "Ver Anexos" && isLoadingAnnexes) ||
      (item === "Seguimiento" && isLoadingMovements) ||
      (item === "Firma Documento" && isLoadingSignatures)
    );
  };

  const getButtonClassName = (item) => {
    if (item === "Editar") {
      return "rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-400";
    }

    return "rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-red-900 hover:text-red-950 disabled:cursor-not-allowed disabled:opacity-60";
  };

  return (
    <div className="flex flex-wrap gap-3">
      {menuItems.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onAction(item)}
          disabled={isButtonDisabled(item)}
          className={getButtonClassName(item)}
        >
          {getButtonText(item)}
        </button>
      ))}
    </div>
  );
}

export default DocumentToolbar;
