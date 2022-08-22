import { Component,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { IonRouterOutlet, Platform, LoadingController, ToastController } from '@ionic/angular';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  @ViewChild(IonRouterOutlet) routerOutlet: IonRouterOutlet;

  public appPages = [
    { title: 'Inbox', url: '/folder/Inbox', icon: 'mail' },
    { title: 'Outbox', url: '/folder/Outbox', icon: 'paper-plane' },
    { title: 'Favorites', url: '/folder/Favorites', icon: 'heart' },
    { title: 'Archived', url: '/folder/Archived', icon: 'archive' },
    { title: 'Trash', url: '/folder/Trash', icon: 'trash' },
    { title: 'Spam', url: '/folder/Spam', icon: 'warning' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];

   lastTimeBackPress = 0;
  timePeriodToExit = 2000;

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
     private router: Router,
     private toast: ToastController,
    private statusBar: StatusBar,
  ) {
    this.initializeApp();
  }

  initializeApp() {

    this.platform.ready().then(() => {

      this.statusBar.styleLightContent();
      setTimeout(() => {
        this.splashScreen.hide();
      }, 2000);
    });

    this.platform.backButton.subscribe(async () => {

      if (this.routerOutlet && this.routerOutlet.canGoBack()) {
        this.routerOutlet.pop();
      } else if (this.router.url === '/dashboard') {
        if (new Date().getTime() - this.lastTimeBackPress < this.timePeriodToExit) {
          //  tslint:disable-next-line: no-string-literal
          navigator['app'].exitApp(); // work in ionic 4
        } else {
          const toast = this.toast.create({
            message: `Press back again to exit App.`,
            duration: 2000,
            position: 'bottom'
          });
          this.lastTimeBackPress = new Date().getTime();
          toast.then(toast1 => toast1.present());
        }
      }

    });
  }
}
