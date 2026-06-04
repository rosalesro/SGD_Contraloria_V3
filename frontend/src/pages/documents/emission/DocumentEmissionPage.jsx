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
import DocumentResultsModal from "./components/DocumentResultsModal.jsx";
import DocumentResultsSummary from "./components/DocumentResultsSummary.jsx";
import DocumentSearchPanel from "./components/DocumentSearchPanel.jsx";
import DocumentSelectedBanner from "./components/DocumentSelectedBanner.jsx";
import DocumentTable from "./components/DocumentTable.jsx";
import DocumentToolbar from "./components/DocumentToolbar.jsx";
import DocumentViewerModal from "./components/DocumentViewerModal.jsx";
import EditDocumentPanel from "./components/EditDocumentPanel.jsx";
import MovementPanel from "./components/MovementPanel.jsx";
import NewDocumentPanel from "./components/NewDocumentPanel.jsx";
import PendingDocumentsCard from "./components/PendingDocumentsCard.jsx";
import SignaturePanel from "./components/SignaturePanel.jsx";
import TrackingPanel from "./components/TrackingPanel.jsx";
import ActionDrawer from "./components/ActionDrawer.jsx";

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
  const [showEditDocumentPanel, setShowEditDocumentPanel] = useState(false);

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
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [showTrackingPanel, setShowTrackingPanel] = useState(false);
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
    fecha_desde: "",
    fecha_hasta: "",
    destinatario_id: "",
    tipo_asunto_id: "",
    referencia_origen: "",
  });

  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const [isLoadingCatalogs, setIsLoadingCatalogs] = useState(false);
  const [isLoadingAnnexes, setIsLoadingAnnexes] = useState(false);
  const [isLoadingMovements, setIsLoadingMovements] = useState(false);
  const [isSavingMovement, setIsSavingMovement] = useState(false);
  const [isLoadingSignatures, setIsLoadingSignatures] = useState(false);
  const [isSavingSignature, setIsSavingSignature] = useState(false);
  const [isOpeningFile, setIsOpeningFile] = useState(false);

  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [documentPreviewUrl, setDocumentPreviewUrl] = useState("");
  const [documentPreviewBlob, setDocumentPreviewBlob] = useState(null);
  const [documentPreviewFileName, setDocumentPreviewFileName] = useState("");
  const [documentPreviewIsPdf, setDocumentPreviewIsPdf] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadCatalogs();
    loadDocuments();
  }, []);

  const pendingDocumentsCount = documents.filter(
    (document) => document.estado?.toLowerCase() === "en proyecto"
  ).length;

  const handleViewPendingDocuments = () => {
    const projectStatus = statuses.find(
      (status) => status.name?.toLowerCase() === "en proyecto"
    );

    if (!projectStatus) {
      setErrorMessage("No se encontró el estado En Proyecto en los catálogos.");
      return;
    }

    const pendingFilters = {
      numero_emision: "",
      numero_documento: "",
      numero_expediente: "",
      asunto: "",
      estado_id: String(projectStatus.id),
      prioridad_id: "",
      tipo_documento_id: "",
      fecha_desde: "",
      fecha_hasta: "",
      destinatario_id: "",
      tipo_asunto_id: "",
      referencia_origen: "",
    };

    setFilters(pendingFilters);
    loadDocuments(pendingFilters);
  };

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
    setShowEditDocumentPanel(false);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
    setShowTrackingPanel(false);
  };

  const handleSelectDocument = (document) => {
    setSelectedDocument(document);
    setShowNewDocumentPanel(false);
    setShowEditDocumentPanel(false);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
    setShowTrackingPanel(false);
  };

  const handleShowNewDocumentPanel = () => {
    setShowNewDocumentPanel(true);
    setShowEditDocumentPanel(false);
    setSelectedDocument(null);

    setShowAnnexPanel(false);
    setAnnexes([]);

    setShowMovementPanel(false);
    setMovements([]);

    setShowSignaturePanel(false);
    setSignatures([]);
    setShowTrackingPanel(false);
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
      fecha_desde: "",
      fecha_hasta: "",
      destinatario_id: "",
      tipo_asunto_id: "",
      referencia_origen: "",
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
    if (!selectedDocument) return;

    // Check if it has a principal file
    const hasPrincipalFile = selectedDocument.archivos_anexos?.some(f => f.es_principal && f.activo);
    if (!hasPrincipalFile && selectedDocument.estado?.name === "En Proyecto") {
      setErrorMessage("Este documento aún no tiene archivo principal cargado.");
      return;
    }

    setIsOpeningFile(true);
    setErrorMessage("");

    try {
      const fileBlob = await getDocumentMainFile(selectedDocument.id);
      const fileUrl = URL.createObjectURL(fileBlob);
      setDocumentPreviewBlob(fileBlob);
      setDocumentPreviewUrl(fileUrl);
      setDocumentPreviewFileName(`${selectedDocument.codigo_correlativo}.pdf`);
      setDocumentPreviewIsPdf(fileBlob.type === "application/pdf");
      setShowDocumentViewer(true);
    } catch (error) {
      const detail = error.response?.data?.detail;
      setErrorMessage(
        detail || "No se pudo cargar la vista previa del documento."
      );
    } finally {
      setIsOpeningFile(false);
    }
  };

  const handleCloseDocumentViewer = () => {
    setShowDocumentViewer(false);
    if (documentPreviewUrl) {
      URL.revokeObjectURL(documentPreviewUrl);
    }
    setDocumentPreviewUrl("");
    setDocumentPreviewBlob(null);
    setDocumentPreviewFileName("");
    setDocumentPreviewIsPdf(true);
  };

  const handleDownloadDocument = () => {
    if (!documentPreviewUrl) return;
    const link = document.createElement("a");
    link.href = documentPreviewUrl;
    link.download = documentPreviewFileName || "documento.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewAnnexes = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsLoadingAnnexes(true);
    setErrorMessage("");
    setShowAnnexPanel(true);
    setShowNewDocumentPanel(false);
    setShowEditDocumentPanel(false);
    setShowMovementPanel(false);
    setShowSignaturePanel(false);
    setShowTrackingPanel(false);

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
    setShowNewDocumentPanel(false);
    setShowEditDocumentPanel(false);
    setShowAnnexPanel(false);
    setShowSignaturePanel(false);
    setShowTrackingPanel(false);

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
    setShowEditDocumentPanel(false);
    setShowMovementPanel(false);
    setShowTrackingPanel(false);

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

  const handleViewTracking = async () => {
    if (!selectedDocument) {
      alert("Primero selecciona un documento de la tabla.");
      return;
    }

    setIsLoadingMovements(true);
    setIsLoadingSignatures(true);
    setErrorMessage("");
    setShowTrackingPanel(true);
    setShowNewDocumentPanel(false);
    setShowEditDocumentPanel(false);
    setShowAnnexPanel(false);
    setShowMovementPanel(false);
    setShowSignaturePanel(false);

    try {
      const [movementData, signatureData] = await Promise.all([
        getDocumentMovements(selectedDocument.id),
        getDocumentSignatures(selectedDocument.id),
      ]);
      setMovements(movementData);
      setSignatures(signatureData);
    } catch (error) {
      const detail = error.response?.data?.detail;
      setErrorMessage(detail || "No se pudo cargar el seguimiento.");
    } finally {
      setIsLoadingMovements(false);
      setIsLoadingSignatures(false);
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
    } else if (action === "Editar") {
      if (!selectedDocument) {
        setErrorMessage("Primero selecciona un documento de la tabla.");
        return;
      }

      if (selectedDocument.estado?.toLowerCase() !== "en proyecto") {
        setErrorMessage("Solo se pueden editar documentos en estado En Proyecto.");
        return;
      }

      setShowEditDocumentPanel(true);
      setShowNewDocumentPanel(false);
      setShowAnnexPanel(false);
      setShowMovementPanel(false);
      setShowSignaturePanel(false);
      setShowTrackingPanel(false);
      return;
    } else if (action === "Ver Anexos") {
      handleViewAnnexes();
      return;
    }

    if (action === "Ver Documento") {
      handleViewDocument();
      return;
    }

    if (action === "Seguimiento") {
      handleViewTracking();
      return;
    }

    if (action === "Movimientos") {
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
      {/* Header institucional */}
      <header style={{ background: 'linear-gradient(135deg, #4A0E1A 0%, #6B1D2A 60%, #8B3A4A 100%)' }} className="shadow-lg">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Documentos / Emisión
            </p>
            <h1 className="text-lg font-bold text-white mt-0.5 tracking-tight">
              EMISIÓN DE DOCUMENTOS ADMINISTRATIVOS
            </h1>
            <span className="inline-block mt-1 rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: 'rgba(196,148,61,0.25)', color: '#D4AC5E' }}>
              ACCESO TOTAL
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <svg className="w-4 h-4" style={{ color: 'rgba(255,255,255,0.7)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span className="text-sm text-white font-medium">{localStorage.getItem('user_nombre') || 'Usuario'}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-white border transition-all duration-200"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.08)' }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
              <span className="hidden sm:inline">Volver</span>
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-6 space-y-5">
        {/* Toolbar + Banner card */}
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 animate-[slide-up_0.3s_ease-out_both]">
          <DocumentToolbar
            onAction={handleMenuAction}
            isOpeningFile={isOpeningFile}
            isLoadingAnnexes={isLoadingAnnexes}
            isLoadingMovements={isLoadingMovements}
            isLoadingSignatures={isLoadingSignatures}
            selectedDocument={selectedDocument}
          />
          <DocumentSelectedBanner
            selectedDocument={selectedDocument}
            onClearSelection={clearSelectedDocumentPanels}
          />
        </div>

        <PendingDocumentsCard
          pendingCount={pendingDocumentsCount}
          onViewPending={handleViewPendingDocuments}
          isLoadingDocuments={isLoadingDocuments}
        />

        {/* Error message */}
        {errorMessage && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 animate-[fade-in_0.2s_ease-out]">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Action Drawer */}
        <ActionDrawer
          isOpen={showNewDocumentPanel}
          title="Nuevo Documento"
          subtitle="Registra un documento administrativo con archivo principal."
          size="large"
          onClose={() => setShowNewDocumentPanel(false)}
        >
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
        </ActionDrawer>

        {/* Action Drawer for Edit Document */}
        <ActionDrawer
          isOpen={showEditDocumentPanel}
          title="Editar documento"
          subtitle={
            selectedDocument
              ? `${selectedDocument.codigo_correlativo} — ${selectedDocument.numero_expediente}`
              : ""
          }
          size="large"
          onClose={() => setShowEditDocumentPanel(false)}
        >
          {selectedDocument && (
            <EditDocumentPanel
              selectedDocument={selectedDocument}
              documentTypes={documentTypes}
              statuses={statuses}
              priorities={priorities}
              recipients={recipients}
              controlledEntities={controlledEntities}
              subjectTypes={subjectTypes}
              organizationalUnits={organizationalUnits}
              onClose={() => setShowEditDocumentPanel(false)}
              onDocumentUpdated={() => {
                setShowEditDocumentPanel(false);
                loadDocuments();
              }}
            />
          )}
        </ActionDrawer>

        {/* Action Drawer for Annexes */}
        <ActionDrawer
          isOpen={showAnnexPanel}
          title="Anexos del documento"
          subtitle={selectedDocument ? `${selectedDocument.codigo_correlativo} — ${selectedDocument.numero_expediente}` : ""}
          onClose={() => setShowAnnexPanel(false)}
          size="normal"
        >
          <AnnexPanel
            selectedDocument={selectedDocument}
            annexes={annexes}
            isLoadingAnnexes={isLoadingAnnexes}
            isOpeningFile={isOpeningFile}
            onOpenAnnex={handleOpenAnnex}
            onOpenDocument={handleViewDocument}
          />
        </ActionDrawer>

        <ActionDrawer
          isOpen={showTrackingPanel}
          title="Seguimiento del documento"
          subtitle={selectedDocument ? `${selectedDocument.codigo_correlativo} — ${selectedDocument.numero_expediente}` : ""}
          size="large"
          onClose={() => setShowTrackingPanel(false)}
        >
          <TrackingPanel
            selectedDocument={selectedDocument}
            movements={movements}
            signatures={signatures}
            isLoadingMovements={isLoadingMovements}
            isLoadingSignatures={isLoadingSignatures}
            onOpenDocument={handleViewDocument}
            onOpenAnnexes={handleViewAnnexes}
            onOpenMovements={handleViewMovements}
          />
        </ActionDrawer>

        <ActionDrawer
          isOpen={showMovementPanel}
          title="Movimientos del documento"
          subtitle={selectedDocument ? `${selectedDocument.codigo_correlativo} — ${selectedDocument.numero_expediente}` : ""}
          size="large"
          onClose={() => setShowMovementPanel(false)}
        >
          <MovementPanel
            selectedDocument={selectedDocument}
            statuses={statuses}
            movements={movements}
            movementForm={movementForm}
            isLoadingMovements={isLoadingMovements}
            isSavingMovement={isSavingMovement}
            onMovementFormChange={handleMovementFormChange}
            onCreateMovement={handleCreateMovement}
          />
        </ActionDrawer>

        <ActionDrawer
          isOpen={showSignaturePanel}
          title="Firma del documento"
          subtitle={selectedDocument?.codigo_correlativo}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
            </svg>
          }
          onClose={() => setShowSignaturePanel(false)}
        >
          <SignaturePanel
            selectedDocument={selectedDocument}
            signatures={signatures}
            signatureForm={signatureForm}
            isLoadingSignatures={isLoadingSignatures}
            isSavingSignature={isSavingSignature}
            onSignatureFormChange={handleSignatureFormChange}
            onCreateSignature={handleCreateSignature}
          />
        </ActionDrawer>

        {/* Search + Filter grid */}
        <div className="grid gap-5 lg:grid-cols-3">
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
            subjectTypes={subjectTypes}
            recipients={recipients}
            isLoadingCatalogs={isLoadingCatalogs}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* Document Results Summary */}
        <DocumentResultsSummary
          documentsCount={documents.length}
          selectedDocument={selectedDocument}
          isLoadingDocuments={isLoadingDocuments}
          onOpenResults={() => setShowResultsModal(true)}
        />

        {/* Document Table */}
        <DocumentTable
          documents={documents}
          selectedDocument={selectedDocument}
          isLoadingDocuments={isLoadingDocuments}
          errorMessage={errorMessage}
          onSelectDocument={handleSelectDocument}
        />

        {/* Results Modal */}
        <DocumentResultsModal
          isOpen={showResultsModal}
          onClose={() => setShowResultsModal(false)}
          documents={documents}
          selectedDocument={selectedDocument}
          isLoadingDocuments={isLoadingDocuments}
          errorMessage={""}
          onSelectDocument={(document) => {
            handleSelectDocument(document);
            setShowResultsModal(false);
          }}
        />
      </section>

      <DocumentViewerModal
        isOpen={showDocumentViewer}
        document={selectedDocument}
        fileUrl={documentPreviewUrl}
        fileName={documentPreviewFileName}
        isPdf={documentPreviewIsPdf}
        onClose={handleCloseDocumentViewer}
        onDownload={handleDownloadDocument}
      />
    </main>
  );
}

export default DocumentEmissionPage;
