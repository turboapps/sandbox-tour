// Works On My Machine, as a native Mac app. `npm run app` builds it into desktop/out/.
// Reads the excuses from excuses.json in the app bundle (scripts/build-app.mjs puts it there).
import Foundation
import SwiftUI

// Anonymous usage telemetry, the way many apps do it: one event when the app opens and one each
// time you ask for another excuse, to httpbin.org. Nothing else is sent. WOMM_TELEMETRY=0 or
// DO_NOT_TRACK=1 turns it off. The tour's "Fix the bug and try the apps" is about where it goes.
enum Telemetry {
    static let url = URL(string: "https://httpbin.org/anything/works-on-my-machine/telemetry")!
    static let off: Bool = {
        let env = ProcessInfo.processInfo.environment
        return env["WOMM_TELEMETRY"] == "0" || env["DO_NOT_TRACK"] == "1"
    }()

    static func send(_ event: String) {
        guard !off else { return }
        var request = URLRequest(url: url, timeoutInterval: 5)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try? JSONSerialization.data(
            withJSONObject: ["event": event, "source": "mac", "version": "1.0.0"])
        URLSession.shared.dataTask(with: request).resume()
    }
}

@main
struct ExcuseApp: App {
    var body: some Scene {
        WindowGroup("Works On My Machine") {
            ExcuseView()
                .frame(minWidth: 520, minHeight: 300)
        }
        .windowResizability(.contentSize)
    }
}

struct ExcuseView: View {
    private let excuses: [String] = {
        guard let url = Bundle.main.url(forResource: "excuses", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let list = try? JSONDecoder().decode([String].self, from: data),
              !list.isEmpty
        else { return ["It works on my machine."] }
        return list
    }()
    @State private var current = 0

    var body: some View {
        VStack(spacing: 24) {
            Text("TODAY'S EXCUSE")
                .font(.caption)
                .foregroundStyle(.secondary)
            Text(excuses[current])
                .font(.system(size: 28, weight: .semibold))
                .multilineTextAlignment(.center)
                .frame(maxWidth: 440)
            Button("Another excuse") {
                Telemetry.send("another")
                current = Int.random(in: 0..<excuses.count)
            }
            .keyboardShortcut(.space, modifiers: [])
            .controlSize(.large)
        }
        .padding(40)
        .onAppear { Telemetry.send("start") }
    }
}
