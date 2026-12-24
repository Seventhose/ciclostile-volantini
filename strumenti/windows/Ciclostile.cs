// Ciclostile.exe: un file solo. Dentro c'è lo zip portatile: al primo avvio lo estrae in «Ciclostile-Dati», accanto a sé,
// e apre l'app in una finestra di Edge o Chrome. Non installa niente e non chiede permessi. Lo compila eseguibile.ps1 (C# 5, .NET Framework di Windows).
using System; using System.ComponentModel; using System.Diagnostics; using System.Drawing; using System.IO; using System.IO.Compression;
using System.Reflection; using System.Threading; using System.Windows.Forms; using Microsoft.Win32;
[assembly: AssemblyTitle("Ciclostile")] [assembly: AssemblyProduct("Ciclostile")] [assembly: AssemblyDescription("Volantini pronti da modificare e stampare")]
[assembly: AssemblyVersion(Avvio.VERSIONE + ".0")] [assembly: AssemblyFileVersion(Avvio.VERSIONE + ".0")] [assembly: AssemblyInformationalVersion(Avvio.VERSIONE)]

static class Avvio {
  public const string VERSIONE = "@VERSIONE@"; const string IMPRONTA = "@IMPRONTA@";
  [STAThread] static int Main(string[] argomenti) {
    Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
    try {
      string dati = Cartella(), programma = Path.Combine(dati, "programma-" + VERSIONE + "-" + IMPRONTA);
      using (Blocca(dati)) if (!Directory.Exists(programma)) { Estrai(programma); Pulisci(dati, programma); }
      Apri(Path.Combine(programma, Array.IndexOf(argomenti, "--calendari") >= 0 ? @"calendari\index.html" : @"app\index.html"), dati); return 0;
    } catch (Exception e) { MessageBox.Show("Ciclostile non riesce a partire.\n\n" + e.Message, "Ciclostile", MessageBoxButtons.OK, MessageBoxIcon.Error); return 1; }
  }
  // accanto al file, così i lavori seguono la chiavetta; se lì non si scrive, o se è stato aperto da dentro uno zip, nella cartella dell'utente
  static string Cartella() {
    string qui = Path.GetDirectoryName(Application.ExecutablePath), temp = Path.GetFullPath(Path.GetTempPath()).TrimEnd('\\') + "\\";
    if (!(qui + "\\").StartsWith(temp, StringComparison.OrdinalIgnoreCase)) {
      try { string d = Path.Combine(qui, "Ciclostile-Dati"), p = Path.Combine(d, "prova.tmp"); Directory.CreateDirectory(d); File.WriteAllText(p, "prova"); File.Delete(p); return d; }
      catch (UnauthorizedAccessException) { } catch (IOException) { }
    }
    string u = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Ciclostile"); Directory.CreateDirectory(u); return u;
  }
  // due doppi clic di fila: il secondo aspetta che il primo abbia finito di estrarre
  static FileStream Blocca(string dati) {
    for (int i = 0; ; i++) try { return new FileStream(Path.Combine(dati, "blocco"), FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None, 1, FileOptions.DeleteOnClose); }
      catch (IOException) { if (i > 600) throw; Thread.Sleep(200); } catch (UnauthorizedAccessException) { if (i > 600) throw; Thread.Sleep(200); }
  }
  static void Estrai(string programma) {
    string nuova = programma + ".nuova"; Exception male = null;
    using (Form f = new Form()) using (ProgressBar barra = new ProgressBar()) using (Label testo = new Label()) using (BackgroundWorker lavoro = new BackgroundWorker()) {
      f.Text = "Ciclostile"; f.AutoScaleMode = AutoScaleMode.Dpi; f.Font = SystemFonts.MessageBoxFont; f.ClientSize = new Size(420, 92); f.FormBorderStyle = FormBorderStyle.FixedDialog; f.ControlBox = false; f.StartPosition = FormStartPosition.CenterScreen; f.Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
      testo.Text = "Preparo Ciclostile. Succede solo la prima volta."; testo.SetBounds(16, 16, 388, 22); barra.SetBounds(16, 48, 388, 22); f.Controls.Add(testo); f.Controls.Add(barra);
      lavoro.WorkerReportsProgress = true; lavoro.ProgressChanged += delegate(object o, ProgressChangedEventArgs e) { barra.Value = e.ProgressPercentage; };
      lavoro.DoWork += delegate {
        if (Directory.Exists(nuova)) Directory.Delete(nuova, true);
        string radice = Path.GetFullPath(nuova) + "\\";
        using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("programma.zip")) using (ZipArchive z = new ZipArchive(s, ZipArchiveMode.Read)) {
          int n = 0, prima = -1;
          foreach (ZipArchiveEntry v in z.Entries) {
            n++; string nome = v.FullName.Replace('/', '\\'); int taglio = nome.IndexOf('\\'); nome = nome.Substring(taglio + 1); if (nome == "" || nome.EndsWith("\\") || nome.EndsWith(".bat") || nome == "LEGGIMI.txt") continue;
            string dove = Path.GetFullPath(radice + nome); if (!dove.StartsWith(radice, StringComparison.Ordinal)) throw new InvalidDataException("Il file è rovinato: scaricalo di nuovo.");
            Directory.CreateDirectory(Path.GetDirectoryName(dove)); using (Stream da = v.Open()) using (FileStream a = File.Create(dove)) da.CopyTo(a);
            int ora = n * 100 / z.Entries.Count; if (ora != prima) lavoro.ReportProgress(prima = ora);
          }
        }
        // un antivirus può tenere aperta la cartella appena scritta per qualche secondo
        for (int i = 0; ; i++) try { Directory.Move(nuova, programma); break; } catch (IOException) { if (i > 40) throw; Thread.Sleep(250); } catch (UnauthorizedAccessException) { if (i > 40) throw; Thread.Sleep(250); }
      };
      lavoro.RunWorkerCompleted += delegate(object o, RunWorkerCompletedEventArgs e) { male = e.Error; f.Close(); };
      f.Shown += delegate { lavoro.RunWorkerAsync(); }; f.ShowDialog();
    }
    if (male != null) throw male;
  }
  // toglie i programmi delle versioni vecchie, mai i lavori; quelli ancora aperti restano per la volta dopo
  static void Pulisci(string dati, string programma) {
    foreach (string d in Directory.GetDirectories(dati, "programma-*")) if (!string.Equals(d, programma, StringComparison.OrdinalIgnoreCase)) try { Directory.Delete(d, true); } catch (IOException) { } catch (UnauthorizedAccessException) { }
  }
  static void Apri(string pagina, string dati) {
    foreach (string b in new[] { "msedge", "chrome" }) foreach (string r in new[] { "HKEY_LOCAL_MACHINE", "HKEY_CURRENT_USER" }) {
      string exe = Registry.GetValue(r + @"\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\" + b + ".exe", "", null) as string; if (exe == null) continue; exe = exe.Trim('"'); if (!File.Exists(exe)) continue;
      ProcessStartInfo p = new ProcessStartInfo(exe, "--app=\"" + new Uri(pagina).AbsoluteUri + "\" --user-data-dir=\"" + Path.Combine(dati, b) + "\" --no-first-run --no-default-browser-check --disable-background-mode"); p.UseShellExecute = false; Process.Start(p); return;
    }
    Process.Start(new ProcessStartInfo(pagina) { UseShellExecute = true });
  }
}
