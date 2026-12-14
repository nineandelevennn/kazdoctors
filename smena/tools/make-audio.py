"""Озвучка реплик ER Shift бесплатной моделью Kokoro (локально, на своём компьютере).

Порядок:
  node tools/collect-lines.js                       # обновить список реплик
  ~/.venvs/kokoro/bin/python tools/make-audio.py    # озвучить новые и записать audio/manifest.json

Готовые файлы не переозвучиваются; чтобы переделать реплику, удалите её mp3.
Голоса персонажей — в VOICES ниже.
"""
import json, os, subprocess, sys, tempfile, warnings

warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'audio')

# голос Kokoro, скорость
# Как читать сокращения: на экране текст остаётся прежним, меняется только произношение.
PRON = {'COPD': 'C.O.P.D.'}
def say(text):
    for k, v in PRON.items():
        text = text.replace(k, v)
    return text

VOICES = {
    'doc':         ('af_heart', 0.97),   # вы, дежурный врач
    'raj:pt':      ('hm_omega', 0.95),   # индийский голос
    'emma:pt':     ('bf_emma', 0.95),    # британка
    'tom:pt':      ('am_michael', 0.97), # американец
    'res':         ('am_fenrir', 0.97),  # резидент Айбек
    'yilmaz:wife': ('ff_siwis', 0.9),    # жена-турчанка: голос с акцентом
    'lukas:pt':    ('bm_george', 0.95),  # немец
    'surg':        ('bm_fable', 0.97),   # хирург
    'nurse':       ('af_bella', 0.97),   # медсестра
    'cardio':      ('am_eric', 0.97),    # кардиолог
    # смена 2
    'mei:pt':      ('zf_xiaobei', 0.93), # китайский голос
    'priya:pt':    ('hf_alpha', 0.95),   # индийский голос
    'kemal:pt':    ('em_alex', 0.93),    # испанский голос (турецкого нет)
    'brown:pt':    ('bm_lewis', 0.92),   # пожилой британец
    'brown:neighbor': ('bf_isabella', 0.95),
    'novak:pt':    ('am_onyx', 0.93),
    # смена 3
    'gyn':         ('bf_alice', 0.97),   # гинеколог
    'icu':         ('am_puck', 0.97),    # реаниматолог
    'sophie:pt':   ('ff_siwis', 0.95),   # французский голос
    'hassan:pt':   ('bm_daniel', 0.92),
    'anna:pt':     ('af_nicole', 0.97),
    'fatima:pt':   ('af_sarah', 0.95),
    'fatima:husband': ('am_adam', 0.95),
    'wilson:daughter': ('af_kore', 0.97),
    # смена 4
    'gastro':      ('af_aoede', 0.97),   # гастроэнтеролог
    'leo:mother':  ('bf_lily', 0.95),
    'daniel:pt':   ('am_liam', 0.97),
    'jake:pt':     ('am_echo', 0.97),
    'jake:friend': ('af_river', 0.97),
    'giulia:pt':   ('if_sara', 0.93),    # итальянский голос
    'tanaka:pt':   ('jm_kumo', 0.92),    # японский голос
    # смена 5
    'neuro':       ('bm_daniel', 0.97),  # нейрохирург
    'andersson:pt': ('af_sky', 0.95),
    'hofer:pt':    ('bm_george', 0.93),
    'maria:pt':    ('ef_dora', 0.93),    # испанский голос
    'obrien:pt':   ('bm_lewis', 0.92),
    'emily:pt':    ('af_jessica', 0.97),
    # смена 6
    'aarav:father': ('hm_omega', 0.95),  # индийский голос
    'mateo:pt':    ('em_alex', 0.95),    # испанский голос
    'mark:pt':     ('am_adam', 0.97),
    'kowalska:pt': ('bf_isabella', 0.92),
    'aisha:pt':    ('af_kore', 0.97),
    # смены 7–10
    'uro': ('am_michael', 0.97),
    'ortho': ('bm_george', 0.97),
    'chloe:pt': ('ff_siwis', 0.93),
    'tomas:pt': ('am_onyx', 0.95),
    'kai:pt': ('am_echo', 0.95),
    'kai:friend': ('af_river', 0.97),
    'ethan:pt': ('am_puck', 0.97),
    'ethan:mother': ('af_sarah', 0.97),
    'olivia:mother': ('bf_emma', 0.95),
    'noah:pt': ('am_liam', 0.97),
    'rossi:pt': ('im_nicola', 0.93),
    'mueller:pt': ('bf_lily', 0.92),
    'sean:pt': ('bm_lewis', 0.93),
    'lindqvist:pt': ('af_nicole', 0.95),
    'park:pt': ('am_adam', 0.95),
    'bjorn:pt': ('bm_daniel', 0.95),
    'lucy:pt': ('af_sky', 0.97),
    'amir:pt': ('hm_omega', 0.95),
    'amir:friend': ('am_onyx', 0.95),
    'zoe:father': ('am_michael', 0.97),
    'dubois:pt': ('bm_fable', 0.92),
    'harris:pt': ('bf_isabella', 0.9),
    'isabel:pt': ('ef_dora', 0.93),
    'vargas:pt': ('em_alex', 0.95),
    'ivanova:pt': ('bf_alice', 0.93),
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
