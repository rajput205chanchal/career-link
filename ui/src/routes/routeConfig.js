const routeConfig = [
  // Public routes
  { path: "/signin", component: "LoginPage", private: false },
  { path: "/forgot-password", component: "ForgotPassword", private: false },
  {
    path: "/reset-password/:token",
    component: "ResetPassword",
    private: false,
  },
  { path: "/unauthorized", component: "Unauthorized", private: false },

  // Private routes
  {
    path: "/design-system/colours",
    component: "ColorPalette",
    private: true,
    roles: ["admin"],
  },
  { path: "/users", component: "UserPage", private: true, roles: ["admin"] },
  {
    path: "/users/roles",
    component: "RolePage",
    private: true,
    roles: ["admin"],
  },
  {
    path: "/users/permission",
    component: "PermissionPage",
    private: true,
    roles: ["admin"],
  },

  // Catch-all (private so unauthenticated users go to login)
  { path: "*", component: "PageNotFound", private: true },
];

export default routeConfig;
