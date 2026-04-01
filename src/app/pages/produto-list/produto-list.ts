import { Component, signal } from '@angular/core';
import { Produto } from '../../model/produto';
import { ProdutoService } from '../../produto-service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProdutoComponent } from '../../components/produto-component/produto-component';

@Component({
  selector: 'app-produto-list',
  imports: [MatProgressSpinnerModule, 
    ProdutoComponent
  ],
  templateUrl: './produto-list.html',
  styleUrl: './produto-list.scss',
})
export class ProdutoList {
loading = signal<boolean>(true);
  produtos:any;
  constructor(private produtoService: ProdutoService){
    produtoService.buscarProdutos()
    .subscribe( (resposta:Produto[])=>{
      this.loading.set(false);
      this.produtos = resposta;
    } );
  }
}
