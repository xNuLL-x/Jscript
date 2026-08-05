var sheLL = WScript.CreateObject("WScript.Shell");
SheLL.Run("cmd.exe");
SheLL.sendkeys("whoami");
SheLL.sendkeys("{enter}");
WScript.Sleep(1000);
SheLL.sendkeys("Netstat");
SheLL.sendkeys("{Enter}");