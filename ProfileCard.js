import React from 'react';

const ProfileCard = ({ user }) => {
  return (
    <div style={{
      background: 'linear-gradient(to right, #3c3b32, #2d2b1f)',
      color: 'white',
      margin: '15px',
      borderRadius: '10px',
      padding: '15px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h3>{user.name}</h3>
          <p>{user.classInfo}</p>
          <p><strong>Scholar Number:</strong> {user.scholarNumber}</p>
          <p><strong>Enrollment Number:</strong> {user.enrollmentNumber}</p>
          <p><strong>Organization:</strong> {user.organization}</p>
        </div>
        <div>
          <img
            src={user.profilePic}
            alt="Profile"
            style={{ borderRadius: '50%', width: '60px', height: '60px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
