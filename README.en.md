🌐 **Idioma / Language:** [🇧🇷 Português](README.md) | **🇺🇸 English**

# 📺 Analog RF TV & C-Band Satellite Simulator (1993)

![Example 1](preview1.png)
![Example 2](preview2.png)

Real-time analog television (**NTSC / VHS**) and C-Band satellite solar interference (*Sun Outage*) simulator, built with **WebGL 2**, **Web Audio API**, and **Electron**.

## 📥 Downloads
👉 **[Download the latest version on the Releases tab](https://github.com)**

- **Windows (10/11):** Download the Windows `.zip` file, extract the folder, and run `SimuladorTV_RF.exe`.
- **Android (8.0+):** Download the `.apk` file, install it on your device, and tap `+ ADD CHANNEL VIDEOS (.MP4)`.

## ✨ Features
- **NTSC Signal Physics (YIQ):** Color bleeding, VHS tape softness, and bottom-edge head-switching noise.
- **Sun Outage Interference:** Horizontal FM streaks (*sparkles*) with progressive density from 0% to 100%.
- **Real-Time Analog Audio:** AGC overdrive, FM sibilance distortion, and impulse pops synced with signal strength.
- **Live Multi-Channel Tuner:** Load multiple `.mp4` videos at once; channels keep running continuously without resetting when zapping.
- **Direct Recording:** Export processed video and audio directly from the app.

## 🎮 Shortcuts
- **`H`**: Hide / Show control panel
- **`Up ↑` / `Down ↓`**: Switch channels
- **`ESC`**: Open / Close main menu

## 💻 System Requirements
- **Windows:** Windows 10 (64-bit, v1809+) or Windows 11, Intel Core i3 / AMD Ryzen 3+, 8 GB RAM, any GPU supporting DirectX 11 / WebGL 2.0, ~250 MB free storage.
- **Android:** Android 8.0 (Oreo) or higher, Quad-Core 1.8 GHz+, 3 GB RAM (4 GB+ recommended), OpenGL ES 3.0 / WebGL 2.0 GPU, ~30 MB free storage.

## 🛠️ Credits & Use of Artificial Intelligence
In the spirit of transparency in software development, this project was built through human direction and AI assistance:

- **Concept, Creative Direction & Testing:** YTMZ — technical requirements, historical C-Band Sun Outage reference curation, frame-by-frame visual/audio tuning, and performance testing.
- **Programming Assistance:** Google Gemini — GLSL shaders (YIQ color space, FM noise, VHS softness), Web Audio API analog synthesis, and Electron/Android packaging scripts.

## ❔ FAQ - Frequently Asked Questions

**Q: Will there be a Linux or Mac version?**  
A: Probably not. I haven't tested whether the Windows build runs on Linux or macOS via Wine, though it might work. I also do not plan to make an iOS version.

**Q: How does the simulator work?**  
A: It is quite simple. Everything runs on HTML/WebGL, and only a few native bridges (like saving videos on Android or closing the desktop app) use Java and JavaScript. That keeps it lightweight enough to run on any modern integrated or dedicated GPU. More technical details will be added gradually in the future.

**Q: What gave you the idea for this simulator?**  
A: I have always liked vintage and retro technology. I could never find a program that accurately replicated these analog TV artifacts (specifically C-Band satellite dishes), so I decided to build a straightforward simulator myself with the helpful assistance of Artificial Intelligence.

**Q: How do you plan to improve the simulator over time?**  
A: Updates will be infrequent—each update takes time and brings substantial new features. I also plan to build a PRO version aimed at stronger GPUs, featuring enhanced visual and audio effects plus many more tools. Even as a "PRO" edition, it will remain free.

## 📩 Questions or Suggestions
Send an email to **ytmzreserva@gmail.com**.
