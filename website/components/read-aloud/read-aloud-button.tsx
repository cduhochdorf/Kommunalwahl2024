/**
 * Button that starts and stops reading the surrounding region aloud.
 *
 * @module
 */
"use client";

import { useMounted } from "@/components/util/use-mounted";
import { Square, Volume2 } from "lucide-react";
import { type ReactElement } from "react";
import { useReadAloud } from "./read-aloud-provider";

/** Props for {@link ReadAloudButton}. */
export interface ReadAloudButtonProps {
  /** Optional CSS classes for the button (e.g. margin). */
  className?: string;
}

/**
 * Toggles reading the region aloud. Renders nothing before hydration and in
 * browsers without speech output.
 */
export default function ReadAloudButton({ className = "" }: ReadAloudButtonProps): ReactElement | null {
  const mounted = useMounted();
  const { speaking, toggle } = useReadAloud();
  const supported = mounted && "speechSynthesis" in window;

  return supported ? (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      title={speaking ? "Tipp: Wort anklicken, um dort weiterzulesen" : undefined}
      className={`btn-secondary px-4 py-2 ${className}`}
    >
      {speaking ? <Square size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      {speaking ? "Vorlesen beenden" : "Vorlesen"}
    </button>
  ) : null;
}
