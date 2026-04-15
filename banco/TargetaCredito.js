class TarjetaCredito extends Cuenta {
  constructor(numeroCuenta, cupo) {
    super(numeroCuenta, 0);
    this.cupo = cupo;
    this.deuda = 0;
    this.numeroCuotas = 0;
  }

  retirar(monto) {
    if (this.deuda + monto > this.cupo) {
      throw new Error("Cupo excedido");
    }

    this.deuda += monto;
    this.registrarMovimiento(TipoMovimiento.COMPRA_TC, monto);
  }

  comprar(monto, cuotas) {
    this.numeroCuotas = cuotas;
    this.retirar(monto);
  }

  pagar(monto) {
    this.deuda -= monto;
    this.registrarMovimiento(TipoMovimiento.PAGO_TC, monto);
  }

  calcularTasa() {
    return 0.02; // ejemplo
  }

  calcularCuotaMensual() {
    return this.deuda / this.numeroCuotas;
  }

  transferir(destino, monto) {
    if (!this.validarDestino(destino)) return;

    this.retirar(monto);
    destino.consignar(monto);
  }

  validarDestino(cuenta) {
    return cuenta instanceof Cuenta;
  }
}