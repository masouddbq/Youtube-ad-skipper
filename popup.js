// Popup JavaScript for YouTube Ad Skipper
document.addEventListener('DOMContentLoaded', function() {
    const toggleSwitch = document.getElementById('toggleSwitch');
    const skipCountElement = document.getElementById('skipCount');
    const statusElement = document.getElementById('status');
    
    let isEnabled = true;
    
    // Initialize popup
    function initPopup() {
        // Get current status from content script
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].url && tabs[0].url.includes('youtube.com')) {
                chrome.tabs.sendMessage(tabs[0].id, {action: 'getStatus'}, function(response) {
                    if (response) {
                        isEnabled = response.enabled;
                        updateUI();
                        updateStats(response.skipCount);
                    }
                });
            } else {
                // Not on YouTube, show disabled state
                isEnabled = false;
                updateUI();
                statusElement.textContent = 'Not on YouTube';
            }
        });
    }
    
    // Update UI based on current state
    function updateUI() {
        if (isEnabled) {
            toggleSwitch.classList.add('active');
            statusElement.textContent = 'Active';
            statusElement.style.color = '#4CAF50';
        } else {
            toggleSwitch.classList.remove('active');
            statusElement.textContent = 'Disabled';
            statusElement.style.color = '#f44336';
        }
    }
    
    // Update statistics
    function updateStats(skipCount) {
        skipCountElement.textContent = skipCount || 0;
    }
    
    // Toggle switch click handler
    toggleSwitch.addEventListener('click', function() {
        isEnabled = !isEnabled;
        updateUI();
        
        // Send message to content script
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].url && tabs[0].url.includes('youtube.com')) {
                chrome.tabs.sendMessage(tabs[0].id, {
                    action: 'toggle',
                    enabled: isEnabled
                }, function(response) {
                    if (response && response.success) {
                        console.log('Toggle successful');
                    }
                });
            }
        });
    });
    
    // Update stats periodically
    function updateStatsPeriodically() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].url && tabs[0].url.includes('youtube.com')) {
                chrome.tabs.sendMessage(tabs[0].id, {action: 'getStatus'}, function(response) {
                    if (response) {
                        updateStats(response.skipCount);
                    }
                });
            }
        });
    }
    
    // Initialize popup
    initPopup();
    
    // Update stats every 2 seconds
    setInterval(updateStatsPeriodically, 2000);
    
    // Add some nice animations
    toggleSwitch.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    toggleSwitch.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add click feedback
    toggleSwitch.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    toggleSwitch.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1.05)';
    });
}); 