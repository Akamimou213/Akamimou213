"""Writes timeline.json for the two round-1 creatives (Iris brief), Vietnamese only.
Times come from the ElevenLabs word alignment of the chosen takes (audio-src/c01-t1, c02-t1), placed VO_OFF s into the film.
Usage: python3 -I build.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
VO_OFF = .30
o = lambda x: round(x + VO_OFF, 3)

BVP_VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
BVP_LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
fonts = [{'family': 'Be Vietnam Pro', 'file': f'assets/fonts/be-vietnam-pro-{s}-{w}-normal.woff2', 'style': 'normal', 'weight': str(w), 'range': r}
         for w in (400, 500, 600, 700) for s, r in (('latin', BVP_LA), ('vietnamese', BVP_VI))]

# ---- C01 pricing (Mia, take 1): word starts from the alignment
c01 = dict(win=o(3.12), bills=o(2.32), oneBill=o(4.0), offer=o(10.72), one=o(11.48), after=o(14.0), ctaIn=o(14.7), click=o(18.16),
           tabs=[['files', o(5.92)], ['chat', o(6.72)], ['meet', o(7.44)], ['task', o(8.32)], ['access', o(9.28)]], end=o(20.24))
# ---- C02 fragmented (Kien, take 1)
c02 = dict(zalo=.1, drive=o(1.284), dead=o(2.844), where=o(3.324), merge=o(3.924), win=o(4.25), files=o(6.804), chat=o(7.604), task=o(8.164),
           offer=o(9.871), one=o(11.884), after=o(12.697), ctaIn=o(13.4), click=o(15.004), end=o(16.404))

offer_common = {'offerTag': 'ƯU ĐÃI THÁNG ĐẦU', 'was': '$29', 'now': '$1', 'terms1': 'cho cả đội · tháng đầu', 'terms2': 'Tối đa 10 người · 100 GB'}
copy = {'vi': {
  'ui': {'rail': ['Tệp', 'Chat', 'Công việc', 'Họp', 'Truy cập'], 'folders': 'Thư mục', 'files': 'Tệp', 'hand': 'Giơ tay', 'meeting': 'Họp nhóm',
         'cols': ['Cần làm', 'Đang làm', 'Hoàn thành'], 'noDue': 'Không hạn', 'shareT': 'Chia sẻ bảo mật',
         'perms': ['Được xem', 'Được tải xuống', 'Được chỉnh sửa'], 'revoke': 'Thu hồi quyền bất cứ lúc nào', 'projFiles': 'Tệp dự án', 'chatT': 'Trao đổi', 'taskT': 'Công việc'},
  'C01': {**offer_common,
    'heads': [
      {'at': 0, 'lines': [['Một đội 10 người.', None, -.1], ['Sao phải trả tiền 10 lần?', '10 lần', c01['bills'] - .7]]},
      {'at': 'win', 'lines': [['Cả đội dùng chung', None], ['một workspace.', 'một workspace']]},
      {'at': c01['tabs'][0][1], 'px': 66, 'lines': [['File, chat, họp video, công việc', None], ['tất cả trong một gói.', 'một gói', c01['tabs'][4][1]]]},
      {'at': 'offer', 'lines': [['10 người. Một workspace.', None], ['Chỉ $1.', '$1', 'one']]}],
    'bill': '1 hóa đơn', 'billTotal': '10 tài khoản = 10 hóa đơn', 'oneBill': '1 workspace · 1 hóa đơn',
    'space': 'Công ty An Phát', 'spaceIni': 'A', 'sub': 'Workspace của cả đội',
    'folders': ['Hợp đồng', 'Báo giá', 'Thiết kế'],
    'files': ['Hop_dong_KH.pdf', 'Bao_gia_Q1.xlsx', 'Logo_moi.png', 'Ke_hoach_T12.docx', 'Slide_ra_mat.pptx', 'Ngan_sach.xlsx'],
    'chat': [{'who': 0, 'name': 'Lan', 'text': 'Báo giá mới đã lên thư mục Báo giá rồi nhé.', 'file': 'Bao_gia_Q1.xlsx', 'size': '1,2 MB'},
             {'who': 1, 'name': 'Minh', 'text': 'Ok, chiều nay em xem.'},
             {'me': True, 'text': 'Hạn gửi khách là thứ Sáu nhé.'},
             {'who': 3, 'name': 'Thảo', 'text': 'Em tạo việc luôn cho cả đội.'}],
    'tasks': [{'col': 0, 'title': 'Gửi báo giá cho khách', 'due': 'Hạn 20/12', 'who': 0}, {'col': 0, 'title': 'Cập nhật hợp đồng', 'due': 'Hạn 22/12', 'who': 2},
              {'col': 1, 'title': 'Thiết kế logo mới', 'due': 'Hạn 19/12', 'who': 1}, {'col': 1, 'title': 'Chuẩn bị slide họp', 'who': 3},
              {'col': 2, 'title': 'Chốt ngân sách tháng 12', 'who': 5}],
    'renew': 'Sau đó $29/tháng cho cả workspace · không tính theo đầu người', 'cta': 'Nhận ưu đãi $1'},
  'C02': {**offer_common,
    'heads': [
      {'at': 0, 'lines': [['Hợp đồng trên Zalo.', None, -.1], ['File trên Google Drive.', None, c02['drive']], ['Còn deadline ở đâu?', 'ở đâu?', c02['dead'] - .25]]},
      {'at': 'merge', 'lines': [['Một dự án.', None], ['Một workspace.', 'Một workspace', o(4.804)]]},
      {'at': o(5.924), 'px': 68, 'lines': [['File, trao đổi và công việc', None], ['nằm cùng một chỗ.', 'cùng một chỗ', 'task']]},
      {'at': 'offer', 'lines': [['Cả đội tối đa 10 người.', None], ['Tháng đầu chỉ $1.', '$1', 'one']]}],
    'zalo': {'who': 'Khách hàng', 'm1': 'Em gửi hợp đồng bản mới nhé anh.', 'file': 'Hop_dong_v3_FINAL.pdf', 'm2': 'Bản này hay bản hôm qua ạ?'},
    'drive': ['Bao_gia_final.xlsx', 'Bao_gia_final (1).xlsx', 'Bao_gia_final_MOI.xlsx', 'Thiet_ke_menu_v2.png'],
    'driveMeta': ['Sửa 3 ngày trước', 'Sửa hôm qua', 'Sửa 2 giờ trước', 'Không rõ ai sửa'],
    'mess': {'m1': 'Deadline gửi khách là hôm nào vậy?', 'm2': 'Để em lướt lại tin nhắn…'}, 'stickyT': 'Deadline:',
    'space': 'Cà Phê Bến Cảng', 'spaceIni': 'C', 'sub': 'Dự án: Ra mắt menu mới',
    'proj': ['Hop_dong_Ben_Cang.pdf', 'Bao_gia_v2.xlsx', 'Thiet_ke_menu.png', 'Brief_khach_hang.docx'],
    'projMeta': ['Ngọc · 2 phút trước', 'Lan · hôm qua', 'Minh · hôm qua', 'Ngọc · 3 ngày trước'],
    'chat': [{'who': 6, 'name': 'Ngọc Trần', 'text': 'Hợp đồng bản cuối đây, mọi người xem nhé.', 'file': 'Hop_dong_Ben_Cang.pdf', 'size': '1,2 MB'},
             {'me': True, 'text': 'Ok, em giao việc luôn.'}],
    'taskTitle': 'Gửi thiết kế menu cho khách', 'due': 'Hạn: Thứ Sáu, 20/12', 'taskWho': 1,
    'renew': 'Sau đó $29/tháng cho cả nhóm · không tính theo đầu người', 'cta': 'Bắt đầu với $1'}}}

def resolve(c, T):   # head 'at' names -> times (engine also accepts names; keep numbers for cues)
    return c

def ev01(T):
    tabs = [t for _, t in T['tabs']]
    return {'pops': [round(-.2 + i * .045 + .08, 3) for i in range(0, 10, 2)] + [T['oneBill']] + [T['one'] + .12, T['one'] + .24],
            'ticks': [round(T['bills'] + i * .06, 3) for i in range(10)],
            'clicks': [round(t - .1 + .02, 3) for t in tabs] + [T['click']],
            'whooshes': [T['win'], T['offer'] - .1, T['ctaIn']], 'thumps': [T['one']]}
def ev02(T):
    return {'pops': [T['zalo'] - .1 + .1, T['drive'] - .2, T['dead'] - .2, T['files'], T['chat'], T['task'], T['task'] + .35, T['one'] + .12, T['one'] + .24],
            'clicks': [T['click']], 'whooshes': [T['merge'], T['win'], T['offer'] - .1, T['ctaIn']], 'thumps': [T['one']]}

tl = {
  '_doc': 'Drumee VN round 1 (Iris brief): C01 pricing, C02 fragmented workflows. Built by build.py; edit there.',
  'name': 'drumee-r1', 'fps': 30, 'langs': ['vi'], 'formats': {'F': '1080x1350', 'V': '1080x1920'},
  'fonts': fonts, 'fontFamily': {'vi': 'Be Vietnam Pro'},
  'images': {'mark': 'assets/brand/mark-white.svg', 'meet': 'assets/ui/meet-grid.png'},
  'palette': {'ink': '#14123A', 'ink2': '#3A3754', 'grey': '#6E6B86', 'grey2': '#A3A1B5', 'line': '#ECEBF3', 'violet': '#5951FF', 'indigo': '#433CC6', 'deep': '#2F2B99', 'lilac': '#E3E3FF'},
  'people': [['L', '#E0662A'], ['M', '#2A60D9'], ['H', '#19783D'], ['T', '#7C27C3'], ['T', '#16716C'], ['H', '#B84312'], ['N', '#433CC6'], ['L', '#D9489A'], ['P', '#2196B8'], ['V', '#8B3FE0']],
  'copy': copy, 't': {'C01': c01, 'C02': c02},
  'creative': 'C01', 'duration': round(c01['end'] + 1.1, 2), 'events': {},
  'vo': {'file': 'audio-src/c01-t1.wav', 'offset': VO_OFF},
  'variants': {
    'C01': {'creative': 'C01', 'duration': round(c01['end'] + 1.1, 2), 'events': ev01(c01), 'vo': {'file': 'audio-src/c01-t1.wav'}},
    'C02': {'creative': 'C02', 'duration': round(c02['end'] + 1.2, 2), 'events': ev02(c02), 'vo': {'file': 'audio-src/c02-t1.wav'}}},
}
json.dump(tl, open(os.path.join(HERE, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print('timeline.json: C01', tl['variants']['C01']['duration'], 's, C02', tl['variants']['C02']['duration'], 's')
