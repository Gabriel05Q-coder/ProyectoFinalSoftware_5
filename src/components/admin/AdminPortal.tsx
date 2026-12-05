import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from './AdminLayout';
import { AdminDashboard } from './AdminDashboard';
import { AdminNews } from './AdminNews';
import { AdminMeetings } from './AdminMeetings';
import { AdminWaste } from './AdminWaste';
import { AdminServices } from './AdminServices';
import { AdminReports } from './AdminReports';
import { AdminNotifications } from './AdminNotifications';
import { AdminUsers } from './AdminUsers';

export const AdminPortal: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');

  return (
    <AdminLayout currentTab={currentTab} onTabChange={setCurrentTab}>
      {currentTab === 'dashboard' && (
        <AdminDashboard
          onNavigateTab={setCurrentTab}
          onOpenCreateNews={() => setCurrentTab('news')}
          onOpenCreateMeeting={() => setCurrentTab('meetings')}
          onOpenBroadcastAlert={() => setCurrentTab('notifications')}
        />
      )}
      {currentTab === 'news' && <AdminNews />}
      {currentTab === 'meetings' && <AdminMeetings />}
      {currentTab === 'waste' && <AdminWaste />}
      {currentTab === 'services' && <AdminServices />}
      {currentTab === 'reports' && <AdminReports />}
      {currentTab === 'notifications' && <AdminNotifications />}
      {currentTab === 'users' && <AdminUsers />}
    </AdminLayout>
  );
};
