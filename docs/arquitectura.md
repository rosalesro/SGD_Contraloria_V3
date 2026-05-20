@"
# Arquitectura del Sistema de Gestión Documental

## 1. Introducción

El Sistema de Gestión Documental se desarrollará utilizando Arquitectura de Cebolla. Esta arquitectura permite separar las reglas de negocio de los detalles técnicos, como frameworks, base de datos, almacenamiento físico y mecanismos de seguridad.

El objetivo principal es construir un sistema mantenible, escalable y ordenado, donde las reglas documentales no dependan directamente de FastAPI, PostgreSQL ni del sistema de archivos.

---

## 2. Arquitectura seleccionada

La arquitectura seleccionada para el backend es la Arquitectura de Cebolla.

Las capas principales serán:

1. Domain.
2. Application.
3. Infrastructure.
4. Presentation.

Representación general:

Domain → Application → Infrastructure / Presentation

La dependencia debe apuntar hacia el centro. Es decir, las capas externas pueden depender de las internas, pero las capas internas no deben depender de las externas.

---

## 3. Capa Domain

La capa Domain contiene las reglas más importantes del negocio.

Esta capa representa el núcleo del sistema y no debe depender de frameworks ni tecnologías externas.

### Contenido de la capa Domain

- Entidades del negocio.
- Objetos de valor.
- Interfaces de repositorios.
- Excepciones de dominio.
- Reglas puras del negocio.

### Entidades preliminares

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
- EstadoDocumento.
- Prioridad.

### Objetos de valor preliminares

- CodigoCorrelativo.
- HashArchivo.
- NombreArchivoOriginal.
- NombreArchivoGenerado.
- IdentificadorArchivo.
- EstadoDocumento.

---

## 4. Capa Application

La capa Application contiene los casos de uso del sistema. Esta capa coordina las operaciones que se realizan sobre el dominio.

No debe contener SQL directo ni lógica específica de FastAPI.

### Casos de uso preliminares

#### Autenticación

- Login de usuario.
- Validación de usuario autenticado.

#### Documentos

- Registrar documento.
- Editar documento.
- Consultar documento.
- Buscar documentos.
- Generar correlativo institucional.

#### Archivos

- Cargar archivo principal.
- Calcular Hash SHA-256.
- Validar archivo.
- Asociar archivo a documento.

#### Anexos

- Registrar anexo.
- Consultar anexos.

#### Seguimiento

- Registrar movimiento.
- Consultar historial de movimientos.

#### Firma

- Firmar documento.
- Consultar firma del documento.

---

## 5. Capa Infrastructure

La capa Infrastructure contiene implementaciones técnicas concretas.

Aquí se ubican las partes que dependen de tecnología externa.

### Responsabilidades

- Conexión con PostgreSQL.
- Implementación de repositorios.
- Almacenamiento físico de archivos.
- Generación de UUID.
- Cálculo de Hash SHA-256.
- Gestión de JWT.
- Cifrado de contraseñas.
- Configuración del sistema.

### Ejemplos

- PostgresDocumentRepository.
- PostgresUserRepository.
- LocalFileStorageService.
- SHA256HashService.
- JWTTokenService.
- PasswordHasher.

---

## 6. Capa Presentation

La capa Presentation contiene los endpoints de FastAPI y los schemas de entrada y salida.

Esta capa se encarga de recibir solicitudes HTTP, validar datos de entrada y llamar a los casos de uso correspondientes.

### Responsabilidades

- Definir rutas HTTP.
- Recibir datos desde el frontend.
- Validar datos con schemas.
- Invocar casos de uso.
- Retornar respuestas.
- Manejar errores de presentación.

### Rutas preliminares

- auth_routes.py
- document_routes.py
- annex_routes.py
- tracking_routes.py
- signature_routes.py
- catalog_routes.py

---

## 7. Patrón Repositorio

El sistema utilizará el Patrón Repositorio para desacoplar la lógica del negocio de la base de datos.

Los casos de uso no deben ejecutar consultas SQL directamente. En su lugar, deben comunicarse mediante interfaces.

Ejemplo conceptual:

Caso de uso → Interfaz de repositorio → Implementación PostgreSQL

Esto permitirá cambiar la implementación de persistencia sin afectar las reglas del negocio.

---

## 8. Relación entre capas

### Flujo típico para registrar un documento

1. El frontend envía los datos al backend.
2. FastAPI recibe la solicitud en Presentation.
3. Presentation valida la entrada mediante schemas.
4. Presentation llama al caso de uso en Application.
5. Application aplica reglas y coordina servicios.
6. Domain valida reglas propias del documento.
7. Application solicita persistencia mediante interfaces.
8. Infrastructure guarda datos en PostgreSQL.
9. Infrastructure guarda el archivo físico con UUID.
10. Infrastructure calcula Hash SHA-256.
11. El resultado vuelve hacia Presentation.
12. FastAPI retorna la respuesta al frontend.

---

## 9. Estructura backend

```text
backend/
│
├── app/
│   ├── domain/
│   │   ├── entities/
│   │   ├── value_objects/
│   │   ├── interfaces/
│   │   └── exceptions/
│   │
│   ├── application/
│   │   ├── use_cases/
│   │   └── services/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── repositories/
│   │   ├── storage/
│   │   ├── security/
│   │   └── config/
│   │
│   ├── presentation/
│   │   ├── api/
│   │   └── schemas/
│   │
│   └── main.py
│
└── tests/