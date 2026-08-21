import { 
  ApprenticeProfile, 
  MasterProfile, 
  Apprenticeship, 
  WorkRecord, 
  SkillPassport, 
  InAppNotification,
  AuditLog 
} from '../types';

export const SEED_APPRENTICE: ApprenticeProfile = {
  id: 'apprentice-aliyu',
  userId: 'user-apprentice-1',
  fullName: 'Aliyu Ibrahim',
  email: 'aliyu.ibrahim@ogapass.ng',
  phone: '+234 803 123 4567',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  trade: 'Plumbing',
  subTrades: ['Pipe Installation', 'Leak Detection', 'Bathroom Fitting', 'Water Systems'],
  location: 'Jos North, Plateau State, Nigeria',
  bio: 'Dedicated plumbing apprentice with 2+ years of hands-on experience under master supervision. Focused on pipe fittings and water installations.',
  level: 2,
  levelName: 'Apprentice (Level 2)',
  xp: 120,
  nextLevelXp: 300,
  streakDays: 7,
  passportId: 'OP-PLB-2025-000123',
  dateOfBirth: 'May 18, 2002',
  memberSince: 'April 12, 2024'
};

export const SEED_MASTERS: MasterProfile[] = [
  {
    id: 'master-sani',
    userId: 'user-master-1',
    fullName: 'Muhammad Sani',
    email: 'muhammad.sani@ogapass.ng',
    phone: '+234 802 987 6543',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    trade: 'Plumbing',
    specialistTitle: 'Plumbing Specialist',
    location: 'Jos North, Plateau State',
    distance: '0.8 km away',
    workshopName: 'Sani Sanitary & Plumbing Works',
    bio: 'Experienced plumber specializing in residential and commercial plumbing installation, repair and maintenance. I take pride in delivering quality work and training the next generation.',
    experienceYears: 12,
    rating: 4.8,
    reviewCount: 124,
    isVerified: true,
    tier: 'Elite',
    earnings: 124500,
    availability: 'Available Now',
    worksRecordedCount: 18,
    worksVerifiedCount: 16,
    skills: [
      'Pipe Installation',
      'Pipe Repair',
      'Tap & Fixture Installation',
      'Leak Detection',
      'Water Heater Installation',
      'Drain Cleaning',
      'Bathroom Fitting',
      'Pressure Testing'
    ],
    tags: ['Reliable', 'On Time', 'Quality Work', 'Friendly'],
    reviews: [
      {
        id: 'rev-1',
        authorName: 'Ibrahim Haruna',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        rating: 5.0,
        date: 'May 20, 2025',
        comment: 'Excellent work! He installed my bathroom pipes perfectly and explained everything. Very professional and clean work.'
      }
    ]
  },
  {
    id: 'master-bashir-ahmad',
    userId: 'user-master-2',
    fullName: 'Bashir Ahmad',
    email: 'bashir.ahmad@ogapass.ng',
    phone: '+234 805 111 2233',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
    trade: 'Barbering',
    specialistTitle: 'Master Stylist & Barber',
    location: 'Jos North, Plateau State',
    distance: '1.2 km away',
    workshopName: 'Executive Grooming Salon',
    bio: 'Master barber with over 8 years in modern grooming, styling, and hygiene safety. Passionate about youth mentorship.',
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 128,
    isVerified: true,
    tier: 'Elite',
    earnings: 98000,
    availability: 'Available Now',
    worksRecordedCount: 24,
    worksVerifiedCount: 22,
    skills: ['Precision Haircut', 'Beard Grooming', 'Scalp Treatment', 'Sterilization Practices'],
    tags: ['Master Barber', 'Clean Tools', 'Punctual']
  },
  {
    id: 'master-ibrahim-musa',
    userId: 'user-master-3',
    fullName: 'Ibrahim Musa',
    email: 'ibrahim.musa@ogapass.ng',
    phone: '+234 809 333 4455',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    trade: 'Plumbing',
    specialistTitle: 'Industrial Plumber',
    location: 'Jos North, Plateau State',
    distance: '1.8 km away',
    workshopName: 'Musa Pipeworks & Fittings',
    bio: 'Specialist in heavy-duty commercial plumbing and residential piping.',
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 96,
    isVerified: true,
    tier: 'Senior',
    earnings: 85000,
    availability: 'Available Now',
    worksRecordedCount: 15,
    worksVerifiedCount: 14,
    skills: ['Industrial Plumbing', 'Water Treatment', 'Solar Water Heating'],
    tags: ['Fast Response', 'Certified']
  },
  {
    id: 'master-samuel-danladi',
    userId: 'user-master-4',
    fullName: 'Samuel Danladi',
    email: 'samuel.danladi@ogapass.ng',
    phone: '+234 813 444 5566',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
    trade: 'Electrical Work',
    specialistTitle: 'Electrical Engineer & Contractor',
    location: 'Jos North, Plateau State',
    distance: '2.1 km away',
    workshopName: 'Danladi Electrical Solutions',
    bio: 'Licensed electrician with 7 years of industrial & domestic installation experience.',
    experienceYears: 7,
    rating: 4.9,
    reviewCount: 112,
    isVerified: true,
    tier: 'Elite',
    earnings: 145000,
    availability: 'Available Now',
    worksRecordedCount: 30,
    worksVerifiedCount: 28,
    skills: ['Conduit Wiring', 'Inverter & Solar Installation', 'Load Balancing', 'Fault Diagnosis'],
    tags: ['Safety First', 'Solar Expert']
  },
  {
    id: 'master-fatima-bello',
    userId: 'user-master-5',
    fullName: 'Fatima Bello',
    email: 'fatima.bello@ogapass.ng',
    phone: '+234 807 888 9900',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    trade: 'Tailoring',
    specialistTitle: 'Couture & Garment Specialist',
    location: 'Jos North, Plateau State',
    distance: '2.5 km away',
    workshopName: 'Bella Stitches & Fashion House',
    bio: 'Award-winning fashion designer and master tailor with 10 years of pattern drafting and bespoke tailoring.',
    experienceYears: 10,
    rating: 5.0,
    reviewCount: 84,
    isVerified: true,
    tier: 'Elite',
    earnings: 210000,
    availability: 'Available Now',
    worksRecordedCount: 20,
    worksVerifiedCount: 18,
    skills: ['Pattern Drafting', 'Bespoke Suits', 'Traditional Attire', 'Industrial Machine Operation'],
    tags: ['Precision', 'Creative']
  }
];

export const SEED_APPRENTICESHIP: Apprenticeship = {
  id: 'app-rel-1',
  code: 'OP-APP-2025-00452',
  masterId: 'master-sani',
  apprenticeId: 'apprentice-aliyu',
  trade: 'Plumbing',
  startDate: 'April 12, 2024',
  status: 'active',
  createdAt: '2024-04-12T09:00:00Z',
  notes: 'Registered practical apprenticeship with weekly workshop recording.'
};

export const SEED_WORK_RECORDS: WorkRecord[] = [
  {
    id: 'work-1',
    apprenticeshipId: 'app-rel-1',
    masterId: 'master-sani',
    masterName: 'Muhammad Sani',
    apprenticeId: 'apprentice-aliyu',
    apprenticeName: 'Aliyu Ibrahim',
    trade: 'Plumbing',
    taskTitle: 'Pipe Installation',
    description: 'Complete PVC and PPR piping network installation for a residential flat bathroom. Aliyu measured, cut, and heat-fused PPR fittings under direct master supervision.',
    dateCompleted: 'May 18, 2025',
    location: 'Jos North, Plateau State',
    role: 'Supervised',
    photos: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'confirmed',
    createdAt: '2025-05-18T14:30:00Z',
    assessment: {
      id: 'assess-1',
      workRecordId: 'work-1',
      masterId: 'master-sani',
      apprenticeId: 'apprentice-aliyu',
      date: 'May 18, 2025',
      technicalSkill: 4,
      understanding: 5,
      qualityOfWork: 4,
      safetyPractices: 5,
      workAttitude: 5,
      overallRating: 4.6,
      ratingLabel: 'Excellent',
      feedback: 'Aliyu did an excellent job installing the pipes. He followed all instructions, worked carefully and maintained a clean workspace. Keep it up!'
    }
  },
  {
    id: 'work-2',
    apprenticeshipId: 'app-rel-1',
    masterId: 'master-sani',
    masterName: 'Muhammad Sani',
    apprenticeId: 'apprentice-aliyu',
    apprenticeName: 'Aliyu Ibrahim',
    trade: 'Plumbing',
    taskTitle: 'Bathroom Fitting',
    description: 'Installation of sanitary wares including basin mixer, dual-flush water closet, and shower column.',
    dateCompleted: 'May 10, 2025',
    location: 'Jos North, Plateau State',
    role: 'Supervised',
    photos: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'confirmed',
    createdAt: '2025-05-10T11:00:00Z',
    assessment: {
      id: 'assess-2',
      workRecordId: 'work-2',
      masterId: 'master-sani',
      apprenticeId: 'apprentice-aliyu',
      date: 'May 10, 2025',
      technicalSkill: 4,
      understanding: 4,
      qualityOfWork: 5,
      safetyPractices: 5,
      workAttitude: 4,
      overallRating: 4.5,
      ratingLabel: 'Very Good',
      feedback: 'Neat installation with zero water leaks detected after pressure check.'
    }
  },
  {
    id: 'work-3',
    apprenticeshipId: 'app-rel-1',
    masterId: 'master-sani',
    masterName: 'Muhammad Sani',
    apprenticeId: 'apprentice-aliyu',
    apprenticeName: 'Aliyu Ibrahim',
    trade: 'Plumbing',
    taskTitle: 'Pipe Repair Work',
    description: 'Emergency repair of burst galvanized water line in a commercial bakery kitchen. Replaced with high-grade PPR pipe.',
    dateCompleted: 'May 2, 2025',
    location: 'Jos North, Plateau State',
    role: 'Assisted',
    photos: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'confirmed',
    createdAt: '2025-05-02T16:00:00Z',
    assessment: {
      id: 'assess-3',
      workRecordId: 'work-3',
      masterId: 'master-sani',
      apprenticeId: 'apprentice-aliyu',
      date: 'May 2, 2025',
      technicalSkill: 5,
      understanding: 5,
      qualityOfWork: 4,
      safetyPractices: 5,
      workAttitude: 5,
      overallRating: 4.7,
      ratingLabel: 'Excellent',
      feedback: 'Quick response time and great tool handling under tight space constraints.'
    }
  },
  {
    id: 'work-4',
    apprenticeshipId: 'app-rel-1',
    masterId: 'master-sani',
    masterName: 'Muhammad Sani',
    apprenticeId: 'apprentice-aliyu',
    apprenticeName: 'Aliyu Ibrahim',
    trade: 'Plumbing',
    taskTitle: 'Water Heater Installation',
    description: 'Electrical and plumbing connection of 50L storage water heater with pressure release safety valve.',
    dateCompleted: 'Apr 28, 2025',
    location: 'Jos North, Plateau State',
    role: 'Supervised',
    photos: [
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'confirmed',
    createdAt: '2025-04-28T13:15:00Z',
    assessment: {
      id: 'assess-4',
      workRecordId: 'work-4',
      masterId: 'master-sani',
      apprenticeId: 'apprentice-aliyu',
      date: 'Apr 28, 2025',
      technicalSkill: 4,
      understanding: 5,
      qualityOfWork: 5,
      safetyPractices: 5,
      workAttitude: 4,
      overallRating: 4.6,
      ratingLabel: 'Excellent',
      feedback: 'Strictly followed electrical safety protocols and pressure valve seating.'
    }
  },
  {
    id: 'work-5',
    apprenticeshipId: 'app-rel-1',
    masterId: 'master-sani',
    masterName: 'Muhammad Sani',
    apprenticeId: 'apprentice-aliyu',
    apprenticeName: 'Aliyu Ibrahim',
    trade: 'Plumbing',
    taskTitle: 'Drain Cleaning & Trap Maintenance',
    description: 'Cleared obstinate blockages in main kitchen drain stack using professional mechanical drain snake.',
    dateCompleted: 'May 20, 2025',
    location: 'Jos North, Plateau State',
    role: 'Independent',
    photos: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'pending_confirmation',
    createdAt: '2025-05-20T10:00:00Z'
  }
];

export const SEED_PASSPORT: SkillPassport = {
  id: 'pass-1',
  passportId: 'OP-PLB-2025-000123',
  apprenticeId: 'apprentice-aliyu',
  fullName: 'Aliyu Ibrahim',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  trade: 'Plumbing Apprentice',
  tradeBadge: 'Plumbing',
  dateOfBirth: 'May 18, 2002',
  location: 'Jos North, Plateau State, Nigeria',
  memberSince: 'April 12, 2024',
  skillLevel: 'ADVANCED',
  overallScorePercent: 87,
  starRating: 4.6,
  verifiedWorksCount: 16,
  assessmentsCompletedCount: 6,
  totalExperience: '2 Years 4 Months',
  masterName: 'Bashir Sule (Master)',
  status: 'valid',
  issuedDate: 'May 20, 2025',
  authorizedSignature: 'Bashir Sule & OgaPass Authority',
  competencies: [
    { name: 'Pipe Installation', level: 'Advanced', verifiedDate: 'May 18, 2025', workCount: 8 },
    { name: 'Leak Detection & Repair', level: 'Advanced', verifiedDate: 'May 15, 2025', workCount: 5 },
    { name: 'Bathroom Fitting', level: 'Intermediate', verifiedDate: 'May 10, 2025', workCount: 4 },
    { name: 'Water System Maintenance', level: 'Intermediate', verifiedDate: 'Apr 28, 2025', workCount: 3 },
    { name: 'Safety & Compliance', level: 'Advanced', verifiedDate: 'May 18, 2025', workCount: 16 }
  ],
  badges: [
    { id: 'b-1', name: 'Verified Worker', description: 'Awarded for 10+ verified master records', earnedDate: 'May 15, 2025', iconType: 'shield' },
    { id: 'b-2', name: 'Safety Champion', description: 'Consistent 5-star rating in safety practices', earnedDate: 'May 18, 2025', iconType: 'shield' },
    { id: 'b-3', name: 'Quality Worker', description: 'Consistently delivering top quality work', earnedDate: 'May 19, 2025', iconType: 'chart' },
    { id: 'b-4', name: 'Rising Talent', description: 'Top performing apprentice in Plateau State', earnedDate: 'May 20, 2025', iconType: 'star' }
  ]
};

export const SEED_NOTIFICATIONS: InAppNotification[] = [
  {
    id: 'notif-1',
    userId: 'user-apprentice-1',
    title: 'Work Record Submitted',
    message: 'Master Muhammad Sani recorded "Drain Cleaning & Trap Maintenance" for your review.',
    type: 'work_submitted',
    timestamp: '2025-05-20T10:05:00Z',
    timeAgo: '10 mins ago',
    read: false,
    actionUrl: '/apprentice/history'
  },
  {
    id: 'notif-2',
    userId: 'user-apprentice-1',
    title: 'Work Record Approved',
    message: 'Your work record "Pipe Installation" has been approved and added to your Skill Passport.',
    type: 'work_confirmed',
    timestamp: '2025-05-18T15:00:00Z',
    timeAgo: '2 days ago',
    read: true,
    actionUrl: '/apprentice/passport'
  },
  {
    id: 'notif-3',
    userId: 'user-apprentice-1',
    title: 'New Badge Earned',
    message: 'Congratulations! You earned the "Rising Star" badge.',
    type: 'badge_earned',
    timestamp: '2025-05-20T08:00:00Z',
    timeAgo: 'Today',
    read: true,
    actionUrl: '/apprentice/passport'
  }
];

export const SEED_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'RECORD_SUBMITTED',
    performedBy: 'Muhammad Sani (Master)',
    targetUser: 'Aliyu Ibrahim',
    timestamp: '2025-05-18T14:30:00Z',
    details: 'Submitted work record "Pipe Installation" with 3 evidence photos.'
  },
  {
    id: 'log-2',
    action: 'RECORD_CONFIRMED',
    performedBy: 'Aliyu Ibrahim (Apprentice)',
    targetUser: 'Muhammad Sani',
    timestamp: '2025-05-18T14:45:00Z',
    details: 'Apprentice confirmed participation. Status shifted to Confirmed.'
  },
  {
    id: 'log-3',
    action: 'PASSPORT_UPDATED',
    performedBy: 'OgaPass Engine',
    targetUser: 'Aliyu Ibrahim',
    timestamp: '2025-05-18T14:46:00Z',
    details: 'Passport recalculation: Overall score updated to 87%, level ADVANCED.'
  }
];
