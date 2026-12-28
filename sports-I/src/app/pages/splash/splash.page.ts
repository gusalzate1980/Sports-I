
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from '../../services/Auth/auth.service';

@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [CommonModule,IonContent],
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss']
})
export class SplashPage implements OnInit {

  splashImage: string = '';

  private readonly splashImages: string[] = [
    'assets/Splash/splash-black.png',
    'assets/Splash/splash-white.png',
    'assets/Splash/splash-orange.png'
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> 
  {

    this.selectRandomImage();

    const minimumDisplayTime = new Promise(resolve =>
      setTimeout(resolve, 5000)
    );

    const authentication = this.authService.tryAutoLogin();

    const [isAuthenticated] = await Promise.all([
      authentication,
      minimumDisplayTime
    ]);

    await this.router.navigateByUrl(
      !isAuthenticated ? '/feed' : '/login',
      { replaceUrl: true }
    );
  }

  private selectRandomImage(): void {
    const randomIndex = Math.floor(
      Math.random() * this.splashImages.length
    );

    this.splashImage = this.splashImages[randomIndex];
  }
}