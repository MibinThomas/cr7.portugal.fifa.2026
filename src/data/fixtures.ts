import { Fixture } from '@/types';

export const fixtures: Fixture[] = [
  {
    id: "warmup-croatia",
    opponent: "Croatia",
    opponentFlag: "🇭🇷",
    date: "June 2, 2026",
    time: "20:45",
    stadium: "Estádio da Luz",
    location: "Lisbon, Portugal",
    round: "Friendly Warm-up",
    group: "N/A",
    status: "Completed",
    result: {
      portugal: 2,
      opponent: 1
    }
  },
  {
    id: "group-usa",
    opponent: "United States",
    opponentFlag: "🇺🇸",
    date: "June 15, 2026",
    time: "18:00 EST",
    stadium: "MetLife Stadium",
    location: "East Rutherford, NJ",
    round: "Group Stage - Matchday 1",
    group: "Group B",
    status: "Upcoming"
  },
  {
    id: "group-korea",
    opponent: "South Korea",
    opponentFlag: "🇰🇷",
    date: "June 21, 2026",
    time: "20:00 PST",
    stadium: "SoFi Stadium",
    location: "Los Angeles, CA",
    round: "Group Stage - Matchday 2",
    group: "Group B",
    status: "Upcoming"
  },
  {
    id: "group-cameroon",
    opponent: "Cameroon",
    opponentFlag: "🇨🇲",
    date: "June 27, 2026",
    time: "17:00 EST",
    stadium: "Mercedes-Benz Stadium",
    location: "Atlanta, GA",
    round: "Group Stage - Matchday 3",
    group: "Group B",
    status: "Upcoming"
  }
];
