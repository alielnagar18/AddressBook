import { Component, OnInit } from '@angular/core';
import { ContactsService } from '../services/contacts.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contacts-list',
  templateUrl: './contacts-list.component.html'
})
export class ContactsListComponent implements OnInit {

  items: any[] = [];
  q: string = '';
  FromDate?: string;
  ToDate?: string;

  jobs: any[] = [];
  departments: any[] = [];

  // Modal
  modalVisible = false;
  modalMode: 'edit' | 'create' = 'create';
  modalModel: any = {};
  modalFile?: File;

  apiBase = '';

  constructor(private svc: ContactsService, private router: Router) {
    this.apiBase = (this.svc as any).api?.replace('/api', '') || window.location.origin;
  }

  ngOnInit() {
    this.reload();

    this.svc.getJobs().subscribe(j => this.jobs = j);
    this.svc.getDepartments().subscribe(d => this.departments = d);
  }

  reload() {
    this.svc.getAll(this.q, 1, 50, this.FromDate, this.ToDate)
      .subscribe(res => this.items = res.items || []);
  }

  search() {
    this.reload();
  }

  remove(id: number) {
    if (confirm("Delete contact?")) {
      this.svc.delete(id).subscribe(() => this.reload());
    }
  }

  openCreate() {
    this.modalMode = 'create';
    this.modalModel = {};
    this.modalFile = undefined;
    this.modalVisible = true;
  }

  openEdit(item: any) {
    this.modalMode = 'edit';
    this.modalModel = { ...item };
    this.modalFile = undefined;
    this.modalVisible = true;
  }

  closeModal() {
    this.modalVisible = false;
  }

  onModalFile(e: any) {
    this.modalFile = e.target.files[0];
  }

  saveFromModal(e: Event) {
    e.preventDefault();

    if (!this.modalModel.jobId || !this.modalModel.departmentId) {
      alert('Please select Job and Department.');
      return;
    }

    const fd = new FormData();
    fd.append('FullName', this.modalModel.fullName || '');
    fd.append('JobId', this.modalModel.jobId);
    fd.append('DepartmentId', this.modalModel.departmentId);
    fd.append('Mobile', this.modalModel.mobile || '');
    fd.append('Email', this.modalModel.email || '');
    fd.append('Address', this.modalModel.address || '');

    if (this.modalModel.birthDate) {
      fd.append('BirthDate', new Date(this.modalModel.birthDate).toISOString());
    }

    if (this.modalFile) {
      fd.append('photo', this.modalFile, this.modalFile.name);
    }

    if (this.modalMode === 'edit') {
      this.svc.update(this.modalModel.id, fd).subscribe({
        next: () => { this.closeModal(); this.reload(); },
        error: err => alert('Save failed')
      });
    } else {
      this.svc.create(fd).subscribe({
        next: () => { this.closeModal(); this.reload(); },
        error: err => alert('Create failed')
      });
    }
  }
}
