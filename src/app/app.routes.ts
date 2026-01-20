/*import { Routes } from '@angular/router';

// import des composants à afficher
import { Homepage } from './components/homepage/homepage';
import { QuiSommesNous } from './components/qui-sommes-nous/qui-sommes-nous';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
 définition des routes path = url différent du composent affiché
{
    path: '',
    component: Homepage
},

{
    path: 'qui-sommes-nous',
    component: QuiSommesNous
},

{
    path: 'contact',
    component: Contact
}

];
*/
import { Routes } from '@angular/router';

export const routes: Routes = [
    { 
        path: '', 
        loadComponent: () => import('./components/homepage/homepage').then(m => m.Homepage)
    },
    {
        path: 'qui-sommes-nous',
        loadComponent: () => import('./components/qui-sommes-nous/qui-sommes-nous').then(m => m.QuiSommesNous)
    },
    {
        path: 'contact',
        loadComponent: () => import('./components/contact/contact').then(m => m.Contact)
    }
];