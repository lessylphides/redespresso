// redespresso.co.kr: index.html과 사진 3장을 워커 안에 담아 내보내요.
// (assets 업로드가 401로 막혀서 2026-12-20부터 이 방식으로 배포)
import html from "../public/index.html";
import a from "../public/img/cederberg-sunrise.jpg";
import b from "../public/img/rooibos-plant.jpg";
import c from "../public/img/rooibos-leaves.jpg";

const IMG = { "/img/cederberg-sunrise.jpg": a, "/img/rooibos-plant.jpg": b, "/img/rooibos-leaves.jpg": c };

export default {
  fetch(req) {
    const p = new URL(req.url).pathname;
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    if (p === "/" || p === "/index.html")
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", "x-content-type-options": "nosniff" } });
    if (IMG[p]) return new Response(IMG[p], { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=86400" } });
    return new Response("Not found", { status: 404 });
  }
};
