# ⏰ Simple Alarm Clock

A clean and interactive alarm clock built using **HTML, CSS, and Vanilla JavaScript**.

This project allows users to set a specific time and receive an audio alert with animation when the time matches the current system time.

---

## 🚀 Features

- Live digital clock display (updates every second)
- Set alarm using Hour / Minute / AM-PM selectors
- Audio alarm playback
- Looping ringtone until cleared
- Animated clock icon when alarm rings
- Clear alarm functionality
- Input validation
- Clean and responsive UI

---

## 🧠 Concepts Used

- DOM Manipulation
- Event Handling
- JavaScript Date Object
- Time conversion (12h to 24h format)
- setInterval
- State Management
- Audio API
- CSS Animations

---

## 📂 Project Structure
Simple-Alarm/
│
├── index.html
├── style.css
├── main.js
└── files/
└── ringtone.mp3
└── clock.svg

---

## ⚙️ How It Works

1. User selects desired time.
2. Time is converted into total minutes (24-hour format).
3. Current time is checked every second.
4. When both times match:
   - Sound plays
   - Animation starts
5. User can clear the alarm to stop sound and reset state.

---

## 💡 Future Improvements

- Add multiple alarms
- Add snooze feature
- Add dark mode
- Store alarm in localStorage
- Add countdown display

---

## 👩‍💻 Developed By

Nada Ashraf Ahmed

---

## 🎯 Project Goal

This project was built to practice:
- JavaScript logic building
- State management
- Working with time
- Handling real-time events
