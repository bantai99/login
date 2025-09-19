import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  name: string = '';
  age: number | null = null;
  email: string = '';
  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private navCtrl: NavController) {}

  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.navCtrl.navigateForward('/success', {
        queryParams: {
          name: this.name,
          age: this.age,
          email: this.email
        }
      });
    } else {
      this.message = 'Invalid Username or Password';
    }
  }
}
