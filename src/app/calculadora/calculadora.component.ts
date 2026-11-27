import { Component } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  styleUrl: './calculadora.component.css',
  templateUrl: './calculadora.component.html',
})
export class CalculadoraComponent {
  entrada = '0';
  mensajeError: string | null = null;

  private primerOperando: number | null = null;
  private operadorPendiente: Operador | null = null;
  private reemplazarEntrada = false;

  constructor(private readonly calculadora: CalculadoraService) {}

  ingresarDigito(digito: string): void {
    this.limpiarError();

    if (this.reemplazarEntrada) {
      this.entrada = digito;
      this.reemplazarEntrada = false;
    } else if (this.entrada === '0') {
      this.entrada = digito;
    } else {
      this.entrada += digito;
    }
  }

  ingresarDecimal(): void {
    this.limpiarError();

    if (this.reemplazarEntrada) {
      this.entrada = '0.';
      this.reemplazarEntrada = false;
    } else if (!this.entrada.includes('.')) {
      this.entrada += '.';
    }
  }

  seleccionarOperador(operador: Operador): void {
    if (this.mensajeError) {
      return;
    }

    const valorActual = Number(this.entrada);
    if (this.operadorPendiente && !this.reemplazarEntrada) {
      if (!this.ejecutarCalculo(valorActual)) {
        return;
      }
    } else if (this.primerOperando === null) {
      this.primerOperando = valorActual;
    }

    this.operadorPendiente = operador;
    this.reemplazarEntrada = true;
  }

  calcularResultado(): void {
    if (this.primerOperando === null || this.operadorPendiente === null) {
      return;
    }

    if (this.ejecutarCalculo(Number(this.entrada))) {
      this.primerOperando = null;
    }
  }

  borrar(): void {
    this.entrada = '0';
    this.mensajeError = null;
    this.primerOperando = null;
    this.operadorPendiente = null;
    this.reemplazarEntrada = false;
  }

  private ejecutarCalculo(segundoOperando: number): boolean {
    const primerOperando = this.primerOperando;
    const operador = this.operadorPendiente;
    if (primerOperando === null || operador === null) {
      throw new Error('No hay una operación pendiente para calcular.');
    }

    try {
      const resultado = this.calculadora.calcular(
        primerOperando,
        segundoOperando,
        operador,
      );
      this.entrada = this.formatearResultado(resultado);
      this.primerOperando = resultado;
      this.operadorPendiente = null;
      this.reemplazarEntrada = true;
      return true;
    } catch (error) {
      if (!(error instanceof RangeError)) {
        throw error;
      }

      this.mensajeError = error.message;
      this.entrada = 'Error';
      this.primerOperando = null;
      this.operadorPendiente = null;
      this.reemplazarEntrada = true;
      return false;
    }
  }

  private formatearResultado(resultado: number): string {
    return Number.isFinite(resultado)
      ? Number(resultado.toPrecision(12)).toString()
      : resultado.toString();
  }

  private limpiarError(): void {
    if (this.mensajeError) {
      this.borrar();
    }
  }
}
