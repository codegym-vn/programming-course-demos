# Dự án Mẫu Khoá 56: Chat với Tài liệu Nội bộ (Production RAG & Đánh giá)

Hệ thống hỏi đáp tài liệu nội bộ cho bộ tài liệu Công ty Sao Việt (`2 PDF + 2 Markdown + eval_dataset.json 10 câu`), tích hợp Sentence-aware Chunking, Hybrid Search (BM25 + TF-IDF Vector RRF), Guardrail trích dẫn chống ảo giác, bộ chấm điểm RAG Evaluation (`Recall@3`, `MRR`, `Refusal Accuracy`) và Web UI FastAPI.

## Chạy trong 3 bước

1. Tạo môi trường ảo và cài thư viện:
   ```bash
   python -m venv .venv
   source .venv/bin/activate   # Windows: .venv\Scripts\Activate.ps1
   pip install pdfplumber rank-bm25 numpy scikit-learn fastapi uvicorn pydantic jinja2 httpx
   ```
2. Chạy kiểm thử toàn tuyến & xem bảng so sánh Vector-only vs Hybrid RRF:
   ```bash
   python kiem_chung.py
   ```
3. Mở Web App Chat & Eval tại `http://127.0.0.1:8000`:
   ```bash
   uvicorn app:app --reload
   ```
