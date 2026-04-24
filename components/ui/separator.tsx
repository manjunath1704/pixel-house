import * as React from "react";

export function Separator({
  className = ""
}: React.HTMLAttributes<HTMLHRElement>) {
  return <hr className={`border-white/10 ${className}`} />;
}
