"""Озвучка реплик игры «Доклад» моделью Kokoro (локально).

  node tools/collect-lines.js
  ~/.venvs/kokoro/bin/python tools/make-audio.py

Готовые файлы не переозвучиваются; чтобы переделать реплику, удалите её mp3.
"""
import json, os, subprocess, sys, tempfile, warnings

warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'audio')

# голос Kokoro, скорость
# Как читать сокращения: на экране текст остаётся прежним, меняется только произношение.
PRON = {'LGE': 'L.G.E.', 'LTFU': 'L.T.F.U.', 'SSI': 'S.S.I.', 'IQR': 'I.Q.R.', 'qSOFA': 'q-SOFA', ' PP ': ' P.P. ', 'Sepsis-3': 'Sepsis three'}
def say(text):
    for k, v in PRON.items():
        text = text.replace(k, v)
    return text

VOICES = {
    'spk_f':  ('af_heart', 0.97),   # докладчик, женский голос
    'spk_m':  ('am_michael', 0.97), # докладчик, мужской голос
    'chair':  ('bf_alice', 0.95),   # председатель
    'prof':   ('bm_george', 0.92),  # Prof. Weber
    'guest':  ('ef_dora', 0.93),    # Dr. Santos
    'rival':  ('am_onyx', 0.95),    # Dr. Novak
    'res':    ('am_puck', 0.97),    # Dr. Lee
    'pharma': ('af_sky', 0.97),     # Ms. Grant
    'ch':     ('bf_emma', 0.88),    # полезные выражения, медленно
}
FALLBACK = ('am_michael', 0.95)


def main():
    lines = json.load(open(os.path.join(HERE, 'lines.json'), encoding='utf8'))
    os.makedirs(OUT, exist_ok=True)
    todo = [l for l in lines if not os.path.exists(os.path.join(OUT, l['file']))]
    print(f'реплик: {len(lines)}, озвучить: {len(todo)}', flush=True)
    if todo:
        import torch
        from kokoro import KModel, KPipeline
        import soundfile as sf
        model = KModel(repo_id='hexgrad/Kokoro-82M').eval()
        pipes = {}
        for i, l in enumerate(todo, 1):
            voice, speed = VOICES.get(l['voice'], FALLBACK)
            lang = 'b' if voice[0] == 'b' else 'a'   # британские голоса — британское произношение
            pipe = pipes.get(lang) or pipes.setdefault(lang, KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M', model=model))
            audio = torch.cat([r.audio for r in pipe(say(l['text']), voice=voice, speed=speed)])
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tmp:
                sf.write(tmp.name, audio.numpy(), 24000)
            # короткая тишина в начале, мягкий хвост, моно mp3
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name,
                            '-af', 'adelay=60,apad=pad_dur=0.15,loudnorm=I=-18:TP=-2',
                            '-ar', '24000', '-ac', '1', '-b:a', '64k',
                            os.path.join(OUT, l['file'])], check=True)
            os.unlink(tmp.name)
            print(f'{i}/{len(todo)} {l["voice"]}: {l["text"][:60]}', flush=True)
    keep = {l['file'] for l in lines} | {'manifest.json'}
    for f in os.listdir(OUT):
        if f not in keep:
            os.unlink(os.path.join(OUT, f))
            print('удалён лишний файл', f)
    manifest = {l['voice'] + '|' + l['text']: l['file'] for l in lines if os.path.exists(os.path.join(OUT, l['file']))}
    json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=0)
    print('manifest:', len(manifest), 'файлов')


if __name__ == '__main__':
    sys.exit(main())
