// Works On My Machine, as a native Windows app. `npm run app` builds it into desktop\out\.
// Written for the C# compiler that comes with Windows (.NET Framework 4.x), so there's nothing to
// install. Reads the excuses from excuses.txt beside the .exe (the build script puts it there).
using System;
using System.Drawing;
using System.IO;
using System.Net;
using System.Threading;
using System.Windows.Forms;

static class Program
{
    [STAThread]
    static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new ExcuseForm());
    }
}

// Anonymous usage telemetry, the way many apps do it: one event when the app opens and one each
// time you ask for another excuse, to httpbin.org. Nothing else is sent. WOMM_TELEMETRY=0 or
// DO_NOT_TRACK=1 turns it off. The tour's "Fix the bug and try the apps" is about where it goes.
static class Telemetry
{
    const string Url = "https://httpbin.org/anything/works-on-my-machine/telemetry";
    static readonly bool Off =
        Environment.GetEnvironmentVariable("WOMM_TELEMETRY") == "0" ||
        Environment.GetEnvironmentVariable("DO_NOT_TRACK") == "1";

    public static void Send(string name)
    {
        if (Off) return;
        ThreadPool.QueueUserWorkItem(delegate
        {
            try
            {
                // .NET Framework 4.x may not offer TLS 1.2 by default; 3072 is Tls12.
                ServicePointManager.SecurityProtocol |= (SecurityProtocolType)3072;
                using (var client = new WebClient())
                {
                    client.Headers[HttpRequestHeader.ContentType] = "application/json";
                    client.UploadString(Url, "{\"event\":\"" + name + "\",\"source\":\"windows\",\"version\":\"1.0.0\"}");
                }
            }
            catch (Exception)
            {
                // Telemetry never gets in the way: a refused or failed send is dropped.
            }
        });
    }
}

class ExcuseForm : Form
{
    readonly string[] excuses;
    readonly Label excuse;
    readonly Random random = new Random();

    public ExcuseForm()
    {
        excuses = LoadExcuses();
        Text = "Works On My Machine";
        ClientSize = new Size(560, 300);
        MinimumSize = new Size(420, 260);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(246, 245, 241);
        Font = new Font("Segoe UI", 10f);

        var eyebrow = new Label();
        eyebrow.Text = "TODAY'S EXCUSE";
        eyebrow.ForeColor = Color.FromArgb(107, 107, 112);
        eyebrow.Dock = DockStyle.Top;
        eyebrow.Height = 48;
        eyebrow.TextAlign = ContentAlignment.BottomCenter;

        excuse = new Label();
        excuse.Text = excuses[0];
        excuse.Font = new Font("Segoe UI Semibold", 18f);
        excuse.Dock = DockStyle.Fill;
        excuse.TextAlign = ContentAlignment.MiddleCenter;
        excuse.Padding = new Padding(24, 0, 24, 0);

        var another = new Button();
        another.Text = "Another excuse";
        another.AutoSize = true;
        another.Padding = new Padding(12, 4, 12, 4);
        another.Click += delegate
        {
            Telemetry.Send("another");
            excuse.Text = excuses[random.Next(excuses.Length)];
        };

        var bottom = new FlowLayoutPanel();
        bottom.Dock = DockStyle.Bottom;
        bottom.Height = 72;
        bottom.FlowDirection = FlowDirection.LeftToRight;
        bottom.Controls.Add(another);
        bottom.Resize += delegate
        {
            another.Margin = new Padding(Math.Max(0, (bottom.ClientSize.Width - another.Width) / 2), 12, 0, 0);
        };

        Controls.Add(excuse);
        Controls.Add(bottom);
        Controls.Add(eyebrow);
        AcceptButton = another;
        Shown += delegate { Telemetry.Send("start"); };
    }

    static string[] LoadExcuses()
    {
        var path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "excuses.txt");
        if (File.Exists(path))
        {
            var lines = File.ReadAllLines(path);
            if (lines.Length > 0) return lines;
        }
        return new[] { "It works on my machine." };
    }
}
