import { Component } from '@angular/core';
import { NotreHistoire } from '../notre-histoire/notre-histoire'; 
import { NotreMission } from '../notre-mission/notre-mission';
import { NotreApproche } from '../notre-approche/notre-approche';
@Component({
  selector: 'app-qui-sommes-nous',
  imports: [NotreHistoire, NotreMission, NotreApproche],
  templateUrl: './qui-sommes-nous.html',
  styleUrl: './qui-sommes-nous.scss',
})
export class QuiSommesNous {

}
