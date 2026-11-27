import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalculadoraComponent } from './calculadora.component';

describe('CalculadoraComponent', () => {
  let fixture: ComponentFixture<CalculadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculadoraComponent);
    fixture.detectChanges();
  });

  it('permite iniciar una operación nueva después de mostrar un resultado', () => {
    clickButton('2');
    clickButton('+');
    clickButton('3');
    clickButton('=');
    clickButton('4');
    clickButton('+');
    clickButton('2');
    clickButton('=');

    expect(fixture.nativeElement.querySelector('.display').textContent.trim()).toBe('6');
  });

  it('muestra un error al dividir entre cero y permite borrar', () => {
    clickButton('8');
    clickButton('÷');
    clickButton('0');
    clickButton('=');

    expect(fixture.nativeElement.querySelector('.error').textContent).toContain(
      'No se puede dividir entre cero.',
    );

    clickButton('C');
    expect(fixture.nativeElement.querySelector('.display').textContent.trim()).toBe('0');
  });

  function clickButton(label: string): void {
    const buttons = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    ) as HTMLButtonElement[];
    const button = buttons.find(
      (candidate) =>
        candidate.textContent?.trim() === label ||
        candidate.getAttribute('aria-label') === label,
    );

    if (!button) {
      throw new Error(`No se encontró el botón "${label}".`);
    }

    button.click();
    fixture.detectChanges();
  }
});
