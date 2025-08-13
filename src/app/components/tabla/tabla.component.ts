import { Component } from '@angular/core';
import { ProductosService } from '../../service/productos.service';

@Component({
  selector: 'app-tabla',
  standalone: true,
  imports: [],
  templateUrl: './tabla.component.html',
  styleUrl: './tabla.component.css'
})
export class TablaComponent {
  constructor(private productoServicios: ProductosService) { }

  productos: any[] = []

  ngOnInit() {
    this.productoServicios.getProductos().subscribe(data => {
      this.productos = Object.keys(data).map(key => ({
        id: key, ...data[key]
      }))
    })

  }


}

