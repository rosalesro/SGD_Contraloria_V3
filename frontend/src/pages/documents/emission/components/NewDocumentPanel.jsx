import { useState } from "react";

import { getAuthUser } from "../../../../services/authService";
import { createDocument } from "../../../../services/documentService";

function NewDocumentPanel({
  documentTypes,
  statuses,
  priorities,
  recipients,
  controlledEntities,
  subjectTypes,
  organizationalUnits,
  onClose,
  onDocumentCreated,
}) {
  const currentUser = getAuthUser();
  const currentUserId = currentUser?.id || currentUser?.user_id;

  const [formData, setFormData] = useState({
    fecha_emision: new Date().toISOString().split("T")[0],
    tipo_documento_id: "",
    numero_expediente: "",
    referencia_origen: "",
    asunto: "",
    destinatario_id: "",
    entidad_sujeta_control_id: "",
    tipo_asunto_id: "",
    responsable_unidad_id: "",
    estado_id: "",
    prioridad_id: "",
    archivo: null,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;

    setFormData((currentData) => ({
      ...currentData,
      archivo: file,
    }));
  };

  const validateForm = () => {
    if (!formData.fecha_emision) {
      return "La fecha de emisión es obligatoria.";
    }

    if (!formData.tipo_documento_id) {
      return "Debe seleccionar un tipo de documento.";
    }

    if (!formData.numero_expediente.trim()) {
      return "El número de expediente es obligatorio.";
    }

    if (!formData.asunto.trim()) {
      return "El asunto es obligatorio.";
    }

    if (!formData.destinatario_id) {
      return "Debe seleccionar un destinatario.";
    }

    if (!formData.entidad_sujeta_control_id) {
      return "Debe seleccionar una entidad sujeta a control.";
    }

    if (!formData.tipo_asunto_id) {
      return "Debe seleccionar un tipo de asunto.";
    }

    if (!formData.responsable_unidad_id) {
      return "Debe seleccionar una unidad responsable.";
    }

    if (!formData.estado_id) {
      return "Debe seleccionar un estado.";
    }

    if (!formData.prioridad_id) {
      return "Debe seleccionar una prioridad.";
    }

    if (!formData.archivo) {
      return "Debe seleccionar el archivo principal del documento.";
    }

    if (!currentUserId) {
      return "No se pudo identificar al usuario autenticado.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsSaving(true);

    try {
      const payload = {
        ...formData,
        tipo_documento_id: Number(formData.tipo_documento_id),
        destinatario_id: Number(formData.destinatario_id),
        entidad_sujeta_control_id: Number(formData.entidad_sujeta_control_id),
        tipo_asunto_id: Number(formData.tipo_asunto_id),
        responsable_unidad_id: Number(formData.responsable_unidad_id),
        responsable_expediente_id: Number(currentUserId),
        estado_id: Number(formData.estado_id),
        prioridad_id: Number(formData.prioridad_id),
      };

      const createdDocument = await createDocument(payload);

      setSuccessMessage(
        `Documento registrado correctamente: ${createdDocument.codigo_correlativo}`
      );

      setFormData({
        fecha_emision: new Date().toISOString().split("T")[0],
        tipo_documento_id: "",
        numero_expediente: "",
        referencia_origen: "",
        asunto: "",
        destinatario_id: "",
        entidad_sujeta_control_id: "",
        tipo_asunto_id: "",
        responsable_unidad_id: "",
        estado_id: "",
        prioridad_id: "",
        archivo: null,
      });

      event.target.reset();

      if (onDocumentCreated) {
        onDocumentCreated(createdDocument);
      }
    } catch (error) {
      const detail = error.response?.data?.detail;

      setErrorMessage(
        detail || "No se pudo registrar el documento. Verifica los datos."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Nuevo Documento
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Registra un documento administrativo con archivo principal.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cerrar formulario
        </button>
      </div>

      {errorMessage && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Fecha de emisión
            </label>
            <input
              type="date"
              name="fecha_emision"
              value={formData.fecha_emision}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Tipo de documento
            </label>
            <select
              name="tipo_documento_id"
              value={formData.tipo_documento_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {documentTypes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.prefix})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Número de expediente
            </label>
            <input
              type="text"
              name="numero_expediente"
              value={formData.numero_expediente}
              onChange={handleInputChange}
              placeholder="EXP-001-2026"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Referencia de origen
            </label>
            <input
              type="text"
              name="referencia_origen"
              value={formData.referencia_origen}
              onChange={handleInputChange}
              placeholder="REF-001-2026"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Archivo principal
            </label>
            <input
              type="file"
              name="archivo"
              onChange={handleFileChange}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-red-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Asunto
          </label>
          <textarea
            name="asunto"
            value={formData.asunto}
            onChange={handleInputChange}
            placeholder="Ingrese el asunto del documento"
            rows="3"
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Destinatario
            </label>
            <select
              name="destinatario_id"
              value={formData.destinatario_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {recipients.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Entidad sujeta a control
            </label>
            <select
              name="entidad_sujeta_control_id"
              value={formData.entidad_sujeta_control_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {controlledEntities.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Tipo de asunto
            </label>
            <select
              name="tipo_asunto_id"
              value={formData.tipo_asunto_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {subjectTypes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Unidad responsable
            </label>
            <select
              name="responsable_unidad_id"
              value={formData.responsable_unidad_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {organizationalUnits.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.acronym})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Estado
            </label>
            <select
              name="estado_id"
              value={formData.estado_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {statuses.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Prioridad
            </label>
            <select
              name="prioridad_id"
              value={formData.prioridad_id}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-red-900"
            >
              <option value="">Seleccione</option>
              {priorities.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <p>
            Responsable del expediente:{" "}
            <span className="font-semibold text-slate-800">
              {currentUser?.full_name || "Usuario autenticado"}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            En esta versión académica, el responsable del expediente será el
            usuario autenticado.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-xl bg-red-950 px-5 py-3 text-sm font-semibold text-white hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? "Registrando..." : "Registrar documento"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default NewDocumentPanel;