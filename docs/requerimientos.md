# Requerimientos del Sistema de Gestión Documental

## 1. Introducción

Este documento describe los requerimientos funcionales y no funcionales iniciales del Sistema de Gestión Documental. El sistema está orientado a la gestión de documentos administrativos dentro de una Contraloría, permitiendo autenticar usuarios, acceder a una página principal y gestionar documentos mediante el módulo Documentos.

El desarrollo inicial se enfocará principalmente en la opción Emisión de Documentos, la cual permitirá registrar, consultar, editar, visualizar, hacer seguimiento y firmar documentos administrativos.

---

## 2. Alcance funcional inicial

El alcance funcional inicial comprende los siguientes módulos:

1. Autenticación de usuario.
2. Página principal del sistema.
3. Módulo Documentos.
4. Emisión de Documentos.
5. Búsqueda y filtrado de documentos.
6. Visualización de detalle de documentos.
7. Visualización de anexos.
8. Seguimiento de documentos.
9. Firma lógica de documentos.

---

## 3. Requerimientos funcionales

### RF-01: Autenticación de usuario

El sistema debe permitir que el usuario ingrese mediante una pantalla de autenticación.

La pantalla debe solicitar:

- Usuario.
- Contraseña.

El sistema debe validar las credenciales ingresadas. Si el usuario o la contraseña son incorrectos, el sistema debe mostrar un mensaje de no acceso.

---

### RF-02: Acceso a la página principal

Después de una autenticación correcta, el sistema debe mostrar la Página Principal del Sistema de Gestión Documental.

La Página Principal debe mostrar las opciones de menú habilitadas según el usuario autenticado.

---

### RF-03: Menú Documentos

El sistema debe mostrar dentro del menú principal la opción Documentos.

La opción Documentos debe contemplar las siguientes opciones generales:

- Emisión de Documentos.
- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.

Para la primera versión del sistema, el desarrollo se enfocará principalmente en Emisión de Documentos.

---

### RF-04: Acceso al módulo Emisión de Documentos

Al seleccionar la opción Emisión de Documentos, el sistema debe mostrar la pantalla correspondiente al módulo.

La pantalla debe mostrar el encabezado:

EMISIÓN DE DOCUMENTOS ADMINISTRATIVOS – ACCESO TOTAL

El encabezado debe tener fondo color vino tinto y letras blancas.

---

### RF-05: Menú del módulo Emisión de Documentos

La pantalla de Emisión de Documentos debe contener un menú con las siguientes opciones:

- Nuevo.
- Editar.
- Ver Documento.
- Ver Anexos.
- Seguimiento.
- Firma Documento.
- Salir.

---

### RF-06: Registrar nuevo documento

La opción Nuevo debe permitir registrar un nuevo documento administrativo.

El registro debe contemplar información documental, metadatos y archivo asociado.

El archivo físico no debe almacenarse usando su nombre original. El sistema debe generar un UUID para guardar el archivo y debe calcular su Hash SHA-256.

---

### RF-07: Editar documento

La opción Editar debe permitir modificar información de un documento administrativo previamente registrado.

La edición debe estar controlada por permisos, estado del documento y reglas de negocio.

---

### RF-08: Ver documento

La opción Ver Documento debe permitir visualizar el documento administrativo registrado.

---

### RF-09: Ver anexos

La opción Ver Anexos debe permitir visualizar los archivos anexados al documento administrativo.

---

### RF-10: Seguimiento de documento

La opción Seguimiento debe permitir visualizar los movimientos realizados sobre el documento administrativo.

El sistema debe permitir conocer el historial del documento, su estado y las acciones realizadas.

---

### RF-11: Firma de documento

La opción Firma Documento debe permitir registrar la firma lógica de un documento.

En la primera versión, la firma será lógica dentro del sistema. Esto significa que se registrará el usuario firmante, fecha de firma, estado de firma y observación si corresponde.

---

### RF-12: Salir del módulo

La opción Salir debe permitir regresar desde la pantalla de Emisión de Documentos hacia la Página Principal.

---

### RF-13: Configuración de búsqueda

El módulo debe permitir buscar documentos mediante los siguientes criterios:

- Nro. Emisión.
- Nro. Documento.
- Expediente.
- Asunto.
- Entidad Sujeta a Control.
- Tipo de Asunto.
- Incluir filtro.

---

### RF-14: Configuración de filtro

El módulo debe permitir aplicar filtros mediante los siguientes criterios:

- Fecha de emisión.
- Estado.
- Prioridad.
- Tipo de documento.
- Referencia origen.
- Destinatario.
- Elaborado por.

---

### RF-15: Detalle de resultados

Los resultados de búsqueda deben mostrarse en una tabla de detalle con las siguientes columnas:

- N°.
- Nro. Expediente.
- Ref. Origen.
- Fecha.
- Tipo Doc.
- Asunto.
- Destinatario.
- Emitido por.
- Entidad Sujeta Control.
- Tipo Asunto.
- Resp. Esp. UUOO.
- Resp. Exp.
- Estado.

---

## 4. Requerimientos no funcionales

### RNF-01: Seguridad

El sistema debe utilizar autenticación basada en JWT para proteger las rutas internas.

---

### RNF-02: Integridad documental

Cada archivo cargado debe tener un Hash SHA-256 calculado al momento del registro.

---

### RNF-03: Unicidad de archivos

El sistema no debe guardar archivos físicos usando el nombre original. Cada archivo debe almacenarse con un UUID generado por el sistema.

---

### RNF-04: Trazabilidad

El sistema debe registrar la relación entre el documento, archivo físico, usuario emisor, hash, correlativo institucional, fechas, movimientos y estado.

---

### RNF-05: Mantenibilidad

El sistema debe desarrollarse respetando la Arquitectura de Cebolla y el Patrón Repositorio.

---

### RNF-06: Escalabilidad

El sistema debe permitir agregar posteriormente otros módulos, como Recepción de Documentos, Seguimiento de Documentos Elaborados y Emisión de Documentos Masivos.

---

## 5. Alcance fuera de la primera versión

Para la primera versión no se implementarán completamente los siguientes módulos:

- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.
- Firma digital con certificado.
- Integración con sistemas externos.

Estos elementos podrán considerarse en fases posteriores del proyecto.
