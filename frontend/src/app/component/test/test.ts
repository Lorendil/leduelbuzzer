import { UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [ButtonModule, UpperCasePipe, RouterLink],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test implements OnInit {
  volume = 0.5;

  soundNames: string[] = [
    'anneau',
    'baston',
    'canard',
    'champignon',
    'chat',
    'chaussette',
    'cheval',
    'chien',
    'cri_wilhelm',
    'dauphin',
    'fee_du_duel',
    'fee_navi',
    'fessee',
    'holala_1',
    'holala_2',
    'keuwa',
    'koopa_troopa',
    'mario',
    'mouton',
    'murloc',
    'objection',
    'philippe',
    'pognon',
    'poule',
    'pour_lhonneur',
    'prends_ca',
    'r2d2',
    'tigre',
    'vache',
    'waow',
    'wololo',
    'wookie',
  ];

  sounds: Record<string, HTMLAudioElement> = {};

  ngOnInit(): void {
    this.sounds = {
      anneau: new Audio('sounds/Anneau.wav'),
      baston: new Audio('sounds/Baston.wav'),
      canard: new Audio('sounds/Canard.wav'),
      champignon: new Audio('sounds/Champignon.wav'),
      chat: new Audio('sounds/Chat.wav'),
      chaussette: new Audio('sounds/Chaussette.wav'),
      cheval: new Audio('sounds/Cheval.wav'),
      chien: new Audio('sounds/Chien.wav'),
      cri_wilhelm: new Audio('sounds/Cri Wilhelm.wav'),
      dauphin: new Audio('sounds/Dauphin.wav'),
      fee_du_duel: new Audio('sounds/Fée du Duel.wav'),
      fee_navi: new Audio('sounds/Fée Navi.wav'),
      fessee: new Audio('sounds/Fessée.wav'),
      holala_1: new Audio('sounds/Holala 1.wav'),
      holala_2: new Audio('sounds/Holala 2.wav'),
      keuwa: new Audio('sounds/Keuwa.wav'),
      koopa_troopa: new Audio('sounds/Koopa Troopa.wav'),
      mario: new Audio('sounds/Mario.wav'),
      mouton: new Audio('sounds/Mouton.wav'),
      murloc: new Audio('sounds/Murloc.wav'),
      objection: new Audio('sounds/Objection.wav'),
      philippe: new Audio('sounds/Philippe.wav'),
      pognon: new Audio('sounds/Pognon.wav'),
      poule: new Audio('sounds/Poule.wav'),
      pour_lhonneur: new Audio("sounds/Pour l'honneur.wav"),
      prends_ca: new Audio('sounds/Prends ça.wav'),
      r2d2: new Audio('sounds/R2D2.wav'),
      tigre: new Audio('sounds/Tigre.wav'),
      vache: new Audio('sounds/Vache.wav'),
      waow: new Audio('sounds/Waow.wav'),
      wololo: new Audio('sounds/Wololo.wav'),
      wookie: new Audio('sounds/Wookie.wav'),
    };
  }

  onSoundTest(sound: string): void {
    const audio = this.sounds[sound];

    if (!audio) {
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.volume = this.volume;
    audio.play().catch(() => {});
  }
}
