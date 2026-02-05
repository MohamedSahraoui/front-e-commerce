
import { Component } from '@angular/core';

import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  selectedRole: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.registerForm = this.fb.group({
      nom: [''],
      localisation: [''],
      prenom: [''],
      mdp: [''],
      adresse: [''],
      role: [''],
      age:[],
      cin:[],
      priorite: [''],
      fidelite: [''],
      domaine: ['']
    });
  }

  onRoleChange(role: string) {
    this.selectedRole = role;
    this.registerForm.patchValue({ role: role });
  }

  onSubmit() {
    const formData = this.registerForm.value;

    // Nettoyage des champs non nécessaires selon le rôle
    

    this.authService.register(formData).subscribe({
      next: res => {
        console.log('Inscription réussie', res);
        alert("Inscription réussie !");
      },
      error: err => {
        console.error('Erreur lors de l\'inscription', err);
        alert("Erreur lors de l'inscription !");
      }
    });
  }
}