import { useEffect, useRef } from "react";
import { mountStudyPilot } from "./app/restored-app";

/**
 * Hosts the recovered StudyPilot deployment.
 *
 * The published build bundles its own React runtime, router, motion library,
 * icons, pages, and components. Keeping that runtime together is what makes
 * this local copy match the published application exactly.
 */
export default function App() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    return mountStudyPilot(hostRef.current);
  }, []);

  return <div ref={hostRef} />;
}
