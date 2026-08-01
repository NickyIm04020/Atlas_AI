import { Compass } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <Compass
        className="text-brand size-6 animate-spin"
        style={{ animationDuration: "1.6s" }}
      />
    </div>
  );
}
