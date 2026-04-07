import { useLocation } from 'react-router-dom';
import './AccountPage.css';

function AccountPage() {
  const location = useLocation();
  const registeredUser = location.state?.user;

  const user = {
    name: registeredUser?.fullName || 'Marry Doe',
    email: registeredUser?.email || 'Marry@Gmail.Com',
    avatar: 'https://i.pravatar.cc/150?img=47',
    bio: 'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
  };

  return (
    <div className="page account-page">
      {/* Header */}
      <div className="account-header">
        <h1 className="account-title">Account Settings</h1>
      </div>

      {/* Top Section */}
      <div className="account-top">
        <div className="profile-row">
          <div className="avatar-wrapper">
            <img
              src={user.avatar}
              alt={`${user.name} profile avatar`}
              className="avatar-image"
            />
            <div className="avatar-badge" aria-label="Change profile photo">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </div>
          </div>

          <div className="profile-info">
            <p className="profile-name">{user.name}</p>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>

        <p className="profile-bio">{user.bio}</p>
      </div>

      <hr className="dotted-divider" />

      {/* Empty Content Area */}
      <div className="account-body" />

      <hr className="dotted-divider" />
    </div>
  );
}

export default AccountPage;
