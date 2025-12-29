
export interface UserGoal {
  id: string;
  title: string;
  desc: string;
  icon: string;
  img: string;
}

export interface Exercise {
  name: string;
  duration?: string;
  sets?: string;
  desc: string;
  icon: string;
  tag?: string;
  img: string; // Nouvelle propriété pour l'image d'illustration
  category: 'Haut' | 'Bas' | 'Cardio' | 'Mobilité';
}

export interface UserProfile {
  name: string;
  goal: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  rhythm: number;
  weight?: string;
  age?: string;
  bio?: string;
  workoutDays: number[]; // Liste des jours sélectionnés (1-31)
  customRoutine: Exercise[]; // Liste des exercices choisis
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
