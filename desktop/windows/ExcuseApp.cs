// Works On My Machine, as a native Windows app. `npm run app` builds it into desktop\out\.
// Written for the C# compiler that comes with Windows (.NET Framework 4.x), so there's nothing to
// install. Reads the excuses from excuses.txt beside the .exe (the build script puts it there).
using System;
using System.Drawing;
using System.IO;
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
        another.Click += delegate { excuse.Text = excuses[random.Next(excuses.Length)]; };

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
