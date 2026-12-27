# Cần cài trước: python -m pip install statsmodels

# # Khi nào cần công cụ lớn hơn
#
# Phần thêm của bài 5.2.2, khoá "Dự báo doanh thu và tồn kho với Python". Không làm vẫn hoàn thành khoá.
#
# Bạn đem **Holt-Winters** của thư viện statsmodels thi với cách đơn giản, trên hai mặt hàng của Tạp hoá Góc Phố. Cửa hàng là giả lập. Mỗi dãy là số bán 156 tuần, từ 01/01/2024 tới 27/12/2026, ngày hết hàng đã ước lại.
#
# Bấm vào từng ô rồi nhấn `Shift + Enter`, từ trên xuống. Colab báo notebook này không do Google viết: đọc lướt mã rồi mới bấm chạy.

import warnings

import statsmodels
from statsmodels.tsa.holtwinters import ExponentialSmoothing

warnings.filterwarnings("ignore")  # có lần khớp chưa thật tốt, vẫn cứ chấm điểm
print("statsmodels", statsmodels.__version__)

# ## Số bán theo tuần
#
# Muốn thử mặt hàng khác thì lấy dãy của nó trên máy bạn, trong thư mục `cua-hang`: `from ghep import lich_su, theo_tuan`, rồi `print(theo_tuan(lich_su("CAFE")))`. Dán dãy đó vào đây. Đừng dán số của cửa hàng thật.

# Mỗi dòng 13 tuần
NUOC = [
    171, 162, 180, 209, 253, 197, 108, 250, 210, 222, 252, 288, 275,
    324, 408, 296, 424, 364, 369, 366, 402, 346, 372, 389, 388, 358,
    412, 394, 352, 387, 435, 433, 268, 333, 324, 340, 324, 290, 262,
    325, 264, 259, 210, 248, 203, 191, 194, 189, 168, 168, 181, 173,
    196, 180, 299, 218, 94, 179, 194, 271, 269, 206, 249, 279, 292,
    304, 331, 394, 410, 337, 462, 335, 358, 382, 415, 399, 350, 458,
    379, 376, 421, 354, 406, 347, 390, 327, 294, 254, 270, 296, 294,
    287, 323, 280, 285, 252, 199, 193, 191, 222, 169, 196, 192, 178,
    166, 176, 213, 204, 235, 250, 276, 76, 192, 205, 291, 275, 243,
    298, 326, 344, 317, 379, 417, 350, 355, 396, 375, 470, 365, 394,
    344, 486, 358, 505, 360, 417, 273, 316, 343, 382, 333, 286, 356,
    242, 305, 241, 247, 238, 244, 227, 231, 211, 190, 215, 172, 187,
]

BANH = [
    12, 18, 33, 106, 179, 126, 9, 18, 22, 21, 23, 21, 22,
    17, 23, 15, 33, 18, 25, 16, 20, 12, 29, 24, 29, 23,
    21, 16, 15, 31, 16, 27, 13, 23, 21, 17, 19, 16, 20,
    25, 22, 14, 15, 16, 15, 18, 31, 16, 20, 28, 24, 25,
    22, 62, 113, 182, 68, 14, 16, 18, 30, 25, 19, 20, 26,
    22, 19, 26, 16, 20, 27, 21, 20, 29, 14, 23, 19, 25,
    24, 23, 13, 16, 20, 23, 12, 31, 34, 28, 18, 20, 14,
    16, 26, 20, 24, 21, 22, 15, 22, 30, 25, 24, 17, 24,
    13, 16, 21, 28, 65, 125, 137, 26, 24, 20, 15, 21, 29,
    18, 13, 22, 19, 19, 20, 18, 17, 11, 26, 26, 24, 16,
    25, 17, 23, 23, 24, 19, 23, 26, 20, 18, 22, 17, 22,
    24, 19, 18, 19, 15, 21, 26, 19, 12, 26, 17, 20, 24,
]

print(len(NUOC), len(BANH))

# ## Ba cách dự báo
#
# Cách nào cũng nhận dãy tuần đã qua và trả về tổng `h` tuần tới. Holt-Winters ở đây cộng một phần mùa vụ dài 52 tuần, nên cần ít nhất hai năm số liệu.

def tb8(t, h):
    return sum(t[-8:]) / 8 * h


def cung_ki(t, h):
    dau = len(t) - 52
    return sum(t[dau:dau + h])


def holt_winters(t, h):
    may = ExponentialSmoothing(
        [float(x) for x in t], seasonal="add",
        seasonal_periods=52,
        initialization_method="estimated")
    return float(may.fit().forecast(h).sum())

# ## Chấm điểm: đánh giá lùi năm 2026
#
# Đứng ở từng tuần của năm 2026, chỉ đưa cho cách dự báo những tuần trước đó. WAPE = tổng sai số tuyệt đối chia tổng số thật. Nước suối dự báo 2 tuần, bánh quy 3 tuần, đúng bằng khoảng chờ hàng của chúng. Ô này chạy từ vài giây tới nửa phút.

def wape(cach, t, h):
    sai = tong = 0
    for g in range(104, len(t) - h + 1):
        thuc = sum(t[g:g + h])
        sai += abs(thuc - cach(t[:g], h))
        tong += thuc
    return 100 * sai / tong


print("Nước suối, cùng kì:       ", round(wape(cung_ki, NUOC, 2), 1))
print("Nước suối, Holt-Winters:  ", round(wape(holt_winters, NUOC, 2), 1))
print("Bánh quy, trung bình 8:   ", round(wape(tb8, BANH, 3), 1))
print("Bánh quy, Holt-Winters:   ", round(wape(holt_winters, BANH, 3), 1))

# ## Đọc kết quả
#
# - Nước suối lên xuống theo mùa nóng, năm nào cũng gần cùng tuần. Đó là thứ mùa vụ 52 tuần bắt được.
# - Bánh quy lên mạnh trước Tết, mà Tết dời ngày trên lịch dương. Mùa vụ 52 tuần đặt đỉnh vào tuần của năm cũ. Cách có hệ số Tết trong khoá ra 17,8%.
# - Số Holt-Winters đổi theo phiên bản thư viện. Khi soạn bài, bản 0.14.4 ra 9,3% và 48,4%, bản 0.15.0 ra 9,1% và 66,0%. Ở cả hai bản, nước suối thắng còn bánh quy thua.
# - Đây là dữ liệu giả lập. Ở cửa hàng của bạn, kết quả có thể khác.
#
# **Thử ngay.** Đổi `seasonal="add"` thành `seasonal=None` và bỏ dòng `seasonal_periods`. Nước suối còn tốt như trước không? Khi đó cách này chỉ còn san bằng mũ, với α do máy chọn.
