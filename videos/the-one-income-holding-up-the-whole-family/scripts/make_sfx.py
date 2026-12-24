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
def hit(t, at):
    u = np.maximum(0, t - at)
    return u, (t >= at)

t = t_(.6)   # a hand and a bill slammed on a wooden table: a knock with weight, no sharp edge
write('slam', norm(noise(.6, 60, 1400)) * np.exp(-t / .035) + .9 * np.sin(2 * np.pi * (95 - 40 * t) * t) * np.exp(-t / .11)
      + .25 * norm(noise(.6, 500, 3000)) * np.exp(-t / .09), .75)
t = t_(1.3)   # one dull thud
write('thud', np.sin(2 * np.pi * (62 - 18 * t) * t) * np.exp(-t / .3) + .5 * norm(noise(1.3, 30, 320)) * np.exp(-t / .12), .85)
t = t_(.9)   # heartbeat, two soft beats
beat = np.zeros(len(t))
for at, level in ((.02, 1.0), (.24, .7)):
    u, on = hit(t, at)
    beat += level * np.sin(2 * np.pi * 58 * u) * np.exp(-u / .07) * on
write('heart', beat, .6)
t = t_(1.6)   # wheelchair rolling in: soft rumble and a small squeak at each turn
squeak = sum(np.sin(2 * np.pi * 1150 * hit(t, at)[0]) * np.exp(-hit(t, at)[0] / .04) * hit(t, at)[1] for at in (.2, .75, 1.3))
write('wheel', norm(noise(1.6, 90, 700)) * np.sin(np.pi * t / 1.6) ** .7 * (.7 + .3 * sine(9, t)) + .1 * squeak, .25)
t = t_(2.6)   # scooter, low and smooth
write('scooter', (sine(92, t) + .4 * sine(184, t) + .5 * norm(noise(2.6, 60, 500))) * (.75 + .25 * sine(27, t)) * np.clip(t / .2, 0, 1) * np.clip((2.6 - t) / .3, 0, 1), .16)
t = t_(.3)   # a short swish for the cuts
write('swish', noise(.3, 500, 3200) * np.sin(np.pi * t / .3) ** 3, .2)
t = t_(.34)
write('pop', np.sin(2 * np.pi * (420 + 500 * t) * t) * np.exp(-t / .07), .18)
print('effects written')
