"""Rebuilds four Drumee V2 screens (Files, Calendar, Marketplace, Inbox chat) from the user's screenshots, in Vietnamese,
for a fictional company ("Hải Đăng Media"): every real name, message, link and photo is replaced. Layout, spacing and
components follow the screenshots. Writes screens/vi.html, then renders 1600x900 @2x PNGs into assets/screens-vi/.
Usage: python3 -I screens/build_screens.py && node screens/shoot.cjs"""
import base64, os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
F = os.path.join(ROOT, 'assets/fonts')
face = ''.join(f"@font-face{{font-family:BVP;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f'{F}/be-vietnam-pro-{s}-{w}-normal.woff2','rb').read()).decode()})}}\n"
               for w in (400, 500, 600, 700) for s in ('latin', 'vietnamese'))

I = {  # lucide-style stroke icons
 'inbox': '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
 'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 'store': '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
 'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 'file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
 'cal': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
 'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 'chat': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 'task': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
 'video': '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.94a.5.5 0 0 0-.76-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
 'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
 'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>', 'chev': '<path d="m9 18 6-6-6-6"/>', 'down': '<path d="m6 9 6 6 6-6"/>',
 'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', 'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
 'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
 'sort': '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/>',
 'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 'clip': '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
 'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
 'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', 'gear': '<circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 'panel': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>', 'list': '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
 'eyeoff': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
 'reply': '<path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>', 'building': '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
 'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 'spark': '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
 'chart': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>', 'sliders': '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 'bold': '<path d="M14 12a4 4 0 0 0 0-8H6v8"/><path d="M15 20a4 4 0 0 0 0-8H6v8Z"/>', 'smile': '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
 'more': '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', 'hash': '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
}
def ic(k, s=18, c='currentColor', w=2): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg>'
def av(ini, col, s=34, r='50%'): return f'<span class="av" style="width:{s}px;height:{s}px;border-radius:{r};background:{col};font-size:{s*.42:.0f}px">{ini}</span>'
MARK = open(os.path.join(ROOT, 'assets/brand/mark-white.svg')).read()
def mark(s=34, bg='#4F46E5'): return f'<span class="mk" style="width:{s}px;height:{s}px;background:{bg}">{MARK}</span>'

WS = [('P', '#0F766E', 'Phòng Thiết kế'), ('D', '#16A34A', 'Dự án Khách hàng'), ('M', '#7C3AED', 'Marketing'), ('B', '#9333EA', 'Nhóm Bán hàng'), ('K', '#4F46E5', 'Kế toán')]
def sidebar(active, open_ws=None):
    nav = [('inbox', 'Hộp thư', ''), ('bell', 'Thông báo', '<span class="badge">2</span>'), ('users', 'Danh bạ', ''), ('store', 'Kho ứng dụng', '')]
    my = [('file', 'Tệp của tôi'), ('cal', 'Lịch'), ('mail', 'Drumail')]
    h = f'''<aside class="sb"><div class="org">{av('H', '#0F766E', 38, '10px')}<div><b>Hải Đăng Media</b><small>Tổ chức</small></div>
      <span class="ob">{ic('sort', 14)}</span><span class="og">{ic('gear', 18)}</span><span class="og">{ic('panel', 18)}</span></div>
      <nav>{''.join(f'<a class="{"on" if k == active else ""}">{ic(k, 17)}<span>{t}</span>{x}</a>' for k, t, x in nav)}</nav>
      <div class="my"><div class="cap">{ic('user', 14)} KHÔNG GIAN CỦA TÔI</div>{''.join(f'<a class="{"on" if k == active else ""}">{ic(k, 17)}<span>{t}</span></a>' for k, t in my)}</div>
      <div class="wsh"><span>WORKSPACE</span>{ic('plus', 16)}</div><div class="int">{ic('building', 14)} Nội bộ</div>'''
    for ini, col, name in WS:
        if name == open_ws:
            h += f'<a class="ws open">{av(ini, col, 26, "8px")}<b>{name}</b>{ic("down", 16)}</a>'
            for k, t in (('file', 'Tệp'), ('chat', 'Chat'), ('task', 'Công việc'), ('video', 'Họp')):
                h += f'<a class="sub {"on" if k == active else ""}">{ic(k, 16)}<span>{t}</span></a>'
        else:
            h += f'<a class="ws">{av(ini, col, 26, "8px")}<span>{name}</span>{ic("chev", 16)}</a>'
    h += f'<div class="me">{av("NT", "#B45309", 36)}<div><b>Ngọc Trần</b><small>Doanh nghiệp</small></div>{ic("down", 16)}</div></aside>'
    return h

# ---------------------------------------------------------------- 1 Files
folders = [('hop-dong-khach-hang', '7 thg 12, 2026'), ('bao-gia-2026', '1 thg 12, 2026'), ('thiet-ke-nhan-dien', '27 thg 11, 2026'), ('anh-san-pham', '23 thg 11, 2026'),
           ('bien-ban-hop', '19 thg 11, 2026'), ('tai-lieu-du-an', '14 thg 11, 2026'), ('video-quang-cao', '12 thg 11, 2026'), ('mau-hoa-don', '9 thg 11, 2026')]
groups = [('Tài liệu', [('Ke_hoach_trien_khai.docx', 'Tài liệu', '27 thg 11, 2026', '2,6 KB')]), ('Bảng tính', [('Bao_gia_thang_12.xlsx', 'Bảng tính', '3 thg 12, 2026', '24 KB')]),
          ('Văn bản', [('Bien_ban_hop_18-11.md', 'Văn bản', '18 thg 11, 2026', '11 KB'), ('Bien_ban_hop_17-11.md', 'Văn bản', '17 thg 11, 2026', '9 KB')]),
          ('Khác', [('Thiet_ke_final.zip', 'Tệp nén', '27 thg 11, 2026', '76 MB')])]
def row(icon, name, typ, date, size, big=False):
    return f'<div class="fr"><span class="fi">{icon}</span><span class="fn">{name}</span><span class="ft">{typ}</span><span class="fd">{date}</span><span class="fs">{size}</span></div>'
files = f'''<main class="mn"><header class="top">{mark(26, '#111')}<b>Dự án Khách hàng</b><div class="srch">{ic('search', 16)} Tìm trong workspace này</div>{ic('more', 18)}</header>
<div class="tb"><span class="tl">{ic('sort', 16)} Sửa đổi</span><span class="pills"><i class="on">Tất cả</i><i>Tài liệu</i><i>PDF</i><i>Đa phương tiện</i><i>Khác</i></span>{ic('eyeoff', 18, '#64748B')}
<span class="sp"></span><span class="btn">{ic('plus', 16)} Mới {ic('down', 14)}</span><span class="btn pr">{ic('upload', 16)} Tải lên</span><span class="seg">{ic('list', 16)}{ic('grid', 16)}</span><span class="tl">{ic('trash', 16)} Thùng rác</span></div>
<div class="th"><span class="fn">Tên</span><span class="ft">Loại</span><span class="fd">Sửa đổi</span><span class="fs">Dung lượng</span></div>
<div class="gh">Thư mục</div>{''.join(row(ic('folder', 18, '#4F46E5'), n, 'Thư mục', d, '—') for n, d in folders)}
{''.join(f'<div class="gh">{g}</div>' + ''.join(row(ic('file', 18, '#475569'), *r) for r in rs) for g, rs in groups)}</main>'''

# ---------------------------------------------------------------- 2 Calendar
ev = {(0, 1): [('d', 'Gửi báo giá cho khách', 'Dự án Khách hàng')], (0, 3): [('d', 'Chốt kế hoạch quảng cáo', 'Marketing')], (0, 4): [('t', '13:00 Họp với khách hàng Bến Cảng')],
      (0, 5): [('d', 'Duyệt hợp đồng mới', 'Dự án Khách hàng')], (1, 0): [('t', '16:00 Kiểm tra số liệu bán hàng')], (1, 1): [('d', 'Rà soát email khách hàng', 'Nhóm Bán hàng')],
      (1, 4): [('t', '20:00 Gửi file thiết kế cuối')], (1, 6): [('d', 'Ra mắt trang sản phẩm', 'Marketing')], (2, 1): [('t', '10:00 Họp đội hằng tuần'), ('t', '15:30 Duyệt menu Tết')],
      (2, 2): [('b', '16:00 Đào tạo nhân viên mới')], (2, 4): [('d', 'Xuất hóa đơn tháng 12', 'Kế toán')]}
days = [[29, 30, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18, 19], [20, 21, 22, 23, 24, 25, 26], [27, 28, 29, 30, 31, 1, 2], [3, 4, 5, 6, 7, 8, 9]]
cells = ''
for r, wk in enumerate(days):
    for c, d in enumerate(wk):
        dim = (r == 0 and d > 20) or (r >= 4 and d < 20)
        lab = f'<span class="today">{d}</span>' if (r, d) == (2, 16) else ('1 thg 12' if (r, c) == (0, 2) else ('1 thg 1' if (r, c) == (4, 5) else str(d)))
        es = ''.join(f'<div class="ev {k}">{"<i></i>" if k == "d" else ""}<span>{x[0]}</span>{f"<small>{ic(chr(102)+chr(111)+chr(108)+chr(100)+chr(101)+chr(114), 11)} {x[1]}</small>" if k == "d" else ""}</div>' for k, *x in ev.get((r, c), []))
        cells += f'<div class="cd{" dim" if dim else ""}"><div class="dn">{lab}</div>{es}</div>'
cal = f'''<main class="mn"><header class="top"><b class="t2">Lịch cá nhân</b></header>
<div class="tb"><span class="nav3">{ic('chev', 16)} Hôm nay {ic('chev', 16)}</span><span class="mon">Tháng 12, 2026 {ic('down', 14)}</span><span class="sp"></span><span class="btn">{ic('cal', 16)} Tháng {ic('down', 14)}</span><span class="btn">{ic('sliders', 16)} Tất cả {ic('down', 14)}</span></div>
<div class="wd">{''.join(f'<span>{d}</span>' for d in ('CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'))}</div><div class="grid7">{cells}</div></main>'''

# ---------------------------------------------------------------- 3 Marketplace (modal over Contacts)
apps = [('file', 'Tệp', 'Lưu trữ, chia sẻ và cùng chỉnh sửa tài liệu'), ('chat', 'Chat', 'Trò chuyện nhóm và tin nhắn riêng'), ('task', 'Công việc', 'Bảng việc, backlog và sprint'),
        ('video', 'Họp', 'Họp video và chia sẻ màn hình'), ('mail', 'Drumail', 'Email bảo mật ngay trong workspace'), ('spark', 'Drumee AI', 'Tóm tắt, soạn thảo và trả lời từ file của bạn')]
def app(k, n, d):
    soon = k == 'spark'
    return f'<div class="app{" soon" if soon else ""}"><span class="ai">{ic(k, 22, "#fff" if not soon else "#94A3B8")}</span><div><b>{n}</b>{"<em>Sắp ra mắt</em>" if soon else ""}<p>{d}</p></div></div>'
market = f'''<main class="mn dimbg"><div class="ct"><div class="cth">{ic('users', 20)} <b>Danh bạ</b><span class="btn pr">{ic('plus', 16)} Thêm liên hệ</span></div>
<div class="srch w">{ic('search', 16)} Tìm kiếm...</div><div class="tabs"><i class="on">Tất cả</i><i>Đang chờ</i><i>Lưu trữ</i></div>
<div class="cr">{av('LH', '#1D4ED8', 40)}<div><b>Lê Hoàng</b><small>hoang@haidangmedia.vn</small></div></div><div class="cr">{av('MA', '#0F766E', 40)}<div><b>Minh Anh</b><small>minhanh@haidangmedia.vn</small></div></div></div>
<div class="modal"><div class="mh"><div>{ic('store', 20, '#4F46E5')} <b>Kho ứng dụng</b><small>Kho ứng dụng đang được mở rộng với tính năng, công cụ và tiện ích mới.</small></div>{ic('x', 18)}</div>
<div class="mb"><div class="mside"><a class="on">Tích hợp sẵn <span>6</span></a><a>AI <span>2</span></a><a>Kết nối <span>3</span></a><a>Công cụ <span>3</span></a></div>
<div class="mmain"><h4>Tích hợp sẵn cho cả đội</h4><div class="apps">{''.join(app(*a) for a in apps)}</div><div class="addf">{ic('plus', 16)} Thêm tính năng</div></div></div></div></main>'''

# ---------------------------------------------------------------- 4 Inbox / workspace chat
threads = [('D', '#16A34A', 'Dự án Khách hàng', '23:51', 'Chị Mai duyệt bản thiết kế rồi nhé'), ('P', '#0F766E', 'Phòng Thiết kế', '20:08', 'Em gửi 3 phương án logo mới…'),
           ('B', '#9333EA', 'Nhóm Bán hàng', '19:39', 'Báo giá tháng 12 đã cập nhật'), ('M', '#7C3AED', 'Marketing', '17:32', 'Lịch đăng bài tuần sau đây ạ'),
           ('K', '#4F46E5', 'Kế toán', '15:32', 'Cuộc họp đã kết thúc'), ('L', '#B45309', 'Lê Hoàng', '14:58', 'Ok anh, chiều em gửi')]
tl = ''.join(f'<div class="th1{" on" if i == 0 else ""}">{av(a, c, 36, "10px")}<div><div class="r1"><b>{n}</b><em>Hải Đăng Media</em><span>{t}</span></div><p>{m}</p></div></div>' for i, (a, c, n, t, m) in enumerate(threads))
def msg(who, col, ini, txt, time, react=None, reply=None):
    rp = f'<div class="rp">{ic("reply", 13)} Trả lời bạn<br><span>{reply}</span></div>' if reply else ''
    return f'<div class="m">{av(ini, col, 32)}<div><b>{who}</b><div class="bb">{rp}{txt}</div><div class="mt">{f"<span class=rc>{react}</span>" if react else ""}{time}</div></div></div>'
def mine(txt, time): return f'<div class="mine"><div class="bb">{txt}</div><div class="mt">{time}</div></div>'
chatp = f'''<main class="mn split"><section class="ib"><div class="ibh">{ic('inbox', 18)} <b>Hộp thư</b><span class="sp"></span><small>Chưa đọc</small><span class="tg"></span>{ic('send', 16, '#94A3B8')}</div>
<div class="tabs2"><i>Chat riêng</i><i class="on">Chat workspace</i></div><div class="srch w">{ic('search', 16)} Tìm kiếm</div>{tl}</section>
<section class="cv"><header class="cvh">{av('D', '#16A34A', 36, '10px')}<div><b>Dự án Khách hàng</b><small># Chung</small></div><span class="sp"></span><div class="srch s">{ic('search', 16)} Tìm tin nhắn</div>{ic('video', 20)}{ic('phone', 18)}{ic('more', 18)}</header>
<div class="topics"><span class="on"># Chung</span><span class="dash">{ic('plus', 14)} Tạo chủ đề</span><span>{ic('clip', 14)} Luồng tệp {ic('down', 14)}</span></div>
<div class="msgs">{mine('Mai mình chốt lịch họp với khách Bến Cảng lúc 10 giờ nhé mọi người.', '15 thg 12, 16:51')}
{msg('Thảo', '#2563EB', 'T', 'Em đã gom hết file của khách vào thư mục hop-dong-khach-hang: hợp đồng, báo giá và bản thiết kế. Ai cần chỉnh thì sửa thẳng trên file, không cần gửi qua lại nữa ạ.', '15 thg 12, 16:59', '👍 3')}
{mine('Thảo kiểm tra giúp chị bản báo giá mới nhé: Bao_gia_thang_12.xlsx', '15 thg 12, 18:49')}
{msg('Thảo', '#2563EB', 'T', 'Dạ em xem rồi, ok ạ!', '15 thg 12, 21:16')}
{msg('Minh Anh', '#0F766E', 'MA', 'Em tạo việc "Gửi thiết kế cuối cho khách", hạn thứ Sáu, giao cho Lê Hoàng nhé.', '15 thg 12, 23:51', None, 'Thảo kiểm tra giúp chị bản báo giá mới nhé: Bao_gia_thang_12.xlsx')}</div>
<footer class="cmp">{ic('clip', 18)}{ic('mic', 18)}<div class="inp">Nhập tin nhắn...</div>{ic('bold', 18)}{ic('smile', 18)}<span class="snd">{ic('send', 16, '#fff')}</span></footer></section></main>'''

CSS = '''*{box-sizing:border-box;margin:0}body{font-family:BVP,sans-serif;background:#E9E9EF;color:#0F172A;font-size:14px}
.screen{width:1600px;height:900px;display:flex;background:#F4F4F7;overflow:hidden;position:relative}
svg{flex:none}.av{display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:600;flex:none}
.mk{display:inline-flex;align-items:center;justify-content:center;border-radius:8px;flex:none}.mk svg{width:66%;height:auto}
.sb{width:262px;background:#fff;border-right:1px solid #ECECF1;display:flex;flex-direction:column;padding:12px 10px;flex:none}
.org{display:flex;align-items:center;gap:10px;padding:2px 6px 14px;border-bottom:1px solid #EEE;margin:0 -10px 10px;padding-left:16px}
.org b{display:block;font-size:15px}.org small{color:#64748B;font-size:12px}.ob{border:1px solid #E2E8F0;border-radius:8px;padding:4px;margin-left:auto;display:flex}.og{color:#475569;display:flex}
nav a,.my a,.sub,.ws{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;color:#1E293B;font-size:14px}
a.on{background:#EEF0FF;color:#3730A3;font-weight:600}.badge{margin-left:auto;background:#4338CA;color:#fff;border-radius:10px;font-size:11px;padding:1px 7px}
.my{background:#F1F0FF;border-radius:12px;padding:6px;margin:10px 0}.cap{font-size:11px;font-weight:700;color:#475569;letter-spacing:.04em;padding:6px 8px;display:flex;gap:6px;align-items:center}
.wsh{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#475569;letter-spacing:.04em;padding:8px 8px 4px}
.int{font-size:12px;color:#64748B;display:flex;gap:6px;align-items:center;padding:4px 8px}.ws>span:not(.av),.ws b{flex:1}.ws svg:last-child{color:#94A3B8}.sub{padding-left:38px}
.me{margin-top:auto;display:flex;align-items:center;gap:10px;border-top:1px solid #EEE;margin:auto -10px -12px;padding:12px 16px;background:#FAFAFB}.me b{display:block}.me small{color:#64748B}.me svg{margin-left:auto}
.mn{flex:1;background:#fff;margin:8px 8px 8px 0;border-radius:14px;display:flex;flex-direction:column;overflow:hidden;position:relative}
.top{display:flex;align-items:center;gap:10px;padding:14px 22px;border-bottom:1px solid #EEE;font-size:16px}.top .srch{margin-left:auto}
.srch{display:flex;align-items:center;gap:8px;border:1px solid #E2E8F0;border-radius:10px;padding:8px 12px;color:#64748B;width:260px}.srch.w{width:auto;margin:10px 12px}.srch.s{width:220px}
.tb{display:flex;align-items:center;gap:12px;padding:10px 20px;border-bottom:1px solid #EEE}.tl{display:flex;gap:6px;align-items:center;color:#334155}
.pills{background:#F4F4F7;border-radius:10px;padding:3px;display:flex}.pills i,.tabs i,.tabs2 i{font-style:normal;padding:6px 12px;border-radius:8px;color:#64748B}.pills i.on{background:#fff;color:#0F172A;font-weight:600;box-shadow:0 1px 2px #0001}
.sp{flex:1}.btn{display:flex;align-items:center;gap:6px;border:1px solid #E2E8F0;border-radius:10px;padding:8px 12px;font-weight:600}.btn.pr{background:#4338CA;color:#fff;border-color:#4338CA}.seg{display:flex;gap:10px;border:1px solid #E2E8F0;border-radius:10px;padding:8px}
.th,.fr{display:grid;grid-template-columns:1fr 140px 170px 120px;align-items:center;padding:0 24px}.th{color:#475569;font-size:13px;height:38px;border-bottom:1px solid #EEE}.th .fn{padding-left:36px}
.gh{padding:14px 24px 8px;font-size:15px;color:#334155}.fr{height:42px;border-bottom:1px solid #F1F1F4;grid-template-columns:36px 1fr 140px 170px 120px}.fn{font-weight:500;font-size:15px}.ft,.fd,.fs{color:#475569;font-size:13px}.fi{display:flex}
.t2{font-size:17px}.nav3{display:flex;align-items:center;gap:10px;border:1px solid #E2E8F0;border-radius:10px;padding:7px 10px}.nav3 svg:first-child{transform:rotate(180deg)}.mon{display:flex;gap:6px;align-items:center;background:#F4F4F7;border-radius:10px;padding:7px 12px;font-weight:600;font-size:16px}
.wd{display:grid;grid-template-columns:repeat(7,1fr);font-size:13px;color:#64748B;text-align:center;padding:8px 0;border-bottom:1px solid #EEE}
.grid7{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:1fr;flex:1}.cd{border-right:1px solid #EEE;border-bottom:1px solid #EEE;padding:6px;font-size:12px;overflow:hidden}.cd.dim{background:#FAFAFB;color:#94A3B8}
.dn{text-align:right;font-size:12px;color:#475569;margin-bottom:4px}.today{background:#4338CA;color:#fff;border-radius:50%;display:inline-flex;width:24px;height:24px;align-items:center;justify-content:center;font-weight:600}
.ev{border:1px solid #E5E7EB;border-radius:6px;padding:5px 7px;margin-bottom:4px;font-size:12px;background:#fff}.ev i{display:block;width:6px;height:6px;border-radius:50%;background:#DC2626;margin-bottom:3px}.ev small{display:flex;gap:4px;align-items:center;color:#94A3B8;font-size:11px;margin-top:3px}
.ev.t{background:#F7EEFF;border:none;border-left:3px solid #9333EA;color:#7E22CE}.ev.b{background:#EEF4FF;border:none;border-left:3px solid #2563EB;color:#1D4ED8}
.dimbg{background:#F4F4F7}.ct{width:380px;padding:14px;background:#fff;height:100%}.cth{display:flex;align-items:center;gap:8px;font-size:17px}.cth .btn{margin-left:auto}
.tabs{display:flex;gap:6px;border-bottom:1px solid #EEE;margin:0 4px}.tabs i.on{color:#3730A3;border-bottom:2px solid #4338CA;border-radius:0;font-weight:600}
.cr{display:flex;gap:10px;align-items:center;padding:12px 6px}.cr small{color:#64748B;display:block}
.mn.dimbg::after{content:"";position:absolute;inset:0;background:rgba(15,23,42,.32)}
.modal{position:absolute;left:150px;top:90px;width:1030px;height:690px;background:#fff;border-radius:16px;z-index:2;box-shadow:0 30px 80px #0003;display:flex;flex-direction:column}
.mh{display:flex;justify-content:space-between;padding:22px 24px;border-bottom:1px solid #EEE}.mh b{font-size:19px;margin-left:6px}.mh small{display:block;color:#64748B;margin-top:6px}
.mb{display:flex;flex:1}.mside{width:200px;border-right:1px solid #EEE;padding:14px 10px}.mside a{display:flex;justify-content:space-between;padding:10px 12px;border-radius:10px;font-size:15px}.mside a span{color:#94A3B8}
.mmain{flex:1;padding:22px}.mmain h4{font-size:16px;margin-bottom:14px}.apps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.app{border:1px solid #E5E7EB;border-radius:14px;padding:18px;display:flex;gap:14px;min-height:118px}.ai{width:46px;height:46px;border-radius:12px;background:#4F46E5;display:flex;align-items:center;justify-content:center;flex:none}
.app b{font-size:16px}.app p{color:#64748B;font-size:13px;margin-top:6px;line-height:1.4}.app em{font-style:normal;font-size:11px;background:#F1F5F9;border-radius:10px;padding:2px 8px;margin-left:8px;color:#475569}.app.soon .ai{background:#F1F5F9}
.addf{border:1.5px dashed #CBD5E1;border-radius:14px;margin-top:14px;width:32%;height:90px;display:flex;align-items:center;justify-content:center;gap:6px;color:#64748B}
.split{flex-direction:row}.ib{width:380px;border-right:1px solid #EEE;display:flex;flex-direction:column}.ibh{display:flex;align-items:center;gap:10px;padding:14px 16px;font-size:16px}.ibh small{color:#475569}
.tg{width:36px;height:20px;background:#CBD5E1;border-radius:10px;position:relative}.tg::after{content:"";position:absolute;left:3px;top:3px;width:14px;height:14px;background:#fff;border-radius:50%}
.tabs2{display:flex;gap:4px;border-bottom:1px solid #EEE;padding:0 10px}.tabs2 i.on{color:#0F172A;border-bottom:2px solid #4338CA;border-radius:0;font-weight:600}
.th1{display:flex;gap:10px;padding:10px 14px;border-radius:10px;margin:0 8px}.th1.on{background:#F4F4F7}.th1>div{flex:1;min-width:0}.r1{display:flex;align-items:center;gap:6px}.r1 b{font-size:14px;white-space:nowrap}.r1 em{font-style:normal;font-size:10px;background:#F1F5F9;color:#64748B;border-radius:4px;padding:1px 5px}.r1 span{margin-left:auto;font-size:12px;color:#64748B}
.th1 p{color:#64748B;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.cv{flex:1;display:flex;flex-direction:column}.cvh{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid #EEE}.cvh small{display:block;color:#64748B}
.topics{display:flex;gap:10px;padding:10px 18px;border-bottom:1px solid #EEE;align-items:center}.topics span{display:flex;gap:4px;align-items:center;font-size:13px;color:#334155}.topics .on{border:1.5px solid #0F172A;border-radius:14px;padding:4px 12px;font-weight:600;font-size:14px}.topics .dash{border:1.5px dashed #94A3B8;border-radius:14px;padding:3px 10px}
.msgs{flex:1;padding:16px 22px;display:flex;flex-direction:column;gap:12px;overflow:hidden;justify-content:flex-end}
.m{display:flex;gap:10px}.m b{font-size:13px;color:#334155}.m .bb{border:1px solid #E5E7EB;border-radius:16px;padding:10px 14px;margin-top:6px;font-size:14.5px;line-height:1.5;max-width:820px}
.mt{font-size:12px;color:#64748B;margin-top:6px;display:flex;gap:8px;align-items:center}.rc{border:1.5px solid #818CF8;border-radius:12px;padding:1px 8px;color:#1E293B}
.mine{align-self:flex-end;text-align:right}.mine .bb{background:#4338CA;color:#fff;border-radius:18px;padding:10px 16px;font-size:14.5px;text-align:left;max-width:760px}.mine .mt{justify-content:flex-end}
.rp{background:#F4F4F7;border-radius:8px;padding:8px 10px;font-size:12.5px;color:#334155;margin-bottom:8px}.rp span{color:#475569}
.cmp{display:flex;align-items:center;gap:14px;padding:12px 18px;border-top:1px solid #EEE;color:#475569}.inp{flex:1;border:1px solid #E2E8F0;border-radius:10px;padding:10px 12px;color:#94A3B8}.snd{background:#A5B4FC;border-radius:10px;padding:8px;display:flex}
'''
body = ''.join(f'<div class="screen" id="{i}">{sidebar(a, o)}{m}</div>' for i, a, o, m in
               (('files', 'file', 'Dự án Khách hàng', files), ('calendar', 'cal', None, cal), ('market', 'store', None, market), ('chat', 'inbox', None, chatp)))
open(os.path.join(HERE, 'vi.html'), 'w').write(f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>{face}{CSS}</style></head><body>{body}</body></html>')
print('screens/vi.html written')
