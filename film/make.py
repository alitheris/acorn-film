#!/usr/bin/env python3
"""make.py - turns a story file into pictures and a film. Needs only Python 3.8+, Chrome or Edge, and ffmpeg for the film.

  python make.py still  stories/linda.js 3.5        one picture at second 3.5
  python make.py sheet  stories/linda.js 3 5        12 pictures between second 3 and 5 (check the movement)
  python make.py board  stories/linda.js            storyboard: one picture for every beat
  python make.py check  stories/linda.js            text report: times, framing, brightness, colour (for an AI without eyes)
  python make.py sound  stories/linda.js            the soundtrack as WAV
  python make.py film   stories/linda.js            the finished MP4 (picture + sound)
  python make.py voices stories/linda.js            trial voices from this computer in stories/voices/linda/ (replace them with the real ones, same names)
Options: --size 1920x1080 (without it: the size of the story)  --n 8 (moments per frame, 1 = fast draft)  --fps 24  --from 0 --to 10  --out name  --soft (no graphics card)
"""
import re, sys, os, json, time, shutil, threading, subprocess, tempfile, argparse, pathlib, urllib.parse, http.server, struct, zlib

HERE = pathlib.Path(__file__).resolve().parent

def find_browser():
    names = [os.environ.get("CHROME", "")]
    for base in (os.environ.get("PROGRAMFILES", ""), os.environ.get("PROGRAMFILES(X86)", ""), os.environ.get("LOCALAPPDATA", "")):
        names += [base + "/Google/Chrome/Application/chrome.exe", base + "/Microsoft/Edge/Application/msedge.exe"]
    names += ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"]
    for n in names:
        if n and os.path.isfile(n): return n
    for n in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "msedge", "microsoft-edge"):
        if shutil.which(n): return shutil.which(n)
    sys.exit("No Chrome, Edge or Chromium found. Install one, or open studio.html by hand.")

def png(path, w, h, rgb):
    raw = b"".join(b"\0" + rgb[y * w * 3:(y + 1) * w * 3] for y in range(h))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    pathlib.Path(path).write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b""))

class Job:
    def __init__(s): s.done = threading.Event(); s.error = None; s.report = None; s.last = time.time(); s.ff = None; s.frames = 0; s.files = []; s.total = 0; s.t0 = None

def serve(job, out):
    class H(http.server.SimpleHTTPRequestHandler):
        protocol_version = "HTTP/1.1"
        def __init__(s, *a, **k): super().__init__(*a, directory=str(HERE), **k)
        def log_message(s, *a): pass
        def end_headers(s): s.send_header("Cache-Control", "no-store"); super().end_headers()
        def do_POST(s):
            job.last = time.time(); n = int(s.headers.get("Content-Length", 0)); b = s.rfile.read(n); u = urllib.parse.urlparse(s.path); q = dict(urllib.parse.parse_qsl(u.query))
            try:
                if u.path == "/frame":
                    job.t0 = job.t0 or time.time()
                    if int(q.get("i", job.frames)) == job.frames: job.ff.stdin.write(b); job.frames += 1
                    if job.frames % 24 == 0 or job.frames == job.total:
                        r = job.frames / max(.01, time.time() - job.t0); print(f"\r  frame {job.frames}/{job.total}  {r:.1f} per second  about {max(0, job.total - job.frames) / r:.0f} s left   ", end="", flush=True)
                elif u.path == "/start": job.total = int(q["n"]); job.ff = job.open(int(q["w"]), int(q["h"]), q["fps"])
                elif u.path == "/file":
                    p = pathlib.Path(out(q["name"])); p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(b); job.files.append(p)
                elif u.path == "/log": print("  page:", b.decode("utf8", "replace")[:1500])
                elif u.path == "/fail": job.error = b.decode("utf8", "replace"); job.done.set()
                elif u.path == "/done": job.report = b.decode("utf8", "replace"); job.done.set()
            except Exception as e: job.error = f"{type(e).__name__}: {e}"; job.done.set()
            s.send_response(200); s.send_header("Content-Length", "0"); s.end_headers()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); srv.daemon_threads = True; srv.handle_error = lambda *a: None; threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv

def run(what, a, extra=None, job=None):
    job = job or Job(); stem = pathlib.Path(a.story).stem; folder = pathlib.Path(a.outdir or HERE / "out"); folder.mkdir(parents=True, exist_ok=True)
    out = lambda name: str(folder / name); srv = serve(job, out); story = os.path.relpath(os.path.abspath(a.story), HERE).replace("\\", "/")
    w, h = a.size.lower().split("x") if a.size else ("", ""); q = dict(job=what, story=story, w=w, h=h, n=a.n, fps=a.fps, stem=a.out or stem, **(extra or {})); url = f"http://127.0.0.1:{srv.server_port}/studio.html?" + urllib.parse.urlencode(q)
    prof = tempfile.mkdtemp(prefix="toon_"); gpu = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] if a.soft else (["--use-angle=d3d11"] if os.name == "nt" else [])
    cmd = [find_browser(), "--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--mute-audio", "--ignore-gpu-blocklist", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", f"--user-data-dir={prof}", *gpu, url]
    if hasattr(os, "geteuid") and os.geteuid() == 0: cmd.insert(1, "--no-sandbox")
    p = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        while not job.done.wait(.2):
            if time.time() - job.last > a.wait: job.error = f"The page was silent for {a.wait} s."; break
            if p.poll() is not None and not job.done.wait(3): job.error = job.error or "The browser closed too early."; break
    finally:
        if os.name == "nt": subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        else: p.terminate()
        srv.shutdown(); time.sleep(.2); shutil.rmtree(prof, ignore_errors=True)
    if job.error: e = job.error.strip(); sys.exit("\nSTOPPED: " + (re.split(r"\n\s+at .*", e)[0][7:] if e.startswith("Error: ") else e))
    if job.report: print(job.report)
    for f in job.files: print("  saved", f)
    return job

def film(a):
    ff = shutil.which("ffmpeg")
    if not ff: sys.exit("ffmpeg is missing. Open studio.html in Chrome and press 'Save film' instead: it needs no ffmpeg.")
    folder = pathlib.Path(a.outdir or HERE / "out"); folder.mkdir(parents=True, exist_ok=True); stem = a.out or pathlib.Path(a.story).stem; silent = folder / f"{stem}_picture.mp4"; final = folder / f"{stem}.mp4"; job = Job()
    def opener(w, h, fps): return subprocess.Popen([ff, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-", "-vf", "vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", str(a.crf), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", str(silent)], stdin=subprocess.PIPE)
    job.open = opener; t = time.time(); run("film", a, {k: v for k, v in (("from", a.start), ("to", a.end)) if v is not None}, job)
    if job.ff: job.ff.stdin.close(); job.ff.wait()
    wav = folder / f"{stem}.wav"
    if wav.exists(): subprocess.run([ff, "-y", "-loglevel", "error", "-i", str(silent), "-i", str(wav), "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", str(final)], check=True); silent.unlink()
    else: silent.replace(final)
    print(f"  film: {final}  ({job.frames} frames in {time.time() - t:.0f} s)")

def voices(a):
    """trial voices: the computer reads every line that has no voice file yet"""
    a.size = "64x36"; job = run("lines", a); src = [f for f in job.files if f.name.endswith("_lines.json")][0]; L = json.loads(src.read_text(encoding="utf8")); src.unlink(); story = pathlib.Path(a.story).resolve(); folder = story.parent / "voices" / story.stem; folder.mkdir(parents=True, exist_ok=True)
    L = [dict(q, file=str(folder / (q["id"] + ".wav"))) for q in L]; L = [q for q in L if not pathlib.Path(q["file"]).exists()]
    if not L: return print("  every line has a voice file already")
    if os.name == "nt":
        data = folder / "_lines.json"; data.write_text(json.dumps(L, ensure_ascii=False), encoding="utf8"); ps = "Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; try{$s.SelectVoiceByHints('Female')}catch{}; $s.Rate=2; foreach($q in (Get-Content -Raw -Encoding UTF8 $env:TOON_LINES | ConvertFrom-Json)){ $s.SetOutputToWaveFile($q.file); $s.Speak($q.text) }; $s.Dispose()"
        subprocess.run(["powershell", "-NoProfile", "-Command", ps], env=dict(os.environ, TOON_LINES=str(data)), check=True); data.unlink()
    elif sys.platform == "darwin":
        for q in L: subprocess.run(["say", "-r", "210", "--data-format=LEI16@44100", "-o", q["file"], q["text"]], check=True)
    else:
        tts = shutil.which("espeak-ng") or shutil.which("espeak") or sys.exit("No speech program here. Put your own voice files into " + str(folder))
        for q in L: subprocess.run([tts, "-s", "190", "-w", q["file"], q["text"]], check=True)
    print(f"  {len(L)} trial voices in {folder}")

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("what", choices="still sheet board check sound film voices browser time".split()); ap.add_argument("story"); ap.add_argument("times", nargs="*", type=float)
    ap.add_argument("--size", default=None); ap.add_argument("--n", type=int, default=None); ap.add_argument("--fps", default="0"); ap.add_argument("--from", dest="start", type=float); ap.add_argument("--to", dest="end", type=float); ap.add_argument("--count", type=int, default=12); ap.add_argument("--cols", type=int, default=0); ap.add_argument("--out"); ap.add_argument("--probe"); ap.add_argument("--outdir"); ap.add_argument("--crf", type=int, default=16); ap.add_argument("--soft", action="store_true"); ap.add_argument("--wait", type=int, default=180)
    a = ap.parse_args(); a.n = a.n or {"film": 8, "still": 8}.get(a.what, 4); t = time.time()
    if a.what == "film": return film(a)
    if a.what == "voices": return voices(a)
    if a.what == "still": run("still", a, {"t": ",".join(map(str, a.times or [0]))})
    elif a.what == "sheet": x = a.times[0] if a.times else a.start or 0; y = a.times[1] if len(a.times) > 1 else a.end if a.end is not None else x + 2; run("sheet", a, {"from": x, "to": y, "count": a.count, "cols": a.cols})
    else: run(a.what, a, {"cols": a.cols, **{k: v for k, v in (("from", a.start), ("to", a.end), ("probe", a.probe)) if v is not None}})
    print(f"  {time.time() - t:.1f} s")

if __name__ == "__main__": main()
