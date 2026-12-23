"""Bước 3: báo cáo kể chuyện bằng Plotly, một tệp HTML mở được khi không có mạng.

Chạy:  python buoc3_plotly_story.py          (thêm --cdn để tệp nhẹ, nhưng cần mạng khi mở)
"""
import sys
from html import escape

import plotly.graph_objects as go

from buoc1_sql_lam_sach import THU_MUC
from buoc2_cohort_rfm import tat_ca

XAM, XAM_DAM, NHAN = "#cbd5e1", "#64748b", "#dc2626"
TEP = THU_MUC / "bao_cao_storytelling.html"


def so(x, le=1):
    """12.5 -> '12,5'. Dấu trừ dùng ký tự đúng chuẩn."""
    return f"{x:.{le}f}".replace(".", ",").replace("-", "−")


def thang_vn(thang):
    return f"Tháng {int(thang[5:])}"


def kieu(fig, cao=380):
    fig.update_layout(
        template="plotly_white", height=cao, separators=",.", showlegend=False,
        margin=dict(l=20, r=30, t=20, b=40),
        font=dict(family="Arial, sans-serif", size=15, color="#1f2937"))
    fig.update_xaxes(showgrid=False, fixedrange=True)
    fig.update_yaxes(showgrid=False, fixedrange=True)
    return fig


def cot_ngang(nhan, gia_tri, nhom_nhan, hau_to):
    """Cột ngang màu xám, chỉ một cột mang màu nhấn."""
    fig = go.Figure(go.Bar(
        x=gia_tri, y=nhan, orientation="h",
        marker_color=[NHAN if n == nhom_nhan else XAM for n in nhan],
        text=[so(v) + hau_to for v in gia_tri], textposition="outside", cliponaxis=False,
        hovertemplate="%{y}: %{text}<extra></extra>"))
    kieu(fig, 90 + 56 * len(nhan))
    fig.update_xaxes(visible=False, range=[0, max(gia_tri) * 1.18])
    fig.update_yaxes(autorange="reversed", ticksuffix="  ")
    return fig


def hinh_thang(bang):
    ten = [thang_vn(t) for t in bang.index]
    gmv, thuan = bang["gmv"] / 1e6, bang["thuan"] / 1e6
    doi = thuan.pct_change()
    i = int(doi.argmin())                       # tháng doanh thu thuần giảm mạnh nhất
    p_gmv, p_thuan = 100 * gmv.pct_change().iloc[i], 100 * doi.iloc[i]
    fig = go.Figure()
    for y, mau, nhan in ((gmv, XAM_DAM, "GMV"), (thuan, NHAN, "Doanh thu thuần")):
        fig.add_scatter(x=ten, y=y.round(1), mode="lines+markers", name=nhan,
                        line=dict(color=mau, width=3), marker=dict(size=8),
                        hovertemplate=nhan + " %{x}: %{y:.1f} triệu<extra></extra>")
        fig.add_annotation(x=ten[-1], y=y.iloc[-1], text=nhan, showarrow=False,
                           xanchor="left", xshift=12, font=dict(color=mau, size=15))
    fig.add_annotation(x=ten[i], y=thuan.iloc[i], ax=0, ay=62, arrowcolor=NHAN,
                       text=f"{ten[i]}: {so(p_thuan)}%", font=dict(color=NHAN, size=16))
    kieu(fig, 420)
    fig.update_layout(margin=dict(l=20, r=150, t=20, b=40))
    fig.update_yaxes(rangemode="tozero", ticksuffix=" tr")
    chieu = "tăng" if p_gmv > 0 else "giảm"
    return (f"{ten[i]}: GMV {chieu} {so(abs(p_gmv))}% nhưng doanh thu thuần giảm {so(abs(p_thuan))}%",
            "Khách đặt nhiều hơn, nhưng đơn hoàn, đơn huỷ và tiền giảm giá lấy đi phần tăng thêm.", fig)


def hinh_kenh(bang):
    b = bang.sort_values("hoan_pct", ascending=False)
    dau, nhi = b.index[0], b.index[1]
    lan = b["hoan_pct"].iloc[0] / b["hoan_pct"].iloc[1]
    return (f"{dau}: {so(b['hoan_pct'].iloc[0])}% đơn đã giao bị hoàn, gấp {so(lan)} lần {nhi}",
            "Tỷ lệ hoàn trên số đơn đã giao, không tính đơn huỷ.",
            cot_ngang(list(b.index), list(b["hoan_pct"]), dau, "%"))


def hinh_ma(bang):
    b = bang.sort_values("bien_pct")
    dau = b.index[0]
    return (f"Mã {dau}: mỗi 100 đồng doanh thu thuần chỉ còn {so(b['bien_pct'].iloc[0])} đồng lãi gộp",
            "Biên lợi nhuận gộp của đơn hoàn tất, theo mã giảm giá.",
            cot_ngang(list(b.index), list(b["bien_pct"]), dau, "%"))


def hinh_cohort(ty_le):
    z = ty_le.drop(columns=0)
    z = z[z.notna().any(axis=1)]
    chu = [["" if v != v else so(v) + "%" for v in dong] for dong in z.values]
    fig = go.Figure(go.Heatmap(
        z=z.values, x=[f"Sau {i} tháng" for i in z.columns], y=[thang_vn(c) for c in z.index],
        text=chu, texttemplate="%{text}", textfont_color="#1f2937", colorscale=[[0, "#ffffff"], [1, "#94a3b8"]],
        zmin=0, zmax=40, showscale=False, xgap=3, ygap=3, hoverongaps=False,
        hovertemplate="Khách mới %{y}, %{x}: %{text}<extra></extra>"))
    kieu(fig)
    fig.update_yaxes(autorange="reversed", ticksuffix="  ")
    fig.update_xaxes(side="top")
    return (f"Tháng tốt nhất cũng chỉ có {so(z.max().max())}% khách quay lại mua",
            "Mỗi hàng là một nhóm khách theo tháng mua đầu tiên. Ô trống là tháng chưa diễn ra.", fig)


def hinh_phan_khuc(bang):
    ten = "Có nguy cơ rời bỏ"
    d = bang.loc[ten]
    return (f"{int(d['so_khach'])} khách có nguy cơ rời bỏ từng mang về {so(d['ty_trong_pct'])}% doanh thu thuần",
            "Tỷ trọng doanh thu thuần theo phân khúc RFM, chốt ngày 01/07/2026.",
            cot_ngang(list(bang.index), list(bang["ty_trong_pct"]), ten, "%"))


def cau_chuyen(kq):
    """Năm hình theo mạch: chuyện gì xảy ra, ở đâu, vì khoản nào, hệ quả, cần giữ ai."""
    return [hinh_thang(kq["thang"]), hinh_kenh(kq["kenh"]), hinh_ma(kq["ma_giam_gia"]),
            hinh_cohort(kq["cohort_ty_le"]), hinh_phan_khuc(kq["phan_khuc"])]


KHUNG = """<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sao Việt: doanh số tăng, tiền không tăng</title>
<style>body{{font-family:Arial,sans-serif;color:#1f2937;max-width:920px;margin:32px auto;padding:0 20px;line-height:1.5}}
h1{{font-size:30px}}section{{margin:44px 0}}h2{{font-size:22px;margin:0 0 4px}}p{{color:#64748b;margin:0 0 8px}}</style></head>
<body><h1>Vì sao doanh số tăng mà tiền không tăng?</h1>
<p>Cửa hàng Sao Việt, 01/2026 đến 06/2026. Dữ liệu mô phỏng.</p>
{than}
<p>Số liệu cho thấy các hiện tượng đi cùng nhau, chưa chứng minh mã giảm giá là nguyên nhân gây hoàn đơn.</p>
</body></html>"""


def viet_bao_cao(kq, tep=TEP, cdn=False):
    than = []
    for i, (tieu_de, phu, fig) in enumerate(cau_chuyen(kq)):
        thu_vien = ("cdn" if cdn else True) if i == 0 else False      # chỉ nạp plotly.js một lần
        hinh = fig.to_html(full_html=False, include_plotlyjs=thu_vien,
                           config={"displayModeBar": False, "responsive": True})
        than.append(f"<section><h2>{escape(tieu_de)}</h2><p>{escape(phu)}</p>{hinh}</section>")
    tep.write_text(KHUNG.format(than="\n".join(than)), encoding="utf-8")
    return tep


def main():
    kq = tat_ca()
    for tieu_de, _, _ in cau_chuyen(kq):
        print("-", tieu_de)
    tep = viet_bao_cao(kq, cdn="--cdn" in sys.argv)
    print(f"Đã ghi {tep.name} ({tep.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
