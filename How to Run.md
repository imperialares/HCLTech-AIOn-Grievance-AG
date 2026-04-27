# How to Control the Development Server

Here is a quick guide on how to stop and restart your HCLTech AI Grievance Dashboard at any time.

## 🛑 How to STOP the Server
If the server is currently running in your terminal, it is locked into an active process. To stop it and regain control of your terminal:
1. Click inside the terminal window where the server is running.
2. Press **`Ctrl + C`** on your keyboard. 
3. *Note: If you are on a Mac, make sure to use the **Control** key and the **C** key, NOT the Command key!*
4. You will see your normal terminal prompt reappear (e.g., `abhinavmishra@Abhinavs-MacBook-Pro HCLTech_GR_AG %`), meaning the server is officially dead.

## 🚀 How to RE-RUN the Server
Whenever you want to start working again or view the dashboard:
1. Open a terminal.
2. Ensure you are inside the project folder (`/HCLTech_GR_AG`).
3. Type the following command and hit Enter:
   ```bash
   npm run dev
   ```
4. The terminal will spin up the server and say something like `ready in 2.5s`.
5. Open your web browser and go to **http://localhost:3000** to view your app!

---
*Tip: If you ever get an error saying "Port 3000 is already in use," it means you forgot to hit `Ctrl + C` on a previous terminal window. You'll need to find that window and stop it before starting a new one!*
