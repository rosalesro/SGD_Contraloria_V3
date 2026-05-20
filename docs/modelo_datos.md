## 1. Introducción

Este documento describe el modelo de datos preliminar del Sistema de Gestión Documental.

El modelo está diseñado para soportar autenticación, emisión de documentos, almacenamiento seguro de archivos, anexos, seguimiento, firma lógica, búsqueda y filtros.

El modelo definitivo podrá ajustarse durante la implementación, pero esta versión inicial servirá como base para diseñar las entidades del dominio y las tablas de PostgreSQL.

---

## 2. Principios del modelo de datos

El modelo debe respetar los siguientes principios:

- Separar documento administrativo y archivo físico.
- No usar el nombre original como nombre de almacenamiento.
- Registrar UUID para cada archivo.
- Registrar Hash SHA-256.
- Mantener trazabilidad de usuarios, fechas, estados y movimientos.
- Usar catálogos para datos configurables.
- Permitir búsqueda y filtrado de documentos.
- Preparar el sistema para módulos futuros.

---

## 3. Entidades principales

### 3.1 Usuario

Representa a los usuarios que acceden al sistema.

Campos preliminares:

- id.
- username.
- password_hash.
- nombres.
- apellidos.
- email.
- rol_id.
- activo.
- fecha_creacion.
- fecha_actualizacion.

---

### 3.2 Rol

Representa los perfiles o permisos generales del sistema.

Campos preliminares:

- id.
- nombre.
- descripcion.
- activo.

Roles preliminares:

- Administrador.
- Usuario Emisor.
- Usuario Firmante.
- Usuario Consulta.

---

### 3.3 Documento

Representa el documento administrativo gestionado por el sistema.

Campos preliminares:

- id.
- codigo_correlativo.
- nro_emision.
- nro_documento.
- nro_expediente.
- referencia_origen.
- fecha_emision.
- tipo_documento_id.
- asunto.
- destinatario_id.
- usuario_emisor_id.
- entidad_sujeta_control_id.
- tipo_asunto_id.
- responsable_unidad_organica_id.
- responsable_expediente_id.
- estado_id.
- prioridad_id.
- archivo_principal_id.
- fecha_creacion.
- fecha_actualizacion.

---

### 3.4 ArchivoDocumento

Representa el archivo físico asociado a un documento.

Campos preliminares:

- id.
- uuid_archivo.
- nombre_original.
- nombre_generado.
- extension.
- ruta_almacenamiento.
- hash_sha256.
- tamano_bytes.
- usuario_carga_id.
- fecha_carga.

---

### 3.5 AnexoDocumento

Representa archivos anexos asociados a un documento administrativo.

Campos preliminares:

- id.
- documento_id.
- archivo_id.
- descripcion.
- usuario_carga_id.
- fecha_carga.
- activo.

---

### 3.6 MovimientoDocumento

Representa el historial de movimientos o seguimiento del documento.

Campos preliminares:

- id.
- documento_id.
- usuario_id.
- accion.
- estado_anterior_id.
- estado_nuevo_id.
- observacion.
- fecha_movimiento.

---

### 3.7 FirmaDocumento

Representa la firma lógica de un documento.

Campos preliminares:

- id.
- documento_id.
- usuario_firmante_id.
- fecha_firma.
- estado_firma.
- observacion.
- activo.

---

## 4. Catálogos

Los catálogos permiten evitar valores quemados directamente en el código.

### 4.1 TipoDocumento

Campos preliminares:

- id.
- nombre.
- prefijo.
- descripcion.
- activo.

Ejemplos:

- Informe / INF.
- Oficio / OFI.
- Memorando / MEM.
- Carta / CAR.
- Resolución / RES.

---

### 4.2 TipoAsunto

Campos preliminares:

- id.
- codigo.
- nombre.
- descripcion.
- activo.

---

### 4.3 EstadoDocumento

Campos preliminares:

- id.
- nombre.
- descripcion.
- activo.

Estados preliminares:

- Borrador.
- Registrado.
- Emitido.
- En revisión.
- Observado.
- Corregido.
- Firmado.
- Derivado.
- Archivado.

---

### 4.4 Prioridad

Campos preliminares:

- id.
- nombre.
- descripcion.
- activo.

Prioridades preliminares:

- Baja.
- Normal.
- Alta.
- Urgente.

---

### 4.5 EntidadSujetaControl

Campos preliminares:

- id.
- nombre.
- codigo.
- descripcion.
- activo.

---

### 4.6 Destinatario

Campos preliminares:

- id.
- nombre.
- tipo.
- email.
- activo.

---

### 4.7 UnidadOrganica

Campos preliminares:

- id.
- nombre.
- sigla.
- descripcion.
- activo.

---

## 5. Relaciones principales

### Usuario y Rol

Un usuario pertenece a un rol.

Relación:

Rol 1 ---- N Usuario

---

### Documento y TipoDocumento

Un documento pertenece a un tipo de documento.

Relación:

TipoDocumento 1 ---- N Documento

---

### Documento y EstadoDocumento

Un documento tiene un estado actual.

Relación:

EstadoDocumento 1 ---- N Documento

---

### Documento y Prioridad

Un documento tiene una prioridad.

Relación:

Prioridad 1 ---- N Documento

---

### Documento y ArchivoDocumento

Un documento puede tener un archivo principal asociado.

Relación:

ArchivoDocumento 1 ---- 1 Documento

---

### Documento y AnexoDocumento

Un documento puede tener varios anexos.

Relación:

Documento 1 ---- N AnexoDocumento

---

### AnexoDocumento y ArchivoDocumento

Cada anexo referencia un archivo físico.

Relación:

ArchivoDocumento 1 ---- 1 AnexoDocumento

---

### Documento y MovimientoDocumento

Un documento puede tener muchos movimientos.

Relación:

Documento 1 ---- N MovimientoDocumento

---

### Documento y FirmaDocumento

Un documento puede tener una o varias firmas lógicas, según las reglas institucionales que se definan.

Relación inicial:

Documento 1 ---- N FirmaDocumento

---

## 6. Reglas de unicidad

### Código correlativo

El campo codigo_correlativo debe ser único.

Ejemplo:

INF-001-2026

---

### UUID de archivo

El campo uuid_archivo debe ser único.

Ejemplo:

550e8400-e29b-41d4-a716-446655440000

---

### Nombre generado

El campo nombre_generado debe ser único.

Ejemplo:

550e8400-e29b-41d4-a716-446655440000.pdf

---

### Hash SHA-256

El hash puede usarse para detectar archivos repetidos o alterados.

La decisión de permitir o bloquear archivos repetidos deberá definirse como regla de negocio posterior.

---

## 7. Tabla Documento

Propuesta inicial:

| Campo | Tipo sugerido | Descripción |
|---|---|---|
| id | UUID o BIGSERIAL | Identificador interno |
| codigo_correlativo | VARCHAR | Código institucional |
| nro_emision | VARCHAR | Número de emisión |
| nro_documento | VARCHAR | Número de documento |
| nro_expediente | VARCHAR | Número de expediente |
| referencia_origen | VARCHAR | Referencia de origen |
| fecha_emision | DATE | Fecha de emisión |
| tipo_documento_id | FK | Tipo de documento |
| asunto | TEXT | Asunto del documento |
| destinatario_id | FK | Destinatario |
| usuario_emisor_id | FK | Usuario que emite |
| entidad_sujeta_control_id | FK | Entidad sujeta a control |
| tipo_asunto_id | FK | Tipo de asunto |
| responsable_unidad_organica_id | FK | Responsable de unidad |
| responsable_expediente_id | FK | Responsable de expediente |
| estado_id | FK | Estado actual |
| prioridad_id | FK | Prioridad |
| archivo_principal_id | FK | Archivo principal |
| fecha_creacion | TIMESTAMP | Fecha de creación |
| fecha_actualizacion | TIMESTAMP | Fecha de actualización |

---

## 8. Tabla ArchivoDocumento

Propuesta inicial:

| Campo | Tipo sugerido | Descripción |
|---|---|---|
| id | UUID o BIGSERIAL | Identificador interno |
| uuid_archivo | UUID | UUID generado |
| nombre_original | VARCHAR | Nombre original del archivo |
| nombre_generado | VARCHAR | Nombre físico generado |
| extension | VARCHAR | Extensión del archivo |
| ruta_almacenamiento | VARCHAR | Ruta física |
| hash_sha256 | VARCHAR | Hash de integridad |
| tamano_bytes | BIGINT | Tamaño del archivo |
| usuario_carga_id | FK | Usuario que cargó el archivo |
| fecha_carga | TIMESTAMP | Fecha de carga |

---

## 9. Tabla MovimientoDocumento

Propuesta inicial:

| Campo | Tipo sugerido | Descripción |
|---|---|---|
| id | UUID o BIGSERIAL | Identificador interno |
| documento_id | FK | Documento asociado |
| usuario_id | FK | Usuario que realiza la acción |
| accion | VARCHAR | Acción realizada |
| estado_anterior_id | FK | Estado anterior |
| estado_nuevo_id | FK | Estado nuevo |
| observacion | TEXT | Observación |
| fecha_movimiento | TIMESTAMP | Fecha y hora del movimiento |

---

## 10. Tabla FirmaDocumento

Propuesta inicial:

| Campo | Tipo sugerido | Descripción |
|---|---|---|
| id | UUID o BIGSERIAL | Identificador interno |
| documento_id | FK | Documento firmado |
| usuario_firmante_id | FK | Usuario firmante |
| fecha_firma | TIMESTAMP | Fecha de firma |
| estado_firma | VARCHAR | Estado de la firma |
| observacion | TEXT | Observación |
| activo | BOOLEAN | Indica si la firma está activa |

---

## 11. Índices recomendados

Para mejorar la búsqueda, se recomienda considerar índices sobre:

- codigo_correlativo.
- nro_emision.
- nro_documento.
- nro_expediente.
- fecha_emision.
- tipo_documento_id.
- estado_id.
- prioridad_id.
- usuario_emisor_id.
- entidad_sujeta_control_id.
- tipo_asunto_id.
- hash_sha256.

---

## 12. Decisiones pendientes

Antes de implementar la base de datos definitiva, se deben confirmar:

1. Lista real de tipos de documento.
2. Lista real de estados.
3. Lista real de prioridades.
4. Reglas exactas de correlativo.
5. Si se permitirá registrar archivos con hash repetido.
6. Si un documento puede tener una o varias firmas.
7. Si los responsables serán usuarios internos o entidades separadas.
8. Si destinatario será una unidad orgánica, una persona o ambas.
9. Si el ID interno será UUID o BIGSERIAL.

---

## 13. Recomendación inicial

Para el desarrollo inicial, se recomienda usar UUID en entidades principales relacionadas con documentos y archivos, debido a que el sistema se centra en trazabilidad documental.

Sin embargo, también se puede usar BIGSERIAL para catálogos simples como tipos, estados y prioridades.

Decisión sugerida:

- UUID para documentos, archivos, anexos, movimientos y firmas.
- BIGSERIAL para catálogos.
- UUID para usuarios si se desea mayor consistencia de seguridad.

---

## 14. Conclusión

El modelo de datos inicial permite cubrir las necesidades del primer módulo del Sistema de Gestión Documental: Emisión de Documentos.

La separación entre Documento y ArchivoDocumento es fundamental para garantizar que el sistema no confunda el documento institucional con el archivo físico almacenado.
"@ | Set-Content -Encoding UTF8 "docs/modelo_datos.md"