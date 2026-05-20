# Flujo Documental del Sistema de Gestión Documental

## 1. Introducción

Este documento describe el flujo inicial que seguirá un documento administrativo dentro del Sistema de Gestión Documental.

El flujo se basa en el módulo Emisión de Documentos, que será el primer módulo desarrollado dentro del sistema.

---

## 2. Flujo general de acceso al sistema

El flujo general de acceso será el siguiente:

1. El usuario ingresa a la pantalla de autenticación.
2. El usuario introduce usuario y contraseña.
3. El sistema valida las credenciales.
4. Si las credenciales son incorrectas, se muestra mensaje de no acceso.
5. Si las credenciales son correctas, el sistema muestra la Página Principal.
6. Desde la Página Principal, el usuario accede al menú Documentos.
7. Desde Documentos, el usuario accede a Emisión de Documentos.

Representación:

Autenticación → Página Principal → Documentos → Emisión de Documentos

---

## 3. Flujo del módulo Emisión de Documentos

Dentro de Emisión de Documentos, el usuario podrá realizar las siguientes acciones:

1. Buscar documentos.
2. Filtrar documentos.
3. Registrar nuevo documento.
4. Editar documento.
5. Ver documento.
6. Ver anexos.
7. Ver seguimiento.
8. Firmar documento.
9. Salir hacia la Página Principal.

---

## 4. Flujo para registrar un nuevo documento

El flujo inicial para registrar un documento será:

1. El usuario ingresa al módulo Emisión de Documentos.
2. El usuario selecciona la opción Nuevo.
3. El sistema muestra el formulario de registro.
4. El usuario ingresa los metadatos del documento.
5. El usuario adjunta el archivo principal.
6. El sistema genera un UUID para el archivo.
7. El sistema calcula el Hash SHA-256.
8. El sistema genera el código correlativo institucional.
9. El sistema guarda el archivo físico usando el UUID.
10. El sistema registra los metadatos en la base de datos.
11. El sistema registra el estado inicial del documento.
12. El sistema muestra confirmación del registro.

---

## 5. Flujo de almacenamiento seguro de archivo

Cuando se carga un archivo, el sistema debe seguir este flujo:

1. Recibir archivo.
2. Leer nombre original.
3. Validar extensión y tamaño.
4. Generar UUID.
5. Construir nombre físico generado.
6. Calcular Hash SHA-256.
7. Guardar archivo en ruta controlada.
8. Registrar metadatos en PostgreSQL.
9. Asociar archivo al documento administrativo.

Ejemplo:

Nombre original:

informe_auditoria.pdf

Nombre generado:

550e8400-e29b-41d4-a716-446655440000.pdf

Código correlativo:

INF-001-2026

---

## 6. Flujo de búsqueda y filtro

El usuario podrá buscar documentos usando criterios específicos y filtros.

### Criterios de búsqueda

- Nro. Emisión.
- Nro. Documento.
- Expediente.
- Asunto.
- Entidad Sujeta a Control.
- Tipo de Asunto.

### Filtros

- Fecha de emisión.
- Estado.
- Prioridad.
- Tipo de documento.
- Referencia origen.
- Destinatario.
- Elaborado por.

El flujo será:

1. El usuario ingresa criterios de búsqueda.
2. El usuario selecciona filtros, si corresponde.
3. El usuario activa o desactiva la opción Incluir filtro.
4. El usuario presiona Buscar.
5. El sistema consulta los documentos que cumplen los criterios.
6. El sistema muestra los resultados en el bloque Detalle.

---

## 7. Flujo de visualización de documento

1. El usuario selecciona un documento desde el bloque Detalle.
2. El usuario hace clic en Ver Documento.
3. El sistema obtiene la información documental.
4. El sistema muestra el documento registrado.
5. El usuario puede revisar la información y volver al listado.

---

## 8. Flujo de visualización de anexos

1. El usuario selecciona un documento.
2. El usuario hace clic en Ver Anexos.
3. El sistema obtiene los anexos asociados.
4. El sistema muestra la lista de anexos.
5. El usuario puede visualizar el anexo seleccionado.

---

## 9. Flujo de seguimiento

1. El usuario selecciona un documento.
2. El usuario hace clic en Seguimiento.
3. El sistema consulta los movimientos asociados al documento.
4. El sistema muestra el historial de movimientos.
5. El usuario puede revisar fechas, usuarios, acciones y estados.

---

## 10. Flujo de firma lógica

1. El usuario selecciona un documento.
2. El usuario hace clic en Firma Documento.
3. El sistema valida que el usuario tenga permiso para firmar.
4. El sistema registra la firma lógica.
5. El sistema guarda usuario firmante, fecha, estado y observación.
6. El sistema actualiza el estado del documento si corresponde.
7. El sistema registra el movimiento en el seguimiento.

---

## 11. Estados preliminares del documento

Para la primera versión, se proponen los siguientes estados:

- Borrador.
- Registrado.
- Emitido.
- En revisión.
- Observado.
- Firmado.
- Derivado.
- Archivado.

Estos estados podrán ajustarse cuando se defina el flujo institucional definitivo.

---

## 12. Flujo documental propuesto

Flujo principal:

Borrador → Registrado → Emitido → En revisión → Firmado → Derivado → Archivado

Flujo alternativo con observación:

Borrador → Registrado → Emitido → Observado → Corregido → En revisión → Firmado

---

## 13. Retorno a la Página Principal

Cuando el usuario seleccione la opción Salir dentro del módulo Emisión de Documentos, el sistema debe regresar a la Página Principal.
