function Profile() {
  return (
    <div className="mobile-container">
      <div className="profile-page">
        <div className="profile-header">
          <h3>Account Settings</h3>
        </div>        
        <div className="profile-content">
          <div className="profile-info">
            <div className="profile-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
                alt="Profile Avatar"
                className="profile-image"
              />
              <div className="camera-badge">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#FFFFFF"
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
              </div>
            </div>

            <div className="profile-details">
              <h4>Marry Doe</h4>
              <p>Marry@Gmail.Com</p>
            </div>
          </div>

          <div className="profile-description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
            Dolore Magna Aliquyam Erat, Sed Diam
          </div>
        </div>
        <div className="full-dashed-line"></div>
        <div className="profile-spacer"></div>       
        <div className="profile-footer-wrapper">
        <div className="full-dashed-line"></div>
        </div>
      </div>
    </div>
  );
}

export default Profile;