# Sistema de Gestión Documental

## 1. Descripción del proyecto

El **Sistema de Gestión Documental (SGD)** es una aplicación orientada a la gestión, emisión, consulta, seguimiento y control de documentos administrativos dentro de una institución de control. El sistema busca organizar el flujo documental, centralizar la información generada por los usuarios y garantizar que cada documento registrado sea único, rastreable e íntegro.

El proyecto contempla una aplicación web con autenticación de usuarios, una página principal con menú de opciones y un módulo inicial de **Documentos**, enfocado principalmente en la **Emisión de Documentos Administrativos**.

Una regla fundamental del sistema es que los archivos no deben almacenarse utilizando su nombre original. En su lugar, el sistema generará un identificador único para el archivo físico, conservará el nombre original en la base de datos y calculará un Hash SHA-256 para validar su integridad.

---

## 2. Objetivo del sistema

Desarrollar un Sistema de Gestión Documental que permita registrar, emitir, consultar, filtrar, visualizar, anexar, firmar y hacer seguimiento a documentos administrativos, garantizando unicidad, trazabilidad e integridad mediante el uso de UUID, códigos correlativos institucionales y Hash SHA-256.

---

## 3. Tecnologías utilizadas

### Backend

- Python 3.10+
- FastAPI
- PostgreSQL
- JWT para autenticación
- Hash SHA-256 para validación de archivos

### Frontend

- React
- Tailwind CSS

### Arquitectura

- Arquitectura de Cebolla
- Patrón Repositorio
- Separación por capas:
  - Dominio
  - Aplicación
  - Infraestructura
  - Presentación

### Herramientas de desarrollo

- Antigravity IDE
- Git
- PostgreSQL / pgAdmin
- Entorno virtual de Python

---

## 4. Alcance inicial del sistema

El alcance inicial del sistema se concentra en las siguientes funcionalidades:

1. Autenticación de usuarios.
2. Página principal del SGD.
3. Menú principal con acceso al módulo Documentos.
4. Módulo Documentos.
5. Emisión de Documentos Administrativos.
6. Búsqueda y filtrado de documentos emitidos.
7. Visualización de detalle de documentos.
8. Registro de documentos administrativos.
9. Edición de documentos registrados.
10. Visualización de documentos y anexos.
11. Seguimiento de movimientos del documento.
12. Firma lógica de documentos.

El módulo **Documentos** contempla las siguientes opciones generales:

- Emisión de Documentos.
- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.

Para la primera etapa del proyecto, el desarrollo se enfocará principalmente en **Emisión de Documentos**.

---

## 5. Flujo general del sistema

El flujo funcional inicial del sistema será el siguiente:

```text
Autenticación del Usuario
        ↓
Página Principal
        ↓
Menú Documentos
        ↓
Emisión de Documentos
        ↓
Búsqueda, registro, edición, visualización, seguimiento y firma
```

---

## 6. Autenticación del usuario

Al ingresar al sistema, el usuario visualizará una página de autenticación del SGD. Esta pantalla solicitará las credenciales necesarias para acceder al sistema.

Campos principales:

- Usuario.
- Contraseña.
- Botón Ingresar.

Si el usuario ingresa un nombre de usuario inexistente, incorrecto o una contraseña inválida, el sistema deberá mostrar un mensaje de no acceso.

La autenticación se implementará mediante JWT para proteger las rutas internas del sistema.

---

## 7. Página principal

Después de una autenticación exitosa, el sistema mostrará la Página Principal del SGD.

En esta página se debe visualizar un menú con las opciones habilitadas para el usuario según su rol o permisos.

La opción principal para esta primera etapa será:

- Documentos.

Dentro de Documentos se visualizarán las siguientes opciones:

- Emisión de Documentos.
- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.

---

## 8. Módulo de Emisión de Documentos

La opción **Emisión de Documentos** permitirá realizar la creación y emisión de documentos administrativos dirigidos a las unidades orgánicas de la institución.

Al ingresar a esta opción, el sistema deberá mostrar la pantalla de **Emisión de Documentos Administrativos**.

### 8.1 Encabezado de pantalla

La pantalla deberá mostrar el siguiente encabezado:

```text
EMISIÓN DE DOCUMENTOS ADMINISTRATIVOS – ACCESO TOTAL
```

El encabezado deberá tener:

- Fondo color vino tinto.
- Texto en color blanco.

---

## 9. Opciones del menú de Emisión de Documentos

La pantalla de Emisión de Documentos deberá contener un menú con las siguientes opciones:

| Opción | Descripción |
|---|---|
| Nuevo | Permite registrar un nuevo documento administrativo. |
| Editar | Permite editar un documento administrativo registrado. |
| Ver Documento | Permite visualizar el documento administrativo registrado. |
| Ver Anexos | Permite visualizar documentos anexados al documento administrativo. |
| Seguimiento | Permite visualizar los movimientos del documento administrativo. |
| Firma Documento | Permite realizar la firma lógica del documento. |
| Salir | Permite regresar a la Página Principal. |

---

## 10. Configuración de Búsqueda

La pantalla de Emisión de Documentos deberá contener un bloque denominado **Configuración Búsqueda**.

Este bloque permitirá ingresar criterios específicos para buscar documentos administrativos registrados.

Criterios iniciales:

| Criterio | Descripción |
|---|---|
| Nro. Emisión | Permite ingresar el número de emisión. |
| Nro. Documento | Permite ingresar el número de documento. |
| Expediente | Permite ingresar el número de expediente. |
| Asunto | Permite ingresar el asunto del documento. |
| ESC | Permite buscar una Entidad Sujeta a Control. |
| Tipo de Asunto | Permite buscar y seleccionar un tipo de asunto. |
| Buscar | Ejecuta la búsqueda de documentos. |
| Incluir filtro | Permite indicar si los filtros adicionales serán considerados en la búsqueda. |

La opción **ESC** desplegará las entidades registradas en el sistema. Como estas entidades aún no se encuentran definidas, serán tratadas inicialmente como un catálogo pendiente de implementación.

La opción **Tipo de Asunto** deberá abrir una ventana de búsqueda con los siguientes datos:

- Código de asunto.
- Asunto.
- Lista de asuntos registrados.

---

## 11. Configuración de Filtro

La pantalla también deberá contener un bloque denominado **Configuración Filtro**.

Este bloque permitirá aplicar condiciones adicionales sobre la búsqueda de documentos.

Filtros iniciales:

| Filtro | Descripción |
|---|---|
| Fecha de emisión | Permite seleccionar un rango de fechas de emisión. |
| Estado | Permite seleccionar el estado del documento administrativo. |
| Prioridad | Permite seleccionar el tipo de prioridad. |
| Tipo Doc. | Permite seleccionar el tipo de documento. |
| Referencia Origen | Campo pendiente de aclaración funcional. |
| Destinatario | Permite seleccionar el destinatario del documento. |
| Elaborado por | Permite seleccionar el usuario que emitió el documento. |

La opción **Elaborado por** deberá abrir una ventana de búsqueda de usuarios. Esta ventana deberá permitir buscar por nombre y también mostrar inicialmente la lista de usuarios que pueden emitir documentos.

---

## 12. Detalle de resultados

Los resultados de búsqueda deberán mostrarse en un bloque denominado **Detalle**.

La tabla de detalle deberá contener las siguientes columnas:

| Columna |
|---|
| N° |
| Nro. Expediente |
| Ref. Origen |
| Fecha |
| Tipo Doc. |
| Asunto |
| Destinatario |
| Emitido por |
| Entidad Sujeta Control |
| Tipo Asunto |
| Resp. Esp. UUOO |
| Resp. Exp |
| Estado |

---

## 13. Arquitectura del proyecto

El proyecto utilizará **Arquitectura de Cebolla** para separar correctamente las responsabilidades del sistema.

El objetivo es que las reglas de negocio no dependan directamente de frameworks, base de datos, almacenamiento físico o detalles externos.

Las capas principales serán:

1. Dominio.
2. Aplicación.
3. Infraestructura.
4. Presentación.

---

## 14. Estructura propuesta de carpetas

```text
SGD_Contraloria_V3/
│
├── backend/
│   ├── app/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── value_objects/
│   │   │   └── interfaces/
│   │   │
│   │   ├── application/
│   │   │   ├── use_cases/
│   │   │   └── services/
│   │   │
│   │   ├── infrastructure/
│   │   │   ├── database/
│   │   │   ├── repositories/
│   │   │   ├── storage/
│   │   │   └── security/
│   │   │
│   │   ├── presentation/
│   │   │   ├── api/
│   │   │   └── schemas/
│   │   │
│   │   └── main.py
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── docs/
│   ├── analisis.md
│   ├── reglas_negocio.md
│   ├── arquitectura.md
│   └── modelo_datos.md
│
├── README.md
├── PROJECT_GUIDELINES.md
└── .gitignore
```

---

## 15. Capas de la Arquitectura de Cebolla

### 15.1 Dominio

Contendrá las entidades, objetos de valor, interfaces y reglas principales del negocio.

Entidades preliminares:

- Usuario.
- Rol.
- Documento.
- ArchivoDocumento.
- AnexoDocumento.
- MovimientoDocumento.
- FirmaDocumento.
- TipoDocumento.
- TipoAsunto.
- EntidadSujetaControl.
- Prioridad.
- EstadoDocumento.

### 15.2 Aplicación

Contendrá los casos de uso del sistema.

Casos de uso preliminares:

- Autenticar usuario.
- Registrar documento.
- Editar documento.
- Buscar documentos.
- Filtrar documentos.
- Ver documento.
- Ver anexos.
- Registrar movimiento.
- Consultar seguimiento.
- Firmar documento.
- Generar correlativo institucional.
- Calcular hash de archivo.

### 15.3 Infraestructura

Contendrá las implementaciones técnicas:

- Conexión a PostgreSQL.
- Repositorios concretos.
- Almacenamiento físico de archivos.
- Generación de UUID.
- Cálculo de Hash SHA-256.
- Seguridad JWT.

### 15.4 Presentación

Contendrá los endpoints de FastAPI y los esquemas de entrada y salida.

Ejemplos:

- Rutas de autenticación.
- Rutas de documentos.
- Rutas de catálogos.
- Rutas de anexos.
- Rutas de seguimiento.
- Rutas de firma.

---

## 16. Patrón Repositorio

El sistema utilizará el Patrón Repositorio para separar las reglas de negocio de los detalles de acceso a datos.

Los casos de uso dependerán de interfaces de repositorio, mientras que la capa de infraestructura implementará dichas interfaces utilizando PostgreSQL.

---

## 17. Reglas de negocio principales

### 17.1 Unicidad de archivos

El sistema no debe guardar archivos usando el nombre original proporcionado por el usuario.

Cada archivo debe almacenarse mediante un UUID generado por el sistema.

Ejemplo:

```text
Nombre original: informe_auditoria.pdf
Nombre almacenado: 550e8400-e29b-41d4-a716-446655440000.pdf
```

### 17.2 Trazabilidad documental

El sistema debe registrar la relación entre:

- Nombre original del archivo.
- Nombre generado por el sistema.
- UUID del archivo.
- Ruta de almacenamiento.
- Hash SHA-256.
- Usuario que registró el documento.
- Fecha de registro.
- Código correlativo institucional.
- Estado del documento.

### 17.3 Integridad del archivo

Cada archivo registrado deberá tener un Hash SHA-256 calculado al momento de su carga.

Este hash permitirá verificar si el archivo fue alterado posteriormente.

### 17.4 Código correlativo institucional

Cada documento deberá contar con un código institucional independiente del nombre físico del archivo.

Ejemplo:

```text
INF-001-2026
OFI-002-2026
MEM-003-2026
```

### 17.5 Separación entre documento y archivo físico

El documento institucional no debe confundirse con el archivo físico almacenado.

El documento representa la unidad administrativa.

El archivo físico representa el recurso almacenado en el servidor.

---

## 18. Identificadores del sistema

El sistema manejará tres tipos principales de identificación:

| Identificador | Uso |
|---|---|
| ID interno | Identificador usado por PostgreSQL. |
| UUID de archivo | Identificador usado para almacenar físicamente el archivo. |
| Código correlativo institucional | Código visible para los usuarios de la institución. |

Ejemplo:

```text
ID interno: 25
UUID archivo: 550e8400-e29b-41d4-a716-446655440000.pdf
Código documental: INF-001-2026
Nombre original: informe_auditoria.pdf
Hash SHA-256: xxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 19. Catálogos preliminares

El sistema deberá considerar catálogos para evitar valores fijos directamente en el código.

Catálogos iniciales:

- Roles.
- Tipos de documento.
- Tipos de asunto.
- Estados de documento.
- Prioridades.
- Entidades sujetas a control.
- Destinatarios.
- Usuarios emisores.

---

## 20. Estado inicial del proyecto

El proyecto inicia en la carpeta local:

```text
D:\FISI_CARRERA\FISI UNAP 2026 S1\TALLER DE SOFTWARE I\SGD_Contraloria_V3
```

El desarrollo se realizará utilizando **Antigravity IDE** como entorno principal.

Antes de implementar código, se debe validar:

- Estructura de carpetas.
- Modelo preliminar de datos.
- Entidades del dominio.
- Casos de uso iniciales.
- Reglas de negocio.
- Flujo funcional.
- Diseño de pantallas principales.

---

## 21. Pendientes de definición

Los siguientes puntos aún deben aclararse durante el análisis funcional:

- Lista definitiva de roles.
- Lista definitiva de tipos de documento.
- Significado exacto de Referencia Origen.
- Lista de entidades sujetas a control.
- Lista de tipos de asunto.
- Flujo completo de firma.
- Reglas de permisos por usuario.
- Tamaño y tipos de archivos permitidos.
- Estados definitivos del documento.
