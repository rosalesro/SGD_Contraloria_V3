import api from "./api";

export async function getDocumentStatuses() {
  const response = await api.get("/catalogs/document-statuses");
  return response.data;
}

export async function getPriorities() {
  const response = await api.get("/catalogs/priorities");
  return response.data;
}

export async function getDocumentTypes() {
  const response = await api.get("/catalogs/document-types");
  return response.data;
}

export async function getRecipients() {
  const response = await api.get("/catalogs/recipients");
  return response.data;
}

export async function getControlledEntities() {
  const response = await api.get("/catalogs/controlled-entities");
  return response.data;
}

export async function getSubjectTypes() {
  const response = await api.get("/catalogs/subject-types");
  return response.data;
}

export async function getOrganizationalUnits() {
  const response = await api.get("/catalogs/organizational-units");
  return response.data;
}