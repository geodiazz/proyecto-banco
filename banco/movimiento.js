class Movimiento {
  constructor(id, tipo, valor, saldoPosterior, descripcion = "") {
    this.id = id;
    this.fechaHora = new Date();
    this.tipo = tipo;
    this.valor = valor;
    this.saldoPosterior = saldoPosterior;
    this.descripcion = descripcion;
  }
}