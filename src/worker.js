import { neon } from "@neondatabase/serverless";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/orders" && request.method === "POST") {
      return handleOrderPost(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};

async function handleOrderPost(request, env) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerPhone,
      orderType,
      customerAddress,
      paymentMethod,
      fpxBank,
      items,
      subtotal,
      packagingFee,
      totalAmount
    } = body;

    if (!customerName || !customerPhone || !Array.isArray(items) || items.length === 0) {
      return Response.json(
        { error: "Maklumat pesanan tidak lengkap." },
        { status: 400 }
      );
    }

    if (!["tng", "fpx"].includes(paymentMethod)) {
      return Response.json(
        { error: "Kaedah pembayaran tidak sah." },
        { status: 400 }
      );
    }

    const orderCode = `WK-${Math.floor(100000 + Math.random() * 900000)}`;

    if (!env.DATABASE_URL) {
      return Response.json({
        ok: true,
        persisted: false,
        orderCode,
        message: "DATABASE_URL belum ditetapkan di Cloudflare; pesanan disahkan dalam mod demo."
      });
    }

    const sql = neon(env.DATABASE_URL);
    await sql`
      INSERT INTO orders (
        order_code, customer_name, customer_phone, order_type, customer_address,
        payment_method, fpx_bank, items, subtotal, packaging_fee, total_amount, status
      )
      VALUES (
        ${orderCode},
        ${customerName},
        ${customerPhone},
        ${orderType || "pickup"},
        ${customerAddress || null},
        ${paymentMethod},
        ${fpxBank || null},
        ${JSON.stringify(items)}::jsonb,
        ${Number(subtotal || 0)},
        ${Number(packagingFee || 1.0)},
        ${Number(totalAmount || 0)},
        'paid'
      )
    `;

    return Response.json({
      ok: true,
      persisted: true,
      orderCode
    }, { status: 201 });
  } catch (err) {
    return Response.json(
      { error: "Ralat pelayan semasa menyimpan pesanan.", detail: err.message },
      { status: 500 }
    );
  }
}
