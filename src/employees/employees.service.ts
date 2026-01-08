import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Employee } from './entities/employee.entity';

@Injectable()
export class EmployeesService {
    // Fix: Explicitly define the type as an array of CreateEmployeeDto
    private employees: Employee[] = [];

    create(createEmployeeDto: CreateEmployeeDto) {
        // 1. Create a new entry
        // 1. Calculate the new ID (current count + 1)
        const newId = this.employees.length + 1;
        // 2. Create the full entity by combining the ID with the user's data
        const newEmployee: Employee = {
            id: newId,
            ...createEmployeeDto, // Spread operator copies name, email, role
        };
        this.employees.push(newEmployee);

        // 2. Return the data so we can see it in the response
        return createEmployeeDto;
    }
    findAll() {
        // Simply return the whole array
        return this.employees;
    }

    findOne(id: number) {
        // Find the employee by ID
        return this.employees.find(employee => employee.id === id);
    }
}