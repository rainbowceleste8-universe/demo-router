import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../api-service';
@Component({
  selector: 'app-envoyez-un-message',
  imports: [ReactiveFormsModule],
  templateUrl: './envoyez-un-message.html',
  styleUrl: './envoyez-un-message.scss',
})
export class EnvoyezUnMessage {
  formulaire: FormGroup;

  // Et on injecte le FormBuilder dans le constructeur
  constructor(private formBuilder: FormBuilder, private monApiService: ApiService) {
    // On initialise le formulaire avec les champs nécessaires
    this.formulaire = this.formBuilder.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      sujet: ['', [Validators.required]],
      mois_naissance: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
      // champ, valeurs par défaut, validateurs(listes de vérif)
    }); 

  }

  maFonction(e: Event): void {
    let value = (e.target as HTMLSelectElement).value;
    console.log(value);

  }

  soumettre(): void {
    if (this.formulaire.valid) {
      let formData = new FormData();
      for(let key in this.formulaire.value) {
        formData.append(key, this.formulaire.value[key]);
      }

      this.monApiService.envoyerFormulaire(formData).subscribe({
        next: (response) => {
          // option 1
         document.getElementById('monFormulaire')?.remove();
          // option2
          //document.getElementById('monFormulaire')?.classList.add('d-none');
          let maReponse = JSON.parse(response);
          if(maReponse.success) {
            // Si sucess == true,  on affiche la div qui contient la confirmation
            document.getElementById('confirmation')?.classList.remove('d-none');
          } else {
            // Si success == false, on affiche la div qui contient l'erreur
            document.getElementById('erreur')?.classList.remove('d-none');
          }
        },
        error: (err) => {
          switch(err.status) {
            case 401:
              console.log('Erreur 401: Unauthorized');
              break;
              case 403:
                console.log('Erreur 403: Forbidden');
              break;
          }
        }
        
    });

      
    
    } else {
      console.log('Formulaire invalide !');
    }
  }
}