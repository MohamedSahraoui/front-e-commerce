import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReclamationService } from '../../services/reclamation.service';

@Component({
  selector: 'app-ajout-reclamation',
  templateUrl: './ajout-reclamation.component.html',
  styleUrls: ['./ajout-reclamation.component.css']
})
export class AjoutReclamationComponent {

  ReclamationForm!: FormGroup;

  constructor(private fb: FormBuilder, private reclamationservice: ReclamationService) {
    this.ReclamationForm = this.fb.group({
      avis: ['', Validators.required],
      date: ['', Validators.required],
      objet: ['', Validators.required]
    });
  }

  submitReclamation() {
    if (this.ReclamationForm.valid) {
      const formData = this.ReclamationForm.value;

      this.reclamationservice.add(formData).subscribe({
        next: (response) => {
          console.log('Données envoyées avec succès :', response);
          this.ReclamationForm.reset();
        },
        error: (error) => {
          console.error('Erreur lors de l\'envoi :', error);
        },
      });
    }
  }
}
