// Works On My Machine, as a native Mac app. `npm run app` builds it into desktop/out/.
// Reads the excuses from excuses.json in the app bundle (scripts/build-app.mjs puts it there).
import SwiftUI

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
                current = Int.random(in: 0..<excuses.count)
            }
            .keyboardShortcut(.space, modifiers: [])
            .controlSize(.large)
        }
        .padding(40)
    }
}
