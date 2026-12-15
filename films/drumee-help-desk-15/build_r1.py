"""Round 1 (Iris's brief, Creative 02 "Fragmented"): the Vietnamese C12 film with a new script and an offer end card.

Usage: python3 -I build_r1.py            (adds variants.R1 to timeline.json; run build_vi.py first)

Same engine and scenes as the VI cut (files card -> chat -> task -> link -> tiles -> Drumee). What changes:
  * the VO (Kien, take 2): "Hợp đồng trên Zalo. File trên Google Drive. Còn deadline thì ở đâu? ..."
  * the hook shows the scattered "before" (a Zalo message, a Google Drive file, a deadline nobody can find), pulled into
    the Drumee card on the first pair; tool names appear as words only, no logos, nothing that implies a partnership
  * the end stack: "Một dự án. / Một workspace." + the offer card ($29 struck -> $1, whole team up to 10, first month,
    then $29/month) + "Bắt đầu với $1"
Timing: every English time tied to a spoken word moves to the new word; the rest is mapped piecewise-linearly, as build_vi.py.
"""
import json, pathlib, copy

HERE = pathlib.Path(__file__).parent
TLP = HERE / 'timeline.json'
WORDS = HERE / 'audio-src/vo-r1-t2.words.json'
VO_OFF = 0.10
TAIL = 1.25

COPY = {
    'hookA': 'Hợp đồng trên Zalo.', 'hookB': 'File trên Google Drive.', 'hookHi': '',
    'hook2': 'Còn deadline thì ở đâu?', 'hook2Hi': 'deadline',
    'hookChips': [
        {'who': 'Zalo', 'what': 'Hop_dong_khach_hang_v3.pdf', 'kind': 'chat', 'col': '#2F6BFF'},
        {'who': 'Google Drive', 'what': 'Bao_gia_thang_12.xlsx', 'kind': 'file', 'col': '#1E8E5A'},
        {'who': 'Deadline?', 'what': 'Thứ Sáu hay thứ Hai?', 'kind': 'cal', 'col': '#E5484D', 'alarm': True},
    ],
    'pairs': [
        {'big': 'File khách hàng,', 'hi': 'khách hàng', 'small': 'không còn nằm rải rác.', 'strikeText': 'nằm rải rác'},
        {'big': 'Tin nhắn thành việc,', 'hi': 'thành việc', 'small': 'không trôi mất trong Zalo.', 'strikeText': 'trôi mất'},
        {'big': 'Hạn chót rõ ràng,', 'hi': 'rõ ràng', 'small': 'cả đội cùng thấy.', 'noStrike': True},
    ],
    'h1': ['Một dự án.', 'Một workspace.'],
    'cta': 'Bắt đầu với $1', 'ctaSticky': 'Bắt đầu với $1', 'price': '',
    'offer': {'tag': 'ƯU ĐÃI THÁNG ĐẦU', 'was': '$29', 'now': '$1', 'terms1': 'cho cả đội · tháng đầu', 'terms2': 'Tối đa 10 người',
              'renew': 'Sau đó $29/tháng cho cả workspace · không tính theo đầu người'},
}


def main():
    tl = json.loads(TLP.read_text())
    assert 'vi' in tl['copy'], 'run build_vi.py first'
    raw = [w for w in json.loads(WORDS.read_text()) if w['type'] == 'word'][6:]      # drop the [direction] tag (6 tokens)
    W = [(w['text'].strip(',.?').lower(), w['start'] + VO_OFF, w['end'] + VO_OFF) for w in raw]

    def at(seq, after=0.0, end=False):
        seq = seq.split()
        for i in range(len(W) - len(seq) + 1):
            if W[i][1] >= after and [x[0] for x in W[i:i + len(seq)]] == seq:
                return round(W[i + len(seq) - 1][2] if end else W[i][1], 3)
        raise KeyError(seq)

    en_p, en_e = tl['pairs'], tl['end']
    p2small = at('cả đội cùng')
    vi = {
        'hs0': at('còn deadline'), 'hs1': round(at('ở đâu', end=True) - .2, 3),
        'p0big': at('file khách hàng'), 'p0small': at('không còn'), 'p0s0': at('nằm rải rác'), 'p0s1': round(at('nằm rải rác', end=True) - .1, 3),
        'p1big': at('tin nhắn thành'), 'p1small': at('không trôi'), 'p1s0': at('trôi mất'), 'p1s1': round(at('trôi mất', end=True) + .05, 3),
        'p2big': at('hạn chót'), 'p2small': p2small, 'p2s0': round(p2small + .02, 3), 'p2s1': round(p2small + .25, 3),
        'h1a': at('một dự án'), 'h1b': at('một workspace'), 'h1c': at('cả đội tối'),
        'cta': at('bắt đầu'), 'click': round(at('đô la', after=17.0, end=True) - .04, 3),
    }
    en = {
        'hs0': tl['hook']['strike'][0], 'hs1': tl['hook']['strike'][1],
        'p0big': en_p[0]['bigT'], 'p0small': en_p[0]['smallT'], 'p0s0': en_p[0]['strike'][0], 'p0s1': en_p[0]['strike'][1],
        'p1big': en_p[1]['bigT'], 'p1small': en_p[1]['smallT'], 'p1s0': en_p[1]['strike'][0], 'p1s1': en_p[1]['strike'][1],
        'p2big': en_p[2]['bigT'], 'p2small': en_p[2]['smallT'], 'p2s0': en_p[2]['strike'][0], 'p2s1': en_p[2]['strike'][1],
        'h1a': en_e['h1'][0][1], 'h1b': en_e['h1'][1][1], 'h1c': en_e['h1'][2][1], 'cta': en_e['cta'], 'click': en_e['click'],
    }
    dur = round(W[-1][2] + TAIL, 2)
    pts = sorted([(0.0, 0.0), (tl['duration'], dur)] + [(en[k], vi[k]) for k in en])
    def m(t):
        for (a, x), (b, y) in zip(pts, pts[1:]):
            if a <= t <= b: return round(x + (t - a) / (b - a) * (y - x), 3) if b > a else x
        return t
    mm = lambda v: [m(x) for x in v]

    pairs = copy.deepcopy(en_p)
    for i, p in enumerate(pairs):
        dt = p['bigT'] - p['t']
        p.update(bigT=vi[f'p{i}big'], t=round(vi[f'p{i}big'] - dt, 3), smallT=vi[f'p{i}small'], strike=[vi[f'p{i}s0'], vi[f'p{i}s1']])
    offer = [round(at('cả đội tối') - .2, 3), at('một đô la', after=14.5), at('sau đó')]
    end = dict(en_e, lockup=m(en_e['lockup']), cta=vi['cta'], click=vi['click'], ctaIn=round(vi['cta'] - .35, 3),
               h1=[['Một dự án.', vi['h1a']], ['Một workspace.', vi['h1b']]], offer=offer)
    chips = [at('zalo'), at('google drive'), at('deadline')]
    var = {
        '_doc': 'Round 1, Creative 02 (fragmented tools): render with --lang vi --variant R1. Built by build_r1.py; do not edit by hand.',
        'duration': dur, 'formats': {'F': '1080x1350', 'V': '1080x1920'},
        'copy': {'vi': COPY},
        'hook': {'strike': [vi['hs0'], vi['hs1']], 'q': round(at('còn deadline') - .05, 3), 'chips': [round(c - .05, 3) for c in chips]},
        'pairs': pairs, 'end': end,
        'scenes': [dict(s, t=m(s['t'])) for s in tl['scenes']],
        'files': {k: (mm(v) if isinstance(v, list) else m(v)) for k, v in tl['files'].items()},
        'swap': mm(tl['swap']), 'chat': {k: m(v) for k, v in tl['chat'].items()},
        'pull': mm(tl['pull']), 'fold': mm(tl['fold']), 'merge': mm(tl['merge']),
        'vo': {'file': 'audio-src/vo-r1-t2.wav', 'offset': VO_OFF,
               'source': 'ElevenLabs TTS eleven_v4, voice "Kien - Rich, Clear & Authoritative" (G3Y8ff9O6cgFtD4HTX3A), take 2 of 2 (4cuS7BnkPS34cJfITpKs)'},
    }
    tl.setdefault('variants', {})['R1'] = var
    TLP.write_text(json.dumps(tl, ensure_ascii=False, indent=1) + '\n')
    merged = copy.deepcopy(tl); merged.pop('variants')
    for k, v in var.items(): merged[k] = dict(merged[k], **v) if isinstance(v, dict) and isinstance(merged.get(k), dict) else v
    (HERE / 'out/r1').mkdir(parents=True, exist_ok=True); (HERE / 'out/r1/timeline.merged.json').write_text(json.dumps(merged, ensure_ascii=False))
    print('duration', dur, 'chips', chips, 'offer', offer)
    for k in en: print(f'{k:8s} en {en[k]:6.2f}  r1 {vi[k]:6.2f}')
    print('pull', var['pull'], 'fold', var['fold'], 'merge', var['merge'], 'lockup', end['lockup'], 'ctaIn', end['ctaIn'])


if __name__ == '__main__':
    main()
