import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let service: CalculadoraService;

  beforeEach(() => {
    service = new CalculadoraService();
  });

  it('calcula las cuatro operaciones', () => {
    expect(service.calcular(8, 3, '+')).toBe(11);
    expect(service.calcular(8, 3, '−')).toBe(5);
    expect(service.calcular(8, 3, '×')).toBe(24);
    expect(service.calcular(8, 2, '÷')).toBe(4);
  });

  it('rechaza la división entre cero', () => {
    expect(() => service.calcular(8, 0, '÷')).toThrowError(
      'No se puede dividir entre cero.',
    );
  });
});
