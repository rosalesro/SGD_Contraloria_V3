import { useEffect, useState } from "react";

import { getAuthUser } from "../../../../services/authService";
import { updateDocument } from "../../../../services/documentService";

// Shared input/select style helpers
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200";
const selectClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 appearance-none";
const selectStyle = { backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px', paddingRight: '36px' };

function focusStyle(e) { e.target.style.borderColor = '#6B1D2A'; e.target.style.boxShadow = '0 0 0 3px rgba(107,29,42,0.08)'; e.target.style.background = '#fff'; }
function blurStyle(e)  { e.target.style.borderColor = ''; e.target.style.boxShadow = ''; e.target.style.background = ''; }

function FieldLabel({ children, required }) {
  return (
    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
      {children}{required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}

function EditDocumentPanel({
  selectedDocument,
  documentTypes,
  statuses,
  priorities,
  recipients,
  controlledEntities,
  subjectTypes,
  organizationalUnits,
  onClose,
  onDocumentUpdated,
}) {
  const currentUser = getAuthUser();
  const currentUserId = currentUser?.id || currentUser?.user_id;

  const [formData, setFormData] = useState({
    fecha_emision: new Date().toISOString().split("T")[0],
    tipo_documento_id: "",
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

  useEffect(() => {
    if (selectedDocument) {
      setFormData({
        fecha_emision: selectedDocument.fecha_emision || new Date().toISOString().split("T")[0],
        tipo_documento_id: selectedDocument.tipo_documento_id || "",
        referencia_origen: selectedDocument.referencia_origen || "",
        asunto: selectedDocument.asunto || "",
        destinatario_id: selectedDocument.destinatario_id || "",
        entidad_sujeta_control_id: selectedDocument.entidad_sujeta_control_id || "",
        tipo_asunto_id: selectedDocument.tipo_asunto_id || "",
        responsable_unidad_id: selectedDocument.responsable_unidad_id || "",
        estado_id: selectedDocument.estado_id || "",
        prioridad_id: selectedDocument.prioridad_id || "",
        archivo: null,
      });
    }
  }, [selectedDocument]);

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) {
      setFormData((currentData) => ({ ...currentData, archivo: null }));
      return;
    }
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setErrorMessage("Solo se permite cargar documentos en formato PDF.");
      event.target.value = "";
      setFormData((currentData) => ({ ...currentData, archivo: null }));
      return;
    }
    setErrorMessage("");
    setFormData((currentData) => ({ ...currentData, archivo: file }));
  };

  const validateForm = () => {
    // If state is not draft, require all fields
    const isDraft = statuses.find(s => s.id === Number(formData.estado_id))?.name === "En Proyecto" || statuses.find(s => s.id === Number(formData.estado_id))?.name === "Borrador";
    
    if (!formData.asunto && !isDraft) return "El asunto es obligatorio para registrar o despachar.";
    if (!formData.destinatario_id && !isDraft) return "Debe seleccionar un destinatario para registrar o despachar.";
    if (!formData.entidad_sujeta_control_id && !isDraft) return "Debe seleccionar una entidad sujeta a control para registrar o despachar.";
    if (!formData.tipo_asunto_id && !isDraft) return "Debe seleccionar un tipo de asunto para registrar o despachar.";
    if (!formData.responsable_unidad_id && !isDraft) return "Debe seleccionar una unidad responsable para registrar o despachar.";
    
    // Check if principal file exists
    const hasPrincipalFile = formData.archivo || selectedDocument?.archivos_anexos?.some(f => f.es_principal && f.activo);
    if (!hasPrincipalFile && !isDraft) return "Debe adjuntar un archivo principal para registrar o despachar.";
    
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    const validationError = validateForm();
    if (validationError) { setErrorMessage(validationError); return; }
    setIsSaving(true);
    try {
      const payload = {
        ...formData,
        tipo_documento_id: formData.tipo_documento_id ? Number(formData.tipo_documento_id) : null,
        destinatario_id: formData.destinatario_id ? Number(formData.destinatario_id) : null,
        entidad_sujeta_control_id: formData.entidad_sujeta_control_id ? Number(formData.entidad_sujeta_control_id) : null,
        tipo_asunto_id: formData.tipo_asunto_id ? Number(formData.tipo_asunto_id) : null,
        responsable_unidad_id: formData.responsable_unidad_id ? Number(formData.responsable_unidad_id) : null,
        estado_id: formData.estado_id ? Number(formData.estado_id) : null,
        prioridad_id: formData.prioridad_id ? Number(formData.prioridad_id) : null,
      };
      // Only send file if a new one was selected
      if (!formData.archivo) {
        delete payload.archivo;
      }
      
      const updatedDocument = await updateDocument(selectedDocument.id, payload);
      setSuccessMessage(`Documento actualizado correctamente.`);
      
      if (onDocumentUpdated) onDocumentUpdated(updatedDocument);
    } catch (error) {
      const detail = error.response?.data?.detail;
      setErrorMessage(detail || "No se pudo actualizar el documento. Verifica los datos.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden animate-[slide-up_0.35s_ease-out_both]">
      {/* Panel header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-6 py-4 border-b border-slate-100"
        style={{ background: 'linear-gradient(135deg, #f8fafc, #fff)' }}>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl" style={{ background: 'rgba(107,29,42,0.08)', color: '#6B1D2A' }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-800">Editar Documento</h2>
            <p className="text-xs text-slate-400 mt-0.5">Completa los datos y actualiza el estado para continuar el flujo.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:border-slate-300 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Cerrar
        </button>
      </div>

      {/* Alerts */}
      <div className="px-6">
        {errorMessage && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 animate-[fade-in_0.2s_ease-out]">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}
        {successMessage && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 animate-[fade-in_0.2s_ease-out]">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}
      </div>

      {/* Form */}
      <form className="px-6 pb-6 pt-5 space-y-5" onSubmit={handleSubmit}>
        {/* Row 1: fecha, tipo, expediente */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <FieldLabel required>Fecha de emisión</FieldLabel>
            <input type="date" name="fecha_emision" value={formData.fecha_emision}
              onChange={handleInputChange} className={inputClass}
              onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div>
            <FieldLabel required>Tipo de documento</FieldLabel>
            <select name="tipo_documento_id" value={formData.tipo_documento_id}
              onChange={handleInputChange} className={selectClass} style={selectStyle}
              onFocus={focusStyle} onBlur={blurStyle}>
              <option value="">Seleccione</option>
              {documentTypes.map((item) => (
                <option key={item.id} value={item.id}>{item.name} ({item.prefix})</option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel>Número de expediente</FieldLabel>
            <div className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed flex items-center justify-between" title="El número de expediente será generado automáticamente por el sistema para evitar duplicidad.">
              <span>Automático al guardar</span>
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="mt-1.5 text-[10px] text-slate-400 leading-tight">Generado automáticamente para evitar duplicidad.</p>
          </div>
        </div>

        {/* Row 2: referencia, archivo */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel>Referencia de origen</FieldLabel>
            <input type="text" name="referencia_origen" value={formData.referencia_origen}
              onChange={handleInputChange} placeholder="REF-001-2026" className={inputClass}
              onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div>
            <FieldLabel>Archivo principal (Reemplazar existente)</FieldLabel>
            <label className="flex flex-col items-center justify-center w-full h-[44px] rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400 text-xs cursor-pointer transition-all duration-200 hover:border-vino hover:bg-red-50/40 relative overflow-hidden"
              style={{ minHeight: '44px' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#6B1D2A'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = ''; }}>
              {formData.archivo ? (
                <span className="flex items-center gap-2 text-slate-700 font-medium px-4 truncate">
                  <svg className="w-4 h-4 shrink-0" style={{ color: '#6B1D2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  <span className="truncate">{formData.archivo.name}</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
                  </svg>
                  Seleccionar archivo
                </span>
              )}
              <input type="file" name="archivo" accept="application/pdf,.pdf" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
            </label>
          </div>
        </div>

        {/* Asunto */}
        <div>
          <FieldLabel>Asunto</FieldLabel>
          <textarea name="asunto" value={formData.asunto} onChange={handleInputChange}
            placeholder="Ingrese el asunto del documento" rows="3"
            className={`${inputClass} resize-none`}
            onFocus={focusStyle} onBlur={blurStyle} />
        </div>

        {/* Row 3: destinatario, entidad, tipo_asunto */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { name: 'destinatario_id', label: 'Destinatario', items: recipients },
            { name: 'entidad_sujeta_control_id', label: 'Entidad sujeta a control', items: controlledEntities },
            { name: 'tipo_asunto_id', label: 'Tipo de asunto', items: subjectTypes, renderOption: (item) => `${item.code} - ${item.name}` },
          ].map(({ name, label, items, renderOption }) => (
            <div key={name}>
              <FieldLabel>{label}</FieldLabel>
              <select name={name} value={formData[name]} onChange={handleInputChange}
                className={selectClass} style={selectStyle} onFocus={focusStyle} onBlur={blurStyle}>
                <option value="">Seleccione</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>{renderOption ? renderOption(item) : item.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Row 4: unidad, estado, prioridad */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { name: 'responsable_unidad_id', label: 'Unidad responsable', items: organizationalUnits, renderOption: (item) => `${item.name} (${item.acronym})` },
            { name: 'estado_id', label: 'Estado', items: statuses },
            { name: 'prioridad_id', label: 'Prioridad', items: priorities },
          ].map(({ name, label, items, renderOption }) => (
            <div key={name}>
              <FieldLabel>{label}</FieldLabel>
              <select name={name} value={formData[name]} onChange={handleInputChange}
                className={selectClass} style={selectStyle} onFocus={focusStyle} onBlur={blurStyle}>
                <option value="">Seleccione</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>{renderOption ? renderOption(item) : item.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Responsible info */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
          <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
          <div>
            <p className="text-xs text-slate-500">Responsable del expediente</p>
            <p className="text-sm font-semibold text-slate-800">{currentUser?.full_name || "Usuario autenticado"}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50">
            Cancelar
          </button>
          <button type="submit" disabled={isSaving}
            className="flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ background: isSaving ? '#8B3A4A' : 'linear-gradient(135deg, #6B1D2A, #4A0E1A)' }}>
            {isSaving ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Guardando...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Guardar cambios
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditDocumentPanel;