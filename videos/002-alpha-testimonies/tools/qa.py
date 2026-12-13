"""Gate 6 QA for one rendered video: 1fps strip, transition strips, audio levels/ending, QR decode.
python3 -I tools/qa.py <A|B|C> <video.mp4> <outdir>"""
import json, os, subprocess, sys
import numpy as np, cv2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
k, vid, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
d = json.load(open(os.path.join(ROOT, 'src/data/data.json')))
scenes = d['videos'][k]['scenes']
NF = d['videos'][k].get('frames', 900)  # A/C 900, B 1008
probe = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', vid], capture_output=True, text=True).stdout)
v = [s for s in probe['streams'] if s['codec_type'] == 'video'][0]
a = [s for s in probe['streams'] if s['codec_type'] == 'audio']
print(f"video {v['width']}x{v['height']} {v['r_frame_rate']} frames={v.get('nb_frames')} dur={float(probe['format']['duration']):.3f}s audio_streams={len(a)}")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-vf', 'fps=1,scale=180:320,tile=10x3', '-frames:v', '1', f'{out}/strip-1fps.jpg'])
# transition strips: frames b-6..b+6 step 2 around each boundary
cap = cv2.VideoCapture(vid)
rows = []
for s in scenes[1:]:
    b = s['from']
    tiles = []
    for fr in range(b - 6, b + 7, 2):
        cap.set(cv2.CAP_PROP_POS_FRAMES, fr)
        ok, img = cap.read()
        img = cv2.resize(img, (162, 288))
        cv2.putText(img, str(fr), (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
        tiles.append(img)
    rows.append(np.hstack(tiles))
cv2.imwrite(f'{out}/transitions.jpg', np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 85])
# QR decode from several end-card frames (full res)
det = cv2.QRCodeDetector()
ok_frames = []
for fr in range(scenes[-1]['from'] + 26, NF, 15):
    cap.set(cv2.CAP_PROP_POS_FRAMES, fr)
    ok, img = cap.read()
    data, pts, _ = det.detectAndDecode(img)
    ok_frames.append((fr, data))
good = [fr for fr, dd in ok_frames if dd == 'https://kingdomcity.com/alpha']
print(f"QR decoded on {len(good)}/{len(ok_frames)} end-card frames; first={good[0] if good else None} -> held {(NF - good[0]) / 30:.2f}s" if good else f"QR FAILED {ok_frames}")
# audio
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vid, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32)
peak = 20 * np.log10(np.max(np.abs(x)) + 1e-9)
win = 4800
rms = np.array([np.sqrt(np.mean(x[i:i + win] ** 2)) for i in range(0, len(x) - win, win)])
db = 20 * np.log10(rms + 1e-9)
quiet = [i / 10 for i, v_ in enumerate(db) if v_ < -45]
print(f"audio dur={len(x)/48000:.2f}s peak={peak:.2f}dBFS  min-rms(0-29s)={db[:290].min():.1f}dB  quiet windows(<-45dB)={quiet[:10]}")
print('last 1.5s rms (0.1s windows):', ' '.join(f'{v_:.0f}' for v_ in db[-15:]))
ln = subprocess.run(['ffmpeg', '-v', 'info', '-i', vid, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(ln[ln.rindex('{'):ln.rindex('}') + 1])
print(f"integrated loudness {j['input_i']} LUFS, true peak {j['input_tp']} dBTP")
