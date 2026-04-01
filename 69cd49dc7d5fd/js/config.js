// config.js
window.APP_CONFIG = {
    // Website Information
    SITE_NAME: "Krish Smm",
    SITE_DESCRIPTION: "Cheapest SMM Panel for Instagram, YouTube, and other social media services",
    SITE_KEYWORDS: "SMM panel, cheapest smm panel, Instagram followers, buy likes, social media marketing",
    
    // Icons and Favicon
    FAVICON_URL: "https://i.ibb.co/kVskYYGz/temp.jpg",
    LOGO_URL: "https://i.ibb.co/kVskYYGz/temp.jpg",
    
    // Contact Information
    WHATSAPP_NUMBER: "919526718906",
    
    // UPI Payment Details
    UPI_ID: "adikrishna2022@oksbi", // Replace with your actual UPI ID
    UPI_NAME: "ᴀᴅʜɪᴋʀɪꜱʜɴᴀ ᴜ" // Replace with your name/business name
};

// Also export for Node.js environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { APP_CONFIG: window.APP_CONFIG };
}
