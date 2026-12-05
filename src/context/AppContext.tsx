import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  NewsArticle,
  CommunityMeeting,
  WasteCollectionStatus,
  ServiceNotice,
  CitizenReport,
  MunicipalProcedure,
  CartItem,
  NotificationItem,
  TriviaQuestion,
  ServiceReview,
  ReportStatus
} from '../types';
import {
  initialCurrentUser,
  initialAdminUser,
  initialNews,
  initialMeetings,
  initialWasteStatus,
  initialServiceNotices,
  initialReports,
  initialProcedures,
  initialNotifications,
  initialTriviaQuestions,
  initialReviews
} from '../data/initialData';

interface AppContextType {
  currentUser: User | null;
  isAdmin: boolean;
  currentScreen: string;
  setScreen: (screen: string) => void;
  loginAsCitizen: () => void;
  loginAsAdmin: () => void;
  loginAsGuest: () => void;
  loginWithCredentials: (email: string, pass: string) => boolean;
  registerUser: (userData: { name: string; email: string; phone?: string; cedula?: string; sector?: string }) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;

  // News
  news: NewsArticle[];
  selectedNews: NewsArticle | null;
  setSelectedNews: (news: NewsArticle | null) => void;
  addNews: (item: Omit<NewsArticle, 'id' | 'views' | 'likes'>) => void;
  updateNews: (id: string, item: Partial<NewsArticle>) => void;
  deleteNews: (id: string) => void;
  likeNews: (id: string) => void;

  // Meetings
  meetings: CommunityMeeting[];
  selectedMeeting: CommunityMeeting | null;
  setSelectedMeeting: (meeting: CommunityMeeting | null) => void;
  addMeeting: (meeting: Omit<CommunityMeeting, 'id' | 'attendees'>) => void;
  updateMeeting: (id: string, meeting: Partial<CommunityMeeting>) => void;
  cancelMeeting: (id: string) => void;
  toggleMeetingAttendance: (id: string) => void;

  // Waste
  wasteStatus: WasteCollectionStatus;
  updateWasteStatus: (status: Partial<WasteCollectionStatus>) => void;

  // Service Notices
  serviceNotices: ServiceNotice[];
  addServiceNotice: (notice: Omit<ServiceNotice, 'id'>) => void;
  updateServiceNotice: (id: string, notice: Partial<ServiceNotice>) => void;
  deleteServiceNotice: (id: string) => void;

  // Reports
  reports: CitizenReport[];
  selectedReport: CitizenReport | null;
  setSelectedReport: (report: CitizenReport | null) => void;
  addReport: (report: Omit<CitizenReport, 'id' | 'code' | 'createdAt' | 'notes'>) => string;
  updateReportStatus: (reportId: string, status: ReportStatus, comment?: string) => void;

  // Procedures and Cart
  procedures: MunicipalProcedure[];
  cart: CartItem[];
  addToCart: (procedure: MunicipalProcedure, qty?: number) => void;
  updateCartQuantity: (procedureId: string, delta: number) => void;
  removeFromCart: (procedureId: string) => void;
  clearCart: () => void;
  checkoutCart: () => { success: boolean; folio: string; total: number };

  // Notifications
  notifications: NotificationItem[];
  addNotification: (notif: Omit<NotificationItem, 'id' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadNotificationCount: number;

  // Reviews
  reviews: ServiceReview[];
  addReview: (rev: Omit<ServiceReview, 'id' | 'date'>) => void;

  // Trivia
  triviaQuestions: TriviaQuestion[];

  // Global UI
  alertDismissed: boolean;
  setAlertDismissed: (dismissed: boolean) => void;
  welcomeModalDismissed: boolean;
  setWelcomeModalDismissed: (dismissed: boolean) => void;
  isChatbotOpen: boolean;
  setIsChatbotOpen: (open: boolean) => void;
  isDeviceFrameView: boolean;
  setIsDeviceFrameView: (inFrame: boolean) => void;
  largeFont: boolean;
  setLargeFont: (large: boolean) => void;
  highContrast: boolean;
  setHighContrast: (high: boolean) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'ola_user_v1',
  NEWS: 'ola_news_v1',
  MEETINGS: 'ola_meetings_v1',
  WASTE: 'ola_waste_v1',
  NOTICES: 'ola_notices_v1',
  REPORTS: 'ola_reports_v1',
  NOTIFICATIONS: 'ola_notifications_v1',
  CART: 'ola_cart_v1',
  REVIEWS: 'ola_reviews_v1',
  WELCOME_DISMISSED: 'ola_welcome_dismissed_v1',
  SETTINGS: 'ola_settings_v1'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from LocalStorage or seed defaults
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : initialCurrentUser;
  });

  const [currentScreen, setCurrentScreen] = useState<string>('home');

  const [news, setNews] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NEWS);
    return saved ? JSON.parse(saved) : initialNews;
  });

  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  const [meetings, setMeetings] = useState<CommunityMeeting[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MEETINGS);
    return saved ? JSON.parse(saved) : initialMeetings;
  });

  const [selectedMeeting, setSelectedMeeting] = useState<CommunityMeeting | null>(null);

  const [wasteStatus, setWasteStatus] = useState<WasteCollectionStatus>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WASTE);
    return saved ? JSON.parse(saved) : initialWasteStatus;
  });

  const [serviceNotices, setServiceNotices] = useState<ServiceNotice[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTICES);
    return saved ? JSON.parse(saved) : initialServiceNotices;
  });

  const [reports, setReports] = useState<CitizenReport[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return saved ? JSON.parse(saved) : initialReports;
  });

  const [selectedReport, setSelectedReport] = useState<CitizenReport | null>(null);

  const [procedures] = useState<MunicipalProcedure[]>(initialProcedures);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [reviews, setReviews] = useState<ServiceReview[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [triviaQuestions] = useState<TriviaQuestion[]>(initialTriviaQuestions);

  const [alertDismissed, setAlertDismissed] = useState<boolean>(false);
  const [welcomeModalDismissed, setWelcomeModalDismissed] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.WELCOME_DISMISSED) === 'true';
  });

  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [isDeviceFrameView, setIsDeviceFrameView] = useState<boolean>(false);
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify(meetings));
  }, [meetings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WASTE, JSON.stringify(wasteStatus));
  }, [wasteStatus]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTICES, JSON.stringify(serviceNotices));
  }, [serviceNotices]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WELCOME_DISMISSED, String(welcomeModalDismissed));
  }, [welcomeModalDismissed]);

  // Accessibility classes on body
  useEffect(() => {
    if (largeFont) {
      document.body.classList.add('font-large');
    } else {
      document.body.classList.remove('font-large');
    }
  }, [largeFont]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const isAdmin = currentUser?.role === 'admin';

  const loginAsCitizen = () => {
    setCurrentUser(initialCurrentUser);
    setCurrentScreen('home');
  };

  const loginAsAdmin = () => {
    setCurrentUser(initialAdminUser);
    setCurrentScreen('admin');
  };

  const loginAsGuest = () => {
    setCurrentUser({
      id: 'guest-' + Date.now(),
      name: 'Vecino Invitado',
      email: 'invitado@ola.comunidad',
      role: 'guest',
      sector: 'Distrito de Olá'
    });
    setCurrentScreen('home');
  };

  const loginWithCredentials = (email: string, _pass: string): boolean => {
    if (email.toLowerCase().includes('admin') || email.toLowerCase().includes('alcaldia')) {
      setCurrentUser(initialAdminUser);
      setCurrentScreen('admin');
      return true;
    }
    // Default citizen
    setCurrentUser({
      ...initialCurrentUser,
      email: email || initialCurrentUser.email
    });
    setCurrentScreen('home');
    return true;
  };

  const registerUser = (userData: { name: string; email: string; phone?: string; cedula?: string; sector?: string }) => {
    const newUser: User = {
      id: 'usr-' + Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+507 6000-0000',
      cedula: userData.cedula || '2-000-000',
      sector: userData.sector || 'Olá Centro',
      role: 'citizen',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'
    };
    setCurrentUser(newUser);
    setCurrentScreen('home');
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentScreen('welcome');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
  };

  // News Actions
  const addNews = (item: Omit<NewsArticle, 'id' | 'views' | 'likes'>) => {
    const newArticle: NewsArticle = {
      ...item,
      id: 'news-' + Date.now(),
      views: 1,
      likes: 0
    };
    setNews(prev => [newArticle, ...prev]);

    // Also dispatch notification
    addNotification({
      title: 'Nueva Noticia: ' + item.title,
      message: item.summary,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'noticia'
    });
  };

  const updateNews = (id: string, item: Partial<NewsArticle>) => {
    setNews(prev => prev.map(n => (n.id === id ? { ...n, ...item } : n)));
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  const likeNews = (id: string) => {
    setNews(prev => prev.map(n => (n.id === id ? { ...n, likes: n.likes + 1 } : n)));
  };

  // Meeting Actions
  const addMeeting = (meeting: Omit<CommunityMeeting, 'id' | 'attendees'>) => {
    const newMeeting: CommunityMeeting = {
      ...meeting,
      id: 'meet-' + Date.now(),
      attendees: currentUser ? [currentUser.id] : []
    };
    setMeetings(prev => [newMeeting, ...prev]);

    addNotification({
      title: 'Nueva Reunión Convocada: ' + meeting.title,
      message: `${meeting.date} a las ${meeting.time} en ${meeting.location}`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'reunion'
    });
  };

  const updateMeeting = (id: string, updated: Partial<CommunityMeeting>) => {
    setMeetings(prev => prev.map(m => (m.id === id ? { ...m, ...updated } : m)));
  };

  const cancelMeeting = (id: string) => {
    setMeetings(prev => prev.map(m => (m.id === id ? { ...m, status: 'cancelada' } : m)));
  };

  const toggleMeetingAttendance = (id: string) => {
    const uid = currentUser?.id || 'guest';
    setMeetings(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        const exists = m.attendees.includes(uid);
        const newAttendees = exists
          ? m.attendees.filter(a => a !== uid)
          : [...m.attendees, uid];
        return { ...m, attendees: newAttendees };
      })
    );
  };

  // Waste Actions
  const updateWasteStatus = (status: Partial<WasteCollectionStatus>) => {
    setWasteStatus(prev => ({ ...prev, ...status, lastUpdate: 'Recién actualizado' }));
  };

  // Service Notices
  const addServiceNotice = (notice: Omit<ServiceNotice, 'id'>) => {
    const newNotice: ServiceNotice = {
      ...notice,
      id: 'notice-' + Date.now()
    };
    setServiceNotices(prev => [newNotice, ...prev]);

    addNotification({
      title: 'Aviso de Servicio: ' + notice.title,
      message: notice.description,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio',
      targetSector: notice.affectedSector
    });
  };

  const updateServiceNotice = (id: string, notice: Partial<ServiceNotice>) => {
    setServiceNotices(prev => prev.map(n => (n.id === id ? { ...n, ...notice } : n)));
  };

  const deleteServiceNotice = (id: string) => {
    setServiceNotices(prev => prev.filter(n => n.id !== id));
  };

  // Reports
  const addReport = (report: Omit<CitizenReport, 'id' | 'code' | 'createdAt' | 'notes'>): string => {
    const nextNum = reports.length + 85;
    const code = `REP-2026-${String(nextNum).padStart(3, '0')}`;
    const newReport: CitizenReport = {
      ...report,
      id: 'rep-' + Date.now(),
      code,
      createdAt: new Date().toLocaleDateString('es-PA'),
      notes: [
        {
          id: 'n-' + Date.now(),
          date: new Date().toLocaleDateString('es-PA'),
          author: 'Sistema Municipal de Olá',
          comment: 'Reporte ingresado correctamente en el sistema. En espera de asignación de cuadrilla.',
          statusChange: 'pendiente'
        }
      ]
    };
    setReports(prev => [newReport, ...prev]);

    addNotification({
      title: `Reporte ${code} Recibido`,
      message: `Tu reporte sobre "${report.type}" ha sido recibido y está pendiente de atención.`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'reporte'
    });

    return code;
  };

  const updateReportStatus = (reportId: string, status: ReportStatus, comment?: string) => {
    const statusLabel = status === 'en_proceso' ? 'En Proceso' : status === 'resuelto' ? 'Resuelto' : 'Pendiente';
    setReports(prev =>
      prev.map(r => {
        if (r.id !== reportId) return r;
        const newNotes = [
          ...r.notes,
          {
            id: 'n-' + Date.now(),
            date: new Date().toLocaleDateString('es-PA'),
            author: currentUser?.name || 'Administración Municipal',
            comment: comment || `Estado del reporte actualizado a ${statusLabel}.`,
            statusChange: status
          }
        ];
        return { ...r, status, notes: newNotes };
      })
    );

    const target = reports.find(r => r.id === reportId);
    if (target) {
      addNotification({
        title: `Actualización de Reporte ${target.code}`,
        message: `El estado ha cambiado a "${statusLabel}". ${comment ? 'Detalle: ' + comment : ''}`,
        date: 'Hoy',
        time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
        type: 'reporte'
      });
    }
  };

  // Cart Actions
  const addToCart = (procedure: MunicipalProcedure, qty: number = 1) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.procedure.id === procedure.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].quantity += qty;
        return copy;
      }
      return [...prev, { procedure, quantity: qty }];
    });
  };

  const updateCartQuantity = (procedureId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.procedure.id === procedureId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (procedureId: string) => {
    setCart(prev => prev.filter(item => item.procedure.id !== procedureId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutCart = () => {
    const total = cart.reduce((sum, item) => sum + item.procedure.fee * item.quantity, 0);
    const folio = 'SOL-2026-' + Math.floor(1000 + Math.random() * 9000);
    clearCart();

    addNotification({
      title: `Solicitud Municipal ${folio} Tramitada`,
      message: `Has completado el trámite por $${total.toFixed(2)}. Guarda tu número de folio para retiro o seguimiento.`,
      date: 'Hoy',
      time: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true }),
      type: 'servicio'
    });

    return { success: true, folio, total };
  };

  // Notifications Actions
  const addNotification = (notif: Omit<NotificationItem, 'id' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: 'notif-' + Date.now(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  // Reviews Actions
  const addReview = (rev: Omit<ServiceReview, 'id' | 'date'>) => {
    const newReview: ServiceReview = {
      ...rev,
      id: 'rev-' + Date.now(),
      date: new Date().toLocaleDateString('es-PA', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const resetAllData = () => {
    localStorage.clear();
    setCurrentUser(initialCurrentUser);
    setNews(initialNews);
    setMeetings(initialMeetings);
    setWasteStatus(initialWasteStatus);
    setServiceNotices(initialServiceNotices);
    setReports(initialReports);
    setCart([]);
    setNotifications(initialNotifications);
    setReviews(initialReviews);
    setWelcomeModalDismissed(false);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAdmin,
        currentScreen,
        setScreen: setCurrentScreen,
        loginAsCitizen,
        loginAsAdmin,
        loginAsGuest,
        loginWithCredentials,
        registerUser,
        logout,
        updateProfile,

        news,
        selectedNews,
        setSelectedNews,
        addNews,
        updateNews,
        deleteNews,
        likeNews,

        meetings,
        selectedMeeting,
        setSelectedMeeting,
        addMeeting,
        updateMeeting,
        cancelMeeting,
        toggleMeetingAttendance,

        wasteStatus,
        updateWasteStatus,

        serviceNotices,
        addServiceNotice,
        updateServiceNotice,
        deleteServiceNotice,

        reports,
        selectedReport,
        setSelectedReport,
        addReport,
        updateReportStatus,

        procedures,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        checkoutCart,

        notifications,
        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        unreadNotificationCount,

        reviews,
        addReview,

        triviaQuestions,

        alertDismissed,
        setAlertDismissed,
        welcomeModalDismissed,
        setWelcomeModalDismissed,
        isChatbotOpen,
        setIsChatbotOpen,
        isDeviceFrameView,
        setIsDeviceFrameView,
        largeFont,
        setLargeFont,
        highContrast,
        setHighContrast,
        resetAllData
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
