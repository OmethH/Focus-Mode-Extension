// Read settings from storage
chrome.storage.local.get(['blockedSite', 'isEnabled'], (result) => {
  const blockedSite = result.blockedSite;
  const isEnabled = result.isEnabled;

  // Check if Focus Mode is ON and a site is set
  if (isEnabled && blockedSite) {
    const currentHost = window.location.hostname;

    // Check if the current URL contains the blocked site string
    if (currentHost.includes(blockedSite)) {
      
      // OVERWRITE THE PAGE
      document.body.innerHTML = `
        <div style="
          display: flex; 
          flex-direction: column; 
          justify-content: center; 
          align-items: center; 
          height: 100vh; 
          background-color: #333; 
          color: white; 
          font-family: sans-serif;
        ">
          <h1 style="font-size: 5rem; margin: 0;">FOCUS MODE IS ON</h1>
          <h2 style="margin-top: 20px;">Get back to work! 👨‍💻</h2>
        </div>
      `;
      
      // Stop any videos or audio from playing in the background
      // by simply removing the head (styles/scripts) as well
      document.head.innerHTML = ''; 
    }
  }
});