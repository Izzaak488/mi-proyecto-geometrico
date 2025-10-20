import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../clases/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CirculoComponent implements OnInit {
  radio: number = 0;
  perimetro: number = 0;
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit() {}

  calcularPerimetro(): void {
    const circulo = new Circulo(this.radio);
    this.perimetro = circulo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}