import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  UserRole, 
  UserAccount,
  ApprenticeProfile, 
  MasterProfile, 
  Apprenticeship, 
  WorkRecord, 
  SkillPassport, 
  InAppNotification, 
  AuditLog,
  CompetencyAssessment,
  DisputeRecord
} from '../types';

interface ToastState {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  currentUser: UserAccount | null;
  role: UserRole;
  setRole: (role: UserRole) => void;
  apprentice: ApprenticeProfile | null;
  setApprentice: React.Dispatch<React.SetStateAction<ApprenticeProfile | null>>;
  currentMaster: MasterProfile | null;
  setCurrentMaster: React.Dispatch<React.SetStateAction<MasterProfile | null>>;
  masters: MasterProfile[];
  workRecords: WorkRecord[];
  apprenticeships: Apprenticeship[];
  passport: SkillPassport | null;
  passports: SkillPassport[];
  notifications: InAppNotification[];
  auditLogs: AuditLog[];
  toasts: ToastState[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  
  // Auth
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  registerApprentice: (data: {
    fullName: string;
    email: string;
    phone: string;
    password?: string;
    trade: string;
    location: string;
    avatarUrl?: string;
  }) => ApprenticeProfile;
  registerMaster: (data: {
    fullName: string;
    email: string;
    phone: string;
    password?: string;
    trade: string;
    workshopName: string;
    location: string;
    experienceYears: number;
    bio: string;
    avatarUrl?: string;
  }) => MasterProfile;

  // Practical Work & Relationships
  sendConnectionRequest: (masterId: string) => void;
  acceptConnectionRequest: (apprenticeshipId: string) => void;
  submitWorkRecord: (
    record: Omit<WorkRecord, 'id' | 'createdAt' | 'status'>,
    assessment?: Omit<CompetencyAssessment, 'id' | 'workRecordId'>
  ) => WorkRecord;
  confirmWorkRecord: (workRecordId: string) => void;
  disputeWorkRecord: (workRecordId: string, reason: string, details?: string) => void;
  resolveDispute: (workRecordId: string, outcome: 'resolved' | 'rejected', notes?: string) => void;
  verifyMasterAdmin: (masterId: string) => void;
  setPassportStatusAdmin: (status: 'valid' | 'under_review' | 'revoked', passportId?: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearDeviceStorage: () => void;
  resetAllData: () => void;
  getPassportById: (id: string) => SkillPassport | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'ogapass_device_users',
  CURRENT_USER: 'ogapass_device_current_user',
  ROLE: 'ogapass_device_role',
  APPRENTICE: 'ogapass_device_apprentice',
  MASTERS: 'ogapass_device_masters',
  CURRENT_MASTER: 'ogapass_device_current_master',
  WORK_RECORDS: 'ogapass_device_work_records',
  APPRENTICESHIPS: 'ogapass_device_apprenticeships',
  PASSPORTS: 'ogapass_device_passports',
  PASSPORT: 'ogapass_device_passport',
  NOTIFICATIONS: 'ogapass_device_notifications',
  AUDIT_LOGS: 'ogapass_device_audit_logs',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Pure Device Storage with zero hardcoded dummy records
  const [users, setUsers] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem(STORAGE_KEYS.ROLE) as UserRole) || 'apprentice';
  });

  const [apprentice, setApprentice] = useState<ApprenticeProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.APPRENTICE);
    return saved ? JSON.parse(saved) : null;
  });

  const [masters, setMasters] = useState<MasterProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MASTERS);
    return saved ? JSON.parse(saved) : [];
  });

  const [currentMaster, setCurrentMaster] = useState<MasterProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_MASTER);
    return saved ? JSON.parse(saved) : null;
  });

  const [workRecords, setWorkRecords] = useState<WorkRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WORK_RECORDS);
    return saved ? JSON.parse(saved) : [];
  });

  const [apprenticeships, setApprenticeships] = useState<Apprenticeship[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.APPRENTICESHIPS);
    return saved ? JSON.parse(saved) : [];
  });

  const [passports, setPassports] = useState<SkillPassport[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PASSPORTS);
    return saved ? JSON.parse(saved) : [];
  });

  const [passport, setPassport] = useState<SkillPassport | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PASSPORT);
    return saved ? JSON.parse(saved) : null;
  });

  const [notifications, setNotifications] = useState<InAppNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : [];
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState<ToastState[]>([]);

  // Persistent storage synchronizers
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  }, [role]);

  useEffect(() => {
    if (apprentice) {
      localStorage.setItem(STORAGE_KEYS.APPRENTICE, JSON.stringify(apprentice));
    } else {
      localStorage.removeItem(STORAGE_KEYS.APPRENTICE);
    }
  }, [apprentice]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MASTERS, JSON.stringify(masters));
  }, [masters]);

  useEffect(() => {
    if (currentMaster) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_MASTER, JSON.stringify(currentMaster));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_MASTER);
    }
  }, [currentMaster]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WORK_RECORDS, JSON.stringify(workRecords));
  }, [workRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPRENTICESHIPS, JSON.stringify(apprenticeships));
  }, [apprenticeships]);

  useEffect(() => {
    if (passport) {
      localStorage.setItem(STORAGE_KEYS.PASSPORT, JSON.stringify(passport));
    } else {
      localStorage.removeItem(STORAGE_KEYS.PASSPORT);
    }
  }, [passport]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PASSPORTS, JSON.stringify(passports));
  }, [passports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
  };

  const addAuditLog = (action: string, performedBy: string, details: string, targetUser?: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      action,
      performedBy,
      targetUser,
      timestamp: new Date().toISOString(),
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Real Auth: Login
  const login = (email: string, password?: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(u => u.email.toLowerCase() === normalizedEmail);

    if (user) {
      if (password && user.password && user.password !== password) {
        showToast('Incorrect password entered.', 'error');
        return false;
      }

      setCurrentUser(user);
      setRoleState(user.role);
      
      if (user.role === 'apprentice') {
        const foundPassport = passports.find(p => p.apprenticeId === user.profileId);
        if (foundPassport) setPassport(foundPassport);
      } else if (user.role === 'master') {
        const foundMaster = masters.find(m => m.id === user.profileId);
        if (foundMaster) setCurrentMaster(foundMaster);
      }
      
      showToast(`Welcome back, ${user.fullName}!`, 'success');
      return true;
    }

    showToast('No account found on this device with this email. Please sign up.', 'error');
    return false;
  };

  // Real Auth: Logout
  const logout = () => {
    setCurrentUser(null);
    showToast('Signed out of session.', 'info');
  };

  // Real Auth: Register Apprentice
  const registerApprentice = (data: {
    fullName: string;
    email: string;
    phone: string;
    password?: string;
    trade: string;
    location: string;
    avatarUrl?: string;
  }): ApprenticeProfile => {
    const tradeCode = data.trade.substring(0, 3).toUpperCase();
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const newPassportId = `OP-${tradeCode}-${new Date().getFullYear()}-${randomDigits}`;
    const newUserId = `user-app-${Date.now()}`;
    const newProfileId = `apprentice-${Date.now()}`;

    const defaultAvatar = data.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';

    const newApprenticeProfile: ApprenticeProfile = {
      id: newProfileId,
      userId: newUserId,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      avatarUrl: defaultAvatar,
      trade: data.trade,
      location: data.location,
      bio: `Enthusiastic ${data.trade} apprentice on OgaPass. Building real verified skills.`,
      level: 1,
      levelName: 'Apprentice (Level 1)',
      xp: 0,
      nextLevelXp: 150,
      streakDays: 1,
      passportId: newPassportId,
      dateOfBirth: 'Jan 15, 2004',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    const newPassport: SkillPassport = {
      id: `pass-${Date.now()}`,
      passportId: newPassportId,
      apprenticeId: newProfileId,
      fullName: data.fullName,
      avatarUrl: defaultAvatar,
      trade: `${data.trade} Apprentice`,
      tradeBadge: data.trade,
      dateOfBirth: 'Jan 15, 2004',
      location: data.location,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      skillLevel: 'DEVELOPING',
      overallScorePercent: 0,
      starRating: 0,
      verifiedWorksCount: 0,
      assessmentsCompletedCount: 0,
      totalExperience: '1 Month',
      masterName: 'Pending Connection',
      status: 'valid',
      issuedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      authorizedSignature: 'OgaPass Credential Authority',
      competencies: [
        { name: `${data.trade} Fundamentals`, level: 'Developing', verifiedDate: 'New Account', workCount: 0 },
        { name: 'Safety & Workshop Practices', level: 'Developing', verifiedDate: 'New Account', workCount: 0 }
      ],
      badges: [
        { id: `b-${Date.now()}`, name: 'New Pioneer', description: 'Registered verified OgaPass skill journey', earnedDate: 'Today', iconType: 'shield' }
      ]
    };

    const newUserAccount: UserAccount = {
      id: newUserId,
      email: data.email,
      password: data.password || 'password123',
      role: 'apprentice',
      fullName: data.fullName,
      phone: data.phone,
      profileId: newProfileId,
      avatarUrl: defaultAvatar,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUserAccount]);
    setCurrentUser(newUserAccount);
    setRoleState('apprentice');
    setApprentice(newApprenticeProfile);
    setPassport(newPassport);
    setPassports(prev => [newPassport, ...prev]);

    addAuditLog('APPRENTICE_REGISTERED', data.fullName, `Created device account with Passport ID: ${newPassportId}`);
    return newApprenticeProfile;
  };

  // Real Auth: Register Master
  const registerMaster = (data: {
    fullName: string;
    email: string;
    phone: string;
    password?: string;
    trade: string;
    workshopName: string;
    location: string;
    experienceYears: number;
    bio: string;
    avatarUrl?: string;
  }): MasterProfile => {
    const newUserId = `user-mas-${Date.now()}`;
    const newMasterId = `master-${Date.now()}`;
    const defaultAvatar = data.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80';

    const newMasterProfile: MasterProfile = {
      id: newMasterId,
      userId: newUserId,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      avatarUrl: defaultAvatar,
      trade: data.trade,
      specialistTitle: `${data.trade} Specialist`,
      location: data.location,
      workshopName: data.workshopName,
      bio: data.bio,
      experienceYears: data.experienceYears,
      rating: 5.0,
      reviewCount: 0,
      isVerified: true,
      tier: 'Senior',
      earnings: 0,
      availability: 'Available Now',
      worksRecordedCount: 0,
      worksVerifiedCount: 0,
      skills: [`General ${data.trade}`, 'Diagnostics & Repair', 'Safety Practices'],
      tags: ['Verified Workshop', 'Certified Master', 'Open to Apprentices'],
      reviews: []
    };

    const newUserAccount: UserAccount = {
      id: newUserId,
      email: data.email,
      password: data.password || 'password123',
      role: 'master',
      fullName: data.fullName,
      phone: data.phone,
      profileId: newMasterId,
      avatarUrl: defaultAvatar,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUserAccount]);
    setMasters(prev => [newMasterProfile, ...prev]);
    setCurrentMaster(newMasterProfile);
    setCurrentUser(newUserAccount);
    setRoleState('master');

    addAuditLog('MASTER_REGISTERED', data.fullName, `Registered workshop "${data.workshopName}" in ${data.location}`);
    return newMasterProfile;
  };

  const getPassportById = (id: string): SkillPassport | undefined => {
    if (!id) return undefined;
    const cleanId = id.trim().toLowerCase();
    return passports.find(p => p.passportId.toLowerCase() === cleanId) || 
      (passport && passport.passportId.toLowerCase() === cleanId ? passport : undefined);
  };

  const updatePassportMetrics = (records: WorkRecord[]) => {
    if (!passport) return;
    const confirmed = records.filter(r => r.status === 'confirmed');
    const assessed = confirmed.filter(r => r.assessment);
    
    let totalScore = 0;
    assessed.forEach(r => {
      if (r.assessment) {
        totalScore += (r.assessment.overallRating / 5) * 100;
      }
    });

    const avgScorePercent = assessed.length > 0 ? Math.round(totalScore / assessed.length) : (confirmed.length > 0 ? 85 : 0);
    const avgStar = assessed.length > 0 
      ? Number((assessed.reduce((sum, r) => sum + (r.assessment?.overallRating || 0), 0) / assessed.length).toFixed(1))
      : (confirmed.length > 0 ? 4.8 : 0);

    let skillLevel: 'DEVELOPING' | 'INTERMEDIATE' | 'ADVANCED' | 'MASTER' = 'DEVELOPING';
    if (confirmed.length >= 15 && avgScorePercent >= 85) {
      skillLevel = 'ADVANCED';
    } else if (confirmed.length >= 6) {
      skillLevel = 'INTERMEDIATE';
    }

    const updated: SkillPassport = {
      ...passport,
      verifiedWorksCount: confirmed.length,
      assessmentsCompletedCount: assessed.length,
      overallScorePercent: avgScorePercent,
      starRating: avgStar,
      skillLevel
    };

    setPassport(updated);
    setPassports(prev => prev.map(p => p.id === passport.id ? updated : p));
  };

  const sendConnectionRequest = (masterId: string) => {
    const targetMaster = masters.find(m => m.id === masterId);
    if (!targetMaster || !apprentice) return;

    const existing = apprenticeships.find(a => a.masterId === masterId && a.apprenticeId === apprentice.id);
    if (existing) {
      showToast(`Connection already exists with ${targetMaster.fullName}`, 'info');
      return;
    }

    const newApprenticeship: Apprenticeship = {
      id: `app-rel-${Date.now()}`,
      code: `OP-APP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      masterId,
      apprenticeId: apprentice.id,
      trade: apprentice.trade,
      startDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'pending',
      createdAt: new Date().toISOString(),
      notes: `Connection requested by ${apprentice.fullName}`
    };

    setApprenticeships(prev => [newApprenticeship, ...prev]);

    const newNotif: InAppNotification = {
      id: `notif-${Date.now()}`,
      userId: targetMaster.userId,
      title: 'New Connection Request',
      message: `${apprentice.fullName} requested an apprenticeship connection in ${apprentice.trade}.`,
      type: 'connection_request',
      timestamp: new Date().toISOString(),
      timeAgo: 'Just now',
      read: false,
      actionUrl: '/master/apprentices'
    };
    setNotifications(prev => [newNotif, ...prev]);

    addAuditLog('CONNECTION_REQUEST_SENT', `${apprentice.fullName}`, `Sent connection request to ${targetMaster.fullName}`, targetMaster.fullName);
    showToast(`Connection request sent to Master ${targetMaster.fullName}!`, 'success');
  };

  const acceptConnectionRequest = (apprenticeshipId: string) => {
    setApprenticeships(prev => prev.map(a => {
      if (a.id === apprenticeshipId) {
        return { ...a, status: 'active' as const };
      }
      return a;
    }));

    const targetApp = apprenticeships.find(a => a.id === apprenticeshipId);
    const targetMaster = masters.find(m => m.id === targetApp?.masterId);

    if (passport) {
      setPassport(prev => prev ? ({
        ...prev,
        masterName: `${targetMaster?.fullName || 'Master'} (Master)`
      }) : null);
    }

    addAuditLog('CONNECTION_ACCEPTED', `${targetMaster?.fullName || 'Master'}`, `Accepted apprenticeship request`, targetApp?.apprenticeId);
    showToast('Apprentice request accepted! Relationship is now Active.', 'success');
  };

  const submitWorkRecord = (
    recordData: Omit<WorkRecord, 'id' | 'createdAt' | 'status'>,
    assessmentData?: Omit<CompetencyAssessment, 'id' | 'workRecordId'>
  ): WorkRecord => {
    const workId = `work-${Date.now()}`;
    
    let assessment: CompetencyAssessment | undefined = undefined;
    if (assessmentData) {
      assessment = {
        ...assessmentData,
        id: `assess-${Date.now()}`,
        workRecordId: workId
      };
    }

    const newRecord: WorkRecord = {
      ...recordData,
      id: workId,
      status: 'pending_confirmation',
      createdAt: new Date().toISOString(),
      assessment
    };

    setWorkRecords(prev => [newRecord, ...prev]);

    const newNotif: InAppNotification = {
      id: `notif-${Date.now()}`,
      userId: recordData.apprenticeId,
      title: 'Practical Work Recorded',
      message: `Master ${recordData.masterName} recorded "${recordData.taskTitle}". Review and confirm your participation.`,
      type: 'work_submitted',
      timestamp: new Date().toISOString(),
      timeAgo: 'Just now',
      read: false,
      actionUrl: '/apprentice/history'
    };
    setNotifications(prev => [newNotif, ...prev]);

    addAuditLog('WORK_RECORD_CREATED', `${recordData.masterName}`, `Recorded work "${recordData.taskTitle}" for ${recordData.apprenticeName}.`, recordData.apprenticeName);
    showToast('Work record submitted! Sent to apprentice for confirmation.', 'success');
    return newRecord;
  };

  const confirmWorkRecord = (workRecordId: string) => {
    let targetRecord: WorkRecord | undefined;
    const updated = workRecords.map(r => {
      if (r.id === workRecordId) {
        targetRecord = r;
        return { ...r, status: 'confirmed' as const };
      }
      return r;
    });

    setWorkRecords(updated);
    updatePassportMetrics(updated);

    if (apprentice) {
      setApprentice(prev => {
        if (!prev) return null;
        const newXp = prev.xp + 50;
        const newLevel = newXp >= prev.nextLevelXp ? prev.level + 1 : prev.level;
        return {
          ...prev,
          xp: newXp,
          level: newLevel,
          levelName: `Apprentice (Level ${newLevel})`
        };
      });
    }

    addAuditLog('WORK_RECORD_CONFIRMED', `${apprentice?.fullName || 'Apprentice'}`, `Confirmed participation in "${targetRecord?.taskTitle}".`, targetRecord?.masterName);
    showToast('Work participation confirmed! Added to your Skill Passport.', 'success');
  };

  const disputeWorkRecord = (workRecordId: string, reason: string, details?: string) => {
    let targetRecord: WorkRecord | undefined;
    const updated = workRecords.map(r => {
      if (r.id === workRecordId) {
        targetRecord = r;
        return {
          ...r,
          status: 'disputed' as const,
          dispute: {
            id: `disp-${Date.now()}`,
            workRecordId,
            apprenticeId: apprentice?.id || 'apprentice-1',
            reason,
            details: details || '',
            date: new Date().toLocaleDateString(),
            status: 'Open' as const
          }
        };
      }
      return r;
    });

    setWorkRecords(updated);
    updatePassportMetrics(updated);

    addAuditLog('WORK_RECORD_DISPUTED', `${apprentice?.fullName || 'Apprentice'}`, `Disputed record "${targetRecord?.taskTitle}". Reason: ${reason}`, targetRecord?.masterName);
    showToast('Record marked as disputed.', 'info');
  };

  const resolveDispute = (workRecordId: string, outcome: 'resolved' | 'rejected', notes?: string) => {
    const updated = workRecords.map(r => {
      if (r.id === workRecordId && r.dispute) {
        return {
          ...r,
          status: outcome === 'resolved' ? ('confirmed' as const) : ('disputed' as const),
          dispute: {
            ...r.dispute,
            status: (outcome === 'resolved' ? 'Resolved' : 'Rejected') as any,
            resolutionNotes: notes || `Dispute ${outcome} by Admin review.`
          }
        };
      }
      return r;
    });

    setWorkRecords(updated);
    updatePassportMetrics(updated);
    addAuditLog('DISPUTE_RESOLVED', 'Platform Admin', `Dispute on record ${workRecordId} marked as ${outcome}.`);
    showToast(`Dispute marked as ${outcome}`, 'success');
  };

  const verifyMasterAdmin = (masterId: string) => {
    setMasters(prev => prev.map(m => {
      if (m.id === masterId) {
        return { ...m, isVerified: true };
      }
      return m;
    }));
    addAuditLog('MASTER_VERIFIED', 'Platform Admin', `Approved master verification for ID: ${masterId}`);
    showToast('Master verified successfully', 'success');
  };

  const setPassportStatusAdmin = (status: 'valid' | 'under_review' | 'revoked', targetPassportId?: string) => {
    const idToUpdate = targetPassportId || passport?.passportId;
    if (!idToUpdate) return;
    setPassports(prev => prev.map(p => p.passportId === idToUpdate ? { ...p, status } : p));
    if (passport && passport.passportId === idToUpdate) {
      setPassport(prev => prev ? ({ ...prev, status }) : null);
    }
    addAuditLog('PASSPORT_STATUS_CHANGED', 'Platform Admin', `Changed passport status to ${status.toUpperCase()} for ${idToUpdate}`);
    showToast(`Passport status changed to ${status.toUpperCase()}`, 'info');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const clearDeviceStorage = () => {
    localStorage.clear();
    setUsers([]);
    setCurrentUser(null);
    setApprentice(null);
    setCurrentMaster(null);
    setMasters([]);
    setWorkRecords([]);
    setApprenticeships([]);
    setPassport(null);
    setPassports([]);
    setNotifications([]);
    setAuditLogs([]);
    showToast('Device storage cleared.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        role,
        setRole,
        apprentice,
        setApprentice,
        currentMaster,
        setCurrentMaster,
        masters,
        workRecords,
        apprenticeships,
        passport,
        passports,
        notifications,
        auditLogs,
        toasts,
        showToast,
        removeToast,
        login,
        logout,
        registerApprentice,
        registerMaster,
        sendConnectionRequest,
        acceptConnectionRequest,
        submitWorkRecord,
        confirmWorkRecord,
        disputeWorkRecord,
        resolveDispute,
        verifyMasterAdmin,
        setPassportStatusAdmin,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearDeviceStorage,
        resetAllData: clearDeviceStorage,
        getPassportById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
