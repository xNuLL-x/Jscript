var wshShell = New ActiveXObject("Wscript.Shell");
var useRnamE ="";
var Password ="";
var cmd ="cmd.exe /C net user" + useRnamE + " " + Password + " /ADD";
try{
	var result wshShell.Run(command, 0, true);
    
    if (result === 0) {
        WScript.Echo("User '" + useRnamE + "' successfully added!");
    } else {
        WScript.Echo("Failed to add user. Ensure you are running this script as an Administrator.");
    }
} catch (e) {
    WScript.Echo("Error encountered: " + e.message);
}
}