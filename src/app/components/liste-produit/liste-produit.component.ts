import { Component } from '@angular/core';
import { ProduitService } from '../../services/produit.service';

@Component({
  selector: 'app-liste-produit',
  templateUrl: './liste-produit.component.html',
  styleUrl: './liste-produit.component.css'
})
export class ListeProduitComponent {

  produits: any[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.getAllProduits();
  }

  getAllProduits(): void {
    this.produitService.getProduits().subscribe(
      (data) => {
        this.produits = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des produits :', error);
      }
    );
  }

  delete(id:number){
    this.produitService.delete(id).subscribe (() => {
       this.getAllProduits();
    });
  }
}

