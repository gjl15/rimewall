# Measures how smooth a cut is: frame-to-frame change on a 160x90 greyscale copy.
#   python3 motion.py siege-drake.mp4
# Reports near-duplicate frames (a hold or a freeze inside motion), jumps (a frame that changes far
# more than its neighbours: a cut, or a stutter), and the average motion per 5 s. On v2 the high
# stretches (20+) are fast camera moves that strobe at 30 fps with two motion-blur sub-frames.
import sys, subprocess, numpy as np
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', sys.argv[1], '-vf', 'scale=160:90,format=gray', '-f', 'rawvideo', '-'],
                     capture_output=True, check=True).stdout
f = np.frombuffer(raw, np.uint8).reshape(-1, 90, 160).astype(np.int16); fps = 30
d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2)); med = np.convolve(d, np.ones(9) / 9, 'same')
dup = [i for i in range(len(d)) if d[i] < 0.15 and med[i] > 1.0]
jump = [i for i in range(len(d)) if d[i] > 2.5 * med[i] + 1]
print('frames', len(f))
print('near-duplicate frames', len(dup), [round((i + 1) / fps, 2) for i in dup])
print('jumps (cuts or stutters)', len(jump), [round((i + 1) / fps, 2) for i in jump])
print('mean motion per 5 s', [round(float(d[i:i + 5 * fps].mean()), 1) for i in range(0, len(d), 5 * fps)])
print('p95 motion', round(float(np.percentile(d, 95)), 1))
