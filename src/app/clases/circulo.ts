import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  constructor(public radio: number) {
    super('Círculo');
  }

  calcularPerimetro(): number {
    return Math.PI * this.radio;
  }
}