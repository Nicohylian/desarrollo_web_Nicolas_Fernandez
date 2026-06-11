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



## Base de datos.

Si se quiere usar la base de datos que se uso para probar la lista de miembros y graficos. correr primero los archivos [tarea2.sql](database/tarea2.sql), [tabla-comentario.sql](database/tabla-comentario.sql) y luego [region-comuna.sql](database/region-comuna.sql)