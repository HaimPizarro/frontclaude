import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MsalBroadcastService, MsalService } from '@azure/msal-angular';
import {
  AuthenticationResult,
  EventMessage,
  EventType,
  InteractionStatus,
} from '@azure/msal-browser';
import { filter } from 'rxjs/operators';

interface Producto {
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class HomeComponent implements OnInit {
  loginDisplay = false;

  // Requerimiento: Lista de productos seleccionables
  productosDisponibles: Producto[] = [
    { nombre: 'Cuaderno Universitario', precio: 2500 },
    { nombre: 'Pack Lápices Pasta', precio: 1200 },
    { nombre: 'Resma de Papel A4', precio: 4500 },
    { nombre: 'Calculadora Científica', precio: 15000 },
    { nombre: 'Destacadores (4 colores)', precio: 3000 }
  ];

  compraActual: Producto[] = [];
  totalCompra: number = 0;
  mostrarResultadoFinal = false;

  constructor(
    private authService: MsalService,
    private msalBroadcastService: MsalBroadcastService
  ) {}

  ngOnInit(): void {
    this.msalBroadcastService.msalSubject$
      .pipe(
        filter((msg: EventMessage) => msg.eventType === EventType.LOGIN_SUCCESS)
      )
      .subscribe((result: EventMessage) => {
        const payload = result.payload as AuthenticationResult;
        this.authService.instance.setActiveAccount(payload.account);
      });

    this.msalBroadcastService.inProgress$
      .pipe(
        filter((status: InteractionStatus) => status === InteractionStatus.None)
      )
      .subscribe(() => {
        this.setLoginDisplay();
      });
  }

  setLoginDisplay() {
    this.loginDisplay = this.authService.instance.getAllAccounts().length > 0;
  }

  // Lógica para agregar productos
  agregarProducto(producto: Producto) {
    this.compraActual.push(producto);
    this.mostrarResultadoFinal = false;
  }

  finalizarCompra() {
    if (this.compraActual.length > 0) {
      this.totalCompra = this.compraActual.reduce((acc, p) => acc + p.precio, 0);
      this.mostrarResultadoFinal = true;
    }
  }

  vaciarCarrito() {
    this.compraActual = [];
    this.mostrarResultadoFinal = false;
    this.totalCompra = 0;
  }
}
