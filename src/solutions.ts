function multiplyValue(value: number, multiplier?: number): number {
  return value * (multiplier === undefined ? 2 : multiplier);
}
// Sample Input:

console.log(multiplyValue(10));   
console.log(multiplyValue(10, 5)); 
console.log(multiplyValue(7, 0));  


function processInput(value: string | number | boolean): string | number {
  if (typeof value === "string") return value.trim().toLowerCase();
  if (typeof value === "number") return value * 10;
  return value ? "Active" : "Inactive";
}

console.log(processInput(" HELLO ")); 
console.log(processInput(10));        
console.log(processInput(true));     
console.log(processInput(false));     

function formatCoordinate(coordinate: readonly [number, number, string]): string {
  const [latitude, longitude, locationName] = coordinate;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

console.log(formatCoordinate([23.8103, 90.4125, "Dhaka"]));

function concatenateArrays<T>(...arrays: T[][]): T[] {
  return arrays.reduce<T[]>((combined, current) => combined.concat(current), []);
}
console.log(concatenateArrays([1, 2], [3, 4]));
console.log(concatenateArrays(["A", "B"], ["C", "D"]));

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  return courses.filter((course: Course) => course.isPublished && course.students >= minStudents);
}

const courses: Course[] = [
  { title: "TypeScript", students: 120, isPublished: true },
  { title: "React", students: 80, isPublished: true },
  { title: "Node.js", students: 40, isPublished: false }
];
getPopularCourses(courses, 80);

function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item: T) => item[key]);
}

console.log(pluckValues(courses, "title"));
console.log(pluckValues(courses, "students"));

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}


class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}


const employee = new Employee("Mahmud", 30000);
console.log(employee.getDetails());

const manager = new Manager("Rahim", 50000, "Development");
console.log(manager.getDetails());
console.log(manager.getRoleInfo());

function validateAgeAsync(age: number): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    if (age < 18) {
      reject(new Error("Access Denied: Must be 18 or older"));
      return;
    }
    setTimeout(() => resolve("Access Granted"), 1000);
  });
}


validateAgeAsync(20)
  .then((result) => console.log(result))
  .catch((error: Error) => console.log(error.message));

validateAgeAsync(15)
  .then((result) => console.log(result))
  .catch((error: Error) => console.log(error.message));