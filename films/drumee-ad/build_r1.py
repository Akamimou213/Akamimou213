"""Round 1 (Iris's brief, Creative 01 "Pricing"): the Vietnamese v4 film with a new script and an offer end card.

Usage: python3 -I build_r1.py            (adds variants.R1 to timeline.json; run build_vi.py first)
Render: VARIANT=R1 bash render-all.sh films/drumee-ad drumee-r1-C01 vi <audio> F=1080x1350 V=1080x1920

Same engine, same scenes as the VI cut. What changes (all from the variant, nothing else moves):
  * the VO: "Một đội mười người. Sao phải trả tiền mười lần? ... Nhận ưu đãi một đô la." (Mia, take 1)
  * the copy: per-seat vs per-workspace; the master message "10 người. Một workspace." on the end card
  * the offer card: $29 struck -> $1, terms (whole team up to 10, first month) and the $29/month renewal
  * 10 avatars, a x10 bill on every tool, a seats -> one workspace scene in place of the tabs scene
Every English event time is re-anchored to the new key words, as build_vi.py does.
"""
import json, pathlib, importlib.util

HERE = pathlib.Path(__file__).parent
spec = importlib.util.spec_from_file_location('build_vi', HERE / 'build_vi.py'); BV = importlib.util.module_from_spec(spec); spec.loader.exec_module(BV)
TLP = HERE / 'timeline.json'
VO_WORDS = HERE / 'audio-src/vo-r1-t1.words.json'
VO_OFF = 0.16
TAIL = 1.3

LINES = [
    dict(id='team', text='Một đội|*10 người.*', maxLines=2, size=112, keys=dict(team=1, grows=3)),
    dict(id='pile', text='Sao phải trả tiền|*10 lần?*', maxLines=2, size=104, keys=dict(tools=0, pile1=4, pile2=5)),
    dict(id='scatter', text='Mỗi công cụ|*một hóa đơn.*', maxLines=2, size=104, keys=dict(work=0, scat=3)),
    dict(id='meet', text='Đã có *Drumee.*', keys=dict(meet=0, drumee=2)),
    dict(id='list', text='File, chat, công việc, tài liệu và cuộc họp,', mode='swap',
         groups=[[0], [1], [2, 3], [4, 5], [6, 7, 8]], cards=[0, 1, 2, 4, 7],
         labels=['File', 'Chat', 'Công việc', 'Tài liệu', 'Cuộc họp']),
    dict(id='all', text='chung một gói|*cho cả đội.*', maxLines=2, size=88, keys=dict(all=0, ws=3)),
    dict(id='chat', text='Mỗi file|*có chat riêng.*', keys=dict(every=0, file=1, own=3)),
    dict(id='task', text='Tin nhắn|*thành việc cần làm.*', keys=dict(msg=0, becomes=2, task=3)),
    dict(id='data', text='Phân quyền rõ ràng,|*dữ liệu trong tay bạn.*', keys=dict(data=0, stays=2, control=7)),
    dict(id='tabs', text='Không tính|*theo đầu người.*', maxLines=2, keys=dict(no1=0, switching=1, tabs=3)),
    dict(id='tools', text='Một workspace,|*một hóa đơn.*', maxLines=2, keys=dict(no2=0, scattered=0, toolsW=2)),
    dict(id='end', text='10 người.|*Một workspace.*', keys=dict(one=0)),
    dict(id='brand', text='Drumee.', hidden=True),
    dict(id='offer', text='Tháng đầu chỉ một đô la cho cả đội, tối đa mười người. Sau đó hai mươi chín đô la một tháng.', hidden=True,
         keys=dict(one=3, after=13)),
    dict(id='cta', text='Nhận ưu đãi một đô la.', hidden=True),
]
COPY = dict(lines=LINES, cta='Nhận ưu đãi $1', sub='', url='', brand='Drumee', x10='×10',
            seats=dict(perSeat='Tính phí theo từng người', perWs='= 1 workspace'),
            offer=dict(tag='ƯU ĐÃI THÁNG ĐẦU', was='$29', now='$1', terms1='cho cả đội · tháng đầu', terms2='Tối đa 10 người',
                       renew='Sau đó $29/tháng cho cả workspace · không tính theo đầu người'))


def main():
    tl = json.loads(TLP.read_text())
    assert 'vi' in tl['copy'], 'run build_vi.py first'
    en = tl['copy']['en']['lines']
    A_en = BV.anchors(en, BV.line_times(en, tl['vo']['words'], tl['vo'].get('offset', 0)), False)
    raw = json.loads(VO_WORDS.read_text())
    ws = [w for w in raw if w['type'] == 'word'][5:]
    vo_words = [dict(w=w['text'], t0=round(w['start'], 3), t1=round(w['end'], 3)) for w in ws]
    BV.LINES[:] = LINES                                                   # anchors() looks the list line up in BV.LINES' shape
    lt = BV.line_times(LINES, vo_words, 0)
    A = {k: v + VO_OFF for k, v in BV.anchors(LINES, lt, True).items()}
    O = {k: v + VO_OFF for k, v in dict(oIn=lt['offer'][0] - .2, oOne=lt['offer'][3], oAfter=lt['offer'][13], free=lt['cta'][-1], start=lt['cta'][0]).items()}

    names = sorted(A_en, key=A_en.get)
    def remap(t):
        k = min(names, key=lambda n: (round(abs(t - A_en[n]), 3), n in BV.EN_KEYS))
        return round(t - A_en[k] + A[k], 3)

    dur = round(vo_words[-1]['t1'] + VO_OFF + TAIL, 2)
    ev = {k: [remap(t) for t in v] for k, v in tl['events'].items()}
    lo, hi = A['no1'] - .3, A['tabs'] + .3                                # the tabs scene is replaced: drop its clicks
    ev['clicks'] = [c for c in ev['clicks'] if not lo <= c <= hi]
    ev['pops'] += [round(A['grows'] + .48, 3)] + [round(A['pile2'] - .06 + i * .1, 3) for i in range(3)]           # 10th person, x10 bills
    ev['pops'] += [round(A['no1'] - .14 + i * .09, 3) for i in range(4)] + [round(A['switching'] - .1 + i * .09, 3) for i in range(3)]
    ev['thumps'] += [round(A['tabs'] + .1, 3), round(O['oOne'], 3)]
    ev['whooshes'] += [round(O['oIn'], 3)]
    ev['pops'] += [round(O['oOne'] + .12, 3), round(O['oOne'] + .24, 3)]
    ev['ticks'] += [round(O['oOne'] - .3 + i * .06, 3) for i in range(3)] + [round(O['oAfter'] - .1, 3)]   # the strike, the renewal line
    ev = {k: sorted(v) for k, v in ev.items()}
    fast = [[remap(a), round(remap(a) + (b - a), 3), n, s] for a, b, n, s in tl['fast']] + [[round(O['oOne'] - .1, 3), round(O['oOne'] + .35, 3), 12, .8]]
    blinks = [round(remap(t), 3) for t in [5.0, 20.1]] + [round(min(O['oOne'] + 1.4, dur - .4), 3)]

    m_start = 10.0 - A['all']                                              # the drop (8.0 s into take D, after the repeated bar) on "chung"
    tl.setdefault('variants', {})['R1'] = {
        '_doc': 'Round 1, Creative 01 (pricing): render with --lang vi --variant R1. Built by build_r1.py; do not edit by hand.',
        'duration': dur,
        'formats': {'F': '1080x1350', 'V': '1080x1920'},
        'copy': {'vi': COPY},
        'vo': dict(file='audio-src/vo-r1-t1.wav', offset=VO_OFF, words=vo_words,
                   source='ElevenLabs TTS eleven_v4, voice "Mia - Bold, Clear & Professional" (C8nlU3VECZGvuMEfQUg7), take 1 of 2 (DbFCVQWBPyPu6mIib98L); word times from the TTS alignment'),
        'music': dict(tl['music'], file='out/r1/music.wav', offset=0, drop=round(A['all'], 3), outro=round(30.25 - m_start, 3), sourceStart=round(m_start, 3),
                      source=tl['music']['source'] + f'; first bar played twice and bars 12-18 s played twice, film starts {m_start:.3f} s into that stream'),
        'events': ev, 'fast': fast, 'blinks': blinks,
    }
    TLP.write_text(json.dumps(tl, ensure_ascii=False, indent=1) + '\n')
    print('duration', dur, 'music start', round(m_start, 3))
    for n in names: print(f'{n:10s} en {A_en[n]:6.2f}  r1 {A[n]:6.2f}')
    for k, v in O.items(): print(f'{k:10s}           r1 {v:6.2f}')
    music(tl['variants']['R1'])


def music(v):
    """out/r1/music.wav: take D as  bar 0 | 0-18 s | 12 s-end  (one bar and three bars played twice), 10 ms crossfades."""
    import numpy as np, soundfile as sf
    x, sr = sf.read(HERE / 'audio-src/music-d.wav'); m = v['music']; k = int(.01 * sr)
    sh = (lambda r: r[:, None]) if x.ndim > 1 else (lambda r: r)
    def join(a, b):
        out = np.concatenate([a[:-k], a[-k:] * sh(np.linspace(1, 0, k)) + b[:k] * sh(np.linspace(0, 1, k)), b[k:]]); return out
    s = lambda a, b=None: x[int(a * sr):(int(b * sr) + k if b is not None else None)]
    st = join(join(s(0, 2.0), s(0, 18.0)), s(12.0))
    s0 = int(m['sourceStart'] * sr); y = st[s0:s0 + int(v['duration'] * sr)].copy()
    if len(y) < int(v['duration'] * sr): y = np.concatenate([y, np.zeros((int(v['duration'] * sr) - len(y),) + y.shape[1:])])
    n = int(.03 * sr); y[:n] *= sh(np.linspace(0, 1, n))
    f0 = int((v['duration'] - .6) * sr); y[f0:] *= sh(np.linspace(1, 0, len(y) - f0))
    (HERE / 'out/r1').mkdir(parents=True, exist_ok=True); sf.write(HERE / 'out/r1/music.wav', y, sr)
    print('music', len(st) / sr, 's stream ->', len(y) / sr, 's')


if __name__ == '__main__':
    main()
