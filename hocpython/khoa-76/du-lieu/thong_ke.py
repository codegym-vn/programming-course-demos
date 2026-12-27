"""Các phép thống kê dùng trong khoá "Python cho nghiên cứu khoa học".

TỰ VIẾT  : công thức nằm ngay trong hàm, đọc được từng bước.
GỌI SẴN  : hàm chỉ gọi scipy hoặc statsmodels rồi gom kết quả lại.
Mỗi hàm ghi thuộc loại nào, và cần gì để ra cùng số với SPSS.
Mọi hàm nhận bảng pandas hoặc cột số. Ô trống được bỏ theo dòng.
"""
import numpy as np
import pandas as pd
from scipy import optimize, stats
import statsmodels.api as sm
from statsmodels.multivariate.factor_rotation import rotate_factors
from statsmodels.stats.diagnostic import het_breuschpagan
from statsmodels.stats.oneway import anova_oneway


# ---------- Thang đo ----------

def alpha(bang):
    """Cronbach alpha. TỰ VIẾT. Cùng số với Reliability của SPSS."""
    bang = bang.dropna()
    k = bang.shape[1]
    tong_phuong_sai = bang.var().sum()
    phuong_sai_tong = bang.sum(axis=1).var()
    return k / (k - 1) * (1 - tong_phuong_sai / phuong_sai_tong)


def bang_muc(bang):
    """Mỗi câu một dòng: tương quan biến-tổng và alpha nếu bỏ câu đó. TỰ VIẾT.

    Tổng ở đây KHÔNG tính chính câu đang xét
    (SPSS gọi là Corrected Item-Total Correlation).
    """
    bang = bang.dropna()
    dong = []
    for cau in bang.columns:
        con_lai = bang.drop(columns=cau)
        dong.append({
            "cau": cau,
            "trung_binh": bang[cau].mean(),
            "do_lech_chuan": bang[cau].std(),
            "tuong_quan_bien_tong": bang[cau].corr(con_lai.sum(axis=1)),
            "alpha_neu_bo": alpha(con_lai) if con_lai.shape[1] > 1 else np.nan,
        })
    return pd.DataFrame(dong).set_index("cau")


# ---------- Phân tích nhân tố khám phá (EFA) ----------

def kmo(bang):
    """KMO chung. TỰ VIẾT. Cùng số với SPSS."""
    r = np.corrcoef(bang.dropna().T)
    nghich_dao = np.linalg.inv(r)
    duong_cheo = np.sqrt(np.diag(nghich_dao))
    rieng_phan = -nghich_dao / np.outer(duong_cheo, duong_cheo)
    ngoai = ~np.eye(len(r), dtype=bool)          # bỏ đường chéo
    a = (r[ngoai] ** 2).sum()
    b = (rieng_phan[ngoai] ** 2).sum()
    return a / (a + b)


def bartlett(bang):
    """Kiểm định Bartlett về ma trận tương quan. TỰ VIẾT. Cùng số với SPSS.

    Khác stats.bartlett của scipy: hàm đó so phương sai giữa các nhóm.
    """
    bang = bang.dropna()
    n, p = bang.shape
    log_dinh_thuc = np.linalg.slogdet(np.corrcoef(bang.T))[1]
    chi2 = -(n - 1 - (2 * p + 5) / 6) * log_dinh_thuc
    df = p * (p - 1) // 2
    return {"chi2": chi2, "df": df, "p": stats.chi2.sf(chi2, df)}


def tri_rieng(bang):
    """Trị riêng của ma trận tương quan, từ lớn tới nhỏ. GỌI SẴN numpy."""
    return np.linalg.eigvalsh(np.corrcoef(bang.dropna().T))[::-1]


def so_ngau_nhien(bang, lan=200, seed=2027):
    """Phân tích song song: trị riêng thật cạnh trị riêng của số ngẫu nhiên. TỰ VIẾT.

    Giữ nhân tố chừng nào trị riêng thật còn lớn hơn cột "nguong"
    (bách phân vị 95 của số ngẫu nhiên). SPSS không có sẵn phép này.
    """
    bang = bang.dropna()
    rng = np.random.default_rng(seed)
    gia = [tri_rieng(pd.DataFrame(rng.normal(size=bang.shape))) for _ in range(lan)]
    kq = pd.DataFrame({"that": tri_rieng(bang), "nguong": np.percentile(gia, 95, axis=0)})
    kq.index = kq.index + 1
    kq["giu"] = (kq.that > kq.nguong).cumprod().astype(bool)
    return kq


def trich_nhan_to(bang, so_nhan_to, toi_da=250):
    """Trích trục chính (principal axis factoring), lặp như SPSS. TỰ VIẾT."""
    bang = bang.dropna()
    r = np.corrcoef(bang.T)
    chung = 1 - 1 / np.diag(np.linalg.inv(r))    # phần chung lúc đầu
    for _ in range(toi_da):
        rut_gon = r.copy()
        np.fill_diagonal(rut_gon, chung)
        gia_tri, huong = np.linalg.eigh(rut_gon)
        gia_tri, huong = gia_tri[::-1][:so_nhan_to], huong[:, ::-1][:, :so_nhan_to]
        tai = huong * np.sqrt(np.maximum(gia_tri, 0))
        moi = (tai ** 2).sum(axis=1)
        xong = abs(moi - chung).max() < 0.001    # ngưỡng dừng mặc định của SPSS
        chung = moi
        if xong:
            return tai
    raise ValueError("Chưa hội tụ. Thử số nhân tố khác, hoặc xem lại các câu.")


def efa(bang, so_nhan_to, xoay="varimax"):
    """EFA: trích trục chính rồi xoay. Trích TỰ VIẾT, xoay GỌI SẴN statsmodels.

    xoay: "varimax" (nhân tố không tương quan), "oblimin" (có tương quan) hoặc None.
    Trả về (hệ số tải, tương quan giữa các nhân tố).
    Cùng số với SPSS khi chọn Principal axis factoring và Kaiser normalization.
    Thứ tự và dấu của nhân tố có thể khác SPSS; điều đó không đổi ý nghĩa.
    """
    tai = trich_nhan_to(bang, so_nhan_to)
    tuong_quan = np.eye(so_nhan_to)
    if xoay and so_nhan_to > 1:
        cach = {"varimax": "varimax", "oblimin": "quartimin"}[xoay]
        do_dai = np.sqrt((tai ** 2).sum(axis=1))[:, None]        # chuẩn hoá Kaiser
        tai, t = rotate_factors(tai / do_dai, cach)
        tai = tai * do_dai
        if xoay == "oblimin":
            tuong_quan = t.T @ t
    dau = np.where(tai.sum(axis=0) < 0, -1, 1)                   # cho tổng cột dương
    tai, tuong_quan = tai * dau, tuong_quan * np.outer(dau, dau)
    thu_tu = np.argsort(-(tai ** 2).sum(axis=0))                 # nhân tố lớn đứng trước
    ten = [f"NT{i + 1}" for i in range(so_nhan_to)]
    return (pd.DataFrame(tai[:, thu_tu], index=bang.columns, columns=ten),
            pd.DataFrame(tuong_quan[np.ix_(thu_tu, thu_tu)], index=ten, columns=ten))


# ---------- So nhóm ----------

def cohen_d(a, b, tin_cay=0.95):
    """Cohen d (độ lệch chuẩn gộp) và khoảng tin cậy. d TỰ VIẾT.

    Khoảng tin cậy dò bằng phân phối t không trung tâm của scipy,
    với giả định hai phương sai bằng nhau.
    """
    a, b = pd.Series(a).dropna(), pd.Series(b).dropna()
    n1, n2 = len(a), len(b)
    gop = np.sqrt(((n1 - 1) * a.var() + (n2 - 1) * b.var()) / (n1 + n2 - 2))
    d = (a.mean() - b.mean()) / gop
    he_so = np.sqrt(1 / n1 + 1 / n2)
    t, df = abs(d) / he_so, n1 + n2 - 2          # tính với d dương rồi trả lại dấu

    def dau_mut(xac_suat):
        lech = lambda tam: stats.nct.cdf(t, df, tam) - xac_suat
        rong = 6 * np.sqrt(1 + t ** 2 / (2 * df))
        return optimize.brentq(lech, t - rong, t + rong) * he_so

    ngoai = (1 - tin_cay) / 2
    thap, cao = dau_mut(1 - ngoai), dau_mut(ngoai)
    return {"d": d, "thap": thap, "cao": cao} if d >= 0 else {"d": d, "thap": -cao, "cao": -thap}


def welch(a, b):
    """So trung bình hai nhóm độc lập bằng Welch. GỌI SẴN scipy.

    SPSS: đọc dòng "Equal variances not assumed".
    """
    a, b = pd.Series(a).dropna(), pd.Series(b).dropna()
    kq = stats.ttest_ind(a, b, equal_var=False)
    kc = kq.confidence_interval()
    return {"n1": len(a), "n2": len(b), "chenh": a.mean() - b.mean(),
            "thap": kc.low, "cao": kc.high,
            "t": kq.statistic, "df": kq.df, "p": kq.pvalue}


def levene(*nhom):
    """Levene với tâm là trung bình, như SPSS. GỌI SẴN scipy.

    scipy mặc định lấy tâm là trung vị nên ra số khác.
    """
    kq = stats.levene(*[pd.Series(x).dropna() for x in nhom], center="mean")
    return {"F": kq.statistic, "p": kq.pvalue}


def mann_whitney(a, b):
    """Mann-Whitney, không hiệu chỉnh liên tục, như cột Asymp. Sig. của SPSS. GỌI SẴN scipy.

    r_hang từ -1 tới 1; dương nghĩa là nhóm a thường cao hơn nhóm b.
    """
    a, b = pd.Series(a).dropna(), pd.Series(b).dropna()
    kq = stats.mannwhitneyu(a, b, method="asymptotic", use_continuity=False)
    u = kq.statistic
    return {"U": min(u, len(a) * len(b) - u), "p": kq.pvalue,
            "r_hang": 2 * u / (len(a) * len(b)) - 1}


def anova(*nhom):
    """ANOVA một yếu tố kèm eta bình phương. F GỌI SẴN scipy, eta² TỰ VIẾT."""
    nhom = [pd.Series(x).dropna() for x in nhom]
    tat_ca = pd.concat(nhom)
    giua = sum(len(x) * (x.mean() - tat_ca.mean()) ** 2 for x in nhom)
    toan_bo = ((tat_ca - tat_ca.mean()) ** 2).sum()
    kq = stats.f_oneway(*nhom)
    return {"F": kq.statistic, "df1": len(nhom) - 1, "df2": len(tat_ca) - len(nhom),
            "p": kq.pvalue, "eta2": giua / toan_bo}


def welch_anova(*nhom):
    """ANOVA kiểu Welch, không cần phương sai bằng nhau. GỌI SẴN statsmodels.

    SPSS: Options > Welch trong One-Way ANOVA.
    """
    kq = anova_oneway([pd.Series(x).dropna() for x in nhom], use_var="unequal")
    return {"F": kq.statistic, "df1": kq.df_num, "df2": kq.df_denom, "p": kq.pvalue}


def tukey(bang, cot, nhom, welch=False):
    """So từng cặp nhóm bằng Tukey HSD, đi với anova(). GỌI SẴN scipy.

    welch=True: Games-Howell, đi với welch_anova(), không cần phương sai bằng nhau.
    """
    bang = bang[[cot, nhom]].dropna()
    ten = sorted(bang[nhom].unique())
    kq = stats.tukey_hsd(*[bang.loc[bang[nhom] == x, cot] for x in ten], equal_var=not welch)
    kc = kq.confidence_interval()
    return pd.DataFrame([
        {"nhom_1": ten[i], "nhom_2": ten[j], "chenh": kq.statistic[i, j],
         "thap": kc.low[i, j], "cao": kc.high[i, j], "p": kq.pvalue[i, j]}
        for i in range(len(ten)) for j in range(i + 1, len(ten))])


# ---------- Hồi quy ----------

def bang_hoi_quy(mo_hinh, vung=False):
    """Bảng hệ số của mô hình statsmodels đã .fit(). GỌI SẴN.

    vung=True: sai số chuẩn HC3, dùng khi độ tản của phần dư không đều.
    """
    if vung:
        mo_hinh = mo_hinh.get_robustcov_results("HC3")
    ten = mo_hinh.model.exog_names
    kc = np.asarray(mo_hinh.conf_int())
    return pd.DataFrame({"B": np.asarray(mo_hinh.params), "SE": np.asarray(mo_hinh.bse),
                         "thap": kc[:, 0], "cao": kc[:, 1],
                         "t": np.asarray(mo_hinh.tvalues), "p": np.asarray(mo_hinh.pvalues)}, index=ten)


def vif(bang):
    """Hệ số phóng đại phương sai của từng biến độc lập. TỰ VIẾT. Cùng số với SPSS."""
    r = np.corrcoef(bang.dropna().astype(float).T)
    return pd.Series(np.diag(np.linalg.inv(r)), index=bang.columns)


def kiem_phan_du(mo_hinh):
    """Bốn con số để soi phần dư. GỌI SẴN statsmodels, scipy.

    Breusch-Pagan ở đây là bản Koenker (studentized), giống bptest của R.
    Con số không thay được hình: hãy vẽ phần dư trước.
    """
    phan_du = np.asarray(mo_hinh.resid)
    bp = het_breuschpagan(phan_du, mo_hinh.model.exog)
    return {"breusch_pagan": bp[0], "bp_p": bp[1],
            "durbin_watson": sm.stats.durbin_watson(phan_du),
            "shapiro_p": stats.shapiro(phan_du).pvalue,
            "cook_lon_nhat": mo_hinh.get_influence().cooks_distance[0].max()}


# ---------- Viết số ----------

def viet_p(p, kieu="viet"):
    """Viết p. kieu="viet": p = 0,032. kieu="apa": p = .032. TỰ VIẾT."""
    if p < 0.001:
        chu = "< 0,001"
    else:
        chu = f"= {p:.3f}".replace(".", ",")
    if kieu == "apa":
        chu = chu.replace("0,", ".")
    return "p " + chu


def viet_so(x, le=2, kieu="viet"):
    """Viết số với le chữ số thập phân; dấu phẩy hoặc dấu chấm theo kieu. TỰ VIẾT."""
    chu = f"{x:.{le}f}"
    if float(chu) == 0:
        chu = chu.replace("-", "")               # không viết -0,00
    return chu.replace(".", ",") if kieu == "viet" else chu


def bang_md(bang, le=2, kieu="viet"):
    """Đổi bảng pandas thành bảng Markdown để dán vào bài. Cột tên "p" được viết theo quy tắc của p."""
    bang = bang.reset_index() if bang.index.name or not isinstance(bang.index, pd.RangeIndex) else bang

    def o(cot, x):
        if x is None or (isinstance(x, float) and np.isnan(x)):
            return ""
        if cot == "p":
            return viet_p(x, kieu)[2:].replace("= ", "")
        return viet_so(x, le, kieu) if isinstance(x, (float, np.floating)) else str(x)

    dong = [[o(c, x) for c, x in zip(bang.columns, h)] for h in bang.itertuples(index=False)]
    tieu_de = [str(c) for c in bang.columns]
    return "\n".join("| " + " | ".join(h) + " |" for h in [tieu_de, ["---"] * len(tieu_de)] + dong)
