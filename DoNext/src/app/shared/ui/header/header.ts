import { Component } from '@angular/core';
import { UserState } from '../../../core/state/user-state';
import { User } from '../../../core/services/user/user';
import { Router } from '@angular/router';
import { SweetAlert } from '../../services/sweet-alert';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(
    public userState: UserState,
    private userService: User,
    private router: Router,
    private swal: SweetAlert
  ) {
    
  }

  async logout() {
    const confirmed = await this.swal.confirm(
      'You will be signed out of your account.',
      'Logout'
    );

    if (!confirmed) return;

    this.userService.logout().subscribe(() => {
      this.userState.logout();
      this.router.navigate(['']);
    });
  }
}
