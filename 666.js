//Test automation
var SheLL =  WScript.CreateObject("WScript.Shell");
SheLL.Run("cmd.exe");
WScript.Sleep(1000);
SheLL.sendkeys("powershell.exe");
SheLL.sendkeys("{Enter}");
SheLL.sendkeys("whoami");
SheLL.sendkeys("{enter}");
SheLL.sendkeys("cmd.exe");
SheLL.sendkeys("{Enter}");
WScript.Sleep(1000);
SheLL.sendkeys("Netstat");
SheLL.sendkeys("{Enter}");