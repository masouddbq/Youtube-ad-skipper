// YouTube Ad Skipper - Content Script
// This script automatically skips YouTube ads

(function() {
    'use strict';
    
    let isEnabled = true;
    let skipCount = 0;
    
    // Function to skip ads
    function skipAd() {
        // Skip button selector
        const skipButton = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modest');
        
        if (skipButton && skipButton.offsetParent !== null) {
            skipButton.click();
            skipCount++;
            console.log('Ad skipped! Total skips: ' + skipCount);
            return true;
        }
        
        return false;
    }
    
    // Function to close ad overlays
    function closeAdOverlay() {
        // Close button selectors
        const closeButtons = document.querySelectorAll('.ytp-ad-overlay-close-button, .ytp-ad-skip-button');
        
        closeButtons.forEach(button => {
            if (button.offsetParent !== null) {
                button.click();
                console.log('Ad overlay closed!');
                return true;
            }
        });
        
        return false;
    }
    
    // Function to mute ads
    function muteAd() {
        const muteButton = document.querySelector('.ytp-mute-button');
        if (muteButton && muteButton.getAttribute('aria-label')?.includes('Unmute')) {
            muteButton.click();
            console.log('Ad muted!');
        }
    }
    
    // Function to speed up ads
    function speedUpAd() {
        const speedButton = document.querySelector('.ytp-settings-button');
        if (speedButton) {
            speedButton.click();
            
            setTimeout(() => {
                const speedMenu = document.querySelector('.ytp-panel-menu');
                if (speedMenu) {
                    const speedOptions = speedMenu.querySelectorAll('.ytp-menuitem');
                    // Try to set speed to 16x (fastest)
                    speedOptions.forEach(option => {
                        if (option.textContent.includes('16')) {
                            option.click();
                        }
                    });
                }
            }, 100);
        }
    }
    
    // Main function to handle ads
    function handleAds() {
        if (!isEnabled) return;
        
        // Check for video ads
        const videoAd = document.querySelector('.ad-showing');
        if (videoAd) {
            console.log('Video ad detected!');
            
            // Try to skip the ad
            if (!skipAd()) {
                // If can't skip, try to mute and speed up
                muteAd();
                speedUpAd();
            }
        }
        
        // Check for overlay ads
        const overlayAd = document.querySelector('.ytp-ad-overlay-container');
        if (overlayAd) {
            console.log('Overlay ad detected!');
            closeAdOverlay();
        }
        
        // Check for banner ads
        const bannerAd = document.querySelector('.ytp-ad-banner-container');
        if (bannerAd) {
            console.log('Banner ad detected!');
            // Try to close banner ads
            const closeBanner = bannerAd.querySelector('.ytp-ad-banner-close-button');
            if (closeBanner) {
                closeBanner.click();
            }
        }
    }
    
    // Function to remove ad elements
    function removeAdElements() {
        if (!isEnabled) return;
        
        // Selectors for ad elements
        const adSelectors = [
            '.ytp-ad-skip-button',
            '.ytp-ad-overlay-container',
            '.ytp-ad-banner-container',
            '.ytp-ad-text',
            '.ytp-ad-feedback-dialog-container',
            '.ytp-ad-skip-button-modest'
        ];
        
        adSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (element.offsetParent !== null) {
                    element.style.display = 'none';
                    console.log('Ad element hidden: ' + selector);
                }
            });
        });
    }
    
    // Function to inject CSS to hide ads
    function injectAdBlockingCSS() {
        const style = document.createElement('style');
        style.textContent = `
            .ytp-ad-skip-button,
            .ytp-ad-overlay-container,
            .ytp-ad-banner-container,
            .ytp-ad-text,
            .ytp-ad-feedback-dialog-container,
            .ytp-ad-skip-button-modest {
                display: none !important;
            }
            
            .ad-showing .video-stream {
                filter: brightness(0.1) !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Initialize the ad blocker
    function init() {
        console.log('YouTube Ad Skipper initialized!');
        
        // Inject CSS immediately
        injectAdBlockingCSS();
        
        // Set up observers
        const observer = new MutationObserver(() => {
            handleAds();
            removeAdElements();
        });
        
        // Start observing
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        // Initial check
        handleAds();
        removeAdElements();
        
        // Periodic checks
        setInterval(() => {
            handleAds();
            removeAdElements();
        }, 1000);
    }
    
    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'toggle') {
            isEnabled = request.enabled;
            console.log('Ad blocker ' + (isEnabled ? 'enabled' : 'disabled'));
            sendResponse({success: true});
        } else if (request.action === 'getStatus') {
            sendResponse({
                enabled: isEnabled,
                skipCount: skipCount
            });
        }
    });
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})(); 