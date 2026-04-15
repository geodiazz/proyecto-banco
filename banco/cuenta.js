class Cuenta extends Transaccion {
  constructor(numeroCuenta, saldo = 0, estado = EstadoCuenta.ACTIVA) {
    super();

    if (new.target === Cuenta) {
      throw new Error("Clase abstracta");
    }

    this.numeroCuenta = numeroCuenta;
    this.saldo = saldo;
    this.fechaApertura = new Date();
    this.estado = estado;
    this.movimientos = [];
  }

  consultarSaldo() {
    return this.saldo;
  }

  consignar(monto) {
    this.saldo += monto;
    this.registrarMovimiento(TipoMovimiento.CONSIGNACION, monto);
  }

  retirar(monto) {
    throw new Error("Debe implementarse en subclase");
  }

  obtenerMovimientos() {
    return this.movimientos;
  }

  registrarMovimiento(tipo, monto) {
    const movimiento = new Movimiento(
      Date.now(),
      tipo,
      monto,
      this.saldo
    );
    this.movimientos.push(movimiento);
  }
}