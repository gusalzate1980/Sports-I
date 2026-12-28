import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
interface Comment { author:string; avatar:string; text:string; age:string; }
interface Post { author:string; avatar:string; sport:string; place:string; time:string; text:string; photo:string; count:number; likes:number; comments:number; replies:Comment[]; }
@Component({selector:'app-feed',standalone:true,templateUrl:'./feed.page.html',styleUrl:'./feed.page.scss',imports:[IonContent,IonIcon,CommonModule]})
export class FeedPage implements OnInit {
 posts:Post[]=[];
 ngOnInit():void { this.loadFeed(); }
 // Cambia esta carga local por el servicio HTTP cuando el endpoint est� disponible.
 private loadFeed():void { this.posts=[
 {author:'Andr�s Torres',avatar:'photo-1500648767791-00dcc994a43e',sport:'Tenis',place:'Club El Rodeo',time:'Hoy, 10:24 a. m.',text:'Gran partido de liga hoy con el equipo. ???? �Vamos por la siguiente!',photo:'photo-1622279457486-62dcc4a431d6',count:4,likes:58,comments:12,replies:[{author:'Laura Medina',avatar:'photo-1534528741775-53994a69daeb',text:'�Qu� nivel! ???? �Cu�ndo es el pr�ximo?',age:'45 min'},{author:'Carlos Ruiz',avatar:'photo-1506794778202-cad84cf45f1d',text:'Partidazo, se not� el trabajo en la cancha. ????',age:'32 min'}]},
 {author:'Diego Morales',avatar:'photo-1506794778202-cad84cf45f1d',sport:'Ciclismo',place:'Alto de las Palmas',time:'Ayer, 6:47 p. m.',text:'Rodada incre�ble hoy. Buen clima, gran grupo y 72 km de pura energ�a. ???????',photo:'photo-1517649763962-0c623066013b',count:3,likes:42,comments:8,replies:[{author:'Mateo Gil',avatar:'photo-1500648767791-00dcc994a43e',text:'�Qu� ruta tan buena! ??',age:'1 h'}]},
 {author:'Valentina R�os',avatar:'photo-1534528741775-53994a69daeb',sport:'Running',place:'Parque Metropolitano',time:'Hoy, 8:12 a. m.',text:'10K para arrancar el d�a con toda. �A seguir sumando kil�metros! ???????',photo:'photo-1552674605-db6ffd4facb5',count:2,likes:36,comments:5,replies:[{author:'Sof�a Lara',avatar:'photo-1544005313-94ddf0286df2',text:'�Vas con toda! ??',age:'20 min'}]},
 {author:'Santiago P�rez',avatar:'photo-1507003211169-0a1dd7228f2d',sport:'F�tbol',place:'Cancha La Floresta',time:'Ayer, 9:05 p. m.',text:'Noche de f�tbol con los de siempre. Buen juego y mejor parche ???',photo:'photo-1522778119026-d647f0596c20',count:5,likes:73,comments:16,replies:[{author:'Andr�s Torres',avatar:'photo-1500648767791-00dcc994a43e',text:'La pr�xima me apunto ??',age:'12 min'}]},
 {author:'Camila G�mez',avatar:'photo-1544005313-94ddf0286df2',sport:'Nataci�n',place:'Club Acu�tico Norte',time:'Ayer, 4:30 p. m.',text:'Entrenamiento completado. Cada brazada cuenta ???????',photo:'photo-1530549387789-4c1017266635',count:2,likes:29,comments:4,replies:[{author:'Laura Medina',avatar:'photo-1534528741775-53994a69daeb',text:'�Excelente sesi�n!',age:'2 h'}]}
 ]; }
 image(photo:string,width=100):string { return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`; }
}
