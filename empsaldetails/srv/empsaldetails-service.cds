using { employee.db as db } from '../db/schema';

service EmployeeService {
    @data.draft.enabled
        entity Employees as projection on db.Employees;
}