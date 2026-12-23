"""Bước 5B: Web App FastAPI Chat với Tài liệu Nội bộ & Bảng Eval."""
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field

from bao_mat_rag import che_pii_log, kiem_tra_prompt_injection
from bo_danh_gia_rag import chay_eval_bo_test
from bo_truy_xuat import HybridRetriever
from buoc1_nap_tai_lieu import nap_kho_tai_lieu
from rag_pipeline import chay_rag_mot_cau

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR.parent / "du-lieu"
KHO_CHUNKS = nap_kho_tai_lieu(DATA_DIR, BASE_DIR / "kho_chunks.json")
RETRIEVER = HybridRetriever(KHO_CHUNKS, cache_path=BASE_DIR / "chi_muc_vector.json")

app = FastAPI(title="Trợ lý RAG Nội bộ Sao Việt")


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=1000)
    mode: str = "hybrid"


def dong_goi_phan_hoi_chat(trace):
    citations = []
    for c in trace.get("retrieved", []):
        if c["chunk_id"] in trace.get("citations", []):
            nd = c["noi_dung"]
            trich = nd[:117] + "..." if len(nd) > 120 else nd
            citations.append({
                "chunk_id": c["chunk_id"],
                "ten_file": c["ten_file"],
                "nguon": c["nguon"],
                "trich_doan": trich,
            })
    return {
        "question_safe": che_pii_log(trace["cau_hoi"]),
        "answer": trace["answer"],
        "da_tu_choi": trace["da_tu_choi"],
        "citations": citations,
        "latency_ms": trace["latency_ms"],
    }


HTML_UI = """<!doctype html>
<html lang="vi">
<head><meta charset="utf-8"><title>Trợ lý RAG Nội bộ Sao Việt</title>
<style>
  body { font-family: -apple-system, sans-serif; max-width: 820px; margin: 32px auto; padding: 0 16px; background: #f8fafc; color: #0f172a; }
  .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
  input { width: 76%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
  button { padding: 10px 16px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }
  .cite { background: #eff6ff; border-left: 3px solid #2563eb; padding: 8px 12px; margin-top: 8px; border-radius: 4px; font-size: 13px; }
</style></head>
<body>
  <div class="card">
    <h2>Trợ lý Tài liệu Nội bộ Sao Việt (Hybrid RAG &amp; Guardrail)</h2>
    <input id="q" placeholder="Ví dụ: Biểu mẫu hoàn ứng là gì? Hoặc: Công ty có gói vay 0% không?" />
    <button onclick="ask()">Hỏi ngay</button>
    <button style="background:#0d9488" onclick="runEval()">Chạy Eval 10 câu</button>
  </div>
  <div id="res" class="card" style="display:none"></div>
  <script>
    async function ask() {
      const q = document.getElementById('q').value;
      const r = await fetch('/api/chat', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({question: q})});
      const d = await r.json();
      const el = document.getElementById('res'); el.style.display = 'block';
      if (!r.ok) { el.innerHTML = '<b>Từ chối:</b> ' + (d.detail || 'Lỗi'); return; }
      el.innerHTML = '<p><b>Trả lời:</b> ' + d.answer + '</p>' +
        d.citations.map(c => `<div class="cite"><b>[${c.chunk_id}] ${c.ten_file}</b> (${c.nguon}): ${c.trich_doan}</div>`).join('') +
        `<p style="color:#64748b;font-size:12px">Thời gian: ${d.latency_ms} ms</p>`;
    }
    async function runEval() {
      const r = await fetch('/api/eval'); const d = await r.json();
      const el = document.getElementById('res'); el.style.display = 'block';
      el.innerHTML = '<h3>Kết quả Eval (Hybrid RRF)</h3>' +
        `<p>Recall@3: <b>${d.recall_at_k}</b> | MRR: <b>${d.mrr}</b> | Refusal Accuracy: <b>${d.refusal_accuracy}</b> | p95: <b>${d.p95_ms} ms</b></p>`;
    }
  </script>
</body></html>"""


@app.get("/", response_class=HTMLResponse)
def trang_chu():
    return HTML_UI


@app.post("/api/chat")
def api_chat(req: ChatRequest):
    an_toan, ly_do = kiem_tra_prompt_injection(req.question)
    if not an_toan:
        raise HTTPException(status_code=400, detail=ly_do)
    trace = chay_rag_mot_cau(RETRIEVER, req.question, mode=req.mode, top_k=3)
    return dong_goi_phan_hoi_chat(trace)


@app.get("/api/eval")
def api_eval(mode: str = "hybrid"):
    return chay_eval_bo_test(RETRIEVER, DATA_DIR / "eval_dataset.json", mode=mode, top_k=3)
