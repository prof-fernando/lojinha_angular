import { Component, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatDivider } from '@angular/material/divider';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardAvatar,
  MatCardContent,
} from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { Produto } from '../../model/produto';
import { ProdutoService } from '../../produto-service';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-carrinho',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatDivider,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardAvatar,
    MatCardContent,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.scss',
})
export class Carrinho implements OnInit {
  quantidade: number = 0;
  produto = signal<Produto | null>(null);
  total = 0.0;

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutoService,
  ) {}

  ngOnInit(): void {
    const idProduto = this.route.snapshot.paramMap.get('id');
    this.produtoService.buscarProduto(idProduto!).subscribe((prod) => {
      this.produto.set(prod);
      this.setQuantidade(1);
    });
  }

  setQuantidade(valor: number) {
    if (valor == -1 && this.quantidade == 1) {
      return;
    }
    this.quantidade += valor;
    this.total = this.produto()!.price * this.quantidade;
  }
}
