-- Bảng sạch ít dòng hơn bảng thô bao nhiêu?
select
    (select count(*)
     from tho.van_don) as tho,
    (select count(*)
     from main_sach.stg_cap_nhat) as sach;
