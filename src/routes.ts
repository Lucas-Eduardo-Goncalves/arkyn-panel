import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  index("./main/routes/_index.ts"),

  route("api/health-check", "./main/routes/api.healthCheck.ts"),
  route("api/logout-user", "./main/routes/api.logoutUser.ts"),
  
  layout("./main/routes/layout.signLayout.tsx", [ 
    route("sign-in", "./main/routes/route.signIn.tsx"),
    route("forgot-password", "./main/routes/route.forgotPassword.tsx"),
    route("forgot-password/:forgotPasswordToken", "./main/routes/route.changeForgotPassword.tsx"),
  ]),

  layout("./main/routes/layout.mainLayout.tsx", [
    route("traffic-sources", "./main/routes/route.trafficSources.tsx"),

    route("traffic-sources/:trafficSourceId", "./main/routes/layout.trafficSourceLayout.tsx", [
      layout("./main/routes/layout.dashboardLayout.tsx", [
        index("./main/routes/route.home.tsx"),
        route("metrics/performance", "./main/routes/route.metricsPerformance.tsx"),
        route("metrics/responses", "./main/routes/route.metricsResponses.tsx"),
        route("metrics/endpoints", "./main/routes/route.metricsEndpoints.tsx"),
        route("metrics/audience", "./main/routes/route.metricsAudience.tsx"),
      ]),
      route("domains", "./main/routes/route.domains.tsx"),
      route("domains/:domainId/pathnames", "./main/routes/route.pathnames.tsx"),
      route("http-traffics", "./main/routes/route.httpTraffics.tsx"),
      route("webhooks", "./main/routes/route.webhooks.tsx"),
      route("collaborators", "./main/routes/route.collaborators.tsx"),
    ]),
  ]),
] satisfies RouteConfig;