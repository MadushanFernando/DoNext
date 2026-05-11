import { Component } from '@angular/core';
import { UserState } from '../../../core/state/user-state';
import { User } from '../../../core/services/user/user';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(
    public userState: UserState,
    private userService: User
  ) {
    
  }

  logout() {
    this.userService.logout().subscribe(() => {
      this.userState.logout();
    });
  }
}
