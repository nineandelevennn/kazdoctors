"""Озвучка реплик пациентов для теста (Kokoro, локально).
  ~/.venvs/kokoro/bin/python test/tools/make-audio.py
Готовые mp3 не переозвучиваются; чтобы переделать, удалите файл."""
import os, subprocess, tempfile, warnings
warnings.filterwarnings('ignore')
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'audio')
LINES = [
    ('b1.mp3', 'bf_emma', 0.95, "I've been feeling dizzy, and I threw up twice this morning."),
    ('b2.mp3', 'am_michael', 0.97, "I stood up too quickly and blacked out for a few seconds."),
    ('b3.mp3', 'bm_lewis', 0.93, "It's like a tight band around my chest, and it goes down my left arm."),
    ('b6.mp3', 'af_sarah', 1.08, "My GP put me on statins a while back, but I stopped taking them 'cause they made my muscles ache."),
]
def main():
    os.makedirs(OUT, exist_ok=True)
    todo = [l for l in LINES if not os.path.exists(os.path.join(OUT, l[0]))]
    if not todo: return print('всё озвучено')
    import torch
    from kokoro import KModel, KPipeline
    import soundfile as sf
    model = KModel(repo_id='hexgrad/Kokoro-82M').eval()
    pipes = {}
    for f, voice, speed, text in todo:
        lang = 'b' if voice[0] == 'b' else 'a'
        pipe = pipes.get(lang) or pipes.setdefault(lang, KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M', model=model))
        audio = torch.cat([r.audio for r in pipe(text, voice=voice, speed=speed)])
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
            sf.write(tmp.name, audio.numpy(), 24000)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af', 'adelay=60,apad=pad_dur=0.15,loudnorm=I=-18:TP=-2',
                        '-ar', '24000', '-ac', '1', '-b:a', '64k', os.path.join(OUT, f)], check=True)
        os.unlink(tmp.name)
        print(f, text, flush=True)
main()
