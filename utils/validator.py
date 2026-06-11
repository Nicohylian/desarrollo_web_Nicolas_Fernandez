import re
import filetype

def sanitizar_input(input_str):
    if input_str is None:
        return None
    
    sanitized = input_str.strip()
    patron = r"\{\{.*?\}\}+?|<script.*?>.*?</script>|<.*?>|javascript:|data:|vbscript:|on\w+=|eval\(|expression\(|alert\(|prompt\(|confirm\("
    sanitized = re.sub(patron, 'redacted', sanitized)
    return sanitized


def validar_registro(name, last_name, email, cellphone, rut, comuna, tipo):
    if not name or not last_name or not email or not cellphone or not rut or not comuna or not tipo:
        print("Error: Todos los campos son obligatorios. Recibidos:", name, last_name, email, cellphone, rut, comuna, tipo)
        return False, "Todos los campos son obligatorios."
    if len(name) < 4:
        return False, "El nombre debe tener al menos 4 caracteres."
    if len(last_name) < 4:
        return False, "El apellido debe tener al menos 4 caracteres."
    if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
        return False, "El correo electrónico no es válido."
    if not re.match(r'^\+?(\d{2,3})?\d{9}$', cellphone):
        return False, "El número de teléfono no es válido."
    if len(rut) < 8 or re.match(r'^\d{7,8}-[0-9kK]$', rut) is None:
        return False, "El RUT no es válido."
    if tipo == "Seleccione":
        return False, "Debe seleccionar un tipo de usuario."
    if comuna == "Seleccione":
        return False, "Debe seleccionar una comuna."
    return True, None



def validar_actividad(nombre, dias, hora_inicio, duracion, tipo):
    if not nombre or not dias or not hora_inicio or not duracion or not tipo:
        return False, "Todos los campos son obligatorios."
    return True, None

def validar_img(conf_img):
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif"}
    ALLOWED_MIMETYPES = {"image/jpeg", "image/png", "image/gif"}

    # check if a file was submitted
    if conf_img is None:
        return False

    # check if the browser submitted an empty file
    if conf_img.filename == "":
        return False
    
    # check file extension
    ftype_guess = filetype.guess(conf_img)
    if ftype_guess.extension not in ALLOWED_EXTENSIONS:
        return False
    # check mimetype
    if ftype_guess.mime not in ALLOWED_MIMETYPES:
        return False
    return True