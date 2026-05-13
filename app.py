from flask import jsonify, redirect, render_template, Flask, request, session
from database import db
from utils.validator import validar_registro, validar_login, validar_actividad, validar_img
import datetime
import os
import hashlib
from werkzeug.utils import secure_filename
import filetype

UPLOAD_FOLDER = 'static/uploads'

app = Flask(__name__)

app.secret_key = "s3cr3t_k3y"
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/')
def index():
    if 'user' in session:
        return render_template('index.html', user=session['user'])
    return render_template('index.html', user=None)

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form.get('usuario')
        password = request.form.get('contrasenna')
        is_valid, error_message = validar_login(username, password)
        if not is_valid:
            return render_template('login.html', error=error_message)
        else:
            status, msg = db.login_user(username, password)
            if not status:
                return render_template('login.html', error=msg) 
            session['user'] = username
            return render_template('index.html', user=username)

    return render_template('login.html')

@app.route('/logout')
def logout():
    session.pop('user', None)
    return render_template('index.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        # Handle registration logic here
        name = request.form.get('nombre')
        last_name = request.form.get('apellido')
        username = request.form.get('usuario')
        password = request.form.get('contrasenna')
        email = request.form.get('email')
        cellphone = request.form.get('contacto')
        rut = request.form.get('rut')
        comuna = request.form.get('comuna')
        tipo = request.form.get('tipo')
        valido, error_message = validar_registro(name, last_name, username, password, email, cellphone, rut, comuna, tipo)
        if valido:
            comuna_data = db.get_comuna_by_name(comuna)
            if comuna_data is None:
                return render_template('register.html', error="Comuna no encontrada.")
            comuna_id = comuna_data[0]  # Assuming the first column is the ID
            status, msg = db.register_user(name, last_name, username, password, email, cellphone, rut, datetime.datetime.now(), comuna_id, tipo)
            if not status:
                return render_template('register.html', error=msg)
            session['user'] = username
            return render_template('index.html', user=username)
        else:
            print(error_message)
            return render_template('register.html', error=error_message)
    elif request.method == 'GET':
        pass

    return render_template('register.html')

@app.route('/actividades', methods=['DELETE', 'GET', 'POST'])
def actividades():
    print("SESSION:", dict(session))
    if 'user' not in session:
        return redirect('/login')
    
    user = session['user']
    if request.method == "GET":
        
        
        user_id = db.get_user_id_by_username(user)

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
            

        return render_template('actividades.html', user=user, actividades=actividades_json)
    elif request.method == "POST":
        print("POST request received")
        print(session["user"])
        nombre = request.form.get('nombre-actividad')
        descripcion = request.form.get('descripcion-actividad')
        dias = request.form.getlist('dias')
        hora_inicio = request.form.get('hora-inicio')
        duracion = request.form.get('hora-fin')
        tipo = request.form.get('tipo-actividad')
        url = request.form.get('url')
        archivos = request.files.getlist('archivo')

        duracion = (datetime.datetime.strptime(duracion, "%H:%M") - datetime.datetime.strptime(hora_inicio, "%H:%M")).seconds // 60

        valido, error_message = validar_actividad(nombre, dias, hora_inicio, duracion, tipo)
        archivo_valido = True
        for archivo in archivos:
            if not validar_img(archivo):
                archivo_valido = False
                break
        
        if not valido or not archivo_valido:
            return render_template('actividades.html', error=error_message, user=user)
        for dia in dias:
            user_id = db.get_user_id_by_username(user)
            vieja_actividad = db.get_actividad(dia, hora_inicio, user_id)
            if vieja_actividad:
                return render_template('actividades.html', error="Ya existe una actividad en ese día y hora.")
            
            db.create_actividad(nombre, descripcion, dia, hora_inicio, duracion, tipo, user_id, url)
            id, _, _, _, _, _, _, _ = db.get_actividad(dia, hora_inicio, user_id)
            for archivo in archivos:
                _filename = hashlib.sha256(
                    secure_filename(archivo.filename) # nombre del archivo
                    .encode("utf-8") # encodear a bytes
                    ).hexdigest()
                kind = filetype.guess(archivo.stream.read())

                archivo.stream.seek(0)

                _extension = kind.extension
                img_filename = f"{_filename}.{_extension}"

                # 2. save img as a file
                archivo.save(os.path.join(app.config["UPLOAD_FOLDER"], img_filename))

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
    actividades = db.get_actividades(100)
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
    

    return render_template('grafica.html', actividades=actividades_json,  total_alumnos=total_alumnos, total_profesores=total_profesores, total_funcionarios=total_funcionarios, total_usuarios=total_usuarios, user=session['user'] if 'user' in session else None)

@app.route('/integrantes/', methods=['GET', 'POST'])
def integrantes():
    integrantes = []
    page = 1
    order = "id DESC"
    filtro = ""
    print("PAGE:", page)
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
            'username': integrante[2],
            'contrasena': integrante[3],
            'email': integrante[4],
            'contacto': integrante[5],
            'comuna': integrante[8],
            'tipo': integrante[9],
        }
        integrantes_json.append(integrante_dict)

    return render_template('integrantes.html', user=session['user'] if 'user' in session else None, integrantes=integrantes_json, page=page, filtro=filtro, orden=order)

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

    return render_template('more_info.html', actividades=actividades_json, user=session['user'] if 'user' in session else None)


if __name__ == '__main__':
    app.run(debug=True)
