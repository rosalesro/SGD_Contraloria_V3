# PROJECT_GUIDELINES.md

## 1. Propósito del documento

Este documento define las reglas de trabajo, arquitectura, convenciones y restricciones técnicas que deben respetarse durante el desarrollo del **Sistema de Gestión Documental**.

Su objetivo es evitar código desordenado, mantener una estructura profesional y asegurar que cada cambio realizado esté alineado con el análisis funcional, la arquitectura definida y las reglas de negocio del sistema.

---

## 2. Regla principal de trabajo

No se debe escribir código ni crear archivos nuevos sin realizar primero un análisis del cambio solicitado.

Antes de implementar cualquier funcionalidad, se debe seguir este proceso:

1. Analizar el objetivo del cambio.
2. Identificar qué capas del sistema serán afectadas.
3. Identificar qué reglas de negocio aplican.
4. Proponer un plan paso a paso.
5. Dividir el trabajo en tareas pequeñas.
6. Explicar qué archivos se crearán o modificarán.
7. Esperar aprobación explícita antes de escribir código o modificar archivos.

---

## 3. Stack tecnológico oficial

### Backend

- Python 3.10 o superior.
- FastAPI.
- PostgreSQL.
- JWT para autenticación.
- Hash SHA-256 para validación de archivos.

### Frontend

- React.
- Tailwind CSS.

### Arquitectura

- Arquitectura de Cebolla.
- Patrón Repositorio.
- Separación estricta entre dominio, aplicación, infraestructura y presentación.

### IDE principal

- Antigravity IDE.

---

## 4. Arquitectura obligatoria

El backend debe respetar la Arquitectura de Cebolla.

La lógica del negocio no debe depender directamente de:

- FastAPI.
- PostgreSQL.
- Sistema de archivos.
- Frameworks externos.
- Librerías de infraestructura.

Las reglas de negocio deben estar ubicadas principalmente en las capas internas del sistema.

---

## 5. Capas del backend

### 5.1 Domain

La capa de dominio contiene entidades, objetos de valor, reglas de negocio, interfaces y excepciones propias del dominio.

Esta capa no debe importar FastAPI, SQLAlchemy, PostgreSQL, JWT ni detalles de almacenamiento físico.

Elementos permitidos:

- Entidades.
- Objetos de valor.
- Interfaces de repositorio.
- Reglas de negocio puras.
- Excepciones de dominio.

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

### 5.2 Application

La capa de aplicación contiene los casos de uso del sistema.

Esta capa coordina operaciones, pero no debe encargarse directamente de detalles técnicos como guardar archivos físicos, ejecutar SQL o manejar respuestas HTTP.

Casos de uso preliminares:

- Autenticar usuario.
- Registrar documento.
- Editar documento.
- Buscar documentos.
- Filtrar documentos.
- Ver documento.
- Ver anexos.
- Consultar seguimiento.
- Registrar movimiento.
- Firmar documento.
- Generar correlativo institucional.
- Calcular Hash SHA-256.

### 5.3 Infrastructure

La capa de infraestructura contiene implementaciones concretas de acceso a datos, almacenamiento, seguridad y servicios externos.

Ejemplos:

- Repositorios PostgreSQL.
- Configuración de base de datos.
- Almacenamiento físico de archivos.
- Generación de UUID.
- Cálculo de Hash SHA-256.
- Servicios JWT.

### 5.4 Presentation

La capa de presentación contiene endpoints, controladores y esquemas de entrada/salida.

En esta capa se permite usar FastAPI, rutas, dependencias y validaciones de entrada.

No se debe colocar lógica de negocio compleja dentro de los endpoints.

---

## 6. Patrón Repositorio

Toda operación relacionada con persistencia de datos debe realizarse mediante el Patrón Repositorio.

No se debe acceder directamente a PostgreSQL desde los casos de uso ni desde los endpoints.

Los casos de uso deben depender de interfaces, no de implementaciones concretas.

Flujo esperado:

```text
Endpoint → Caso de uso → Interfaz de repositorio → Implementación PostgreSQL
```

---

## 7. Reglas funcionales generales

El sistema debe contemplar las siguientes funcionalidades principales:

1. Autenticación de usuario.
2. Página principal.
3. Menú principal con opciones según permisos.
4. Módulo Documentos.
5. Emisión de Documentos Administrativos.
6. Búsqueda de documentos.
7. Filtros de documentos.
8. Detalle de resultados.
9. Registro de documentos.
10. Edición de documentos.
11. Visualización de documentos.
12. Visualización de anexos.
13. Seguimiento de documentos.
14. Firma lógica de documentos.

---

## 8. Reglas del módulo Documentos

El módulo Documentos contempla las siguientes opciones generales:

- Emisión de Documentos.
- Recepción de Documentos.
- Seguimiento de Documentos Elaborados.
- Emisión de Documentos Masivos.

En la primera etapa del proyecto, el desarrollo se enfocará en **Emisión de Documentos**.

Las demás opciones podrán quedar visibles como parte de la estructura general, pero no deben implementarse completamente hasta que se apruebe su alcance funcional.

---

## 9. Reglas del módulo Emisión de Documentos

La pantalla de Emisión de Documentos debe organizarse en bloques funcionales.

Bloques principales:

1. Encabezado.
2. Menú de acciones.
3. Configuración Búsqueda.
4. Configuración Filtro.
5. Detalle de resultados.

No se debe implementar una pantalla sin identificar primero a qué bloque funcional pertenece cada elemento.

---

## 10. Encabezado de Emisión de Documentos

La pantalla debe mostrar el siguiente encabezado:

```text
EMISIÓN DE DOCUMENTOS ADMINISTRATIVOS – ACCESO TOTAL
```

Reglas visuales iniciales:

- Fondo color vino tinto.
- Texto color blanco.
- El encabezado debe ser claramente visible.

---

## 11. Menú de acciones de Emisión de Documentos

El menú debe contener las siguientes opciones:

| Opción | Regla funcional |
|---|---|
| Nuevo | Permite registrar un nuevo documento administrativo. |
| Editar | Permite editar un documento registrado. |
| Ver Documento | Permite visualizar el documento seleccionado. |
| Ver Anexos | Permite visualizar los anexos del documento seleccionado. |
| Seguimiento | Permite visualizar los movimientos del documento. |
| Firma Documento | Permite realizar la firma lógica del documento. |
| Salir | Permite regresar a la Página Principal. |

Antes de implementar cualquiera de estas opciones, se debe definir el caso de uso correspondiente.

---

## 12. Reglas para Configuración Búsqueda

El bloque **Configuración Búsqueda** permite ingresar criterios específicos para localizar documentos.

Criterios iniciales:

- Nro. Emisión.
- Nro. Documento.
- Expediente.
- Asunto.
- ESC.
- Tipo de Asunto.
- Buscar.
- Incluir filtro.

Reglas:

1. Los campos de búsqueda no deben mezclarse con los filtros.
2. El botón Buscar debe ejecutar la consulta principal.
3. La opción Incluir filtro determina si también se aplicarán los filtros configurados.
4. ESC se interpretará inicialmente como Entidad Sujeta a Control.
5. Tipo de Asunto debe manejarse como catálogo.

---

## 13. Reglas para Configuración Filtro

El bloque **Configuración Filtro** permite aplicar condiciones adicionales a la búsqueda.

Filtros iniciales:

- Fecha de emisión.
- Estado.
- Prioridad.
- Tipo Doc.
- Referencia Origen.
- Destinatario.
- Elaborado por.

Reglas:

1. Los filtros deben poder combinarse con los criterios de búsqueda.
2. Fecha de emisión debe permitir rango de fechas.
3. Estado debe manejarse como catálogo.
4. Prioridad debe manejarse como catálogo.
5. Tipo Doc. debe manejarse como catálogo.
6. Destinatario debe seleccionarse desde un catálogo o lista controlada.
7. Elaborado por debe permitir buscar usuarios emisores.
8. Referencia Origen queda pendiente de definición funcional.

---

## 14. Reglas para Detalle de resultados

El bloque **Detalle** debe mostrar los documentos encontrados luego de aplicar búsqueda y filtros.

Columnas iniciales:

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

Reglas:

1. La tabla debe mostrar información suficiente para identificar el documento.
2. La tabla debe permitir seleccionar un documento para acciones como editar, ver, ver anexos, seguimiento o firma.
3. No se debe mostrar la ruta física interna del archivo al usuario final.
4. El UUID del archivo no debe usarse como código documental visible principal.

---

## 15. Reglas para documentos y archivos

### 15.1 No usar el nombre original para almacenamiento

El sistema no debe guardar archivos físicos usando el nombre original entregado por el usuario.

Incorrecto:

```text
uploads/informe_final.pdf
```

Correcto:

```text
uploads/550e8400-e29b-41d4-a716-446655440000.pdf
```

### 15.2 Generar UUID

Cada archivo debe recibir un UUID único generado por el sistema.

El UUID evita colisiones, duplicidad de nombres y sobrescritura accidental.

### 15.3 Registrar nombre original

Aunque el archivo físico se guarde con UUID, el nombre original debe conservarse en la base de datos para trazabilidad.

Ejemplo:

```text
nombre_original = informe_final.pdf
nombre_generado = 550e8400-e29b-41d4-a716-446655440000.pdf
```

### 15.4 Calcular Hash SHA-256

Cada archivo debe tener un Hash SHA-256 calculado al momento de su registro.

Este hash servirá para validar la integridad del archivo y detectar alteraciones.

### 15.5 Generar código correlativo institucional

Cada documento debe tener un código correlativo institucional independiente del nombre físico del archivo.

Ejemplo:

```text
INF-001-2026
OFI-002-2026
MEM-003-2026
```

---

## 16. Separación entre documento y archivo físico

El sistema debe diferenciar claramente entre el documento institucional y el archivo físico.

### Documento institucional

Puede contener:

- Código correlativo.
- Número de emisión.
- Número de documento.
- Número de expediente.
- Tipo de documento.
- Asunto.
- Tipo de asunto.
- Estado.
- Prioridad.
- Destinatario.
- Entidad Sujeta a Control.
- Usuario emisor.
- Fecha de emisión.
- Seguimiento.
- Movimientos.
- Firma.

### Archivo físico

Puede contener:

- UUID.
- Nombre generado.
- Nombre original.
- Extensión.
- Ruta de almacenamiento.
- Tamaño.
- Hash SHA-256.

---

## 17. Reglas para anexos

Los anexos deben tratarse como archivos asociados a un documento principal.

Reglas iniciales:

1. Un documento puede tener cero, uno o varios anexos.
2. Cada anexo debe almacenarse con UUID.
3. Cada anexo debe conservar su nombre original en la base de datos.
4. Cada anexo debe tener Hash SHA-256.
5. Los anexos no deben sobrescribir archivos existentes.

---

## 18. Reglas para firma lógica

La opción **Firma Documento** se implementará inicialmente como firma lógica dentro del sistema.

La firma lógica debe registrar:

- Documento firmado.
- Usuario firmante.
- Fecha y hora de firma.
- Estado de firma.
- Observación, si corresponde.

No se implementará firma digital con certificado hasta que sea aprobada explícitamente como parte del alcance.

---

## 19. Seguridad

El sistema debe utilizar autenticación mediante JWT.

Reglas:

1. Las rutas protegidas no deben ser accesibles sin token válido.
2. El login debe validar usuario y contraseña.
3. Si las credenciales son incorrectas, el sistema debe mostrar un mensaje de no acceso.
4. Los endpoints deben validar el usuario autenticado.
5. Las opciones del menú deben mostrarse según permisos o rol.

---

## 20. Reglas para catálogos

Las siguientes opciones deben manejarse preferentemente como catálogos en base de datos:

- Roles.
- Estados del documento.
- Prioridades.
- Tipos de documento.
- Tipos de asunto.
- Entidades sujetas a control.
- Destinatarios.
- Usuarios emisores.

No se deben quemar valores fijos en el frontend o backend si esos valores pueden cambiar con el tiempo.

---

## 21. Reglas para correlativos

Los correlativos institucionales deben cumplir el siguiente formato inicial:

```text
PREFIJO-NÚMERO-AÑO
```

Ejemplo:

```text
INF-001-2026
```

Donde:

- `INF` representa el tipo de documento.
- `001` representa el número correlativo.
- `2026` representa el año de emisión.

El correlativo es independiente del UUID del archivo físico.

---

## 22. Convenciones de nombres

### Carpetas

Usar nombres en minúscula y con guion bajo si es necesario.

Ejemplo:

```text
use_cases
value_objects
repositories
```

### Archivos Python

Usar snake_case.

Ejemplo:

```text
document_repository.py
create_document_use_case.py
jwt_service.py
```

### Clases

Usar PascalCase.

Ejemplo:

```text
Document
CreateDocumentUseCase
PostgresDocumentRepository
```

### Funciones y variables

Usar snake_case.

Ejemplo:

```text
generate_correlative_code
calculate_file_hash
document_id
```

---

## 23. Reglas para FastAPI

Los endpoints deben ubicarse en la capa de presentación.

Los endpoints deben encargarse principalmente de:

- Recibir la solicitud.
- Validar datos de entrada mediante schemas.
- Invocar casos de uso.
- Retornar respuestas adecuadas.

No deben contener lógica de negocio compleja.

---

## 24. Reglas para PostgreSQL

La base de datos debe almacenar la información necesaria para garantizar trazabilidad documental.

Tablas preliminares:

- usuarios.
- roles.
- documentos.
- archivos_documento.
- anexos_documento.
- movimientos_documento.
- firmas_documento.
- tipos_documento.
- tipos_asunto.
- entidades_sujetas_control.
- prioridades.
- estados_documento.

El modelo definitivo será definido antes de implementar la base de datos.

---

## 25. Reglas para el frontend

El frontend debe desarrollarse con React y Tailwind CSS.

Debe procurar una interfaz clara, ordenada e institucional.

Pantallas iniciales:

- Login.
- Página Principal.
- Módulo Documentos.
- Emisión de Documentos.
- Ventana de búsqueda de Tipo de Asunto.
- Ventana de búsqueda de Elaborado por.
- Visualización de documento.
- Visualización de anexos.
- Seguimiento.
- Firma Documento.

Reglas visuales iniciales:

1. Mantener una interfaz sobria.
2. Priorizar claridad sobre adornos visuales.
3. Usar color vino tinto en el encabezado de Emisión de Documentos.
4. Usar tablas claras para el detalle de documentos.
5. No saturar la pantalla con elementos innecesarios.

---

## 26. Documentación obligatoria

El proyecto debe mantener documentación actualizada.

Documentos sugeridos:

```text
README.md
PROJECT_GUIDELINES.md
docs/analisis.md
docs/reglas_negocio.md
docs/arquitectura.md
docs/modelo_datos.md
```

Cada módulo importante debe estar acompañado de una explicación clara.

---

## 27. Flujo de trabajo recomendado

Antes de implementar cualquier funcionalidad, se debe trabajar de la siguiente manera:

1. Definir el requerimiento.
2. Analizar el impacto en la arquitectura.
3. Proponer estructura o cambios.
4. Validar con el responsable del proyecto.
5. Implementar en tareas pequeñas.
6. Probar la funcionalidad.
7. Documentar los cambios.
8. Realizar commit en Git.

---

## 28. Reglas para commits

Los commits deben ser claros y representar cambios pequeños.

Ejemplos:

```text
docs: add initial project README
docs: add project development guidelines
feat: add authentication use case
feat: add document entity
feat: add document search filters
fix: correct document hash validation
refactor: improve repository structure
```

---

## 29. Restricciones importantes

No se debe:

- Mezclar lógica de negocio con endpoints.
- Acceder directamente a PostgreSQL desde la capa de presentación.
- Guardar archivos con el nombre original.
- Omitir el Hash SHA-256.
- Mezclar UUID con correlativo institucional.
- Usar UUID como código documental visible principal.
- Crear código sin análisis previo.
- Crear archivos sin justificar su propósito.
- Implementar funcionalidades grandes sin dividirlas en tareas pequeñas.
- Quemar catálogos directamente en el código.

---

## 30. Criterio general de calidad

Todo cambio en el proyecto debe cumplir con los siguientes criterios:

- Claridad.
- Separación de responsabilidades.
- Bajo acoplamiento.
- Alta cohesión.
- Trazabilidad.
- Seguridad.
- Escalabilidad.
- Mantenibilidad.
- Documentación suficiente.

---

## 31. Nota para asistentes de IA o IDE

Cualquier asistente de programación utilizado en este proyecto debe respetar estas reglas.

Antes de generar código, debe explicar:

1. Qué se quiere lograr.
2. Qué archivos se modificarán o crearán.
3. Qué capa de la arquitectura se verá afectada.
4. Qué reglas de negocio aplican.
5. Qué pasos se seguirán.

Solo después de recibir aprobación explícita, se podrá proceder con la implementación.
