import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-ajout-payment',
  templateUrl: './ajout-payment.component.html',
  styleUrl: './ajout-payment.component.css'
})
export class AjoutPaymentComponent {


  PaymentForm!: FormGroup;


  constructor(private fb: FormBuilder, private paymentservice: PaymentService) {
     // Initialisation directe du formulaire ici
     this.PaymentForm = this.fb.group({
       mode: ['', Validators.required],
       montant: ['', Validators.required],
       devise: ['', Validators.required],
       date: ['', Validators.required],
       etat: ['', Validators.required]
     });
   }
 
 
    submitPayment() {
     if (this.PaymentForm.valid) {
       const formData = this.PaymentForm.value;
 
       this.paymentservice.create(formData).subscribe({
         next: (response) => {
           console.log('Données envoyées avec succès :', response);
           // Optionnel : réinitialiser le formulaire
           this.PaymentForm.reset({ avis: 0 });
         },
         error: (error) => {
           console.error('Erreur lors de l\'envoi :', error);
         },
       });
      }
    }
  
}
