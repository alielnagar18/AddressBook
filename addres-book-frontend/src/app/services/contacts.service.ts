import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface Contact {
  id?: number;
  fullName?: string;
  jobId?: number;
  departmentId?: number;
  mobile?: string;
  birthDate?: string;
  address?: string;
  email?: string;
  photoPath?: string;
}
export interface Job {
  id: number;
  name: string;
}
export interface Department {
  id: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class ContactsService {
api = (window as any).__env?.apiUrl || 'https://localhost:62279/api';
  constructor(private http: HttpClient) {}
  getAll(q?:string, page=1, pageSize=50, FromDate?: string, ToDate?: string){
  let params = new HttpParams().set('page', ''+page).set('pageSize',''+pageSize);
  if(q) params = params.set('q', q);
  if(FromDate) params = params.set('FromDate', FromDate);
  if(ToDate) params = params.set('ToDate', ToDate);
  return this.http.get<any>(`${this.api}/contacts`, { params });
}

  getById(id:number){ return this.http.get<Contact>(`${this.api}/contacts/${id}`); }
  create(fd: FormData){ return this.http.post<Contact>(`${this.api}/contacts`, fd); }
  update(id:number, fd: FormData){ return this.http.put<Contact>(`${this.api}/contacts/${id}`, fd); }
  delete(id:number){ return this.http.delete(`${this.api}/contacts/${id}`); }
  getJobs(){ return this.http.get<Job[]>(`${this.api}/jobs`); }
  getDepartments(){ return this.http.get<Department[]>(`${this.api}/departments`); }
}
