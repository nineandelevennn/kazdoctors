"""Озвучка реплик Speaking Club (Kokoro, локально).
  node club/tools/collect-lines.js
  ~/.venvs/kokoro/bin/python club/tools/make-audio.py
Готовые mp3 не переозвучиваются; если поменяли текст реплики — удалите её mp3 и запустите снова."""
import json, os, subprocess, tempfile, warnings
warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'audio')
PRON = {'MRI': 'M.R.I.', 'CT ': 'C.T. ', 'ENT': 'E.N.T.'}
def say(t):
    for k, v in PRON.items(): t = t.replace(k, v)
    return t
def main():
    os.makedirs(OUT, exist_ok=True)
    lines = json.load(open(os.path.join(HERE, 'lines.json')))
    todo = [l for l in lines if not os.path.exists(os.path.join(OUT, l['file']))]
    if not todo: return print('всё озвучено')
    import torch
    from kokoro import KModel, KPipeline
    import soundfile as sf
    model = KModel(repo_id='hexgrad/Kokoro-82M').eval()
    pipes = {}
    for l in todo:
        v = l['voice']; lang = 'b' if v[0] == 'b' else 'a'
        pipe = pipes.get(lang) or pipes.setdefault(lang, KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M', model=model))
        audio = torch.cat([r.audio for r in pipe(say(l['text']), voice=v, speed=0.92)])
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
            sf.write(tmp.name, audio.numpy(), 24000)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af', 'adelay=60,apad=pad_dur=0.15,loudnorm=I=-18:TP=-2',
                        '-ar', '24000', '-ac', '1', '-b:a', '64k', os.path.join(OUT, l['file'])], check=True)
        os.unlink(tmp.name)
        print(l['file'], l['text'][:60], flush=True)
main()
