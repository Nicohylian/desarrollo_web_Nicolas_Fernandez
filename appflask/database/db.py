import pymysql
import json

DB_NAME = "tarea2"
DB_USERNAME = "cc5002"
DB_PASSWORD = "programacionweb"
DB_HOST = "localhost"
DB_PORT = 3306
DB_CHARSET = "utf8"

with open('database/querys.json', 'r') as querys:
    QUERY_DICT = json.load(querys)

# -- conn ---

def get_conn():
	conn = pymysql.connect(
		db=DB_NAME,
		user=DB_USERNAME,
		passwd=DB_PASSWORD,
		host=DB_HOST,
		port=DB_PORT,
		charset=DB_CHARSET
	)
	return conn

# -- querys --

def get_user_by_id(id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_user_by_id"], (id,))
	user = cursor.fetchone()
	return user

def get_user_by_email(email):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_user_by_email"], (email,))
	user = cursor.fetchone()
	return user

def get_user_by_rut(rut):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_user_by_rut"], (rut,))
	user = cursor.fetchone()
	return user

def create_user(name, last_name, email, cellphone, rut, datetime,comuna_id, tipo):
	full_name = name + " " + last_name
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["create_user"], (full_name,  email, cellphone, rut, datetime, comuna_id, tipo))
	conn.commit()


def get_users():
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_users"])
	users = list(cursor.fetchall())
	return users

	

# -- db-related functions --

def register_user(name, last_name,  email, cellphone, rut, datetime, comuna_id, tipo):
	# 1. check the email is not in use
	_email_user = get_user_by_email(email)
	if _email_user is not None:
		return False, "El correo ya esta en uso."
	# 2. check the rut is not in use
	_rut_user = get_user_by_rut(rut)
	if _rut_user is not None:
		return False, "El RUT ya esta en uso."
	# 3. create user
	create_user(name, last_name, email, cellphone, rut, datetime, comuna_id, tipo)
	return True, None


def get_user_id_by_rut(rut):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_user_by_rut"], (rut,))
	user_id = cursor.fetchone()
	return user_id[0] if user_id else None

def get_actividades():
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_actividades"])
	actividades = list(cursor.fetchall())
	return actividades

def create_actividad(nombre, descripcion, dias, hora_inicio, duracion, tipo, miembro_id, url):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["create_actividad"], (nombre, descripcion, dias, hora_inicio, duracion, tipo, miembro_id, url))
	conn.commit()
	print("Actividad creada con ID:", cursor.lastrowid)
	return cursor.lastrowid


def get_actividad_by_id(id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_actividad_by_id"], (id,))
	actividad = cursor.fetchone()
	return actividad

def get_actividades_by_miembro_id(miembro_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_actividades_by_miembro_id"], (miembro_id,))
	actividades = list(cursor.fetchall())
	return actividades

def delete_actividad_by_id(id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["delete_fotos_by_actividad_id"], (id,))
	cursor.execute(QUERY_DICT["delete_actividad_by_id"], (id,))
	conn.commit()


def get_users_by_filter(tipo, order_by, offset, limit):
	order = order_by.split()[0]
	order_dir = order_by.split()[1]
	query = "SELECT * FROM miembro WHERE 1=1 "
	if tipo and tipo != "":
		query += "AND tipo = %s "
	
	query += f"ORDER BY {order} {order_dir} "
	query += "LIMIT %s, %s"

	conn = get_conn()
	cursor = conn.cursor()
	if tipo and tipo != "":
		cursor.execute(query, (tipo, offset, limit))
	else:
		cursor.execute(query, (offset, limit))
	users = list(cursor.fetchall())
	
	return users

def get_comuna_by_name(nombre):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_comuna_by_name"], (nombre,))
	comuna = cursor.fetchone()
	return comuna

def create_foto(ruta_archivo, nombre_archivo, actividad_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["create_foto"], (ruta_archivo, nombre_archivo, actividad_id))
	conn.commit()
	return cursor.lastrowid

def get_actividad(dia, hora_inicio, miembro_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_actividad_by_day_time_and_miembro"], (dia, hora_inicio, miembro_id))
	actividad = cursor.fetchone()
	return actividad

def count_usuarios_by_tipo():
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["count_usuarios_by_tipo"])
	result = cursor.fetchall()
	return result if result else 0

def get_fotos_by_actividad_id(actividad_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_fotos_by_actividad_id"], (actividad_id,))
	fotos = list(cursor.fetchall())
	return fotos

def get_comunas():
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_comunas"])
	comunas = list(cursor.fetchall())
	return comunas

def get_comentarios_by_actividad_id(actividad_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["get_comentarios_by_actividad_id"], (actividad_id,))
	comentarios = list(cursor.fetchall())
	return comentarios

def create_comentario(texto, fecha, nombre, actividad_id):
	conn = get_conn()
	cursor = conn.cursor()
	cursor.execute(QUERY_DICT["create_comentario"], (texto, fecha, nombre, actividad_id))
	conn.commit()
	return cursor.lastrowid