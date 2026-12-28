type User = { name: string; age: number };

export const describe = (user: User): string => `${user.name} is ${user.age}`;
