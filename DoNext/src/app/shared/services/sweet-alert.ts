import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class SweetAlert {
  private toast = Swal.mixin({
    toast: true,
    position: 'bottom-end',
    showConfirmButton: false,
    timer: 3000,
    heightAuto: false,
    timerProgressBar: true,
    color: '#fff',
    customClass: {
      popup: 'rounded-2xl shadow-xl h-[120px]',
    },
  });

  success(message: string, title: string = 'Success'): void {
    this.toast.fire({
      icon: 'success',
      title,
      text: message,
      background: '#009F93',
      iconColor: '#fff',
    });
  }

  error(message: string, title: string = 'Error'): void {
    this.toast.fire({
      icon: 'error',
      title,
      text: message,
      background: '#93032E',
      iconColor: '#fff',
    });
  }

  info(message: string, title: string = 'Info'): void {
    this.toast.fire({
      icon: 'info',
      title,
      text: message,
      background: '#037171',
      iconColor: '#fff',
    });
  }

  async confirm(
    message: string,
    title: string = 'Are you sure?'
  ): Promise<boolean> {

    const result = await Swal.fire({
      title,
      text: message,
      icon: 'question',
      background: '#037171',
      color: '#fff',

      showCancelButton: true,

      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel',

      confirmButtonColor: '#009F93',
      cancelButtonColor: '#93032E',

      iconColor: '#fff',

      customClass: {
        popup: 'rounded-2xl',
      },
    });

    return result.isConfirmed;
  }
}
