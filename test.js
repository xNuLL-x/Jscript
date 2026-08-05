var shell = new ActiveXObject("WScript.Shell");
var pscommand = "powershell.exe -command calc"
shell.Run(pscommand, 1, true); 