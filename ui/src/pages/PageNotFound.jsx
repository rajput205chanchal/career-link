import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const PageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-vh-100 bg-background p-6 text-center animate-fade-in">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-150 animate-pulse"></div>
        <Icon
          icon="solar:map-point-remove-broken"
          className="text-8xl text-primary relative z-10"
        />
      </div>

      <h1 className="text-6xl font-black text-text-main mb-4 tracking-tighter">
        404
      </h1>
      <h2 className="text-2xl font-bold text-text-secondary mb-6">
        Lost in Space?
      </h2>

      <p className="max-w-md text-text-muted mb-10 leading-relaxed">
        The page you are looking for doesn't exist or has been moved to another
        coordinate.
      </p>

      <Link
        to="/dashboard"
        className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-semibold hover:bg-primary-hover hover:scale-105 transition-all shadow-lg hover:shadow-primary/25"
      >
        <Icon icon="solar:home-2-bold" className="text-xl" />
        Return to Dashboard
      </Link>
    </div>
  );
};

export default PageNotFound;
