import { Routes } from '@angular/router';
import { ProdutoList } from './pages/produto-list/produto-list';
import { Carrinho } from './pages/carrinho/carrinho';

export const routes: Routes = [
    {
        path : '',
        component: ProdutoList

    },
    {
        path : 'carrinho',
        component: Carrinho

    },
    {
        path: '**',
        component: ProdutoList
    }
];
