import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: FormGroup;
  selectedRole: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      
      mdp: [''],
      adresse: [''],
     
    });
  }

  onSubmit() {
    const formData = this.loginForm.value;

    // Nettoyage des champs non nécessaires selon le rôle
    

    this.authService.login(formData).subscribe({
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


