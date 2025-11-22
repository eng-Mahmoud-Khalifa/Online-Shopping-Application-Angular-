import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-new-user',
  imports:[CommonModule, ReactiveFormsModule],
  templateUrl: './add-new-user.html',
  styleUrl: './add-new-user.css',
})
export class AddNewUser {
userForm: FormGroup;
  users: any[] = [];
  router = inject(Router);
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      lastName: ['', Validators.required],
      imageUrl: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSave() {
    if (this.userForm.invalid) return;
    this.users.push(this.userForm.value);
     localStorage.setItem('auth','true');

   this.router.navigate(['/login']);
    this.userForm.reset();
  }
}
