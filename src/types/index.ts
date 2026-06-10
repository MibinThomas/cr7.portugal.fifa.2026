export interface Player {
  id: string;
  name: string;
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  jerseyNumber: number;
  club: string;
  age: number;
  height: string;
  preferredFoot: 'Left' | 'Right' | 'Both';
  appearances: number;
  goals: number;
  bio: string;
  image: string;
  achievements?: string[];
  skills?: {
    pace: number;
    shooting: number;
    passing: number;
    dribbling: number;
    defending: number;
    physicality: number;
  };
}

export interface Fixture {
  id: string;
  opponent: string;
  opponentFlag: string;
  date: string;
  time: string;
  stadium: string;
  location: string;
  round: string;
  group: string;
  status: 'Upcoming' | 'Live' | 'Completed';
  result?: {
    portugal: number;
    opponent: number;
  };
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface CR7JourneyItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  statsPlaceholder?: {
    label: string;
    value: string;
  };
}

export interface CR7Stat {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}
