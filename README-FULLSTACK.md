# Veterinaria San Marcos — adaptación Full Stack

## Qué se implementó
- Frontend React + Vite **conservado** desde el proyecto original.
- Formulario de citas: `POST /api/citas` después de sus validaciones existentes; solo confirma si el backend responde correctamente.
- Panel administrador: consulta (`GET`), actualización (`PUT`) y eliminación (`DELETE`) de citas.
- Backend Java 17 + Spring Boot con Controller, Entity, Repository JPA y base de datos H2 persistente en archivo.
- Servicio centralizado de API en `frontend/src/services/citasService.js`.

## Cómo ejecutar
1. Instala JDK 17+ y Maven. En otra terminal, ejecuta `cd backend` y `mvn spring-boot:run`.
2. Instala Node.js compatible con la versión de Vite del proyecto. Ejecuta `cd frontend`, `npm install`, `npm run dev`.
3. Abre la URL que entrega Vite (normalmente `http://localhost:5173`). Crea una cita en `/cita`.
4. Ve a `/inicio-sesion`, entra con las **credenciales de demostración que ya tenía el proyecto**, y entra a `/administrador`.
5. Verifica la creación, consulta, modificación y eliminación de citas. Puedes probar con Postman `http://localhost:8080/api/citas`.

## Importante para la evaluación
- **No incluye despliegue en Azure ni AWS.** La guía 3.3.1 lo trabaja aparte y necesitarás credenciales de nube.
- El inicio de sesión es todavía una simulación en `sessionStorage`, **NO es seguro**; no publicarlo en internet ni usar datos personales reales. El backend de ejemplo no incluye autenticación/autorización.
- H2 facilita la demostración local; si la rúbrica exige MySQL, PostgreSQL o Azure SQL, hay que reemplazar la configuración de persistencia.
- Los PDF entregados son guías de aprendizaje, **no una rúbrica formal de la evaluación final**. Confirma sus requisitos con el docente.
- Para probar frontend: `npm run test -- --run`; para backend: `mvn test`.
