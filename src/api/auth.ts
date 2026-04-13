export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export const fetchUserData = async (userId: number): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    id: userId,
    name: 'Alex Justus',
    email: 'alex.justus@example.com',
    role: 'Admin'
  };
};