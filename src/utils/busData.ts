export interface Bus {
  id: string;
  busNumber: string;
  route: string;
  from: string;
  to: string;
  timing: string;
  frequency: string;
  type: 'AC' | 'Non-AC';
}

export const busRoutes: Bus[] = [
  {
    id: '1',
    busNumber: 'CAM-101',
    route: 'Hebri-Alvas Engineering College',
    from: 'Herbri',
    to: 'Alvas Engineering College',
    timing: '7:00 AM - 6:00 PM',
    frequency: 'Every 15 mins',
    type: 'AC',
  },
  {
    id: '2',
    busNumber: 'CAM-102',
    route: 'Belthangady - Sahyadri Engineering College',
    from: 'Belthangady',
    to: 'Sahyadri Engineering College',
    timing: '6:30 AM - 8:00 PM',
    frequency: 'Every 20 mins',
    type: 'Non-AC',
  },
  {
    id: '3',
    busNumber: 'CAM-103',
    route: 'Udupi - Alvas Engineering college',
    from: 'Udupi',
    to: 'Alvas Engineering college',
    timing: '7:30 AM - 5:30 PM',
    frequency: 'Every 25 mins',
    type: 'AC',
  },
  {
    id: '4',
    busNumber: 'CAM-104',
    route: 'Mulki-Yenapoya College',
    from: 'Mulki',
    to: 'Yenapoya College',
    timing: '6:00 AM - 7:00 PM',
    frequency: 'Every 30 mins',
    type: 'Non-AC',
  },
  {
    id: '5',
    busNumber: 'CAM-105',
    route: 'Model Town - Law College',
    from: 'Model Town',
    to: 'Law College Campus',
    timing: '7:00 AM - 6:30 PM',
    frequency: 'Every 20 mins',
    type: 'AC',
  },
  {
    id: '6',
    busNumber: 'CAM-106',
    route: 'Gandhi Nagar - Business School',
    from: 'Gandhi Nagar',
    to: 'Business School Campus',
    timing: '7:30 AM - 7:00 PM',
    frequency: 'Every 15 mins',
    type: 'AC',
  },
  {
    id: '7',
    busNumber: 'CAM-107',
    route: 'Nehru Colony - Pharmacy College',
    from: 'Nehru Colony',
    to: 'Pharmacy College',
    timing: '6:30 AM - 6:00 PM',
    frequency: 'Every 25 mins',
    type: 'Non-AC',
  },
  {
    id: '8',
    busNumber: 'CAM-108',
    route: 'Civil Lines - University Main',
    from: 'Civil Lines',
    to: 'Central University Campus',
    timing: '6:00 AM - 8:00 PM',
    frequency: 'Every 10 mins',
    type: 'AC',
  },
  {
    id: '9',
    busNumber: 'CAM-109',
    route: 'Shastri Nagar - IT College',
    from: 'Shastri Nagar',
    to: 'IT & Computer College',
    timing: '7:00 AM - 7:00 PM',
    frequency: 'Every 15 mins',
    type: 'AC',
  },
  {
    id: '10',
    busNumber: 'CAM-110',
    route: 'Indira Colony - Dental College',
    from: 'Indira Colony',
    to: 'Dental College Campus',
    timing: '7:30 AM - 5:00 PM',
    frequency: 'Every 30 mins',
    type: 'Non-AC',
  },
];

// Residential areas (pickup points)
export const residentialAreas = [
  'Karkala',
  'Jod Raste',
  'Ajekar',
  'Hebri',
  'Bailoor',
  'Hiriyadka',
  'Manipal',
  'Udupi',
  'Kaikamba',
  'Vamanjoor',
  'Mangalore',
  'Perinje',
  'Venoor',
  'Guruvayanakere',
  'Belthangady',
  'Siddhakatte',
  'Kudkoli',
  'BC Road',
  'Kinnigoli',
  'Ikela',
  'Kolluru',
  'Mulki',
];

// Colleges/Universities (drop points)
export const colleges = [
  'Alvas Engineering College',
  'Medical University Campus',
  'Arts & Science College',
  'Alvas Law College Campus',
  'MITE College',
  'Yenepoya Engineering College',
  'St.Aloysius College', 
  'Sahyadri Engineering College',

];

// Combined locations for general use
export const locations = [...residentialAreas, ...colleges];
