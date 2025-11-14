import { Component, OnInit } from '@angular/core';
import { ContactsService, Job, Department } from '../services/contacts.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html'
})
export class ContactFormComponent implements OnInit {
  model: any = {};
  isEdit = false;
  file?: File;
  jobs: Job[] = [];
  departments: Department[] = [];
  apiBase = (window as any).__env?.apiUrl?.replace('/api','') || 'https://localhost:62279';

  constructor(
    private svc: ContactsService,
    private ar: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Load dropdowns
    this.svc.getJobs().subscribe(list => this.jobs = list);
    this.svc.getDepartments().subscribe(list => this.departments = list);

    const id = this.ar.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.svc.getById(+id).subscribe(res => {
        this.model = res || {};
      });
    }
  }

  onFile(e: any) {
    this.file = e.target.files[0];
  }

  onSubmit(e: Event) {
    e.preventDefault();

    if (!this.model.jobId || !this.model.departmentId) {
      alert('Please select Job and Department.');
      return;
    }

    const fd = new FormData();
    fd.append('FullName', this.model.fullName || '');
    fd.append('JobId', this.model.jobId);
    fd.append('DepartmentId', this.model.departmentId);
    fd.append('Mobile', this.model.mobile || '');
    fd.append('Email', this.model.email || '');
    fd.append('Address', this.model.address || '');

    if (this.model.birthDate) {
      fd.append('BirthDate', new Date(this.model.birthDate).toISOString());
    }

    if (this.file) {
      fd.append('photo', this.file, this.file.name);
    }

    if (this.isEdit) {
      this.svc.update(this.model.id, fd).subscribe({
        next: () => this.router.navigate(['/contacts']),
        error: err => alert('Update failed')
      });
    } else {
      this.svc.create(fd).subscribe({
        next: () => this.router.navigate(['/contacts']),
        error: err => alert('Create failed')
      });
    }
  }
}
