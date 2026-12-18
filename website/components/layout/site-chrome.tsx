/**
 * Wraps pages in the shared site chrome (header and footer).
 *
 * @module
 */

import { type ReactElement } from "react";
import Footer from "./footer";
import Header from "./header";

/** Wraps page content with the header and footer. */
export default function SiteChrome({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
