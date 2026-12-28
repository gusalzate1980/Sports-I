import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
@Component({ selector:'app-tab-placeholder', standalone:true, imports:[IonContent,IonIcon], template:`<ion-content [fullscreen]="true"><section class="placeholder"><ion-icon [name]="icon"></ion-icon><h1>{{ title }}</h1><p>Pronto podrás descubrir todo lo que pasa aquí.</p></section></ion-content>`, styles:[`ion-content{--background:#090a0c;--color:#fff}.placeholder{min-height:100%;display:grid;align-content:center;justify-items:center;gap:12px;padding:24px;text-align:center}ion-icon{color:#ff6b00;font-size:50px}h1{margin:0;font-size:26px}p{color:#a5a6ad}`] })
export class TabPlaceholderPage { private readonly route=inject(ActivatedRoute); readonly title=this.route.snapshot.data['title'] as string; readonly icon=this.route.snapshot.data['icon'] as string; }
