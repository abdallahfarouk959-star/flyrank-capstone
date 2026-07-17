import React, { useState } from 'react';
import { User, Bell, Shield, CreditCard, Menu, X, Camera } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Form States
  const [profile, setProfile] = useState({
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@example.com',
    bio: 'Product Designer & Frontend Developer based in San Francisco. Passionate about clean UI/UX and accessible design.',
    jobTitle: 'Senior UI/UX Designer',
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    securityAlerts: true,
    marketingEmails: false,
    smsAlerts: false,
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const navigationItems = [
    { id: 'profile', name: 'Public Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security & Password', icon: Shield },
    { id: 'billing', name: 'Billing & Plans', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200">
          <span className="text-lg font-bold text-slate-900 tracking-wide">Account Settings</span>
          <button className="lg:hidden p-1 text-slate-500 hover:text-slate-700" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-1 text-slate-500 hover:text-slate-700" 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-slate-900 capitalize">
              {navigationItems.find(item => item.id === activeTab)?.name}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600 hidden sm:inline">Jane Doe</span>
            <img 
              className="w-8 h-8 rounded-full border border-slate-200 object-cover" 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" 
              alt="User avatar" 
            />
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 lg:p-8 max-w-4xl w-full mx-auto">
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Avatar Upload Section */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                <div className="relative group cursor-pointer">
                  <img 
                    className="w-24 h-24 rounded-full object-cover border-4 border-slate-100" 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" 
                    alt="Current profile avatar" 
                  />
                  <div className="absolute inset-0 bg-slate-900/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-center sm:text-left space-y-1.5">
                  <h3 className="font-semibold text-slate-900 text-lg">Your profile photo</h3>
                  <p className="text-xs text-slate-500">PNG, JPG or GIF. Max size of 800K.</p>
                  <div className="flex gap-2 justify-center sm:justify-start pt-1">
                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-md text-xs font-semibold hover:bg-indigo-700 transition-colors">
                      Upload new
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-md text-xs font-semibold hover:bg-slate-50 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Profile Details Form */}
              <form onSubmit={(e) => e.preventDefault()} className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">First Name</label>
                      <input 
                        type="text" 
                        name="firstName"
                        value={profile.firstName} 
                        onChange={handleProfileChange}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Last Name</label>
                      <input 
                        type="text" 
                        name="lastName"
                        value={profile.lastName} 
                        onChange={handleProfileChange}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={profile.email} 
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Job Title</label>
                    <input 
                      type="text" 
                      name="jobTitle"
                      value={profile.jobTitle} 
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Biography</label>
                    <textarea 
                      rows="4" 
                      name="bio"
                      value={profile.bio} 
                      onChange={handleProfileChange}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-50 flex justify-end gap-3 rounded-b-xl">
                  <button type="button" className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">Preference Settings</h3>
                  <p className="text-xs text-slate-500">Configure how you receive activity and alerts from our system.</p>
                </div>

                <div className="space-y-4">
                  {/* Notification Row 1 */}
                  <div className="flex items-center justify-between py-2">
                    <div className="space-y-0.5 max-w-[80%]">
                      <h4 className="text-sm font-semibold text-slate-900">Security Alerts</h4>
                      <p className="text-xs text-slate-500">Get notified immediately of unusual sign-in activity or system critical errors.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('securityAlerts')}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
                        ${notifications.securityAlerts ? 'bg-indigo-600' : 'bg-slate-200'}
                      `}
                    >
                      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
                        ${notifications.securityAlerts ? 'translate-x-5' : 'translate-x-0'}
                      `} />
                    </button>
                  </div>

                  {/* Notification Row 2 */}
                  <div className="flex items-center justify-between py-2">
                    <div className="space-y-0.5 max-w-[80%]">
                      <h4 className="text-sm font-semibold text-slate-900">Email Updates</h4>
                      <p className="text-xs text-slate-500">Receive weekly summaries of comments and progress updates on your tracked tasks.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('emailUpdates')}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
                        ${notifications.emailUpdates ? 'bg-indigo-600' : 'bg-slate-200'}
                      `}
                    >
                      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
                        ${notifications.emailUpdates ? 'translate-x-5' : 'translate-x-0'}
                      `} />
                    </button>
                  </div>

                  {/* Notification Row 3 */}
                  <div className="flex items-center justify-between py-2">
                    <div className="space-y-0.5 max-w-[80%]">
                      <h4 className="text-sm font-semibold text-slate-900">SMS Notifications</h4>
                      <p className="text-xs text-slate-500">Receive text messages for priority messages and system mentions.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('smsAlerts')}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
                        ${notifications.smsAlerts ? 'bg-indigo-600' : 'bg-slate-200'}
                      `}
                    >
                      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
                        ${notifications.smsAlerts ? 'translate-x-5' : 'translate-x-0'}
                      `} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 flex justify-end gap-3 rounded-b-xl">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {(activeTab === 'security' || activeTab === 'billing') && (
            <div className="bg-white p-12 rounded-xl border border-slate-200 shadow-sm text-center space-y-3">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-slate-900">Additional Settings Tab</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                This area would host your details regarding {activeTab}. You can seamlessly duplicate the form patterns from the profile tab here.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}