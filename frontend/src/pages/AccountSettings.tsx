import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Trash2, Save, Eye, EyeOff } from 'lucide-react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AccountSettings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'delete'>('profile');
  
  // Profile state
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: ''
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  // Password state
  const [passwords, setPasswords] = useState({
    old_password: '',
    new_password: '',
    new_password2: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Delete state
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      setProfile(response.data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileError('');
    setProfileSuccess('');

    try {
      await authAPI.updateProfile({
        email: profile.email,
        first_name: profile.first_name,
        last_name: profile.last_name
      });
      setProfileSuccess('Profile updated successfully!');
    } catch (err: any) {
      setProfileError(err.response?.data?.email?.[0] || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordError('');
    setPasswordSuccess('');

    if (passwords.new_password !== passwords.new_password2) {
      setPasswordError('New passwords do not match');
      setPasswordLoading(false);
      return;
    }

    try {
      await authAPI.changePassword(passwords);
      setPasswordSuccess('Password changed successfully!');
      setPasswords({ old_password: '', new_password: '', new_password2: '' });
    } catch (err: any) {
      setPasswordError(err.response?.data?.old_password?.[0] || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'DELETE') {
      return;
    }

    setDeleteLoading(true);
    try {
      await authAPI.deleteAccount();
      logout();
      navigate('/');
    } catch (error) {
      alert('Failed to delete account');
      setDeleteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-black mb-8">Account Settings</h1>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 border-b-2 border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'profile'
                ? 'text-black border-b-2 border-black -mb-0.5'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <User className="inline mr-2" size={20} />
            Profile
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'password'
                ? 'text-black border-b-2 border-black -mb-0.5'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Lock className="inline mr-2" size={20} />
            Password
          </button>
          <button
            onClick={() => setActiveTab('delete')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'delete'
                ? 'text-black border-b-2 border-black -mb-0.5'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Trash2 className="inline mr-2" size={20} />
            Delete Account
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-gray-50 rounded-lg p-8 border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-6">Edit Profile</h2>
            
            {profileSuccess && (
              <div className="mb-6 p-4 bg-black text-white rounded-lg">
                {profileSuccess}
              </div>
            )}
            
            {profileError && (
              <div className="mb-6 p-4 bg-black text-white rounded-lg">
                {profileError}
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Username</label>
                <input
                  type="text"
                  disabled
                  value={profile.username}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                />
                <p className="mt-1 text-xs text-gray-500">Username cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">First Name</label>
                  <input
                    type="text"
                    value={profile.first_name}
                    onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Last Name</label>
                  <input
                    type="text"
                    value={profile.last_name}
                    onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="w-full py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-all flex items-center justify-center"
              >
                <Save className="mr-2" size={20} />
                {profileLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}

        {/* Password Tab */}
        {activeTab === 'password' && (
          <div className="bg-gray-50 rounded-lg p-8 border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-6">Change Password</h2>
            
            {passwordSuccess && (
              <div className="mb-6 p-4 bg-black text-white rounded-lg">
                {passwordSuccess}
              </div>
            )}
            
            {passwordError && (
              <div className="mb-6 p-4 bg-black text-white rounded-lg">
                {passwordError}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Current Password *</label>
                <div className="relative">
                  <input
                    type={showPasswords.old ? 'text' : 'password'}
                    required
                    value={passwords.old_password}
                    onChange={(e) => setPasswords({ ...passwords, old_password: e.target.value })}
                    className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, old: !showPasswords.old })}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.old ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">New Password *</label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    required
                    value={passwords.new_password}
                    onChange={(e) => setPasswords({ ...passwords, new_password: e.target.value })}
                    className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.new ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">Confirm New Password *</label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    required
                    value={passwords.new_password2}
                    onChange={(e) => setPasswords({ ...passwords, new_password2: e.target.value })}
                    className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-all"
              >
                {passwordLoading ? 'Changing Password...' : 'Change Password'}
              </button>
            </form>
          </div>
        )}

        {/* Delete Account Tab */}
        {activeTab === 'delete' && (
          <div className="bg-gray-50 rounded-lg p-8 border-2 border-red-200">
            <h2 className="text-2xl font-bold text-black mb-4">Delete Account</h2>
            <p className="text-gray-600 mb-6">
              This action is permanent and cannot be undone. All your posts, comments, and data will be deleted.
            </p>

            <div className="bg-white rounded-lg p-6 border-2 border-gray-200 mb-6">
              <p className="text-sm font-semibold text-black mb-4">
                Type <span className="font-mono bg-gray-100 px-2 py-1 rounded">DELETE</span> to confirm:
              </p>
              <input
                type="text"
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors font-mono"
                placeholder="Type DELETE here"
              />
            </div>

            <button
              onClick={handleDeleteAccount}
              disabled={deleteConfirm !== 'DELETE' || deleteLoading}
              className="w-full py-4 bg-black text-white font-semibold rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              <Trash2 className="mr-2" size={20} />
              {deleteLoading ? 'Deleting Account...' : 'Delete My Account'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
