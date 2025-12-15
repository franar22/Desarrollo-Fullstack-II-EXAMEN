

const STORAGE_KEY = "nm_users_v1";


export interface User {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}


export function loadUsers(): User[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as User[]) : [];
  } catch {
    return [];
  }
}


function saveUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}


export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}


export async function createUser({
  nombre,
  apellido,
  email,
  password,
}: {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
}): Promise<User> {
  const users = loadUsers();

  const existe = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existe) throw new Error("Ya existe un usuario con ese correo.");

  const passwordHash = await hashPassword(password);

  const newUser: User = {
    id: crypto.randomUUID(),
    nombre,
    apellido,
    email: email.toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);
  return newUser;
}


const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin";

async function getAdminUser(): Promise<User> {
  const adminPasswordHash = await hashPassword(ADMIN_PASSWORD);
  return {
    id: "admin-001",
    nombre: "Administrador",
    apellido: "Sistema",
    email: ADMIN_EMAIL,
    passwordHash: adminPasswordHash,
    createdAt: new Date().toISOString(),
  };
}

export function isAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export function isCurrentUserAdmin(): boolean {
  try {
   
    const token = localStorage.getItem('token');
    if (!token) return false;

   
    const userSession = localStorage.getItem('userSession');
    if (userSession) {
      const user = JSON.parse(userSession);
      return user.role === 'ADMIN';
    }


    return false;
  } catch {
    return false;
  }
}

export async function validateCredentials(
  email: string,
  password: string
): Promise<User | null> {
  if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    if (password === ADMIN_PASSWORD) {
      return await getAdminUser();
    }
    return null;
  }

  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;

  const hashed = await hashPassword(password);
  return hashed === user.passwordHash ? user : null;
}
