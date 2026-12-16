import AppKit

let root = FileManager.default.currentDirectoryPath
let ws = NSWorkspace.shared
let p = Process()
p.executableURL = URL(fileURLWithPath: root + "/Electron.app/Contents/MacOS/Electron")
p.arguments = [
  "--use-mock-keychain", "--user-data-dir=" + root + "/home/profile", root + "/probe.cjs",
]
p.environment = [
  "HOME": root + "/home", "CFFIXED_USER_HOME": root + "/home", "TMPDIR": root + "/home/tmp/",
  "T3CODE_HOME": root + "/home/t3", "T3CODE_PORT": CommandLine.arguments[1],
  "PATH": "/usr/bin:/bin:/usr/sbin:/sbin", "SHELL": "/bin/sh", "LANG": "en_US.UTF-8",
]
let file = FileHandle(forWritingAtPath: root + "/run.log")!
p.standardOutput = file
p.standardError = file
var changes = [Int32]()
var samples = 0
var hits = 0
func front() -> Int32 { ws.frontmostApplication?.processIdentifier ?? -1 }
let before = front()
let obs = ws.notificationCenter.addObserver(
  forName: NSWorkspace.didActivateApplicationNotification, object: nil, queue: .main
) { n in
  if let a = n.userInfo?[NSWorkspace.applicationUserInfoKey] as? NSRunningApplication {
    changes.append(a.processIdentifier)
  }
}
try p.run()
let pid = p.processIdentifier
let start = Date()
while p.isRunning && Date().timeIntervalSince(start) < 22 {
  samples += 1
  if front() == pid { hits += 1 }
  RunLoop.current.run(until: Date().addingTimeInterval(0.01))
}
let timeout = p.isRunning
if timeout {
  kill(pid, SIGKILL)
  p.waitUntilExit()
}
RunLoop.current.run(until: Date().addingTimeInterval(0.35))
let rec: [String: Any] = [
  "timeout": timeout, "pid": pid, "before": before, "after": front(), "activations": changes,
  "samples": samples, "frontHits": hits, "running": p.isRunning,
  "elapsed": Date().timeIntervalSince(start),
]
try JSONSerialization.data(withJSONObject: rec).write(
  to: URL(fileURLWithPath: root + "/focus.json"))
