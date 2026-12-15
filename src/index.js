
const APP_NAME = "NexChatz";

const securityHeaders = {
  "Content-Type": "text/html; charset=UTF-8",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
};

function html(content, status = 200) {
  return new Response(content, {
    status,
    headers: securityHeaders
  });
}

function page(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0717">
  <meta name="description" content="NexChatz — Chat Beyond Borders.">
  <title>${title} | NexChatz</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      color: #f7f4ff;
      background:
        radial-gradient(ellipse at 15% 15%, #39205f 0, transparent 42%),
        radial-gradient(ellipse at 85% 85%, #102c4d 0, transparent 40%),
        #0b0717;
      font-family: Inter, system-ui, sans-serif;
    }
    a { color: inherit; text-decoration: none; }
    .nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 22px 7%;
      border-bottom: 1px solid #ffffff18;
    }
    .brand {
      font-size: 25px;
      font-weight: 850;
      letter-spacing: -1px;
    }
    .brand span { color: #a98bff; }
    .links { display: flex; gap: 22px; align-items: center; }
    .hero {
      max-width: 950px;
      margin: auto;
      padding: 115px 24px;
      text-align: center;
    }
    .tag {
      display: inline-block;
      padding: 9px 15px;
      border: 1px solid #a98bff66;
      border-radius: 30px;
      color: #c7b4ff;
      background: #a98bff12;
      font-size: 13px;
    }
    h1 {
      margin: 25px 0 16px;
      font-size: clamp(42px, 8vw, 76px);
      line-height: 1.05;
      letter-spacing: -3px;
    }
    h1 span {
      background: linear-gradient(90deg, #b99aff, #62dfff);
      color: transparent;
      background-clip: text;
    }
    .description {
      max-width: 650px;
      margin: auto;
      color: #bdb5ce;
      font-size: 18px;
      line-height: 1.8;
    }
    .actions {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 14px;
      margin-top: 34px;
    }
    .btn {
      display: inline-block;
      padding: 14px 24px;
      border-radius: 12px;
      font-weight: 750;
      background: linear-gradient(110deg, #9872ff, #438cff);
    }
    .secondary {
      border: 1px solid #ffffff35;
      background: #ffffff0b;
    }
    .features {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      max-width: 950px;
      margin: 0 auto 75px;
      padding: 0 22px;
    }
    .feature {
      padding: 24px;
      border: 1px solid #ffffff18;
      border-radius: 18px;
      background: #ffffff09;
    }
    .feature h3 { margin-top: 0; }
    .feature p { color: #bdb5ce; line-height: 1.6; }
    footer {
      padding: 28px 15px;
      border-top: 1px solid #ffffff18;
      text-align: center;
      color: #9990aa;
      font-size: 13px;
    }
    @media (max-width: 650px) {
      .nav { padding: 18px 5%; }
      .links { gap: 13px; font-size: 13px; }
      .hero { padding: 85px 20px; }
      .features { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header class="nav">
    <a class="brand" href="/">Nex<span>Chatz</span>™</a>
    <nav class="links">
      <a href="/about">About</a>
      <a href="/login">Login</a>
      <a class="btn" href="/signup">Join NexChatz</a>
    </nav>
  </header>

  ${content}

  <footer>
    © 2026 NexChatz. All rights reserved.
    NexChatz™ is a trademark of NEXUS ENTERPRISE.
    Chat Beyond Borders.
  </footer>
</body>
</html>`;
}

const home = `
<main class="hero">
  <div class="tag">🌍 YOUR WORLD. YOUR COMMUNITY.</div>
  <h1>Your people.<br><span>Your vibe. Your world.</span></h1>
  <p class="description">
    NexChatz is an international social media app for chat,
    tribes, and moments. Connect with people, share experiences,
    discover communities and make every moment count.
  </p>
  <div class="actions">
    <a class="btn" href="/signup">Get Started →</a>
    <a class="btn secondary" href="/login">Sign In</a>
  </div>
</main>

<section class="features">
  <article class="feature">
    <h3>💬 Chat</h3>
    <p>Connect and communicate with your people.</p>
  </article>
  <article class="feature">
    <h3>🌐 Tribes</h3>
    <p>Discover communities built around shared interests.</p>
  </article>
  <article class="feature">
    <h3>✨ Moments</h3>
    <p>Share experiences and discover what's happening.</p>
  </article>
</section>`;

const about = `
<main class="hero">
  <div class="tag">ABOUT NEXCHATZ</div>
  <h1>Chat <span>Beyond Borders.</span></h1>
  <p class="description">
    NexChatz is an international social media app for chat,
    tribes, and moments. Our goal is to create a space where
    people can connect, communicate and discover communities
    across borders.
  </p>
  <div class="actions">
    <a class="btn" href="/signup">Join NexChatz</a>
  </div>
</main>`;

const authPlaceholder = (type) => `
<main class="hero">
  <div class="tag">NEXCHATZ ACCOUNT</div>
  <h1>${type === "login" ? "Welcome back." : "Join the community."}</h1>
  <p class="description">
    The ${type === "login" ? "login" : "registration"} interface
    will be connected to Supabase authentication in the next
    development stage.
  </p>
  <div class="actions">
    <a class="btn secondary" href="/">Back to homepage</a>
  </div>
</main>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method !== "GET" && request.method !== "HEAD") {
      return Response.json(
        { success: false, error: "Method not allowed" },
        { status: 405 }
      );
    }

    if (path === "/api/health") {
      return Response.json({
        success: true,
        app: APP_NAME,
        service: "NexChatz Foundation",
        status: "online"
      });
    }

    if (path === "/") {
      return html(page("Chat Beyond Borders", home));
    }

    if (path === "/about") {
      return html(page("About", about));
    }

    if (path === "/login" || path === "/signup") {
      return html(page(
        path === "/login" ? "Login" : "Sign Up",
        authPlaceholder(path.slice(1))
      ));
    }

    return Response.json(
      {
        success: false,
        error: "Endpoint not found",
        app: APP_NAME
      },
      { status: 404 }
    );
  }
};
