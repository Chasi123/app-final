import { Component } from '@angular/core';
import { ProductosService } from '../../service/productos.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {

  constructor(private productoServicios: ProductosService){}

  nombre:String = '';
  precio:number = 0;
  stock:number = 0;

  guardar(formulario: any){
    this.productoServicios.postProducto(formulario.value).subscribe(()=>{
      window.location.reload();
    })
  }


}
