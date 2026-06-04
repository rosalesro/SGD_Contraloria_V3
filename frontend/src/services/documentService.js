import api from "./api";

export async function getDocuments(filters = {}) {
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(
      ([, value]) => value !== "" && value !== null && value !== undefined
    )
  );

  const response = await api.get("/documents", {
    params: cleanFilters,
  });

  return response.data;
}

export async function createDocument(documentData) {
  const formData = new FormData();

  formData.append("fecha_emision", documentData.fecha_emision);
  formData.append("tipo_documento_id", documentData.tipo_documento_id);
  if (documentData.destinatario_id) formData.append("destinatario_id", documentData.destinatario_id);
  if (documentData.entidad_sujeta_control_id) formData.append("entidad_sujeta_control_id", documentData.entidad_sujeta_control_id);
  if (documentData.tipo_asunto_id) formData.append("tipo_asunto_id", documentData.tipo_asunto_id);
  if (documentData.responsable_unidad_id) formData.append("responsable_unidad_id", documentData.responsable_unidad_id);
  
  if (documentData.archivo) {
    formData.append("archivo", documentData.archivo);
  }

  if (documentData.referencia_origen) {
    formData.append("referencia_origen", documentData.referencia_origen);
  }

  if (documentData.asunto) {
    formData.append("asunto", documentData.asunto);
  }

  const response = await api.post("/documents", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function updateDocument(documentId, documentData) {
  const formData = new FormData();

  if (documentData.asunto) formData.append("asunto", documentData.asunto);
  if (documentData.destinatario_id) formData.append("destinatario_id", documentData.destinatario_id);
  if (documentData.entidad_sujeta_control_id) formData.append("entidad_sujeta_control_id", documentData.entidad_sujeta_control_id);
  if (documentData.tipo_asunto_id) formData.append("tipo_asunto_id", documentData.tipo_asunto_id);
  if (documentData.responsable_unidad_id) formData.append("responsable_unidad_id", documentData.responsable_unidad_id);
  if (documentData.estado_id) formData.append("estado_id", documentData.estado_id);
  if (documentData.prioridad_id) formData.append("prioridad_id", documentData.prioridad_id);
  if (documentData.referencia_origen) formData.append("referencia_origen", documentData.referencia_origen);
  if (documentData.archivo) formData.append("archivo", documentData.archivo);

  const response = await api.patch(`/documents/${documentId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function getDocumentMainFile(documentId) {
  const response = await api.get(`/documents/${documentId}/main-file`, {
    responseType: "blob",
  });

  return response.data;
}

export async function getDocumentAnnexes(documentId) {
  const response = await api.get(`/documents/${documentId}/annexes`);
  return response.data;
}

export async function getDocumentAnnexFile(documentId, fileId) {
  const response = await api.get(
    `/documents/${documentId}/annexes/${fileId}`,
    {
      responseType: "blob",
    }
  );

  return response.data;
}

export async function getDocumentMovements(documentId) {
  const response = await api.get(`/documents/${documentId}/movements`);
  return response.data;
}

export async function createDocumentMovement(documentId, movementData) {
  const response = await api.post(
    `/documents/${documentId}/movements`,
    movementData
  );

  return response.data;
}

export async function getDocumentSignatures(documentId) {
  const response = await api.get(`/documents/${documentId}/signatures`);
  return response.data;
}

export async function createDocumentSignature(documentId, signatureData) {
  const response = await api.post(
    `/documents/${documentId}/signatures`,
    signatureData
  );

  return response.data;
}