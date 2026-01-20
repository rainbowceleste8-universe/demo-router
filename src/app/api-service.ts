import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  constructor(private monHttpClient: HttpClient) {}

    envoyerFormulaire(formValues: FormData) {
      return this.monHttpClient.post('http://exercice-api.loc/envoi-email.php', formValues, {
        headers: { "Authorization" : "Jcujd94Yhdkg7CzCuHF7bkYv4" },
        responseType:'text'
      });
    }

  
  
}
