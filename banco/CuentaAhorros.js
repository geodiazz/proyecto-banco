class CuentaAhorros extends Cuenta {
  constructor(numeroCuenta, saldo, tasaInteres = 0.01) {
    super(numeroCuenta, saldo);
    this.tasaInteres = tasaInteres;
  }

  retirar(monto) {
    if (monto > this.saldo) {
      throw new Error("Fondos insuficientes");
    }

    this.saldo -= monto;
    this.registrarMovimiento(TipoMovimiento.RETIRO, monto);
  }

  aplicarIntereses() {
    const interes = this.saldo * this.tasaInteres;
    this.saldo += interes;
  }

  calcularIntereses() {
    return this.saldo * this.tasaInteres;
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