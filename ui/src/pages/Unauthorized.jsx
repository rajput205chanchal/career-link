import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const Unauthorized = () => {
  return (
    <div className="flex flex-col items-center justify-center min-vh-100 bg-background p-6 text-center animate-fade-in">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-danger/10 blur-3xl rounded-full scale-150 animate-pulse"></div>
        <Icon
          icon="solar:shield-warning-broken"
          className="text-8xl text-danger relative z-10"
        />
      </div>

      <h1 className="text-6xl font-black text-text-main mb-4 tracking-tighter">
        403
      </h1>
      <h2 className="text-2xl font-bold text-text-secondary mb-6">
        Access Denied
      </h2>

      <p className="max-w-md text-text-muted mb-10 leading-relaxed">
        It seems you don't have the necessary clearance to access this sector.
        Please contact your administrator if you believe this is an error.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 bg-surface text-text-main border border-border px-8 py-3 rounded-2xl font-semibold hover:bg-surface-hover transition-all"
        >
          <Icon icon="solar:arrow-left-bold" className="text-xl" />
          Go Back
        </Link>
        <Link
          to="/signin"
          className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-semibold hover:bg-primary-hover hover:scale-105 transition-all shadow-lg hover:shadow-primary/25"
        >
          <Icon icon="solar:login-3-bold" className="text-xl" />
          Login Again
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
