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
t = t_(.9)
gate = ((t % .45) < .3).astype(float)
gate = np.convolve(gate, np.ones(480) / 480, 'same')
write('vibrate', (sine(155, t) + .5 * sine(310, t) + .2 * norm(noise(.9, 150, 900))) * gate * (.7 + .3 * sine(31, t)), .3)
t = t_(.6)
u = np.maximum(0, t - .11)
write('calendar', sine(784, t) * np.exp(-t / .13) + .7 * sine(1046.5, u) * np.exp(-u / .2) * (t >= .11), .16)
t = t_(1.1)   # mug set down, then a small spoon
x = norm(noise(1.1, 200, 1500)) * np.exp(-t / .02) + .4 * sine(410, t) * np.exp(-t / .05)
for at, hz in ((.42, 2350), (.63, 2520)):
    u = np.maximum(0, t - at)
    x += (.3 * sine(hz, u) + .12 * sine(hz * 2.7, u)) * np.exp(-u / .07) * (t >= at)
write('kitchen', x, .2)
t = t_(.8)
write('chair', noise(.8, 120, 900) * np.sin(np.pi * t / .8) ** 2 * (.7 + .3 * sine(23, t)), .16)
d = 4.0
t = t_(d)
write('room', norm(noise(d, 60, 700)) + .25 * norm(noise(d, 800, 2600)) * (.5 + .5 * sine(.7, t)), .045)
print('effects written')
