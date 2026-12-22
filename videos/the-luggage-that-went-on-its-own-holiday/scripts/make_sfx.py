"""All effects and ambience, synthesised in numpy. The one exception is the airport announcement: Edge TTS, filtered to a distant tannoy."""
import asyncio, os, ssl, subprocess, wave
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt
from common import *
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, "lowpass", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "highpass", fs=SR, output="sos"), x)
def noise(d): return rng.standard_normal(int(d * SR))
def ex(d, tau, a=0.002): t = T(d); return np.exp(-t / tau) * np.minimum(1, t / a)
def save(name, x, peak=0.7):
    x = x * (peak / (np.max(np.abs(x)) + 1e-9)); n = min(200, len(x) // 4); x[-n:] *= np.linspace(1, 0, n)
    with wave.open(str(SFX_DIR / f"{name}.wav"), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
def loop(x, f=1.0):  # crossfade tail into head
    n = int(f * SR); h = x[:n] * np.sqrt(np.linspace(0, 1, n)) + x[-n:] * np.sqrt(np.linspace(1, 0, n)); return np.concatenate([h, x[n:-n]])
def slow(d, rate, lo=0.0): # smooth random modulation
    k = int(d * rate) + 3; return np.interp(np.arange(int(d * SR)), np.linspace(0, d * SR, k), lo + (1 - lo) * rng.random(k))
def put(b, x, t, g=1.0):
    i = int(t * SR); m = min(len(x), len(b) - i)
    if m > 0: b[i:i + m] += g * x[:m]

d = 13; w1 = bp(noise(d), 180, 620) * slow(d, 0.8, 0.3); w2 = bp(noise(d), 700, 1500, 3) * slow(d, 1.3, 0.05) ** 2 * 0.5; save("wind", loop(w1 + w2), 0.6)
t = T(1.6); save("wind_gust", bp(noise(1.6), 260, 1300) * np.sin(np.pi * t / 1.6) ** 2)
d = 9; t = T(d); belt = lp(noise(d), 240) * 1.2 + 0.16 * np.sin(2 * np.pi * 62 * t) + 0.08 * np.sin(2 * np.pi * 124 * t)
for k in np.arange(0, d, 0.46): put(belt, bp(noise(0.07), 300, 1200) * ex(0.07, 0.015), k, 0.32)
save("belt", loop(hp(belt, 95), 0.46), 0.6)
x = np.zeros(int(0.9 * SR)); put(x, np.sin(2 * np.pi * np.cumsum(np.linspace(62, 26, int(.4 * SR))) / SR) * ex(0.4, 0.16), 0); put(x, bp(noise(0.12), 200, 1400) * ex(0.12, 0.025), 0.0, 0.9); put(x, bp(noise(0.3), 1500, 4000) * ex(0.3, 0.09), 0.1, 0.12); save("belt_stop", x)
d = 5; roll = bp(noise(d), 130, 900) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * T(d)))
for k in np.arange(0.05, d, 0.31): put(roll, bp(noise(0.03), 700, 2600) * ex(0.03, 0.006), k, 1.3); put(roll, bp(noise(0.03), 700, 2600) * ex(0.03, 0.006), k + 0.07, 0.9)
save("wheels", loop(roll, 0.31), 0.6)
x = np.zeros(int(0.9 * SR))
for f, s in ((1318.5, 0), (1760, 0.11)): put(x, (np.sin(2 * np.pi * f * T(0.7)) + 0.25 * np.sin(4 * np.pi * f * T(0.7))) * ex(0.7, 0.17), s)
save("notify", x, 0.6)
t = T(1.1); x = bp(noise(1.1), 350, 2400) * np.sin(np.pi * np.minimum(1, t / 0.95)) ** 1.5 * 0.6 + 0.07 * np.sin(2 * np.pi * (170 + 60 * t) * t) * np.sin(np.pi * np.minimum(1, t / 0.95)); put(x, bp(noise(0.1), 120, 500) * ex(0.1, 0.03), 0.92, 1.0); save("doors", x)
save("beep", np.concatenate([np.sin(2 * np.pi * 1975 * T(0.11)) * np.minimum(1, (0.11 - T(0.11)) * 200), np.zeros(int(0.05 * SR)), np.sin(2 * np.pi * 2637 * T(0.16)) * np.minimum(1, (0.16 - T(0.16)) * 100)]), 0.45)
d = 1.5; x = np.zeros(int(d * SR))
for i, k in enumerate(np.arange(0, 1.4, 0.034)): put(x, bp(noise(0.024), 1400, 5200) * ex(0.024, 0.008), k, 1.0 if (i // 9) % 2 == 0 else 0.6); put(x, np.sin(2 * np.pi * 410 * T(0.03)) * ex(0.03, 0.01), k, 0.35)
save("printer", x, 0.5)
save("tear", hp(noise(0.24), 1800) * np.linspace(0.3, 1, int(0.24 * SR)) * ex(0.24, 0.16, 0.02))
save("paper", bp(noise(0.3), 1500, 7000) * ex(0.3, 0.07, 0.02) * (0.5 + 0.5 * slow(0.3, 60)))
save("cloth", lp(bp(noise(0.36), 160, 2400), 1800) * ex(0.36, 0.08, 0.02))
x = np.zeros(int(0.6 * SR)); put(x, bp(noise(0.1), 160, 900) * ex(0.1, 0.03), 0, 1.4); put(x, bp(noise(0.03), 2200, 6000) * ex(0.03, 0.006), 0.14); put(x, bp(noise(0.03), 2200, 6000) * ex(0.03, 0.006), 0.26); save("case_shut", x)
x = np.zeros(int(0.3 * SR)); put(x, bp(noise(0.04), 1800, 6500) * ex(0.04, 0.01), 0); put(x, bp(noise(0.05), 1200, 4500) * ex(0.05, 0.014), 0.09, 0.8); save("shutter", x)
x = np.zeros(int(1.5 * SR))
for k in np.cumsum(rng.uniform(0.07, 0.17, 12)): put(x, bp(noise(0.03), 900, 3800) * ex(0.03, 0.007), k, rng.uniform(0.5, 1))
save("typing", x, 0.5)
t = T(0.7); save("whoosh", bp(noise(0.7), 300, 2600) * np.sin(np.pi * t / 0.7) ** 3)
t = T(0.22); save("pop", np.sin(2 * np.pi * (420 * t + 700 * t ** 2)) * ex(0.22, 0.05), 0.5)
x = np.zeros(int(0.5 * SR)); put(x, np.sin(2 * np.pi * 88 * T(0.3)) * ex(0.3, 0.07), 0); put(x, bp(noise(0.08), 300, 1800) * ex(0.08, 0.018), 0, 0.7); save("stamp", x)
x = np.zeros(int(1.6 * SR)); put(x, np.sin(2 * np.pi * (52 * T(1.2) + 5 * np.exp(-T(1.2) * 9))) * ex(1.2, 0.32), 0); put(x, lp(noise(0.3), 700) * ex(0.3, 0.05), 0, 0.5); save("thud", x)
x = np.zeros(int(1.3 * SR))
for f, g in ((2093, 1), (3136, .5), (4186, .3)): put(x, np.sin(2 * np.pi * f * T(1.2)) * ex(1.2, 0.3), 0, g)
save("shop_bell", x, 0.35)
# sunny Spain: cicada shimmer, soft surf-like air, two bird chirps
d = 7; t = T(d); x = bp(noise(d), 4200, 6200, 3) * (0.55 + 0.45 * np.sin(2 * np.pi * 13 * t)) * 0.3 + lp(noise(d), 500) * 0.5
for k in (1.2, 1.45, 4.1, 4.3, 4.5): q = T(0.12); put(x, np.sin(2 * np.pi * (3000 * q + 5200 * q ** 2)) * np.sin(np.pi * q / 0.12), k, 0.5)
save("amb_spain", loop(x), 0.4)
# hall murmur
d = 13; x = np.zeros(int(d * SR))
for _ in range(16):
    f = rng.uniform(110, 230); q = T(d); v = np.sign(np.sin(2 * np.pi * f * q + 3 * slow(d, 3))) * slow(d, 4.5) ** 3; x += bp(v, rng.uniform(300, 500), rng.uniform(900, 1700)) * rng.uniform(.3, 1)
x = x / np.std(x) + 0.7 * lp(noise(d), 300) / 0.1 * 0.05; save("amb_hall", loop(lp(x, 1500)), 0.45)
d = 9; save("amb_room", loop(lp(noise(d), 420) + 0.02 * np.sin(2 * np.pi * 100 * T(d))), 0.3)

async def pa():
    import edge_tts, edge_tts.communicate as ec
    ca = "/root/.ccr/ca-bundle.crt"
    if os.path.exists(ca): ec.SSL_CTX = ssl.create_default_context(cafile=ca)
    await edge_tts.Communicate("Attention please. Passengers are kindly reminded to keep their belongings with them at all times. Thank you.", "en-SG-LunaNeural", rate="-8%").save(str(WORK / "pa.mp3"))
if not (WORK / "pa.mp3").exists(): asyncio.run(pa())
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(WORK / "pa.mp3"), "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = bp(np.frombuffer(raw, dtype="<f4").astype(float), 420, 1500, 3); x = np.zeros(len(v) + 4 * SR)
for f, s in ((587.3, 0), (739.9, 0.38), (880, 0.76)): put(x, np.sin(2 * np.pi * f * T(1.6)) * ex(1.6, 0.5, 0.01), s, 0.11)
put(x, v / np.max(np.abs(v)), 1.7, 0.5)
ir = rng.standard_normal(int(1.9 * SR)) * np.exp(-T(1.9) / 0.5); L = len(x) + len(ir)
wet = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)[:len(x)]; save("announce", lp(0.25 * x / np.max(np.abs(x)) + wet / np.max(np.abs(wet)), 1700), 0.5)
print(len(list(SFX_DIR.glob("*.wav"))), "effects")
