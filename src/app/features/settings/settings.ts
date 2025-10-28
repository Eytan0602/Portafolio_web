import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from '../../shared/components/icons/icon';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../core/services/toast.service';
import { User } from '../../models/user.model';
import { TECHNOLOGIES } from '../../data/technologies.data';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
imports: [CommonModule, ReactiveFormsModule, FormsModule, IconComponent],
  templateUrl: './settings.html'
})
export class SettingsComponent implements OnInit {
  settingsForm: FormGroup;
  currentUser: User | null = null;
  isLoading = false;
  selectedSkills: string[] = [];
  availableSkills = TECHNOLOGIES;
  searchSkill = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private toastService: ToastService,
    public router: Router
  ) {
    this.settingsForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9_]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      bio: [''],
      location: [''],
      website: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      github: ['', [Validators.pattern(/^https?:\/\/(www\.)?github\.com\/.+/)]],
      linkedin: ['', [Validators.pattern(/^https?:\/\/(www\.)?linkedin\.com\/.+/)]],
      twitter: ['', [Validators.pattern(/^https?:\/\/(www\.)?twitter\.com\/.+/)]]
    });
  }

  ngOnInit() {
    // usar accessor del signal
    this.currentUser = this.authService.currentUser();

    if (this.currentUser) {
      // patchValue espera keys coincidentes con el formulario
      this.settingsForm.patchValue({
        name: this.currentUser.name,
        username: this.currentUser.username,
        email: this.currentUser.email,
        bio: this.currentUser.bio || '',
        location: this.currentUser.location || '',
        website: this.currentUser.website || '',
        github: this.currentUser.github || '',
        linkedin: this.currentUser.linkedin || '',
        twitter: this.currentUser.twitter || ''
      });
      this.selectedSkills = [...(this.currentUser.skills || [])];
    } else {
      this.router.navigate(['/auth/login']);
    }
  }

  get filteredSkills() {
    if (!this.searchSkill) return this.availableSkills;
    return this.availableSkills.filter(skill => 
      skill.toLowerCase().includes(this.searchSkill.toLowerCase())
    );
  }

  toggleSkill(skill: string) {
    const index = this.selectedSkills.indexOf(skill);
    if (index > -1) {
      this.selectedSkills.splice(index, 1);
    } else {
      if (this.selectedSkills.length < 15) {
        this.selectedSkills.push(skill);
      } else {
        this.toastService.show('Máximo 15 habilidades', 'error');
      }
    }
  }

  isSkillSelected(skill: string): boolean {
    return this.selectedSkills.includes(skill);
  }

  onSubmit() {
    if (this.settingsForm.invalid) {
      this.toastService.show('Por favor completa todos los campos correctamente', 'error');
      return;
    }

    if (!this.currentUser) {
      this.toastService.show('Usuario no autenticado', 'error');
      return;
    }

    this.isLoading = true;

    const updatedData: Partial<User> = {
      ...this.settingsForm.value,
      skills: this.selectedSkills
    };

    setTimeout(() => {
      // usar la firma correcta: id + updates
      const success = this.userService.updateUser(this.currentUser!.id, updatedData);
      this.isLoading = false;

      if (success) {
        this.toastService.show('Perfil actualizado correctamente', 'success');
        this.router.navigate(['/profile', (updatedData.username ?? this.currentUser!.username)]);
      } else {
        this.toastService.show('Error al actualizar el perfil', 'error');
      }
    }, 1000);
  }

  get name() { return this.settingsForm.get('name'); }
  get username() { return this.settingsForm.get('username'); }
  get email() { return this.settingsForm.get('email'); }
}
