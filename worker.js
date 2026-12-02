import * as demoRequest from "./functions/api/contact/demo-request.js";
import * as authRegister from "./functions/api/auth/register.js";
import * as authVerifyOtp from "./functions/api/auth/verify-otp.js";
import * as authResendOtp from "./functions/api/auth/resend-otp.js";

const API_ROUTES = {
  "/api/contact/demo-request": demoRequest,
  "/api/auth/register": authRegister,
  "/api/auth/verify-otp": authVerifyOtp,
  "/api/auth/resend-otp": authResendOtp,
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const handler = API_ROUTES[url.pathname];
    if (handler) {
      const context = {
        request,
        env,
        waitUntil: (promise) => ctx.waitUntil(promise),
      };
      if (request.method === "OPTIONS" && handler.onRequestOptions) {
        return handler.onRequestOptions(context);
      }
      if (request.method === "POST" && handler.onRequestPost) {
        return handler.onRequestPost(context);
      }
      return new Response("Method Not Allowed", { status: 405 });
    }
    if (
      url.pathname === "/customer" ||
      url.pathname.startsWith("/customer/") ||
      /^\/[^/]+\/customer(\/|$)/.test(url.pathname) ||
      url.pathname.startsWith("/invoice/")
    ) {
      return Response.redirect(
        `https://customer.dineinone.com${url.pathname}${url.search}`,
        302
      );
    }
    return env.ASSETS.fetch(request);
  },
};
