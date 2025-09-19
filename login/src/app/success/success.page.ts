import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-success',
  templateUrl: './success.page.html',
  styleUrls: ['./success.page.scss'],
  standalone: false,
})
export class SuccessPage implements OnInit {
  name: string = '';
  age: number | null = null;
  email: string = '';
  counter: number = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.name = params['name'];
      this.age = params['age'];
      this.email = params['email'];
    });
  }

  increaseCounter() {
    this.counter++;
  }
}
