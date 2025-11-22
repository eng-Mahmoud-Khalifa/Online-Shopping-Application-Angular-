import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';
  loading = false;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit(form: any) {
    if (form.invalid) return;

    this.loading = true;
    this.errorMsg = '';
 localStorage.setItem('auth','true');

          this.router.navigate(['/products']);
    // this.http.get<any>('https://dummyjson.com/users').subscribe({
    //   next: (res) => {
    //      const user = res.users.find((u: any) => u.username === this.username);


    //     if ( user) {
    //      localStorage.setItem('auth','true');

    //       this.router.navigate(['/products']);
    //     } else {
    //       this.errorMsg = 'Invalid username or password';
    //     }

    //     this.loading = false;
    //   },
    //   error: () => {
    //     this.errorMsg = 'Server error, try again later.';
    //     this.loading = false;
    //   },
    // });
  }
  gotoRegPage(){
          this.router.navigate(['/adduser']);

  }
}
