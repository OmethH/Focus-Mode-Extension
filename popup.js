document.addEventListener('DOMContentLoaded', () => {
  const siteInput = document.getElementById('site');
  const toggleBtn = document.getElementById('toggleBtn');
  const statusMsg = document.getElementById('status');

  // 1. Load current settings when popup opens
  chrome.storage.local.get(['blockedSite', 'isEnabled'], (result) => {
    if (result.blockedSite) {
      siteInput.value = result.blockedSite;
    }
    if (result.isEnabled) {
      toggleBtn.innerText = "Turn OFF Focus Mode";
      toggleBtn.style.backgroundColor = "#dc3545"; // Red color
    }
  });

  // 2. Save settings when button is clicked
  toggleBtn.addEventListener('click', () => {
    chrome.storage.local.get(['isEnabled'], (result) => {
      const isCurrentlyEnabled = result.isEnabled || false;
      const newStatus = !isCurrentlyEnabled;
      const siteToBlock = siteInput.value.trim();

      if (!siteToBlock) {
        alert("Please enter a website to block!");
        return;
      }

      // Save to Chrome Storage
      chrome.storage.local.set({ 
        blockedSite: siteToBlock, 
        isEnabled: newStatus 
      }, () => {
        // Update UI
        toggleBtn.innerText = newStatus ? "Turn OFF Focus Mode" : "Turn ON Focus Mode";
        toggleBtn.style.backgroundColor = newStatus ? "#dc3545" : "#007bff";
        
        statusMsg.style.display = 'block';
        setTimeout(() => statusMsg.style.display = 'none', 1500);
      });
    });
  });
});