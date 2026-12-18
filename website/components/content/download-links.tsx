/**
 * Buttons for downloading the election program as files.
 *
 * @module
 */

import { DOWNLOADS } from "@/lib/site-config";
import { Download } from "lucide-react";
import { type ReactElement } from "react";

/** Props for {@link DownloadLinks}. */
export interface DownloadLinksProps {
  /** Optional CSS classes for the row of buttons (e.g. alignment, margin). */
  className?: string;
}

/** Renders one download button per file of the election program. */
export default function DownloadLinks({ className = "" }: DownloadLinksProps): ReactElement {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {DOWNLOADS.map(({ label, href }) => (
        <a key={href} href={href} className="btn-secondary">
          <Download size={18} aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}
