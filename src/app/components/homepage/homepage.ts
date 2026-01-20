import { Component } from '@angular/core';
import { NotreEquipe } from '../notre-equipe/notre-equipe';
import { NosRealisations } from '../nos-realisations/nos-realisations';
@Component({
  selector: 'app-homepage',
  imports: [NotreEquipe, NosRealisations],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage {

}
