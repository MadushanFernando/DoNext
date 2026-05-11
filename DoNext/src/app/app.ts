import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserState } from './core/state/user-state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'DoNext';
  constructor(private userState: UserState) {}
  
  ngOnInit() {
    this.userState.checkSession();
  }
}
