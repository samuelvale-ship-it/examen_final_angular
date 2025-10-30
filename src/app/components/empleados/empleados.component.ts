import { Component, OnInit } from '@angular/core';
import { Empleado, EmpleadoService } from '../../services/empleado.service';

@Component({
  selector: 'app-empleados',
  templateUrl: './empleados.component.html',
  styleUrls: ['./empleados.component.css']
})
export class EmpleadosComponent implements OnInit {
  empleados: Empleado[] = [];
  nuevoEmpleado: Empleado = { nombre: '', cargo: '', email: '' };

  constructor(private empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.empleadoService.getEmpleados().subscribe((data) => {
      this.empleados = data;
    });
  }

  agregarEmpleado(): void {
    if (this.nuevoEmpleado.nombre && this.nuevoEmpleado.cargo && this.nuevoEmpleado.email) {
      this.empleadoService.addEmpleado(this.nuevoEmpleado).subscribe(() => {
        this.cargarEmpleados();
        this.nuevoEmpleado = { nombre: '', cargo: '', email: '' };
      });
    }
  }

  eliminarEmpleado(id: number): void {
    this.empleadoService.deleteEmpleado(id).subscribe(() => {
      this.cargarEmpleados();
    });
  }
}
