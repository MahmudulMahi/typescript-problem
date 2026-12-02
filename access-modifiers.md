# Access Modifiers in TypeScript OOP

## Introduction

Access modifiers control where class members can be accessed. They are an important part of object-oriented programming because they help define a class's public API and protect its internal state. TypeScript provides `public`, `private`, and `protected`, and it also supports `readonly` for restricting reassignment.

## Detailed Explanation

A `public` member can be accessed from anywhere. It is the default visibility when no modifier is written. A `private` member can be accessed only inside the class that declares it. A `protected` member can be accessed inside its declaring class and its subclasses, but not directly from outside.

```ts
class Employee {
  public name: string;
  private salary: number;
  protected department: string;
  readonly employeeId: number;

  constructor(name: string, salary: number, department: string, employeeId: number) {
    this.name = name;
    this.salary = salary;
    this.department = department;
    this.employeeId = employeeId;
  }

  public getSalary(): number {
    return this.salary;
  }
}

class Manager extends Employee {
  public getDepartment(): string {
    return this.department;
  }
}
```

In this example, `name` is available to outside code. `salary` is hidden and can be read through the public `getSalary()` method. `department` is available to `Manager` because it is protected. `employeeId` can be assigned during construction, but TypeScript prevents later reassignment because it is readonly.

These modifiers are TypeScript access checks. The `private` keyword is enforced by the type checker; JavaScript's `#private` fields provide runtime privacy.

## Conclusion

Use `public` for intentional external operations, `private` for implementation details, and `protected` when subclasses need controlled access. Use `readonly` for values that should not be reassigned after initialization. Applying these modifiers thoughtfully improves encapsulation and makes classes safer to use.
