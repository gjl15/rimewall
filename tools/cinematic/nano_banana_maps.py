# Gene's Nano Banana parallax-map pipeline, through the Gemini API: albedo, then metric depth and surface
# normals each made from the albedo attached fresh. usage: GEMINI_API_KEY=... python3 nano_banana_maps.py NAME "material" [adn]
import sys, json, base64, os, time, requests
KEY = os.environ['GEMINI_API_KEY']   # from the environment; never commit a key
MODEL = os.environ.get('NB_MODEL', 'gemini-nano-banana-3')
URL = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
SIZE = os.environ.get('NB_SIZE', '4K')
ALBEDO = "Seamless tileable orthographic top-down PBR albedo texture of {m}. Deep recessed channels and dramatic stepped undercuts with crisp macro detail. Flat neutral overcast lighting, no directional cast shadows, 1:1 square, fills entire frame edge-to-edge with zero borders."
DEPTH = "[TASK: MONOCULAR_METRIC_DEPTH] Produce a pixel-aligned metric depth map registered 1:1 to this image, using a continuous rainbow color gradient for true distance in meters: black at 0m, dark red at 0.38m, red at 0.80m, orange at 1.28m, yellow at 1.83m, yellow-green at 2.47m, green at 3.23m, aquamarine at 4.14m, cyan at 5.28m, sky blue at 6.73m, blue at 8.71m, violet at 11.6m, magenta at 16.5m, pink at 27.4m, pale pink at 50m, and white at infinity. Calibrate foreground ground distance to camera geometry (close-ups ~0.5-2m, indoor rooms ~1.5-8m, large halls ~2.5-20m, outdoor streets starting around ~5-7m cyan/sky blue at the bottom border and receding to 30-80m+ pale pink and white sky) with sharp silhouettes and smooth planar gradients, zero textures, original colors, or shadows."
NORMALS = "[TASK: SURFACE_NORMAL_ESTIMATION] Generate a camera-space 3D surface normal map aligned 1:1 with every pixel of this image (+x right, +y up, +z toward viewer; R = (1 - nx)/2 * 255, G = (1 + ny)/2 * 255, B = (1 + nz)/2 * 255): camera-facing (+Z) is light blue (128, 128, 255), left-facing (-X) is pinkish red (255, 128, 128), right-facing (+X) is teal (0, 128, 128), upward-facing (+Y) is light green (128, 255, 128), downward-facing (-Y) is purple (128, 0, 128), tilted up+camera is pale cyan (128, 218, 218), tilted down+camera is indigo-violet (128, 37, 218), tilted left+camera is orchid pink (218, 128, 218), and tilted right+camera is medium blue (37, 128, 218). Preserve flat planes, smooth curved surfaces, thin structures, and sharp orientation boundaries while stripping away all lighting, shadows, and textures."
def gen(prompt, image_path=None, out=None):
    parts = [{'text': prompt}]
    if image_path: parts.append({'inline_data': {'mime_type': 'image/png', 'data': base64.b64encode(open(image_path, 'rb').read()).decode()}})
    body = {'contents': [{'role': 'user', 'parts': parts}],
            'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '1:1', 'imageSize': SIZE, 'outputMimeType': 'image/png'}, 'thinkingConfig': {'thinkingLevel': 'medium'}}}
    for attempt in range(3):
        t0 = time.time(); r = requests.post(URL, headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'}, data=json.dumps(body), timeout=600)
        if r.status_code == 400 and 'thinking' in r.text.lower(): body['generationConfig'].pop('thinkingConfig', None); continue
        if r.status_code == 400 and 'mime' in r.text.lower(): body['generationConfig']['imageConfig'].pop('outputMimeType', None); print('png not offered; using the default'); continue
        if r.status_code != 200: print('HTTP', r.status_code, r.text[:300]); time.sleep(5); continue
        d = r.json()
        for c in d.get('candidates', []):
            for p in c.get('content', {}).get('parts', []):
                inl = p.get('inlineData') or p.get('inline_data')
                if inl:
                    open(out, 'wb').write(base64.b64decode(inl['data'])); print('wrote', out, round(time.time() - t0), 's', inl.get('mimeType')); return out
        print('no image in response', json.dumps(d)[:300])
    raise SystemExit('failed: ' + (out or ''))
if __name__ == '__main__':
    name, material = sys.argv[1], sys.argv[2]; steps = sys.argv[3] if len(sys.argv) > 3 else 'adn'
    a = f'{name}_albedo.png'
    if 'a' in steps: gen(ALBEDO.format(m=material), None, a)
    if 'd' in steps: gen(DEPTH, a, f'{name}_depth.png')
    if 'n' in steps: gen(NORMALS, a, f'{name}_normals.png')
