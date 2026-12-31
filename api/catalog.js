const { timingSafeEqual, randomUUID } = require("node:crypto");
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "private, no-store");
  const {
    SUPABASE_URL: url,
    SUPABASE_SECRET_KEY: key,
    DETOUR_ADMIN_TOKEN: token,
  } = process.env;
  const fail = (n, error) => res.status(n).json({ error });
  if (!url || !key || !token || token.length < 32)
    return fail(503, "Configure the three store environment variables first.");
  const supplied = Buffer.from(req.headers.authorization || ""),
    expected = Buffer.from("Bearer " + token);
  const owner =
    supplied.length === expected.length && timingSafeEqual(supplied, expected);
  if (!owner && (supplied.length || req.method !== "GET"))
    return fail(401, "Sign in with your admin key.");
  const headers = { apikey: key };
  if (key.startsWith("eyJ")) headers.Authorization = "Bearer " + key;
  const table = url + "/rest/v1/detour_products";
  try {
    if (req.method === "GET") {
      const rows = [];
      for (let offset = 0; ;) {
        const response = await fetch(
          table +
            "?select=*&order=updated.desc,id.asc&limit=250&offset=" +
            offset,
          { headers: { ...headers, Prefer: "count=exact" } },
        );
        if (!response.ok) throw Error();
        const batch = await response.json();
        for (const { id, status, item } of batch)
          rows.push(
            owner || status === "Published"
              ? { id, status, item }
              : { id, status: "Hidden" },
          );
        if (!batch.length) break;
        offset += batch.length;
        const total = response.headers.get("content-range")?.split("/")[1];
        if (total && Number(total) === offset) break;
        if (offset > 10000) throw Error();
      }
      return res.json(rows);
    }
    if (req.method !== "POST") return fail(405, "Unsupported method");
    const { photo, id, status, item } = req.body || {};
    if (photo) {
      const m =
        /^data:image\/(jpeg|png|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(
          photo,
        );
      if (!m || photo.length > 4100000)
        return fail(400, "Choose a smaller image.");
      const path = "detour-images/" + randomUUID() + "." + m[1];
      const r = await fetch(url + "/storage/v1/object/" + path, {
        method: "POST",
        headers: { ...headers, "Content-Type": "image/" + m[1] },
        body: Buffer.from(m[2], "base64"),
      });
      if (!r.ok) throw Error();
      return res.json({ src: url + "/storage/v1/object/public/" + path });
    }
    if (
      !/^[a-zA-Z0-9_-]{1,160}$/.test(id) ||
      !["Published", "Draft", "Hidden", "Trash"].includes(status) ||
      item?.id !== id ||
      !item.title?.trim() ||
      JSON.stringify(item).length > 60000
    )
      return fail(400, "Check product details.");
    if (
      status === "Published" &&
      (!(item.price > 0) ||
        !item.categories?.length ||
        !item.media?.src ||
        ![item.price, item.shipping, item.codAdvance, item.codCharge].every(
          (n) => Number.isFinite(n) && n >= 0,
        ))
    )
      return fail(400, "Check pricing, category and photo.");
    const response = await fetch(table, {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({ id, status, item, updated: new Date() }),
    });
    if (!response.ok) throw Error();
    return res.json({ ok: true });
  } catch {
    return fail(502, "Store unavailable. Check the database and image bucket.");
  }
};
