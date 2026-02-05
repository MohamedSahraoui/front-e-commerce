import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { ProfilComponent } from './components/profil/profil.component';
import { ProduitComponent } from './components/produit/produit.component';
import { ContactComponent } from './components/contact/contact.component';
import { DashAdminComponent } from './components/dash-admin/dash-admin.component';
import { AjoutProductComponent } from './components/ajout-product/ajout-product.component';
import { AjoutPaymentComponent } from './components/ajout-payment/ajout-payment.component';
import { ListeProduitComponent } from './components/liste-produit/liste-produit.component';
import { AjoutReclamationComponent } from './components/ajout-reclamation/ajout-reclamation.component';
import { ListReclamationComponent } from './components/list-reclamation/list-reclamation.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // redirige vers login
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'profil', component: ProfilComponent },
  { path: 'produit', component: ProduitComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'dash-admin', component: DashAdminComponent },
  { path: 'ajout-product', component: AjoutProductComponent },
  { path: 'ajout-payment', component: AjoutPaymentComponent },
  { path: 'lpro', component: ListeProduitComponent },
  { path: 'ajout-reclam', component: AjoutReclamationComponent },
  { path: 'lrec', component: ListReclamationComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
