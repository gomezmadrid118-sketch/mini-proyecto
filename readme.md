# Registro de materias

Aplicación web sencilla para crear una cuenta y llevar un registro de las materias que se van a estudiar. Permite iniciar sesión, validar los datos de los formularios y consultar las materias registradas.

## Páginas principales

- **`index.html` — Inicio de sesión:** permite ingresar con el correo y la contraseña de una cuenta existente. Si los datos son correctos, abre la página principal.
- **`registro.html` — Crear cuenta:** permite registrar el nombre, correo y contraseña. Los campos se validan mientras se escriben y no se permiten correos ya registrados.
- **`inicio.html` — Registro de materias:** muestra el nombre de la persona que inició sesión y un formulario para registrar materias, con información como código, créditos, docente, horario y fechas. Los registros aparecen en una tabla y se pueden consultar en esta misma página.

## Uso

Abre `index.html` para iniciar sesión. Si aún no tienes una cuenta, selecciona **Registrarse**; luego de crearla, vuelve al inicio de sesión.

Las cuentas y las materias se guardan en el almacenamiento local (`localStorage`) del navegador, por lo que permanecen disponibles en ese mismo navegador. La hoja de estilos común está en `CSS/styles.css`.