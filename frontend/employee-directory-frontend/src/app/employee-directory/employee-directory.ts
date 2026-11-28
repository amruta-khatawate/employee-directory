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
  allEmployees = signal<Employee[]>([]);
  searchTerm = signal('');
  filterDepartmnet = signal('ALL');
  filterStatus = signal('ALL');
  filterLocation = signal('ALL');


  employees = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const employees = this.allEmployees();
    // const department = this.filterDepartmnet();
    // const status = this.filterStatus();
    // const location = this.filterLocation();
    // console.log(department + status + location)

    if (!term) {
      return employees;
    }
    // if(department || status || location){
    //   return employees.filter((employee : Employee) => {
    //     (department === 'ALL' || employee.department === department) &&
    //     (status === 'ALL' || employee.status === status) &&
    //     (location === 'ALL' ||employee.location === location) 
    //   })
    // }
    return employees.filter((employee: Employee) => 
      employee.firstName.toLowerCase().includes(term) ||
      employee.lastName.toLowerCase().includes(term) ||
      employee.department.toLowerCase().includes(term) ||
      employee.email.toLowerCase().includes(term) || 
      employee.location.toLocaleLowerCase().includes(term) 
      
    );
  });
  isLoading = signal(true);

  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(
      (term) => {
        this.searchTerm.set(term);
      }
    );

    this.employeeService.getEmployees().subscribe({
      next:(response : Employee[]) => {
        this.allEmployees.set(response);
        this.isLoading.set(false);
      },
      error:(error : any) => {
        console.error("Error fecthing the Employee list" + error);
        this.isLoading.set(false);
      }
      
    })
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

