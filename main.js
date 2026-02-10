import { app, BrowserWindow } from "electron";

console.log("Electron main process started");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
  });

  win.loadURL("http://localhost:5173"); // or 3000
}

app.whenReady().then(createWindow);
