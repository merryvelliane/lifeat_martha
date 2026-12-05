export interface TurnstileVerifyResult {
  success: boolean;
  bypassed?: boolean;
  reason?: string;
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<TurnstileVerifyResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // Mode pengembangan lokal jika secret belum diisi
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return {
        success: false,
        reason: "TURNSTILE_SECRET_KEY belum dikonfigurasi di produksi.",
      };
    }
    return { success: true, bypassed: true };
  }

  if (!token || token.trim().length < 10) {
    return { success: false, reason: "Token verifikasi anti-bot kosong." };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    if (remoteIp) formData.append("remoteip", remoteIp);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      }
    );

    if (!response.ok) {
      return { success: false, reason: "Gagal menghubungi server verifikasi." };
    }

    const data = (await response.json()) as { success?: boolean };
    return {
      success: Boolean(data.success),
      reason: data.success ? undefined : "Verifikasi anti-bot gagal.",
    };
  } catch {
    return { success: false, reason: "Kesalahan jaringan saat verifikasi anti-bot." };
  }
}
