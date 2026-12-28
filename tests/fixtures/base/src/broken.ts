interface User {
  name: string;
}

export const greet = (user: User) => 'Hello ' + user.name;

export const isAdmin = (user: User): boolean => user.name == 'admin';

const save = async (): Promise<void> => {
  await Promise.resolve();
};

save();
