import { Component } from '@angular/core';
import { NosInformations } from '../nos-informations/nos-informations';
import { EnvoyezUnMessage } from '../envoyez-un-message/envoyez-un-message';

@Component({
  selector: 'app-contact',
  imports: [NosInformations, EnvoyezUnMessage],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

}
