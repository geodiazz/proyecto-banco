class Cliente extends Autenticable {
  constructor(id, identificacion, nombreCompleto, celular, usuario, contrasena) {
    super();
    this.id = id;
    this.identificacion = identificacion;
    this.nombreCompleto = nombreCompleto;
    this.celular = celular;
    this.usuario = usuario;
    this.contrasena = contrasena;
    this.intentosFallidos = 0;
    this.bloqueado = false;
    this.cuentas = [];
  }

  autenticar(usuario, contrasena) {
    if (this.bloqueado) return false;

    if (this.usuario === usuario && this.contrasena === contrasena) {
      this.resetearIntentos();
      return true;
    }

    this.incrementarIntentos();
    return false;
  }

  cambiarContrasena(oldPass, newPass) {
    if (this.contrasena === oldPass) {
      this.contrasena = newPass;
    }
  }

  incrementarIntentos() {
    this.intentosFallidos++;
    if (this.intentosFallidos >= 3) {
      this.bloqueado = true;
    }
  }

  resetearIntentos() {
    this.intentosFallidos = 0;
  }

  editarPerfil() {
    // lógica opcional
  }
}