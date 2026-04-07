import { Component, Input } from '@angular/core';
import { Produto } from '../../model/produto';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-produto-component',
  imports: [MatCardModule, MatDividerModule, CurrencyPipe, MatButtonModule, RouterModule],
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.scss',
})
export class ProdutoComponent {
  @Input({ required: true })
  produto!: Produto;
}
