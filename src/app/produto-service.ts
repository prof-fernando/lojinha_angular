import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Produto } from './model/produto';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  constructor(private http: HttpClient) {}

  // metodo que busca toos os produtos
  public buscarProdutos(): Observable<Produto[]> {
    const url = 'https://api.escuelajs.co/api/v1/products';
    return this.http.get<Produto[]>(url);
  }

  public buscarProduto(id: string): Observable<Produto> {
    const url = 'https://api.escuelajs.co/api/v1/products/' + id;

    return this.http.get<Produto>(url);
  }
}
