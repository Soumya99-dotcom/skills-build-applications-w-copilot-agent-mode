const API_BASE = "/api";

interface LoginData {
  username: string;
  password: string;
}

interface Workout {
  id: string;
  title: string;
  description?: string;
  date: string;
  durationMinutes: number;
  studentId: string;
  student?: {
    id: string;
    name: string;
    grade: string;
  };
}

interface Student {
  id: string;
  name: string;
  grade: string;
  createdAt: string;
}

class ApiClient {
  private getAuthHeaders() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async login(data: LoginData): Promise<{ token: string }> {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("Login failed");
    }
    return response.json();
  }

  async getWorkouts(): Promise<Workout[]> {
    const response = await fetch(`${API_BASE}/workouts`, {
      headers: this.getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error("Failed to fetch workouts");
    }
    return response.json();
  }

  async getWorkout(id: string): Promise<Workout> {
    const response = await fetch(`${API_BASE}/workouts/${id}`, {
      headers: this.getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error("Failed to fetch workout");
    }
    return response.json();
  }

  async createWorkout(data: Omit<Workout, "id" | "student">): Promise<Workout> {
    const response = await fetch(`${API_BASE}/workouts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("Failed to create workout");
    }
    return response.json();
  }

  async getStudents(): Promise<Student[]> {
    const response = await fetch(`${API_BASE}/students`, {
      headers: this.getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }
    return response.json();
  }
}

export default new ApiClient();
export type { Workout, Student };
