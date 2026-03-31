import { Component, Input } from '@angular/core';
import { Produto } from '../../model/produto';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-produto-component',
  imports: [MatCardModule],
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.scss',
})
export class ProdutoComponent {
 @Input({required:true})
 produto!:Produto;
}
