-- Mỗi dòng: một lần đổi trạng thái
-- của một vận đơn, đã bỏ dòng gửi lặp.
with danh_so as (
    select *,
        row_number() over (
            partition by
                ma_van_don, trang_thai
            order by
                ngay_tep desc, nap_luc desc
        ) as thu_tu
    from {{ source('tho', 'van_don') }}
)
select
    ma_van_don || '-' || trang_thai as khoa,
    ma_van_don,
    ma_buu_cuc,
    trang_thai,
    luc_xay_ra::timestamptz as luc_utc,
    (luc_xay_ra::timestamptz
        at time zone 'Asia/Ho_Chi_Minh'
    )::date as ngay_vn,
    tien_thu_ho,
    ngay_tep
from danh_so
where thu_tu = 1
