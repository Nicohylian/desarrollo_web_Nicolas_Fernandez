from flask import jsonify, redirect, render_template, Flask, request, send_from_directory, session
from database import db
from utils.validator import validar_registro, validar_actividad, validar_img, sanitizar_input
import datetime
import os
import hashlib
from werkzeug.utils import secure_filename
import filetype

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "..", "uploads")

app = Flask(__name__)

app.secret_key = "s3cr3t_k3y"
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/')
def index():
    return render_template('index.html')



@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        # Handle registration logic here
        name = sanitizar_input(request.form.get('nombre'))
        print("Nombre recibido:", name)
        last_name = sanitizar_input(request.form.get('apellido'))
        email = sanitizar_input(request.form.get('email'))
        cellphone = sanitizar_input(request.form.get('contacto'))
        rut = sanitizar_input(request.form.get('rut'))
        comuna = sanitizar_input(request.form.get('comuna'))
        tipo = sanitizar_input(request.form.get('tipo'))
        valido, error_message = validar_registro(name, last_name, email, cellphone, rut, comuna, tipo)
        if valido:
            comuna_data = db.get_comuna_by_name(comuna)
            if comuna_data is None:
                return render_template('register.html', error="Comuna no encontrada.")
            comuna_id = comuna_data[0]  # Assuming the first column is the ID
            status, msg = db.register_user(name, last_name,  email, cellphone, rut, datetime.datetime.now(), comuna_id, tipo)
            if not status:
                return render_template('register.html', error=msg)
            
            return render_template('index.html')
        else:
            
            return render_template(
                'register.html',
                nombre=name,
                apellido=last_name,
                email=email,
                contacto=cellphone,
                comuna=comuna,
                tipo=tipo,
                rut=rut,
                error=error_message
                )
    elif request.method == 'GET':
        pass

    return render_template('register.html')

@app.route('/actividades', methods=['DELETE', 'GET', 'POST'])
def actividades():
    
    if request.method == "GET":

        return render_template('actividades.html')
    elif request.method == "POST":
        rut = sanitizar_input(request.form.get('rut-miembro'))
        nombre = sanitizar_input(request.form.get('nombre-actividad'))
        descripcion = sanitizar_input(request.form.get('descripcion-actividad'))
        dias = request.form.getlist('dias')
        hora_inicio = sanitizar_input(request.form.get('hora-inicio'))
        hora_fin = sanitizar_input(request.form.get('hora-fin'))
        tipo = sanitizar_input(request.form.get('tipo-actividad'))
        url = sanitizar_input(request.form.get('url'))
        archivos = request.files.getlist('archivo')
        print("Datos recibidos:", rut, nombre, descripcion, dias, hora_inicio, hora_fin, tipo, url, archivos)
        
        

        duracion = (datetime.datetime.strptime(hora_fin, "%H:%M") - datetime.datetime.strptime(hora_inicio, "%H:%M")).seconds // 60

        valido, error_message = validar_actividad(nombre, dias, hora_inicio, duracion, tipo)
        archivo_valido = True
        for archivo in archivos:
            if not validar_img(archivo):
                archivo_valido = False
                break
        

        
        if not valido or not archivo_valido:
            return render_template('actividades.html', error=error_message, nombre=nombre, descripcion=descripcion, dias=dias, hora_inicio=hora_inicio, hora_fin=hora_fin, tipo=tipo, url=url)
        for dia in dias:
            user_id = db.get_user_id_by_rut(rut)
            vieja_actividad = db.get_actividad(dia, hora_inicio, user_id)
            if vieja_actividad:
                return render_template('actividades.html', error="Ya existe una actividad en ese día y hora.", nombre=nombre, descripcion=descripcion, dias=dias, hora_inicio=hora_inicio, hora_fin=hora_fin, tipo=tipo, url=url)
            
            db.create_actividad(nombre, descripcion, dia, hora_inicio, duracion, tipo, user_id, url)
            id, _, _, _, _, _, _, _, _ = db.get_actividad(dia, hora_inicio, user_id)
            for archivo in archivos:
                _filename = hashlib.sha256(
                    secure_filename(archivo.filename) # nombre del archivo
                    .encode("utf-8") # encodear a bytes
                    ).hexdigest()
                kind = filetype.guess(archivo.stream.read())

                archivo.stream.seek(0)

                _extension = kind.extension
                img_filename = f"{_filename}.{_extension}"

                img_path = os.path.join(app.config["UPLOAD_FOLDER"], img_filename)
                # 2. save img as a file
                archivo.save(img_path)

                db.create_foto(img_filename, archivo.filename, id)

        return redirect('/actividades')
    
    elif request.method == "DELETE":
        data = request.get_json()
        dias = data.get('dias')
        hora_inicio = data.get('horaInicio')
        user_id = db.get_user_id_by_username(session['user'])
        actividad = db.get_actividad(dias, hora_inicio, user_id)
        if actividad:
            actividad_id = actividad[0]  
            db.delete_actividad_by_id(actividad_id)
        
        return jsonify({"success": True})

@app.route('/grafica')
def grafica():

    total_alumnos = 0
    total_profesores = 0
    total_funcionarios = 0
    conteo = db.count_usuarios_by_tipo()
    for tipo, total in conteo:
        if tipo == 'estudiante':
            total_alumnos = total
        elif tipo == 'profesor':
            total_profesores = total
        elif tipo == 'funcionario':
            total_funcionarios = total
    
    total_usuarios = total_alumnos + total_profesores + total_funcionarios
    

    return render_template('grafica.html', total_alumnos=total_alumnos, total_profesores=total_profesores, total_funcionarios=total_funcionarios, total_usuarios=total_usuarios)

@app.route('/integrantes/', methods=['GET', 'POST'])
def integrantes():
    integrantes = []
    page = 1
    order = "id DESC"
    filtro = ""
    
    if request.method == 'GET':
        page = request.args.get('page', 1, type=int)
        order = request.args.get('orden', 'id DESC')
        filtro = request.args.get('filtro', '')
        integrantes = db.get_users_by_filter("", "id DESC", 0, 5)
    elif request.method == 'POST':
        filtro = request.form.get('filtro')
        order = request.form.get('orden')
        page = request.form.get('page', 1, type=int)
        integrantes = db.get_users_by_filter(filtro, order, (page-1) * 5, 5)
    integrantes_json = []
    for integrante in integrantes:
        integrante_dict = {
            'id': integrante[0],
            'nombre': integrante[1].split()[0],
            'apellido': integrante[1].split()[1],
            'email': integrante[2],
            'contacto': integrante[3],
            'rut': integrante[4],
            'comuna': integrante[6],
            'tipo': integrante[7],
        }
        integrantes_json.append(integrante_dict)

    return render_template('integrantes.html', integrantes=integrantes_json, page=page, filtro=filtro, orden=order)

@app.route('/more_info/<int:user_id>')
def more_info(user_id):
    
    actividades = db.get_actividades_by_miembro_id(user_id)
    actividades_json = []
    for act in actividades:
        fotos = db.get_fotos_by_actividad_id(act[0])
        actividad = {
            'id': act[0],
            'miembro_id': act[1],
            'dias': act[2],
            'horaInicio': act[3],
            'duracion': act[4],
            'tipo': act[5],
            'nombre': act[6],
            'descripcion': act[7],
            'url': act[8],
            'fotos': [{'ruta_archivo': foto[1], 'nombre_archivo': foto[2]} for foto in fotos]
        }
        actividades_json.append(actividad)

    return render_template('more_info.html', actividades=actividades_json)

@app.route('/get/actividades')
def get_actividades():
    actividades = db.get_actividades()
    actividades_json = []
    for act in actividades:
        actividad = {
            'id': act[0],
            'miembro_id': act[1],
            'dias': act[2],
            'horaInicio': act[3],
            'duracion': act[4],
            'tipo': act[5],
            'nombre': act[6],
            'descripcion': act[7],
            'url': act[8]
        }
        actividades_json.append(actividad)

    return jsonify(actividades_json)

@app.route('/get/usuarios')
def get_usuarios():
    usuarios = db.get_users_by_filter("", "id DESC", 0, 100)
    usuarios_json = []
    for usuario in usuarios:
        usuario_dict = {
            'id': usuario[0],
            'nombre': usuario[1].split()[0],
            'apellido': usuario[1].split()[1],
            'email': usuario[2],
            'contacto': usuario[3],
            'rut': usuario[4],
            'comuna': usuario[6],
            'tipo': usuario[7],
            'fecha_registro': usuario[5].strftime("%Y-%m-%d %H:%M:%S") if usuario[5] else None
        }
        usuarios_json.append(usuario_dict)

    return jsonify(usuarios_json)

@app.route('/get/comunas')
def get_comunas():
    comunas = db.get_comunas()
    comunas_json = []
    for comuna in comunas:
        comuna_dict = {
            'id': comuna[0],
            'nombre': comuna[1]
        }
        comunas_json.append(comuna_dict)
    return jsonify(comunas_json)

@app.route('/get/comentarios/<int:actividad_id>')
def comentarios(actividad_id):
        
    comentarios = db.get_comentarios_by_actividad_id(actividad_id)
    comentarios_json = []
    for comentario in comentarios:
        comentario_dict = {
            'id': comentario[0],
            'nombre': comentario[1],
            'texto': comentario[2],
            'fecha': comentario[3] if comentario[3] else None,
            'actividad_id': comentario[4]
        }
        comentarios_json.append(comentario_dict)
    return jsonify(comentarios_json)

@app.route('/comentarios', methods=['POST'])
def crear_comentario():
    data = request.get_json()
    texto = sanitizar_input(data.get('texto'))
    nombre = sanitizar_input(data.get('nombre'))
    actividad_id = data.get('actividadId')

    if not texto or len(texto) < 5:
        return jsonify({"error": "El comentario es obligatorio y debe tener al menos 5 caracteres."}), 400
    if not nombre or len(nombre) < 3 or len(nombre) > 80:
        return jsonify({"error": "El nombre es obligatorio y debe tener entre 3 y 80 caracteres."}), 400
    
    db.create_comentario(texto, datetime.datetime.now(), nombre, actividad_id)
    return jsonify({"success": True})

@app.route('/get/usuario/<string:rut>')
def get_usuario(rut):
    usuario = db.get_user_by_rut(rut)
    if not usuario:
        return jsonify({"error": "Usuario no encontrado"}), 404
    return jsonify({
        "id": usuario[0],
        "nombre": usuario[1].split()[0],
        "apellido": usuario[1].split()[1],
        "email": usuario[2],
        "contacto": usuario[3],
        "rut": usuario[4],
        "comuna": usuario[6],
        "tipo": usuario[7],
        "fecha_registro": usuario[5].strftime("%Y-%m-%d %H:%M:%S") if usuario[5] else None
    })

@app.route('/uploads/<path:filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    app.run()
