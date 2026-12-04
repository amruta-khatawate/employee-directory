import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../models/employee.model';
import { environment } from '../environments/environment'; 
import { Observable } from 'rxjs';
import { NoTrailingSlashPathLocationStrategy } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class EmployeeApiServices {
    private http : HttpClient = inject(HttpClient);
    private apiURL : string = environment.apiUrl;

    getEmployees() : Observable<Employee[]>{
      return this.http.get<Employee[]>(`${this.apiURL}/employees`);
    }

    setEmployees(employees : Employee[]) : void{
      this.allEmployee = employees;
    }

    getSortColumn() : string{
      return this.setColumn;
    }

    getSortDirection() : 'asc' | 'desc'{
      return this.sortDirection;
    }

    private allEmployee : Employee[] = [];
    private searchTerm : string = '';
    private setColumn : string = '';
    private sortDirection : 'asc' | 'desc' = 'asc';

    getFilteredAndSortedEmployees() : Employee[]{
      let result = [...this.allEmployee];

      if(this.searchTerm.trim()){
        const term = this.searchTerm.toLocaleLowerCase().trim();

        result = result.filter((employee: Employee) => {
          employee.firstName.toLowerCase().includes(term) ||
          employee.lastName.toLowerCase().includes(term) ||
          employee.department.toLowerCase().includes(term) ||
          employee.email.toLowerCase().includes(term) ||
          employee.location.toLocaleLowerCase().includes(term)
        })
      }
        result = this.applySort(result);
        return result;
    }

    setSearchTerm(term :string) : void{
      this.searchTerm = term;
    }

    // getSearchTerm() : string{
    //   return this.searchTerm;
    // }

    setSort(column : string) : void{
      if(this.setColumn === column){
        this.sortDirection = this.sortDirection ==='asc' ? 'desc' : 'asc';
      }else{
        this.setColumn = column;
        this.sortDirection='asc';
      }
    }


    private applySort(employees : Employee[]) : Employee[]{
      if(!this.setColumn){
        return employees;
      }else{
        return employees.sort((a : Employee,b : Employee) => {
          const valueA = a[this.setColumn as keyof Employee];
          const valueB = b[this.setColumn as keyof Employee];

          let comparision = 0;
          if(typeof valueA === 'string' && typeof valueB === 'string'){
            comparision = valueA.toLocaleLowerCase().localeCompare(valueB.toLocaleLowerCase());
          } else if(typeof valueA === 'number' && typeof valueB === 'number'){
            comparision = valueA - valueB;
          }

          return this.sortDirection === 'desc' ? -comparision : comparision;
        })
      }
    }

    getEmployee(id: number) : Observable<Employee>{
      return this.http.get<Employee>(`${this.apiURL}/employee/${id}`);
    }

    createEmployee(employee : Employee) : Observable<Employee> {
      return this.http.post<Employee>(`${this.apiURL}/employee`, employee);
    }

    updateEmployee(employee: Employee, id : number) : Observable<Employee>{
      return this.http.put<Employee>(`${this.apiURL}/employee/${id}`, employee);
    }

    deletedEmployee(id: number) : Observable<void>{
      return this.http.delete<void>(`${this.apiURL}/employee/${id}`);
    }
}
