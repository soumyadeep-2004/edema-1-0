export const INTENTS = {
  /* ===== BASIC ===== */
  "conversation.greeting": {
    description: "Greet the user",
    action: () => "Hello. I am EDEMA. Ready when you are."
  },

  "system.status": {
    description: "System status",
    action: () => "All systems operational. Offline command core active."
  },

  /* ===== TIME ===== */
  "time.now": {
    description: "Current time",
    action: () => `Current time is ${new Date().toLocaleTimeString()}`
  },

  "date.today": {
    description: "Today's date",
    action: () => `Today is ${new Date().toDateString()}`
  },

  /* ===== WEB GENERAL ===== */
  "open.google": {
    description: "Open Google",
    action: () => window.open("https://google.com")
  },

  "open.youtube": {
    description: "Open YouTube",
    action: () => window.open("https://youtube.com")
  },

  "open.gmail": {
    description: "Open Gmail",
    action: () => window.open("https://mail.google.com")
  },

  "open.linkedin": {
    description: "Open LinkedIn",
    action: () => window.open("https://linkedin.com")
  },

  "open.whatsapp": {
    description: "Open WhatsApp Web",
    action: () => window.open("https://web.whatsapp.com")
  },

  /* ===== COLLEGE ===== */
  "open.iiest.website": {
    description: "Open IIEST website",
    action: () => window.open("https://www.iiests.ac.in/")
  },

  "open.iiest.hostel": {
    description: "Open IIEST Hostel portal",
    action: () => window.open("https://iiesthostel.iiests.ac.in/")
  },

  /* ===== DEV ===== */
  "open.gdb": {
    description: "Open Online GDB",
    action: () => window.open("https://www.onlinegdb.com/")
  },

  "open.leetcode": {
    description: "Open LeetCode",
    action: () => window.open("https://leetcode.com/")
  },

  /* ===== MEDIA ===== */
  "music.spotify": {
    description: "Open Spotify",
    action: () => window.open("https://open.spotify.com/")
  },

  "music.youtube": {
    description: "Open YouTube Music",
    action: () => window.open("https://music.youtube.com/")
  }
};
