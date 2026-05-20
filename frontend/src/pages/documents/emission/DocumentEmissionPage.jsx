import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getControlledEntities,
  getDocumentStatuses,
  getDocumentTypes,
  getOrganizationalUnits,
  getPriorities,
  getRecipients,
  getSubjectTypes,
} from "../../../services/catalogService";
import {
  createDocumentMovement,
  createDocumentSignature,
  getDocumentAnnexes,
  getDocumentAnnexFile,
  getDocumentMainFile,
  getDocumentMovements,
  getDocumentSignatures,
  getDocuments,
} from "../../../services/documentService";

import AnnexPanel from "./components/AnnexPanel.jsx";
import DocumentFilterPanel from "./components/DocumentFilterPanel.jsx";
import DocumentSearchPanel from "./components/DocumentSearchPanel.jsx";
import DocumentSelectedBanner from "./components/DocumentSelectedBanner.jsx";
import DocumentTable from "./components/DocumentTable.jsx";
import DocumentToolbar from "./components/DocumentToolbar.jsx";
import MovementPanel from "./components/MovementPanel.jsx";
import NewDocumentPanel from "./components/NewDocumentPanel.jsx";
import SignaturePanel from "./components/SignaturePanel.jsx";

function DocumentEmissionPage() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [statuses, setStatuses] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [documentTypes, setDocumentTypes] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [controlledEntities, setControlledEntities] = useState([]);
  const [subjectTypes, setSubjectTypes] = useState([]);
  const [organizationalUnits, setOrganizationalUnits] = useState([]);

  const [showNewDocumentPanel, setShowNewDocumentPanel] = useState(false);

  const [annexes, setAnnexes] = useState([]);
  const [showAnnexPanel, setShowAnnexPanel] = useState(false);

  const [movements, setMovements] = useState([]);
  const [showMovementPanel, setShowMovementPanel] = useState(false);
  const [movementForm, setMovementForm] = useState({
    accion: "Documento derivado",
    estado_anterior_id: "",
    estado_nuevo_id: "",
    observacion: "",
  });

  const [signatures, setSignatures] = useState([]);
  const [showSignaturePanel, setShowSignaturePanel] = useState(false);
  const [signatureForm, setSignatureForm] = useState({
    estado_firma: "Firmado",
    observacion: "",
  });

  const [filters, setFilters] = useState({
    numero_emision: "",
    numero_documento: "",
    numero_expediente: "",
    asunto: "",
    estado_id: "",
    prioridad_id: "",
    tipo_documento_id: "",
  });

  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const [isLoadingCatalogs, setIsLoadingCatalogs] = useState(false);
  const [isLoadingAnnexes, setIsLoadingAnnexes] = useState(false);
  const [isLoadingMovements, setIsLoadingMovements] = useState(false);
  const [isSavingMovement, setIsSavingMovement] = useState(false);
  const [isLoadingSignatures, setIsLoadingSignatures] = useState(false);
  const [isSavingSignature, setIsSavingSignature] = useState(false);
  const [isOpeningFile, setIsOpeningFile] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadCatalogs();
    loadDocuments();
  }, []);

  const loadCatalogs = async () => {
    setIsLoadingCatalogs(true);

    try {
      const [
        statusData,
        priorityData,
        documentTypeData,
        recipientData,
        controlledEntityData,
        subjectTypeData,
        organizationalUnitData,
      ] = await Promise.all([
        getDocumentStatuses(),
        getPriorities(),
        getDocumentTypes(),
        getRecipients(),
        getControlledEntities(),
        getSubjectTypes(),
        getOrganizationalUnits(),
      ]);

      setStatuses(statusData);
      setPriorities(priorityData);
      setDocumentTypes(documentTypeData);
      setRecipients(recipientData);
      setControlledEntities(controlledEntityData);
      setSubjectTypes(subjectTypeData);
      setOrganizationalUnits(organizationalUnitData);
    } catch {
      setErrorMessage("No se pudieron cargar los catálogos del sistema.");
    } finally {
      setIsLoadingCatalogs(false);
    }
  };

  const loadDocuments = async (currentFilters = filters) => {
    setIsLoadingDocuments(true);
    setErrorMessage("");

    try {
      const data = await getDocuments(currentFilters);
      setDocuments(data);
      clearSelectedDocumentPanels();
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(
        detail || "No se pudieron cargar los documentos registrados."
      );
    } finally {
      setIsLoadingDocuments(false);
    }
  };

  const clearSelectedDocumentPanels = () => {
    setSelectedDocument(null);
    setShowNewDocumentPanel(false);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
  };

  const handleSelectDocument = (document) => {
    setSelectedDocument(document);
    setShowNewDocumentPanel(false);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
  };

  const handleShowNewDocumentPanel = () => {
    setShowNewDocumentPanel(true);
    setSelectedDocument(null);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  };

  const handleSearch = () => {
    loadDocuments(filters);
  };

  const handleClearFilters = () => {
    const emptyFilters = {
      numero_emision: "",
      numero_documento: "",
      numero_expediente: "",
      asunto: "",
      estado_id: "",
      prioridad_id: "",
      tipo_documento_id: "",
    };

    setFilters(emptyFilters);
    loadDocuments(emptyFilters);
  };

  const openBlobInNewTab = (fileBlob) => {
    const fileUrl = URL.createObjectURL(fileBlob);

    window.open(fileUrl, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      URL.revokeObjectURL(fileUrl);
    }, 10000);
  };

  const handleViewDocument = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsOpeningFile(true);
    setErrorMessage("");

    try {
      const fileBlob = await getDocumentMainFile(selectedDocument.id);
      openBlobInNewTab(fileBlob);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(
        detail || "No se pudo abrir el archivo principal del documento."
      );
    } finally {
      setIsOpeningFile(false);
    }
  };

  const handleViewAnnexes = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsLoadingAnnexes(true);
    setErrorMessage("");
    setShowAnnexPanel(true);
    setShowMovementPanel(false);
    setShowSignaturePanel(false);

    try {
      const data = await getDocumentAnnexes(selectedDocument.id);
      setAnnexes(data);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudieron cargar los anexos.");
    } finally {
      setIsLoadingAnnexes(false);
    }
  };

  const handleOpenAnnex = async (annex) => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsOpeningFile(true);
    setErrorMessage("");

    try {
      const fileBlob = await getDocumentAnnexFile(selectedDocument.id, annex.id);
      openBlobInNewTab(fileBlob);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudo abrir el anexo seleccionado.");
    } finally {
      setIsOpeningFile(false);
    }
  };

  const handleViewMovements = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsLoadingMovements(true);
    setErrorMessage("");
    setShowMovementPanel(true);
    setShowAnnexPanel(false);
    setShowSignaturePanel(false);

    try {
      const data = await getDocumentMovements(selectedDocument.id);
      setMovements(data);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudo cargar el seguimiento.");
    } finally {
      setIsLoadingMovements(false);
    }
  };

  const handleMovementFormChange = (event) => {
    const { name, value } = event.target;

    setMovementForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleCreateMovement = async (event) => {
    event.preventDefault();

    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    if (!movementForm.accion.trim()) {
      alert("La acción del movimiento es obligatoria.");
      return;
    }

    setIsSavingMovement(true);
    setErrorMessage("");

    const payload = {
      accion: movementForm.accion,
      estado_anterior_id: movementForm.estado_anterior_id
        ? Number(movementForm.estado_anterior_id)
        : null,
      estado_nuevo_id: movementForm.estado_nuevo_id
        ? Number(movementForm.estado_nuevo_id)
        : null,
      observacion: movementForm.observacion || null,
    };

    try {
      await createDocumentMovement(selectedDocument.id, payload);

      setMovementForm({
        accion: "Documento derivado",
        estado_anterior_id: "",
        estado_nuevo_id: "",
        observacion: "",
      });

      const data = await getDocumentMovements(selectedDocument.id);
      setMovements(data);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudo registrar el movimiento.");
    } finally {
      setIsSavingMovement(false);
    }
  };

  const handleViewSignatures = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsLoadingSignatures(true);
    setErrorMessage("");
    setShowSignaturePanel(true);
    setShowAnnexPanel(false);
    setShowMovementPanel(false);

    try {
      const data = await getDocumentSignatures(selectedDocument.id);
      setSignatures(data);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudieron cargar las firmas.");
    } finally {
      setIsLoadingSignatures(false);
    }
  };

  const handleSignatureFormChange = (event) => {
    const { name, value } = event.target;

    setSignatureForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleCreateSignature = async (event) => {
    event.preventDefault();

    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    if (!signatureForm.estado_firma.trim()) {
      alert("El estado de firma es obligatorio.");
      return;
    }

    setIsSavingSignature(true);
    setErrorMessage("");

    const payload = {
      estado_firma: signatureForm.estado_firma,
      observacion: signatureForm.observacion || null,
    };

    try {
      await createDocumentSignature(selectedDocument.id, payload);

      setSignatureForm({
        estado_firma: "Firmado",
        observacion: "",
      });

      const data = await getDocumentSignatures(selectedDocument.id);
      setSignatures(data);
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(detail || "No se pudo registrar la firma.");
    } finally {
      setIsSavingSignature(false);
    }
  };

  const handleMenuAction = (action) => {
    if (action === "Salir") {
      navigate("/dashboard");
      return;
    }

    if (action === "Nuevo") {
      handleShowNewDocumentPanel();
      return;
    }

    if (action === "Ver Documento") {
      handleViewDocument();
      return;
    }

    if (action === "Ver Anexos") {
      handleViewAnnexes();
      return;
    }

    if (action === "Seguimiento") {
      handleViewMovements();
      return;
    }

    if (action === "Firma Documento") {
      handleViewSignatures();
      return;
    }

    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    alert(
      `Acción pendiente: ${action}\nDocumento seleccionado: ${selectedDocument.codigo_correlativo}`
    );
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="bg-red-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-red-100">
              Documentos
            </p>
            <h1 className="text-xl font-bold">
              EMISIÓN DE DOCUMENTOS ADMINISTRATIVOS – ACCESO TOTAL
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20"
          >
            Salir
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-6">
        <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">
          <DocumentToolbar
            onAction={handleMenuAction}
            isOpeningFile={isOpeningFile}
            isLoadingAnnexes={isLoadingAnnexes}
            isLoadingMovements={isLoadingMovements}
            isLoadingSignatures={isLoadingSignatures}
          />

          <DocumentSelectedBanner
            selectedDocument={selectedDocument}
            onClearSelection={clearSelectedDocumentPanels}
          />
        </div>

        {showNewDocumentPanel && (
          <NewDocumentPanel
            documentTypes={documentTypes}
            statuses={statuses}
            priorities={priorities}
            recipients={recipients}
            controlledEntities={controlledEntities}
            subjectTypes={subjectTypes}
            organizationalUnits={organizationalUnits}
            onClose={() => setShowNewDocumentPanel(false)}
            onDocumentCreated={() => {
              setShowNewDocumentPanel(false);
              loadDocuments();
            }}
          />
        )}

        {showAnnexPanel && selectedDocument && (
          <AnnexPanel
            selectedDocument={selectedDocument}
            annexes={annexes}
            isLoadingAnnexes={isLoadingAnnexes}
            isOpeningFile={isOpeningFile}
            onClose={() => setShowAnnexPanel(false)}
            onOpenAnnex={handleOpenAnnex}
          />
        )}

        {showMovementPanel && selectedDocument && (
          <MovementPanel
            selectedDocument={selectedDocument}
            statuses={statuses}
            movements={movements}
            movementForm={movementForm}
            isLoadingMovements={isLoadingMovements}
            isSavingMovement={isSavingMovement}
            onClose={() => setShowMovementPanel(false)}
            onMovementFormChange={handleMovementFormChange}
            onCreateMovement={handleCreateMovement}
          />
        )}

        {showSignaturePanel && selectedDocument && (
          <SignaturePanel
            selectedDocument={selectedDocument}
            signatures={signatures}
            signatureForm={signatureForm}
            isLoadingSignatures={isLoadingSignatures}
            isSavingSignature={isSavingSignature}
            onClose={() => setShowSignaturePanel(false)}
            onSignatureFormChange={handleSignatureFormChange}
            onCreateSignature={handleCreateSignature}
          />
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <DocumentSearchPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
            onClearFilters={handleClearFilters}
          />

          <DocumentFilterPanel
            filters={filters}
            statuses={statuses}
            priorities={priorities}
            documentTypes={documentTypes}
            isLoadingCatalogs={isLoadingCatalogs}
            onFilterChange={handleFilterChange}
          />
        </div>

        <DocumentTable
          documents={documents}
          selectedDocument={selectedDocument}
          isLoadingDocuments={isLoadingDocuments}
          errorMessage={errorMessage}
          onSelectDocument={handleSelectDocument}
        />
      </section>
    </main>
  );
}

export default DocumentEmissionPage;
