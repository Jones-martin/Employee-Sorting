import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "salary", standalone: true, pure: true })
export class SalaryPipe implements PipeTransform {
  transform(value: number): string {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(value);
  }
}

@Pipe({ name: "employeeDate", standalone: true, pure: true })
export class EmployeeDatePipe implements PipeTransform {
  transform(value: string): string {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(new Date(value));
  }
}

@Pipe({ name: "titlecaseText", standalone: true, pure: true })
export class TitlecaseTextPipe implements PipeTransform {
  transform(value: string): string {
    return value.toLowerCase().replace(/\b\w/g, character => character.toUpperCase());
  }
}
