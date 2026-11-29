
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

const Profile = () => {
  const navigate = useNavigate()

  const savedUser = JSON.parse(
    localStorage.getItem('cosmoverseUser') || '{}'
  )

  const [user, setUser] = useState({
    name: savedUser.name || 'CosmoVerse Explorer',
    email: savedUser.email || 'No email available',
    bio: savedUser.bio || 'Curious mind exploring the universe.'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState(user)

  const handleEdit = () => {
    setEditedUser(user)
    setIsEditing(true)
  }

  const handleSave = () => {
    setUser(editedUser)

    localStorage.setItem(
      'cosmoverseUser',
      JSON.stringify(editedUser)
    )

    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedUser(user)
    setIsEditing(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('cosmoverseUser')
    navigate('/')
  }

  const handleChangePassword = () => {
    alert('Password changing will be available after backend authentication is connected.')
  }

  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .map(word => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="profile-page">

      {/* HERO */}
      <div className="profile-hero">
        <p className="profile-eyebrow">COSMOVERSE ACCOUNT</p>
        <h1>My Profile</h1>
        <p>
          Manage your personal information and account settings.
        </p>
      </div>

      
      <div className="profile-card">

        <div className="profile-top">
          <div className="profile-avatar">
            {initials || 'CE'}
          </div>

          <div className="profile-heading">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="profile-role">CosmoVerse Explorer</span>
          </div>
        </div>

        <div className="profile-divider"></div>

        
        <section className="profile-section">

          <div className="profile-section-heading">
            <div>
              <h3>Personal Information</h3>
              <p>Your personal account details</p>
            </div>

            {!isEditing && (
              <button
                className="profile-edit-btn"
                onClick={handleEdit}
              >
                ✏️ Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="profile-form">

              <label>Full Name</label>
              <input
                type="text"
                value={editedUser.name}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    name: e.target.value
                  })
                }
              />

              <label>Email Address</label>
              <input
                type="email"
                value={editedUser.email}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    email: e.target.value
                  })
                }
              />

              <label>Bio</label>
              <textarea
                value={editedUser.bio}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    bio: e.target.value
                  })
                }
                rows="3"
              />

              <div className="profile-form-actions">
                <button
                  className="profile-save-btn"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

                <button
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>

            </div>
          ) : (
            <div className="profile-information">

              <div className="profile-info-item">
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>

              <div className="profile-info-item">
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>

              <div className="profile-info-item">
                <span>Bio</span>
                <strong>{user.bio}</strong>
              </div>

            </div>
          )}

        </section>

        <div className="profile-divider"></div>

        
        <section className="profile-section">

          <div className="profile-section-heading">
            <div>
              <h3>Account Settings</h3>
              <p>Manage your account preferences</p>
            </div>
          </div>

          <div className="profile-settings">

            <div className="profile-setting-item">
              <div>
                <h4>✏️ Edit Personal Details</h4>
                <p>Update your name, email and bio.</p>
              </div>

              <button onClick={handleEdit}>
                Edit
              </button>
            </div>

            <div className="profile-setting-item">
              <div>
                <h4>🔒 Change Password</h4>
                <p>Manage your account password.</p>
              </div>

              <button onClick={handleChangePassword}>
                Change
              </button>
            </div>

            <div className="profile-setting-item logout-setting">
              <div>
                <h4>🚪 Logout</h4>
                <p>Sign out of your CosmoVerse account.</p>
              </div>

              <button onClick={handleLogout}>
                Logout
              </button>
            </div>

          </div>

        </section>

      </div>

      <p className="profile-footer">
        Explore the Universe, Understand the Unknown. 🌌
      </p>

    </div>
  )
}

export default Profile
