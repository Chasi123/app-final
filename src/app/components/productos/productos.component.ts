import { Component } from '@angular/core';
import { FormularioComponent } from "../formulario/formulario.component";
import { TablaComponent } from "../tabla/tabla.component";

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormularioComponent, TablaComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

}
