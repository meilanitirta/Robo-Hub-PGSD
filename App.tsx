
import React, { useState, useEffect } from 'react';
import { User, Role, Activity, Material, GalleryItem, Inventory, Attendance, Achievement } from './types';
import { MOCK_ACTIVITIES, MOCK_MATERIALS, MOCK_GALLERY, MOCK_INVENTORY } from './constants';
import Layout from './components/Layout';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProfilePage from './pages/ProfilePage';
import ActivitiesPage from './pages/ActivitiesPage';
import MaterialsPage from './pages/MaterialsPage';
import RegistrationPage from './pages/RegistrationPage';
import AttendancePage from './pages/AttendancePage';
import GalleryPage from './pages/GalleryPage';
import AdminPanel from './pages/AdminPanel';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS);
  const [gallery, setGallery] = useState<GalleryItem[]>(MOCK_GALLERY);
  const [inventory, setInventory] = useState<Inventory[]>(MOCK_INVENTORY);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [members, setMembers] = useState<User[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  
  const [profileData, setProfileData] = useState({
    history: 'Klub Robotik PGSD didirikan sebagai wadah bagi mahasiswa untuk mengeksplorasi teknologi edukatif.',
    vision: 'Menjadi pusat inovasi robotika pendidikan dasar terkemuka di Indonesia.',
    mission: '1. Mengembangkan kurikulum robotika untuk anak SD\n2. Melatih mahasiswa dalam bidang koding dan mekanika\n3. Mengikuti kompetisi robotika tingkat nasional',
    pembina: 'Drs. Robotomo, M.Pd',
    ketua: 'Andi Robotikwan',
    sekretaris: 'Siti Kodingwati'
  });

  const adminCount = members.filter(m => m.role === 'ADMIN').length;

  useEffect(() => {
    const savedUser = localStorage.getItem('robo_user');
    const savedMembers = localStorage.getItem('robo_members');
    const savedActivities = localStorage.getItem('robo_activities');
    const savedAttendances = localStorage.getItem('robo_attendances');
    const savedMaterials = localStorage.getItem('robo_materials');
    const savedGallery = localStorage.getItem('robo_gallery');
    const savedInventory = localStorage.getItem('robo_inventory');
    const savedProfile = localStorage.getItem('robo_profile');
    const savedAchievements = localStorage.getItem('robo_achievements');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedMembers) setMembers(JSON.parse(savedMembers));
    if (savedActivities) setActivities(JSON.parse(savedActivities));
    if (savedAttendances) setAttendances(JSON.parse(savedAttendances));
    if (savedMaterials) setMaterials(JSON.parse(savedMaterials));
    if (savedGallery) setGallery(JSON.parse(savedGallery));
    if (savedInventory) setInventory(JSON.parse(savedInventory));
    if (savedProfile) setProfileData(JSON.parse(savedProfile));
    if (savedAchievements) setAchievements(JSON.parse(savedAchievements));
  }, []);

  useEffect(() => {
    localStorage.setItem('robo_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('robo_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('robo_attendances', JSON.stringify(attendances));
  }, [attendances]);

  useEffect(() => {
    localStorage.setItem('robo_profile', JSON.stringify(profileData));
  }, [profileData]);

  useEffect(() => {
    localStorage.setItem('robo_achievements', JSON.stringify(achievements));
  }, [achievements]);

  const handleLogin = (email: string, password: string): boolean => {
    const foundUser = members.find(m => m.email.toLowerCase() === email.toLowerCase());
    if (foundUser && foundUser.password === password) {
      setUser(foundUser);
      localStorage.setItem('robo_user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const handleRegister = (name: string, email: string, password: string, role: Role) => {
    // Cek duplikasi email
    const emailExists = members.some(m => m.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
      alert('Email ini sudah terdaftar. Gunakan email lain.');
      return;
    }

    const newUser: User = { 
      id: Math.random().toString(36).substr(2, 9), 
      name, 
      email, 
      password, 
      role 
    };
    setMembers(prev => [...prev, newUser]);
    setUser(newUser);
    localStorage.setItem('robo_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('robo_user');
    setActiveTab('dashboard');
  };

  if (!user) {
    return <AuthPage onLogin={handleLogin} onRegister={handleRegister} adminCount={adminCount} members={members} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard user={user} activities={activities} members={members} achievements={achievements} />;
      case 'profile': return <ProfilePage user={user} data={profileData} setData={setProfileData} />;
      case 'activities': return <ActivitiesPage activities={activities} user={user} setActivities={setActivities} />;
      case 'materials': return <MaterialsPage materials={materials} user={user} setMaterials={setMaterials} />;
      case 'registration': return <RegistrationPage user={user} />;
      case 'attendance': return <AttendancePage user={user} activities={activities} attendances={attendances} setAttendances={setAttendances} />;
      case 'gallery': return <GalleryPage gallery={gallery} user={user} setGallery={setGallery} />;
      case 'admin': return (
        <AdminPanel 
          activities={activities} setActivities={setActivities}
          materials={materials} setMaterials={setMaterials}
          gallery={gallery} setGallery={setGallery}
          inventory={inventory} setInventory={setInventory}
          attendances={attendances}
          members={members} setMembers={setMembers}
          achievements={achievements} setAchievements={setAchievements}
        />
      );
      default: return <Dashboard user={user} activities={activities} members={members} achievements={achievements} />;
    }
  };

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
