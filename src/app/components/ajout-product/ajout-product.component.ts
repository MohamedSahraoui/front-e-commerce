import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProduitService } from '../../services/produit.service';

@Component({
  selector: 'app-ajout-product',
  templateUrl: './ajout-product.component.html',
  styleUrl: './ajout-product.component.css'
})
export class AjoutProductComponent {

  ProduitForm!: FormGroup;


 constructor(private fb: FormBuilder, private produitservice: ProduitService) {
    // Initialisation directe du formulaire ici
    this.ProduitForm = this.fb.group({
      nom: ['', Validators.required],
      categorie: ['', Validators.required],
      prix: ['', Validators.required],
    });
  }


   submitProduit() {
    if (this.ProduitForm.valid) {
      const formData = this.ProduitForm.value;

      this.produitservice.create(formData).subscribe({
        next: (response) => {
          console.log('Données envoyées avec succès :', response);
          // Optionnel : réinitialiser le formulaire
          this.ProduitForm.reset({ avis: 0 });
        },
        error: (error) => {
          console.error('Erreur lors de l\'envoi :', error);
        },
      });
    }
  }

}
