"""Synthesize original sound effects and the CTA QR code for video 002.

Run from the project root:  python3 -I tools/gen_sfx_qr.py
"""
import os, wave
import numpy as np
import qrcode
from qrcode.constants import ERROR_CORRECT_Q

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
rng = np.random.default_rng(7)
os.makedirs(os.path.join(ROOT, "public", "sfx"), exist_ok=True)


def write(name, x, peak_db=-6.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * (10 ** (peak_db / 20))
    st = np.stack([x, x], 1)
    with wave.open(os.path.join(ROOT, "public", "sfx", name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


def t(d):
    return np.arange(int(d * SR)) / SR


def bandnoise(d, f0, f1, q=6.0, gen=None):
    """Noise through a time-varying 2-pole resonant bandpass (f0 -> f1)."""
    n = (gen or rng).standard_normal(int(d * SR))
    f = np.geomspace(f0, f1, len(n))
    y = np.zeros_like(n); y1 = y2 = 0.0
    for i in range(len(n)):
        w0 = 2 * np.pi * f[i] / SR; alpha = np.sin(w0) / (2 * q)
        b0 = alpha; a0 = 1 + alpha; a1 = -2 * np.cos(w0); a2 = 1 - alpha
        yi = (b0 * n[i] - a1 * y1 - a2 * y2) / a0
        y2, y1 = y1, yi; y[i] = yi
    return y


def fade(x, a=0.005, r=0.02):
    na, nr = int(a * SR), int(r * SR)
    x[:na] *= np.linspace(0, 1, na); x[-nr:] *= np.linspace(1, 0, nr)
    return x


# riser: swelling filtered noise + rising tone, ends abruptly on the downbeat
d = 2.6; tt = t(d)
rise = bandnoise(d, 300, 6000, 3) * (tt / d) ** 2.2
tone = np.sin(2 * np.pi * np.cumsum(np.geomspace(180, 900, len(tt))) / SR) * (tt / d) ** 3 * 0.35
write("riser.wav", fade(rise + tone, 0.05, 0.01), -7)

# whoosh: air sweep high -> low with a swell
d = 0.55; tt = t(d)
env = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.6
write("whoosh.wav", fade(bandnoise(d, 5000, 400, 2.5) * env), -8)

# swipe: short bright whoosh low -> high
d = 0.28; tt = t(d)
env = np.sin(np.pi * tt / d) ** 2
write("swipe.wav", fade(bandnoise(d, 900, 7000, 3) * env), -10)

# boom: sub drop with a soft transient
d = 1.6; tt = t(d)
f = 72 * np.exp(-tt * 1.6) + 36
sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.3)
click = bandnoise(0.03, 2500, 800, 1.5); click = np.pad(click, (0, len(sub) - len(click))) * 0.5
write("boom.wav", fade(sub + click, 0.002, 0.1), -4)

# shimmer (v2): breathy air bloom for key words. No sine partials, so no bell/chime pitch.
# v1 was a high sine cluster that read as an annoying bell; replaced on Josh's note.
# Uses its own rng and burns the 12 draws v1 took, so every sound below stays byte-identical.
rng.random(12)
g2 = np.random.default_rng(21)
d = 1.4; tt = t(d)
air = bandnoise(d, 1400, 5200, 0.8, g2) * (1 - np.exp(-tt * 35)) * np.exp(-tt * 3.4)
body = bandnoise(d, 420, 220, 0.7, g2) * (1 - np.exp(-tt * 50)) * np.exp(-tt * 7) * 0.55
write("shimmer.wav", fade(air + body, 0.004, 0.15), -15)

# tick: crisp UI tick
d = 0.05; tt = t(d)
write("tick.wav", fade(np.sin(2 * np.pi * 3200 * tt) * np.exp(-tt * 140) + bandnoise(d, 6000, 6000, 4) * np.exp(-tt * 200) * 0.4, 0.0005, 0.005), -12)

# key: soft keyboard click
d = 0.045; tt = t(d)
write("key.wav", fade(bandnoise(d, 2400, 1800, 2) * np.exp(-tt * 120) + np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90) * 0.4, 0.0005, 0.005), -14)

# stamp: low thump + paper slap
d = 0.45; tt = t(d)
thump = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-tt * 10) + 50) / SR) * np.exp(-tt * 12)
slap = bandnoise(d, 1800, 900, 1.2) * np.exp(-tt * 35) * 0.8
write("stamp.wav", fade(thump + slap, 0.001, 0.05), -5)

# snap: taut cord snap (bright transient + short ring)
d = 0.35; tt = t(d)
ring = np.sin(2 * np.pi * 660 * tt) * np.exp(-tt * 25) * 0.4
burst = bandnoise(d, 4000, 1500, 1.5) * np.exp(-tt * 60)
write("snap.wav", fade(ring + burst, 0.0005, 0.05), -6)

# flare: soft bright swell for light flashes
d = 0.9; tt = t(d)
env = (tt / 0.35) ** 2 * (tt < 0.35) + np.exp(-(tt - 0.35) * 5) * (tt >= 0.35)
write("flare.wav", fade(bandnoise(d, 2500, 9000, 1.2) * env, 0.01, 0.05), -12)

# QR: full https URL so phones open it directly (the on-screen text drops the https://)
URL = "https://kingdomcity.com/alpha"
qr = qrcode.QRCode(error_correction=ERROR_CORRECT_Q, border=4, box_size=20)
qr.add_data(URL); qr.make(fit=True)
img = qr.make_image(fill_color="black", back_color="white").convert("RGB")
img.save(os.path.join(ROOT, "public", "qr-alpha.png"))
print("QR version", qr.version, "modules", qr.modules_count, "size", img.size)

import cv2
dec, _, _ = cv2.QRCodeDetector().detectAndDecode(cv2.imread(os.path.join(ROOT, "public", "qr-alpha.png")))
print("decoded:", dec)
assert dec == URL
print("sfx:", sorted(os.listdir(os.path.join(ROOT, "public", "sfx"))))
