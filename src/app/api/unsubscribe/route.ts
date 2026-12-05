import { NextRequest, NextResponse } from "next/server";
import { getLocalMockDb, getSupabaseAdmin } from "@/lib/supabase/server";

function renderHtml(title: string, message: string, status: number) {
  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 24px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; max-width: 460px; width: 100%; text-align: center; box-shadow: 0 4px 20px rgba(15,23,42,.06); }
    h1 { font-size: 20px; margin: 0 0 12px; }
    p { font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 20px; }
    a { display: inline-block; background: #059669; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 10px; font-weight: 600; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${title}</h1>
    <p>${message}</p>
    <a href="/">Kembali ke Beranda</a>
  </div>
</body>
</html>`;
  return new NextResponse(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token")?.trim();
  if (!token || token.length < 16) {
    return renderHtml(
      "Tautan Tidak Valid",
      "Token berhenti berlangganan tidak valid atau sudah kedaluwarsa.",
      400
    );
  }

  const nowIso = new Date().toISOString();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data: sub, error } = await supabase
      .from("newsletter_subscribers")
      .update({ status: "unsubscribed", unsubscribed_at: nowIso })
      .eq("unsubscribe_token", token)
      .select("id")
      .maybeSingle();

    if (error || !sub) {
      return renderHtml(
        "Data Tidak Ditemukan",
        "Tautan berhenti berlangganan tidak ditemukan atau kamu sudah berhenti berlangganan sebelumnya.",
        404
      );
    }

    await supabase
      .from("consent_logs")
      .update({ revoked_at: nowIso })
      .eq("subscriber_id", sub.id)
      .is("revoked_at", null);
  } else {
    const mockDb = getLocalMockDb();
    const found = mockDb.newsletter_subscribers.find(
      (row) => row.unsubscribe_token === token
    );
    if (!found) {
      return renderHtml(
        "Data Tidak Ditemukan",
        "Tautan berhenti berlangganan tidak ditemukan pada mode lokal.",
        404
      );
    }
    found.status = "unsubscribed";
    found.unsubscribed_at = nowIso;
    mockDb.consent_logs
      .filter((log) => log.subscriber_id === found.id)
      .forEach((log) => {
        log.revoked_at = nowIso;
      });
  }

  return renderHtml(
    "Berhasil Berhenti Berlangganan",
    "Persetujuan pengiriman pengingat/newsletter kamu telah dicabut sesuai UU Pelindungan Data Pribadi (UU PDP). Kamu tidak akan menerima pesan lanjutan dari kami.",
    200
  );
}
