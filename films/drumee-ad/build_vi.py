"""Build the Vietnamese cut (copy.vi + variants.VI) from the English v4 timeline.

Usage: python3 -I build_vi.py            (rewrites timeline.json in place)

The film is the same; only the voice, the copy, the UI strings and the font change. Every English event time
(clicks, pops, whooshes, fast windows, blinks) is re-anchored: it keeps its offset from the nearest named
English key word (team, grows, tools, meet, all, file, ...) and moves to that key word's Vietnamese time.
The music is the same take D, with its first bar played twice so the drop still lands on "tất cả" (all).
"""
import json, re, pathlib

HERE = pathlib.Path(__file__).parent
TLP = HERE / 'timeline.json'
VO_WORDS = HERE / 'audio-src/vo-vi-take2.words.json'
VO_OFF = 0.16                       # the first word lands at the same moment as English "Your"
TAIL = 1.2                          # end-card hold after the last word

LINES = [
    dict(id='team', text='Đội ngũ của bạn|đang lớn dần.', maxLines=2, size=104, keys=dict(team=1, grows=5)),
    dict(id='pile', text='Phần mềm|chồng chất.', maxLines=2, keys=dict(tools=0, pile1=2, pile2=3)),
    dict(id='scatter', text='Công việc|*rối tung.*', maxLines=2, keys=dict(work=0, scat=2)),
    dict(id='meet', text='Đã có *Drumee.*', keys=dict(meet=0, drumee=2)),
    dict(id='list', text='File, tin nhắn, công việc, tài liệu và cuộc họp,', mode='swap',
         groups=[[0], [1, 2], [3, 4], [5, 6], [7, 8, 9]], cards=[0, 1, 3, 5, 8],
         labels=['File', 'Tin nhắn', 'Công việc', 'Tài liệu', 'Cuộc họp']),
    dict(id='all', text='tất cả trong|*một nền tảng.*', maxLines=2, size=84, keys=dict(all=0, ws=4)),
    dict(id='chat', text='Mỗi file có|*nhóm chat riêng.*', keys=dict(every=0, file=1, own=4)),
    dict(id='task', text='Tin nhắn biến thành|*việc cần làm.*', keys=dict(msg=0, becomes=2, task=4)),
    dict(id='data', text='Dữ liệu vẫn nằm|*trong tay bạn.*', keys=dict(data=0, stays=2, control=5)),
    dict(id='tabs', text='Không còn|chuyển tab.', maxLines=2, keys=dict(no1=0, switching=2, tabs=3)),
    dict(id='tools', text='Không còn|phần mềm rời rạc.', maxLines=2, keys=dict(no2=0, scattered=2, toolsW=4)),
    dict(id='end', text='Một nền tảng,|*cả đội cùng một nhịp.*', keys=dict(one=0)),
    dict(id='brand', text='Drumee.', hidden=True),
    dict(id='cta', text='Bắt đầu chỉ với một đô la.', hidden=True),
]
COPY = dict(lines=LINES, cta='Bắt đầu chỉ với $1', sub='', url='', brand='Drumee')

UI = {
    'room': 'Ra mắt sản phẩm', 'channel': '#ra-mat', 'today': 'Hôm nay',
    'file': 'Slide_ra_mat.pptx', 'fileMeta': '4,2MB · Mở thư mục',
    'bob': 'Minh Lê', 'bobMsg': 'Slide 4 cần cập nhật bảng giá mới', 'bobTime': '09:48',
    'sarah': 'Thảo', 'sarahMsg': 'Thảo chốt slide bảng giá trước thứ Sáu', 'sarahTime': '10:08',
    'createTask': 'Tạo công việc', 'todo': 'Cần làm', 'taskTitle': 'Chốt slide bảng giá trước thứ Sáu',
    'taskNote': 'Tóm tắt ghi chú của ba buổi họp.', 'priority': 'Trung bình', 'due': '20/11', 'newTask': 'Việc mới',
    'security': 'Bảo mật', 'twoStep': 'Bắt buộc xác minh 2 bước', 'twoStepSub': 'Tất cả thành viên', 'audit': 'Nhật ký hoạt động',
    'log': [['10:52', 'Minh bật xác minh 2 bước cho cả nhóm'], ['10:47', 'Tuấn đã mở Slide_ra_mat.pptx'], ['10:45', 'Thảo vào cuộc họp #ra-mat']],
    'tools': ['Nhắn tin', 'Tài liệu', 'Chia sẻ', 'Công việc', 'Cuộc họp', 'Lưu trữ'],
    'initials': {'bob': 'ML', 'sarah': 'T', 'm': 'H'},
}

VI_RANGE = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
LATIN_RANGE = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
FONTS = [dict(family='Be Vietnam Pro', file=f'assets/fonts/be-vietnam-pro-{sub}-{wt}-normal.woff2', style='normal', weight=str(wt), range=rg)
         for wt in (400, 500, 600, 700) for sub, rg in (('latin', LATIN_RANGE), ('vietnamese', VI_RANGE))]

# English defaults, as in index.html: key -> (line id, word index); -1 = last word
EN_KEYS = dict(team=('team', 1), grows=('team', 2), tools=('pile', 0), pile1=('pile', 1), pile2=('pile', 2), work=('scatter', 0),
               scat=('scatter', 1), meet=('meet', 0), drumee=('meet', 1), all=('all', 0), ws=('all', 3), every=('chat', 0),
               file=('chat', 1), own=('chat', 5), msg=('task', 1), becomes=('task', 2), task=('task', 4), data=('data', 0),
               stays=('data', 3), control=('data', 6), no1=('tabs', 0), switching=('tabs', 1), tabs=('tabs', 2), no2=('tools', 0),
               scattered=('tools', 1), toolsW=('tools', 2), one=('end', 0), brand=('brand', 0), start=('cta', 0), free=('cta', -1))


def toks(s):
    return [w for w in s.replace('|', ' | ').split() if w != '|']


def line_times(lines, words, off):
    out, k = {}, 0
    for l in lines:
        n = len(toks(l['text'])); out[l['id']] = [w['t0'] + off for w in words[k:k + n]]; k += n
    assert k == len(words), f'{k} tokens vs {len(words)} spoken words'
    return out


def anchors(lines, lt, use_keys):
    A = {}
    for name, (lid, j) in EN_KEYS.items():
        l = next(x for x in lines if x['id'] == lid)
        if use_keys and 'keys' in l and name in l['keys']: j = l['keys'][name]
        A[name] = lt[lid][j]
    cards = next(x for x in lines if x['id'] == 'list').get('cards', [0, 1, 2, 3, 5])
    for i, c in enumerate(cards): A[f'card{i}'] = lt['list'][c]
    # times the engine derives from the keys (index.html, after the T table): events placed on them stay exact
    A.update(grab=A['file'] - .2, drop=A['file'] + .14, scroll=A['msg'] - .2, toolbar=A['msg'] + .22, log=A['stays'] + .24,
             **{f'flip{i}': A['switching'] + .1 * i for i in range(1, 5)})
    return A


def main():
    tl = json.loads(TLP.read_text())
    en = tl['copy']['en']['lines']
    A_en = anchors(en, line_times(en, tl['vo']['words'], tl['vo'].get('offset', 0)), False)

    raw = json.loads(VO_WORDS.read_text())
    ws = [w for w in raw if w['type'] == 'word'][5:]                   # drop the 5 tokens of the [direction] tag
    vo_words = [dict(w=w['text'], t0=round(w['start'], 3), t1=round(w['end'], 3)) for w in ws]
    A_vi = anchors(LINES, line_times(LINES, vo_words, 0), True)        # vo.offset is applied by the engine
    A_vi = {k: v + VO_OFF for k, v in A_vi.items()}

    names = sorted(A_en, key=A_en.get)
    def remap(t):
        k = min(names, key=lambda n: (round(abs(t - A_en[n]), 3), n in EN_KEYS))   # ties: the derived time wins
        return round(t - A_en[k] + A_vi[k], 3)

    dur = round(vo_words[-1]['t1'] + VO_OFF + TAIL, 2)
    ev = {k: sorted(remap(t) for t in v) for k, v in tl['events'].items()}
    fast = [[remap(a), round(remap(a) + (b - a), 3), n, s] for a, b, n, s in tl['fast']]
    blinks = [remap(t) for t in [5.0, 20.1, 24.1]]
    blinks[-1] = min(blinks[-1], dur - .4)

    # music: take D with its first 2 s bar played twice, started where the drop (8.0 s in the take) lands on "tất"
    m_start = 10.0 - A_vi['all']
    tl['copy']['vi'] = COPY
    tl['langs'] = sorted(set(tl['langs']) | {'vi'})
    tl['fontFamily'] = {'vi': 'Be Vietnam Pro'}
    tl['uiLang'] = {'vi': UI}
    tl['fonts'] = [f for f in tl['fonts'] if f['family'] != 'Be Vietnam Pro'] + FONTS
    tl.setdefault('variants', {})['VI'] = {
        '_doc': 'Vietnamese cut: render with --lang vi --variant VI. Built by build_vi.py; do not edit by hand.',
        'duration': dur,
        'vo': dict(file='audio-src/vo-vi-take2.wav', offset=VO_OFF, words=vo_words,
                   source='ElevenLabs TTS eleven_v4, voice "Mia - Bold, Clear & Professional" (C8nlU3VECZGvuMEfQUg7), take 2 of 2 (T9p0eeZhFqstW9KpFXlB); word times from the TTS alignment'),
        'music': dict(tl['music'], file='out/vi/music.wav', offset=0, drop=round(A_vi['all'], 3),
                      outro=round(22.25 + 2.0 - m_start, 3), sourceStart=round(m_start, 3),
                      source=tl['music']['source'] + f'; first bar (0-2 s) played twice, film starts {m_start:.3f} s into that stream'),
        'events': ev, 'fast': fast, 'blinks': blinks,
    }
    TLP.write_text(json.dumps(tl, ensure_ascii=False, indent=1) + '\n')
    print('duration', dur, 'music stream start', round(m_start, 3))
    for n in names: print(f'{n:10s} en {A_en[n]:6.2f}  vi {A_vi[n]:6.2f}')
    if (HERE / 'audio-src/music-d.wav').exists(): music(tl)


def music(tl):
    """out/vi/music.wav: take D with its first 2 s bar played twice, started at sourceStart, 30 ms in, 0.5 s out."""
    import numpy as np, soundfile as sf
    v = tl['variants']['VI']; m = v['music']
    x, sr = sf.read(HERE / 'audio-src/music-d.wav')
    st = np.concatenate([x[:int(2.0 * sr)], x]); s0 = int(m['sourceStart'] * sr); y = st[s0:s0 + int(v['duration'] * sr)].copy()
    sh = (lambda r: r[:, None]) if y.ndim > 1 else (lambda r: r)
    n = int(.03 * sr); y[:n] *= sh(np.linspace(0, 1, n))
    f0 = int((v['duration'] - .5) * sr); y[f0:] *= sh(np.linspace(1, 0, len(y) - f0))
    c, k = int((2.0 - m['sourceStart']) * sr), int(.01 * sr)            # 10 ms crossfade where the bar repeats
    y[c:c + k] = x[int(2.0 * sr) - k:int(2.0 * sr)] * sh(np.linspace(1, 0, k)) + x[:k] * sh(np.linspace(0, 1, k))
    (HERE / 'out/vi').mkdir(parents=True, exist_ok=True); sf.write(HERE / 'out/vi/music.wav', y, sr)


if __name__ == '__main__':
    main()
