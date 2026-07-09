# desarrollo_web_Nicolas_Fernandez

## Tarea 1

Deciciones tomadas:

En grafico solo muestra la cantidad de usuarios en los distinto tipo de actividad

En la pagina de integrantes se muestran de 5 en 5 los usuarios registrado y muestran los datos: nombre, apellido, si es estudiante, profesor o funcionario, contacto ya sea celular o email

Para ingresar una actividad solo se puede eligir una hora de inicio y fin para distintos días, si se requiere la misma actividad en dias y horas distintas, se puede ingresar con el mismo nombre y datos, solo se evalua que los dias y horas no hagan overlaping.

Los usuarios que estan en validador.js sirven como base de datos temporal y para ver funcionamiento de los graficos y las listas.

## Tarea 3

Decisiones tomadas:

Se saco el sistema de registro de usuario y login para solo quedar un registro de miembros. Ahora para registrar una actividad se requiere que se ingrese un rut de un miembro registrado.

Se corrigio los formularios en base de la correccion de la tarea 1. Ahora se puede regristrar varias fotos o videos de menos de 500mb, paa ello tiene que subir todos los archivos a la vez. Se sigue teniendo que se registre los días con un solo horario, pero se permite tener varias actividades con el mismo nombre y distinto horarios. No se permite actividades con el mismo horario de otra actividad previa con un mismo miembro.

Hasta el momento no funciona con archivos .jpeg

En la lista de miembros al presionar el link de mas informacion se muestran las actividades del miembro seleccionado. Actividades ahora solo muestra el registro de actividades.

En los comentarios se pueden poner nombres que no esten en la base de datos.

### Cambios relevantes.

En [validador.js](static/js/validador.js):

Se cambio la funcion mostrarActividad para que agregue el formulario de los comentarios como la funcion crearComentario. 
Se crearon funciones async para obtener los datos desde la base de datos.

Toda funcion que empiece con render en su nombre es para crear los graficos que se ve en graficos.

En [app.py](app.py)

Se agregaron rutas para la obtencion de datos para las funciones async en el validador de js.

## Tarea 4
### Decisiones tomadas

La aplicacion web sigue corriendo en flask, solo la vista de buscador de actividades esta en Spring Boot, por lo que se deben correr ambas aplicaciones a la vez para el correcto funcionamiento.

La aplicacion de Spring Boot solo tiene la direccion "/buscador", el llamado a la lista o actualizar las notas se hace mediante a llamados de endpoints respectivos funcionando en flask, por lo que si se quiere ir de una pagina a otra, favor de usar los links de arriba.

Solo puede haber una nota para una actividad, por lo que al agregar una nota a una actividad se actualiza la nota previa


### Cambios relevantes
- Ahora para correr la aplicacion de flask se debe hacer el comando `flask run` (dentro de un entorno con las librerias de requirements.txt) desde la carpeta [appflask](appflask).
- los archivos para crear las tablas y los datos estan en la raiz del repo.

## Tarea 5 (Examen)
### Deciciones tomadas
Como en la tarea anterior solo se agrego las nuevas urls a la app de Spring Boot, asi que si se intenta http://localhost:5000/estadistica-fotos fallara la vista, eso se podria arreglar simplemente agregando las rutas a la app de flask y agregar las rutas que hay en flask a un controlador de java para algun caso contrario.

Se puede agregar otros usuarios, pero estos usuarios no tendran acceso a las vistas de /admin-fotos y /mensajes-log, al menos que se modifique la base de datos.

Las fotos se ordenan en base a su id, puesto que los miembros se pueden agregar de manera aparte a una actividad un miembro podria agregar actividades mucho despues de su creacion. De todas manera al crear una foto para las actividades se van creando sus id de manera incremental, por lo que tecnicamente el id mas alto es la foto mas reciente (salvo el caso que se inyecten fotos a la base de datos de manera externa).

Se agregaron controladores y servicios unico para las vistas /admin-fotos, /mensajes-log, /sign-in (esta vista es para crear los usuarios) y /error esta ultima es solo para cuando ocurre un error interno de Spring Boot.

### Cambios relevantes.

- Se cambio la posicion de uploads para que pueda ser accedido por flask y Spring Boot.

## Base de datos.

Estan los archivos para crear las tablas y los datos usados para las pruebas en los archivos [tarea2.sql](tarea2.sql) y [region-comuna.sql](region-comuna.sql), para usarla simplemente se corren en orden.

Si se va a usar una base de datos propias, favor de cambiar el role (o agregar) de cc5002 a 1 y el de auditor a 2