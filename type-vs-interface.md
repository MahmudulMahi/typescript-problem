# Type Aliases vs Interfaces in TypeScript

## Introduction

TypeScript provides both `type` aliases and `interface` declarations for describing the shape of data. They often look similar when defining objects, but they have different capabilities. Choosing the right one makes a codebase easier to understand and maintain.

## Detailed Explanation

An interface is commonly used to describe the structure that an object or class should follow. Interfaces can be extended with `extends`, and a class can implement an interface. An important feature is declaration merging: declaring the same interface name more than once combines its members.

```ts
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

class SiteAdmin implements Admin {
  constructor(
    public id: number,
    public name: string,
    public permissions: string[]
  ) {}
}
```

A type alias can describe object shapes too, but it can also represent union types, intersection types, primitives, tuples, and other types.

```ts
type Status = "pending" | "approved" | "rejected";
type UserWithStatus = User & { status: Status };
type Coordinates = [number, number];
```

Unlike interfaces, type aliases cannot be reopened through declaration merging. Both forms support many common object-type use cases, and either can be appropriate for a simple object contract.

## Conclusion

Prefer `interface` when defining extendable object contracts, especially public APIs or class implementations. Prefer `type` when you need unions, intersections, tuples, or aliases for non-object types. Consistency within a project is also important. Understanding their strengths helps you choose deliberately rather than treating them as interchangeable in every situation.
