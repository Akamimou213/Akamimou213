"""Vietnamese cut of C12 "Not a help desk": writes copy.vi and variants.VI into timeline.json.

Usage: python3 -I build_vi.py

Same film, same layout and motion. The words come from copy.vi; the timing comes from the Vietnamese voice
(ElevenLabs eleven_v4, voice "Kien", take 1, word times in audio-src/vo-vi-take1.words.json).
Every time the English cut ties to a spoken word (strikes, big words, small lines, H1 lines, CTA, click) moves to
the same word in Vietnamese; every other time (card morphs, chat, pull-back, fold, merge) is mapped piecewise-linearly
between those anchors, so the picture keeps its order and pace.
"""
import json, pathlib, copy

HERE = pathlib.Path(__file__).parent
TLP = HERE / 'timeline.json'
WORDS = HERE / 'audio-src/vo-vi-take1.words.json'
VO_OFF = 0.10                                   # film time = VO time + 0.10 s, as in English

COPY = {
    'hookA': 'Bạn mở công ty', 'hookB': 'để kinh doanh.', 'hookHi': 'kinh doanh.',
    'hook1': 'Bạn mở công ty để kinh doanh.', 'hook2': 'Không phải để trực tổng đài.', 'hookStrike': 'trực tổng đài',
    'pairs': [
        {'big': 'Lo khách hàng,', 'hi': 'khách hàng', 'small': 'không phải đi tìm file.', 'strikeText': 'đi tìm file'},
        {'big': 'Lo dự án,', 'hi': 'dự án', 'small': 'không phải chuỗi tin nhắn.', 'strikeText': 'chuỗi tin nhắn'},
        {'big': 'Gửi link,', 'hi': 'link', 'small': 'không phải file đính kèm.', 'strikeText': 'file đính kèm'},
    ],
    'h1': ['Mọi việc với khách hàng', 'của cả đội', 'trong một nền tảng.'],
    'space': 'Cà Phê Bến Cảng', 'spaceIni': 'C', 'msg1Who': 'Ngọc Trần', 'msg1Ini': 'NT',
    'createTask': 'Tạo công việc', 'todo': 'Cần làm',
    'cta': 'Bắt đầu chỉ với 1 USD', 'ctaSticky': 'Bắt đầu chỉ với 1 USD',
    'price': 'Sau đó 29 USD/tháng cho tối đa 10 người',
    'channel': '#ra-mat', 'lblFiles': 'File', 'lblChat': 'Tin nhắn', 'lblTasks': 'Công việc',
    'files': [['Brief_thuong_hieu_v3.pdf', 'pdf'], ['Ngan_sach_Q4.xlsx', 'sheet'], ['Noi_dung_chien_dich.docx', 'doc'], ['Slide_ra_mat.pptx', 'pres']],
    'deck': 'Slide_ra_mat.pptx', 'deckSub': 'Bài thuyết trình · 4,2MB', 'msgTime': '09:48',
    'msg': 'Slide 4 cần cập nhật bảng giá mới',
    'shareT': 'Chia sẻ Slide_ra_mat.pptx', 'linkShare': 'Chia sẻ link', 'getLink': 'Lấy link',
    'rows': [['Link hết hạn', '18:00 Thứ Sáu'], ['Tải xuống', 'Chỉ xem'], ['Quyền truy cập', 'Thu hồi bất cứ lúc nào']],
}

VI_RANGE = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
LATIN_RANGE = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
FONTS = [dict(family='Be Vietnam Pro', file=f'assets/fonts/be-vietnam-pro-{sub}-{wt}-normal.woff2', style='normal', weight=str(wt), range=rg)
         for wt in (400, 500, 600, 700) for sub, rg in (('latin', LATIN_RANGE), ('vietnamese', VI_RANGE))]


def main():
    tl = json.loads(TLP.read_text())
    raw = [w for w in json.loads(WORDS.read_text()) if w['type'] == 'word'][5:]      # drop the [direction] tag
    W = [(w['text'].strip(',.').lower(), w['start'] + VO_OFF, w['end'] + VO_OFF) for w in raw]

    def at(seq, after=0.0, end=False):            # time of a word sequence, the first match after `after`
        seq = seq.split()
        for i in range(len(W) - len(seq) + 1):
            if W[i][1] >= after and [x[0] for x in W[i:i + len(seq)]] == seq:
                return round(W[i + len(seq) - 1][2] if end else W[i][1], 3)
        raise KeyError(seq)

    en_p, en_e = tl['pairs'], tl['end']
    vi = {
        'hs0': at('trực tổng đài'), 'hs1': round(at('trực tổng đài', end=True) - .2, 3),
        'p0big': at('lo khách hàng'), 'p0small': at('không phải đi'), 'p0s0': at('đi tìm file'), 'p0s1': round(at('đi tìm file', end=True) - .1, 3),
        'p1big': at('lo dự án'), 'p1small': at('không phải chuỗi'), 'p1s0': at('chuỗi tin nhắn'), 'p1s1': round(at('chuỗi tin nhắn', end=True) - .1, 3),
        'p2big': at('gửi link'), 'p2small': at('không phải file'), 'p2s0': at('file đính kèm'), 'p2s1': round(at('file đính kèm', end=True) - .1, 3),
        'h1a': at('mọi việc'), 'h1b': at('của cả đội'), 'h1c': at('trong một nền tảng'), 'cta': at('bắt đầu'), 'click': round(at('đô la', end=True) - .04, 3),
    }
    en = {
        'hs0': tl['hook']['strike'][0], 'hs1': tl['hook']['strike'][1],
        'p0big': en_p[0]['bigT'], 'p0small': en_p[0]['smallT'], 'p0s0': en_p[0]['strike'][0], 'p0s1': en_p[0]['strike'][1],
        'p1big': en_p[1]['bigT'], 'p1small': en_p[1]['smallT'], 'p1s0': en_p[1]['strike'][0], 'p1s1': en_p[1]['strike'][1],
        'p2big': en_p[2]['bigT'], 'p2small': en_p[2]['smallT'], 'p2s0': en_p[2]['strike'][0], 'p2s1': en_p[2]['strike'][1],
        'h1a': en_e['h1'][0][1], 'h1b': en_e['h1'][1][1], 'h1c': en_e['h1'][2][1], 'cta': en_e['cta'], 'click': en_e['click'],
    }
    pts = sorted([(0.0, 0.0), (tl['duration'], tl['duration'])] + [(en[k], vi[k]) for k in en])
    def m(t):                                       # piecewise-linear English -> Vietnamese film time
        for (a, x), (b, y) in zip(pts, pts[1:]):
            if a <= t <= b: return round(x + (t - a) / (b - a) * (y - x), 3) if b > a else x
        return t
    mm = lambda v: [m(x) for x in v]

    pairs = copy.deepcopy(en_p)
    for i, p in enumerate(pairs):
        dt = p['bigT'] - p['t']                     # the scene starts this long before the big word, as in English
        p.update(bigT=vi[f'p{i}big'], t=round(vi[f'p{i}big'] - dt, 3), smallT=vi[f'p{i}small'], strike=[vi[f'p{i}s0'], vi[f'p{i}s1']])
    end = dict(en_e, lockup=m(en_e['lockup']), ctaIn=m(en_e['ctaIn']), cta=vi['cta'], click=vi['click'],
               h1=[[s, vi[k]] for (s, _), k in zip(en_e['h1'], ('h1a', 'h1b', 'h1c'))])
    var = {
        '_doc': 'Vietnamese cut: render with --lang vi --variant VI. Built by build_vi.py; do not edit by hand.',
        'hook': {'strike': [vi['hs0'], vi['hs1']]}, 'pairs': pairs, 'end': end,
        'scenes': [dict(s, t=m(s['t'])) for s in tl['scenes']],
        'files': {k: (mm(v) if isinstance(v, list) else m(v)) for k, v in tl['files'].items()},
        'swap': mm(tl['swap']), 'chat': {k: m(v) for k, v in tl['chat'].items()},
        'pull': mm(tl['pull']), 'fold': mm(tl['fold']), 'merge': mm(tl['merge']),
        'vo': {'file': 'audio-src/vo-vi-take1.wav', 'offset': VO_OFF,
               'source': 'ElevenLabs TTS eleven_v4, voice "Kien - Rich, Clear & Authoritative" (G3Y8ff9O6cgFtD4HTX3A), take 1 of 2 (hn3yiXP8Dt5VlQZKUXMa)'},
    }
    tl['copy']['vi'] = COPY
    tl['langs'] = sorted(set(tl['langs']) | {'vi'}, key=lambda x: x != 'en')
    tl['fontFamily'] = {'vi': 'Be Vietnam Pro'}
    tl['fonts'] = [f for f in tl['fonts'] if f['family'] != 'Be Vietnam Pro'] + FONTS
    tl.setdefault('variants', {})['VI'] = var
    TLP.write_text(json.dumps(tl, ensure_ascii=False, indent=1) + '\n')
    merged = copy.deepcopy(tl); merged.pop('variants')                       # for sfx.py, which reads one flat timeline
    for k, v in var.items(): merged[k] = dict(merged[k], **v) if isinstance(v, dict) and isinstance(merged.get(k), dict) else v
    (HERE / 'out/vi').mkdir(parents=True, exist_ok=True); (HERE / 'out/vi/timeline.merged.json').write_text(json.dumps(merged, ensure_ascii=False))
    for k in en: print(f'{k:8s} en {en[k]:6.2f}  vi {vi[k]:6.2f}')
    print('pull', var['pull'], 'fold', var['fold'], 'merge', var['merge'], 'lockup', end['lockup'], 'ctaIn', end['ctaIn'])


if __name__ == '__main__':
    main()
