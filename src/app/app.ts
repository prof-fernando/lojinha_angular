import { Component, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterOutlet } from '@angular/router';
import { ProdutoService } from './produto-service';
import { Produto } from './model/produto';
import { ProdutoComponent } from './components/produto-component/produto-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatProgressSpinnerModule, ProdutoComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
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
