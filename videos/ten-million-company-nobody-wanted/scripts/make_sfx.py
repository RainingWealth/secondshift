"""Original effects synthesised from noise and sines. No samples, nothing licensed."""
import wave
import numpy as np
from common import SR, SFX_DIR

rng = np.random.default_rng(17)

def t_(seconds):
    return np.arange(round(seconds * SR)) / SR

def noise(seconds, low, high):
    n = round(seconds * SR)
    spectrum = np.fft.rfft(rng.standard_normal(n))
    hz = np.fft.rfftfreq(n, 1 / SR)
    band = 1 / (1 + (low / np.maximum(hz, 1)) ** 6) / (1 + (hz / high) ** 8)
    return np.fft.irfft(spectrum * band, n)

def norm(x):
    return x / max(1e-9, np.max(np.abs(x)))

def sine(hz, t):
    return np.sin(2 * np.pi * hz * t)

def write(name, x, peak):
    x = norm(x) * peak
    fade = min(240, len(x) // 4)
    x[:fade] *= np.linspace(0, 1, fade)
    x[-fade:] *= np.linspace(1, 0, fade)
    with wave.open(str(SFX_DIR / (name + '.wav')), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())

for name, d, lo, hi, peak in [('paper_slide', .72, 280, 2700, .27), ('paper_soft', .39, 380, 2300, .2)]:
    t = t_(d)
    write(name, noise(d, lo, hi) * np.sin(np.pi * t / d) ** 1.6 * (.75 + .25 * sine(19, t)), peak)
t = t_(.22)
write('paper_tap', noise(.22, 180, 1900) * np.exp(-t / .027) + .2 * sine(175, t) * np.exp(-t / .038), .22)
t = t_(.5)
write('slap', noise(.5, 90, 3200) * np.exp(-t / .03) + .5 * norm(noise(.5, 40, 300)) * np.exp(-t / .09) + .6 * sine(68, t) * np.exp(-t / .11), .6)
t = t_(.9)
gate = ((t % .45) < .3).astype(float)
gate = np.convolve(gate, np.ones(480) / 480, 'same')
write('vibrate', (sine(155, t) + .5 * sine(310, t) + .2 * norm(noise(.9, 150, 900))) * gate * (.7 + .3 * sine(31, t)), .3)
t = t_(.5)
x = np.zeros_like(t)
for at in (0.0, .21):
    u = np.maximum(0, t - at)
    x += (norm(noise(.5, 1500, 6000)) * np.exp(-u / .006) + .4 * sine(1150, u) * np.exp(-u / .014)) * (t >= at)
write('pen_tap', x, .3)
t = t_(.34)
write('pencil', noise(.34, 1800, 5200) * np.sin(np.pi * t / .34) * (.5 + .5 * np.abs(sine(13, t))), .22)
t = t_(2.0)
x = np.zeros_like(t)
for i, at in enumerate((0, .5, 1.0, 1.5)):
    u = np.maximum(0, t - at)
    x += (sine(2100 if i % 2 == 0 else 1650, u) * np.exp(-u / .012) + .3 * norm(noise(2.0, 2000, 7000)) * np.exp(-u / .004)) * (t >= at)
write('tick', x, .24)
t = t_(.75)
u = np.maximum(0, t - .14)
write('notify', sine(880, t) * np.exp(-t / .16) + sine(1318.5, u) * np.exp(-u / .22) * (t >= .14), .24)
t = t_(.45)
write('folder', noise(.45, 120, 1400) * np.exp(-t / .05) + .7 * sine(92, t) * np.exp(-t / .09), .45)
d = 4.0
t = t_(d)
write('room', norm(noise(d, 60, 700)) + .25 * norm(noise(d, 800, 2600)) * (.5 + .5 * sine(.7, t)), .045)
print('effects written')
