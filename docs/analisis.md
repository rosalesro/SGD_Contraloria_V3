# Análisis del Sistema de Gestión Documental

## 1. Introducción

El Sistema de Gestión Documental es una aplicación orientada a la administración de documentos administrativos dentro de una Contraloría. Su propósito es permitir el registro, emisión, búsqueda, seguimiento, visualización y firma lógica de documentos, asegurando trazabilidad, unicidad e integridad documental.

El sistema se desarrollará inicialmente con enfoque en el módulo Documentos, específicamente en la opción Emisión de Documentos. Esta decisión permite construir una primera versión controlada, evitando abarcar demasiadas funcionalidades al inicio.

---

## 2. Problema identificado

En una institución que gestiona documentos administrativos, es necesario mantener control sobre la emisión, ubicación, estado, seguimiento y validez de cada documento.

Si los documentos se gestionan sin un sistema adecuado, pueden aparecer problemas como:

- Duplicidad de documentos.
- Pérdida de trazabilidad.
- Sobrescritura accidental de archivos.
- Dificultad para ubicar documentos emitidos.
- Falta de control sobre anexos.
- Falta de historial de movimientos.
- Dificultad para verificar si un archivo fue alterado.
- Confusión entre el nombre original del archivo y el identificador institucional del documento.

Por ello, el sistema debe garantizar que cada documento registrado sea único, rastreable y verificable.

---

## 3. Objetivo general

Desarrollar un Sistema de Gestión Documental que permita gestionar documentos administrativos de forma segura, organizada y trazable, garantizando la unicidad del archivo físico, la generación de códigos correlativos institucionales y la validación de integridad mediante Hash SHA-256.

---

## 4. Objetivos específicos

- Implementar un mecanismo de autenticación de usuarios.
- Permitir el acceso a una Página Principal con opciones habilitadas según usuario.
- Desarrollar el módulo Documentos, iniciando por Emisión de Documentos.
- Registrar documentos administrativos con metadatos.
- Almacenar archivos físicos usando UUID.
- Conservar el nombre original del archivo para trazabilidad.
- Calcular Hash SHA-256 para validar integridad.
- Generar códigos correlativos institucionales.
- Permitir búsqueda y filtrado de documentos.
- Permitir visualización de documentos y anexos.
- Permitir seguimiento de movimientos documentales.
- Permitir firma lógica de documentos.

---

## 5. Alcance inicial

El alcance inicial del proyecto comprende:

1. Autenticación de usuario.
2. Página Principal.
3. Menú Documentos.
4. Emisión de Documentos.
5. Registro de nuevo documento.
6. Edición de documento.
7. Visualización de documento.
8. Visualización de anexos.
9. Seguimiento de documento.
10. Firma lógica.
11. Búsqueda y filtros.
12. Tabla de detalle.

---

## 6. Alcance posterior

Los siguientes módulos quedan como alcance futuro:

- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.
- Firma digital con certificado.
- Integración con sistemas externos.
- Administración avanzada de usuarios y permisos.
- Auditoría avanzada.

---

## 7. Usuarios preliminares del sistema

De acuerdo con el alcance inicial, se identifican los siguientes perfiles:

### Administrador

Usuario con acceso total al sistema. Puede administrar catálogos, usuarios y configuraciones.

### Usuario Emisor

Usuario encargado de registrar y emitir documentos administrativos.

### Usuario Firmante

Usuario autorizado para firmar documentos de forma lógica dentro del sistema.

### Usuario Consulta

Usuario que puede visualizar documentos, anexos y seguimiento, sin necesariamente modificar la información.

---

## 8. Módulos identificados

### 8.1 Autenticación

Permite validar usuario y contraseña antes de acceder al sistema.

### 8.2 Página Principal

Pantalla inicial posterior al login. Desde aquí se accede a las opciones principales del sistema.

### 8.3 Documentos

Módulo principal de gestión documental.

Opciones contempladas:

- Emisión de Documentos.
- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.

### 8.4 Emisión de Documentos

Módulo priorizado para la primera versión del sistema.

Debe incluir:

- Nuevo.
- Editar.
- Ver Documento.
- Ver Anexos.
- Seguimiento.
- Firma Documento.
- Salir.
- Configuración de búsqueda.
- Configuración de filtro.
- Detalle de resultados.

---

## 9. Información documental preliminar

Un documento administrativo debe registrar, como mínimo:

- Código correlativo institucional.
- Número de emisión.
- Número de documento.
- Número de expediente.
- Referencia origen.
- Fecha de emisión.
- Tipo de documento.
- Asunto.
- Destinatario.
- Usuario emisor.
- Entidad sujeta a control.
- Tipo de asunto.
- Responsable específico de unidad orgánica.
- Responsable de expediente.
- Estado.
- Prioridad.
- Archivo principal.
- Anexos, si corresponde.

---

## 10. Manejo de archivos

El sistema debe evitar almacenar archivos con su nombre original. En su lugar, debe generar un UUID para cada archivo.

Esto permite evitar:

- Colisiones de nombres.
- Sobrescritura accidental.
- Dependencia del nombre ingresado por el usuario.
- Pérdida de control técnico sobre los archivos.

Sin embargo, el nombre original debe conservarse en la base de datos para mantener trazabilidad.

---

## 11. Identificadores del sistema

El sistema manejará tres tipos principales de identificadores:

### ID interno

Identificador usado internamente por la base de datos.

### UUID de archivo

Identificador técnico usado para guardar el archivo físico.

### Código correlativo institucional

Identificador documental visible para los usuarios.

Ejemplo:

- ID interno: 15
- UUID archivo: 550e8400-e29b-41d4-a716-446655440000.pdf
- Código documental: INF-001-2026

---

## 12. Conclusión del análisis

El Sistema de Gestión Documental debe desarrollarse de forma modular, iniciando por la funcionalidad de Emisión de Documentos. La arquitectura debe permitir que el sistema pueda crecer posteriormente hacia recepción, seguimiento elaborado, emisión masiva y firma digital.

La primera versión debe priorizar seguridad, trazabilidad, control documental, integridad de archivos y claridad en la separación entre documento administrativo y archivo físico.
