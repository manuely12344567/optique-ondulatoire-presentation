using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Security;
using System.Text;

// Portable static-file host: no Node.js/npm or external runtime on the target PC.
const string mutexName = "Local\\OndeLabPresentationServer";
using var mutex = new Mutex(true, mutexName, out bool isFirst);
if (!isFirst)
{
    Console.WriteLine("La présentation est déjà lancée. Consultez la fenêtre existante.");
    return;
}

string root = Path.Combine(AppContext.BaseDirectory, "web");
if (!File.Exists(Path.Combine(root, "index.html")))
{
    Console.Error.WriteLine("Erreur : le dossier web/index.html est absent. Réinstallez ou recopiez le dossier complet.");
    Console.ReadKey(); return;
}
Console.OutputEncoding = Encoding.UTF8;
Console.WriteLine("OndeLab — vérification des fichiers… OK");
Console.WriteLine("Démarrage du serveur local…");

var listener = new HttpListener();
int port = 0;
for (int p = 5173; p < 5273; p++)
{
    try
    {
        using var probe = new TcpListener(IPAddress.Loopback, p);
        probe.Start(); probe.Stop();
        listener.Prefixes.Clear(); listener.Prefixes.Add($"http://127.0.0.1:{p}/");
        listener.Start(); port = p; break;
    }
    catch { }
}
if (port == 0) { Console.Error.WriteLine("Erreur : aucun port local libre entre 5173 et 5272. Fermez une autre application ou redémarrez Windows."); Console.ReadKey(); return; }
string address = $"http://127.0.0.1:{port}/";
Console.WriteLine($"Serveur actif : {address}");
Console.WriteLine("Fermez cette fenêtre pour arrêter proprement la présentation.");
try { Process.Start(new ProcessStartInfo(address) { UseShellExecute = true }); }
catch (Exception ex) { Console.WriteLine($"Ouverture automatique impossible ({ex.Message}). Copiez l’adresse ci-dessus dans votre navigateur."); }

Console.CancelKeyPress += (_, e) => { e.Cancel = true; listener.Stop(); };
AppDomain.CurrentDomain.ProcessExit += (_, _) => { try { listener.Stop(); } catch { } };
while (listener.IsListening)
{
    HttpListenerContext ctx;
    try { ctx = await listener.GetContextAsync(); } catch { break; }
    _ = Task.Run(async () =>
    {
        try
        {
            string relative = Uri.UnescapeDataString(ctx.Request.Url?.AbsolutePath.TrimStart('/') ?? "");
            if (string.IsNullOrEmpty(relative)) relative = "index.html";
            string file = Path.GetFullPath(Path.Combine(root, relative.Replace('/', Path.DirectorySeparatorChar)));
            if (!file.StartsWith(Path.GetFullPath(root) + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase) && !file.Equals(Path.GetFullPath(Path.Combine(root,"index.html")), StringComparison.OrdinalIgnoreCase))
            { ctx.Response.StatusCode = 403; ctx.Response.Close(); return; }
            if (!File.Exists(file)) file = Path.Combine(root, "index.html"); // SPA fallback
            byte[] body = await File.ReadAllBytesAsync(file);
            ctx.Response.ContentType = Path.GetExtension(file).ToLowerInvariant() switch { ".html" => "text/html; charset=utf-8", ".js" => "text/javascript", ".css" => "text/css", ".svg" => "image/svg+xml", ".png" => "image/png", ".jpg" or ".jpeg" => "image/jpeg", ".woff2" => "font/woff2", _ => "application/octet-stream" };
            ctx.Response.ContentLength64 = body.Length;
            await ctx.Response.OutputStream.WriteAsync(body);
            ctx.Response.Close();
        }
        catch { try { ctx.Response.Abort(); } catch { } }
    });
}
Console.WriteLine("Serveur arrêté.");
