export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        service: "Bereans Shield Core",
        status: "online",
        version: "1.0.0"
      });
    }

    if (url.pathname === "/api/database") {
      try {
        await env.DB.prepare("SELECT 1").first();

        return Response.json({
          service: "Bereans Shield Core",
          database: "connected",
          status: "success"
        });
      } catch {
        return Response.json({
          database: "unavailable",
          status: "error"
        }, { status: 503 });
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "Endpoint not found" },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
