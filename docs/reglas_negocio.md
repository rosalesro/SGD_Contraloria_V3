# Reglas de Negocio del Sistema de Gestión Documental

## 1. Introducción

Este documento contiene las reglas de negocio iniciales que deben respetarse durante el desarrollo del Sistema de Gestión Documental.

Las reglas aquí descritas son obligatorias para mantener la unicidad, trazabilidad e integridad de los documentos administrativos gestionados por el sistema.

---

## 2. Reglas generales del sistema

### RN-01: Acceso mediante autenticación

Todo usuario debe autenticarse antes de ingresar al sistema.

El sistema debe validar usuario y contraseña. Si las credenciales son incorrectas, se debe denegar el acceso.

---

### RN-02: Menú según permisos

Las opciones del menú deben mostrarse según los permisos o rol del usuario autenticado.

No todos los usuarios necesariamente tendrán acceso a las mismas funciones.

---

### RN-03: Acceso inicial al módulo Documentos

El sistema debe permitir acceder al módulo Documentos desde la Página Principal.

El módulo Documentos contempla varias opciones, pero el desarrollo inicial se enfocará en Emisión de Documentos.

---

## 3. Reglas para Emisión de Documentos

### RN-04: Registro de documento administrativo

Todo documento administrativo registrado debe tener información mínima que permita identificarlo, buscarlo y hacerle seguimiento.

---

### RN-05: Código correlativo institucional

Cada documento debe contar con un código correlativo institucional.

Este código es independiente del nombre físico del archivo.

Ejemplo:

INF-001-2026

Donde:

- INF representa el tipo de documento.
- 001 representa el número correlativo.
- 2026 representa el año de emisión.

---

### RN-06: Separación entre documento y archivo físico

El sistema debe diferenciar entre documento administrativo y archivo físico.

El documento administrativo representa la unidad documental institucional.

El archivo físico representa el archivo almacenado en el servidor.

---

## 4. Reglas para archivos

### RN-07: No usar el nombre original para almacenamiento

El sistema no debe guardar archivos usando el nombre original entregado por el usuario.

Incorrecto:

uploads/informe_final.pdf

Correcto:

uploads/550e8400-e29b-41d4-a716-446655440000.pdf

---

### RN-08: Generación de UUID

Cada archivo cargado debe recibir un UUID generado por el sistema.

El UUID permite evitar colisiones, duplicidad de nombres y sobrescritura accidental.

---

### RN-09: Conservación del nombre original

Aunque el archivo físico se almacene usando UUID, el sistema debe guardar el nombre original en la base de datos.

Esto permite mantener trazabilidad entre el archivo subido por el usuario y el archivo almacenado por el sistema.

---

### RN-10: Cálculo de Hash SHA-256

Todo archivo registrado debe tener un Hash SHA-256 calculado al momento de su carga.

El hash permitirá validar la integridad del archivo y detectar posibles alteraciones.

---

### RN-11: Registro de metadatos del archivo

El sistema debe registrar, como mínimo:

- Nombre original.
- Nombre generado.
- UUID.
- Extensión.
- Ruta de almacenamiento.
- Hash SHA-256.
- Tamaño.
- Fecha de carga.
- Usuario que cargó el archivo.

---

## 5. Reglas para anexos

### RN-12: Anexos asociados a documentos

Un documento administrativo puede tener uno o varios anexos.

Cada anexo debe cumplir las mismas reglas de almacenamiento seguro:

- UUID.
- Hash SHA-256.
- Nombre original registrado.
- Ruta controlada.
- Metadatos registrados.

---

## 6. Reglas para búsqueda

### RN-13: Criterios de búsqueda

El sistema debe permitir buscar documentos usando criterios específicos como:

- Nro. Emisión.
- Nro. Documento.
- Expediente.
- Asunto.
- Entidad Sujeta a Control.
- Tipo de Asunto.

---

### RN-14: Uso de filtros

Los filtros permiten reducir los resultados de búsqueda.

Los filtros iniciales son:

- Fecha de emisión.
- Estado.
- Prioridad.
- Tipo de documento.
- Referencia origen.
- Destinatario.
- Elaborado por.

---

### RN-15: Diferencia entre búsqueda y filtro

Los criterios de búsqueda permiten ubicar documentos por datos específicos.

Los filtros permiten limitar resultados por condiciones generales.

Ambos pueden trabajar juntos.

---

## 7. Reglas para seguimiento

### RN-16: Registro de movimientos

Todo movimiento realizado sobre un documento debe quedar registrado.

El seguimiento debe permitir conocer el historial del documento administrativo.

---

### RN-17: Información mínima del movimiento

Cada movimiento debe registrar, como mínimo:

- Documento asociado.
- Usuario que realiza la acción.
- Fecha y hora.
- Acción realizada.
- Estado resultante.
- Observación, si corresponde.

---

## 8. Reglas para firma

### RN-18: Firma lógica inicial

La primera versión del sistema usará firma lógica.

La firma lógica consiste en registrar dentro del sistema:

- Usuario firmante.
- Fecha de firma.
- Estado de firma.
- Observación, si corresponde.

---

### RN-19: Firma digital fuera del alcance inicial

La firma digital con certificado no forma parte de la primera versión.

Podrá considerarse en una fase posterior.

---

## 9. Reglas para catálogos

### RN-20: Catálogos configurables

Las siguientes opciones deben manejarse como catálogos configurables:

- Tipos de documento.
- Estados del documento.
- Prioridades.
- Tipos de asunto.
- Entidades sujetas a control.
- Usuarios emisores.
- Destinatarios.

No se recomienda quemar estos valores directamente en el código.

---

## 10. Reglas de trazabilidad

### RN-21: Trazabilidad obligatoria

El sistema debe permitir conocer:

- Quién registró el documento.
- Cuándo se registró.
- Qué archivo fue asociado.
- Qué hash tiene el archivo.
- Qué movimientos tuvo el documento.
- Quién lo firmó.
- En qué estado se encuentra.

---

### RN-22: No eliminar historial

El historial de movimientos y seguimiento no debe eliminarse físicamente.

En caso se requiera anulación, debe registrarse como un nuevo evento o cambio de estado.
