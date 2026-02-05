import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { DashAdminComponent } from './components/dash-admin/dash-admin.component';
import { ProfilComponent } from './components/profil/profil.component';
import { PaymentComponent } from './components/payment/payment.component';
import { ProduitComponent } from './components/produit/produit.component';
import { ListeProduitComponent } from './components/liste-produit/liste-produit.component';
import { ContactComponent } from './components/contact/contact.component';
import { ReclamationComponent } from './components/reclamation/reclamation.component';
import { PanierComponent } from './components/panier/panier.component';
import { AjoutProductComponent } from './components/ajout-product/ajout-product.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AjoutPaymentComponent } from './components/ajout-payment/ajout-payment.component';
import { ListeComponent } from './componets/liste/liste.component';
import { AjoutReclamationComponent } from './components/ajout-reclamation/ajout-reclamation.component';
import { ListReclamationComponent } from './components/list-reclamation/list-reclamation.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    DashAdminComponent,
    ProfilComponent,
    PaymentComponent,
    ProduitComponent,
    ListeProduitComponent,
    ContactComponent,
    ReclamationComponent,
    PanierComponent,
    AjoutProductComponent,
    AjoutPaymentComponent,
    ListeComponent,
    AjoutReclamationComponent,
    ListReclamationComponent
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
