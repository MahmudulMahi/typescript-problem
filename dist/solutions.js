"use strict";
function multiplyValue(value, multiplier) {
    return value * (multiplier === undefined ? 2 : multiplier);
}
// Sample Input:
console.log(multiplyValue(10));
console.log(multiplyValue(10, 5));
console.log(multiplyValue(7, 0));
function processInput(value) {
    if (typeof value === "string")
        return value.trim().toLowerCase();
    if (typeof value === "number")
        return value * 10;
    return value ? "Active" : "Inactive";
}
console.log(processInput(" HELLO "));
console.log(processInput(10));
console.log(processInput(true));
console.log(processInput(false));
function formatCoordinate(coordinate) {
    const [latitude, longitude, locationName] = coordinate;
    return `Location: ${locationName} (${latitude}, ${longitude})`;
}
console.log(formatCoordinate([23.8103, 90.4125, "Dhaka"]));
function concatenateArrays(...arrays) {
    return arrays.reduce((combined, current) => combined.concat(current), []);
}
console.log(concatenateArrays([1, 2], [3, 4]));
console.log(concatenateArrays(["A", "B"], ["C", "D"]));
function getPopularCourses(courses, minStudents) {
    return courses.filter((course) => course.isPublished && course.students >= minStudents);
}
const courses = [
    { title: "TypeScript", students: 120, isPublished: true },
    { title: "React", students: 80, isPublished: true },
    { title: "Node.js", students: 40, isPublished: false }
];
getPopularCourses(courses, 80);
function pluckValues(items, key) {
    return items.map((item) => item[key]);
}
console.log(pluckValues(courses, "title"));
console.log(pluckValues(courses, "students"));
class Employee {
    constructor(name, baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
    getDetails() {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}
class Manager extends Employee {
    constructor(name, baseSalary, department) {
        super(name, baseSalary);
        this.department = department;
    }
    getRoleInfo() {
        return `Manager of ${this.department}: ${this.name}`;
    }
}
const employee = new Employee("Mahmud", 30000);
console.log(employee.getDetails());
const manager = new Manager("Rahim", 50000, "Development");
console.log(manager.getDetails());
console.log(manager.getRoleInfo());
function validateAgeAsync(age) {
    return new Promise((resolve, reject) => {
        if (age < 18) {
            reject(new Error("Access Denied: Must be 18 or older"));
            return;
        }
        setTimeout(() => resolve("Access Granted"), 1000);
    });
}
validateAgeAsync(20)
    .then((result) => console.log(result))
    .catch((error) => console.log(error.message));
validateAgeAsync(15)
    .then((result) => console.log(result))
    .catch((error) => console.log(error.message));
