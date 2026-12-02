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

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "Endpoint not found" },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
