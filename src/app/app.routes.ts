import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { filter } from 'rxjs';
import { Filme } from './Pages/filme/filme';
import { Serie } from './Pages/serie/serie';

export const routes: Routes = [
    {path: '', component:Home},
    {path: 'filme',component: Filme},
    {path: 'serie',component: Serie}
];
