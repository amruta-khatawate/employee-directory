import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Employee } from '../models/employee.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { EmployeeApiServices } from '../service/employee-api-services';


@Component({
  selector: 'app-employee-directory',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-directory.html',
  styleUrl: './employee-directory.css',
})
export class EmployeeDirectory implements OnInit{

  private employeeService : EmployeeApiServices = inject(EmployeeApiServices);
  private searchSubject : Subject<string> = new Subject<string>();
  filterDepartmnet = signal('ALL');
  filterStatus = signal('ALL');
  filterLocation = signal('ALL');
  isLoading = signal(true);
  totalCount : number = 0;
  errorMessage : string = '';


  employees = signal<Employee[]>([]);

  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(
      (term) => {
        this.employeeService.setSearchTerm(term);
        this.refreshEmployees();
      }
    );

    this.employeeService.getEmployees().subscribe({
      next:(response : Employee[]) => {
        this.employeeService.setEmployees(response);
         this.refreshEmployees();
         this.totalCount = response.length;
        this.isLoading.set(false);
      },
      error:(error : any) => {
        console.error("Error fecthing the Employee list" + error);
        this.errorMessage = "Error fetching the Employee list. Please try again later.";
        this.isLoading.set(false);
      }
      
    })
  }


  private refreshEmployees() : void {
    this.employees.set(this.employeeService.getFilteredAndSortedEmployees());
  }

  get sortColumn() : string{
    return this.employeeService.getSortColumn();
  }

  get sortDirection() : 'asc' | 'desc'{
    return this.employeeService.getSortDirection();
  }

  onSort(column : string) : void{
    this.employeeService.setSort(column);
    this.refreshEmployees();
  }

  departments: string[] = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'];
  locations : string[] = ['New York', 'San Francisco', 'London', 'Bangalore', 'Singapore'];
  designations : string[] = [
    'Software Engineer',
    'Senior Software Engineer',
    'Tech Lead',
    'Engineering Manager',
    'Product Manager',
    'Designer',
    'Senior Designer',
    'Marketing Specialist',
    'Marketing Manager',
    'Sales Representative',
    'Sales Manager',
    'HR Specialist',
    'HR Manager',
    'Accountant',
    'Finance Manager',
    'Operations Analyst',
    'Operations Manager'];

    statuses : string[] = ['Active', 'On-Leave', 'Terminated'];


  onSearch(term : string) : void{
    this.searchSubject.next(term);
  }
  
}

