class CuentaCorriente extends Cuenta {
  constructor(numeroCuenta, saldo, limiteSobregiro = 0) {
    super(numeroCuenta, saldo);
    this.limiteSobregiro = limiteSobregiro;
  }

  retirar(monto) {
    if (monto > this.saldo + this.limiteSobregiro) {
      throw new Error("Límite excedido");
    }

    this.saldo -= monto;
    this.registrarMovimiento(TipoMovimiento.RETIRO, monto);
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