import Link from "next/link";
import type { ReactNode } from "react";
import { ClientProviders } from "./ClientProviders";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <ClientProviders>
      <div className="flex flex-col h-screen w-screen">
        <nav className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <ul className="menu menu-horizontal">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <button
                  type="button"
                  className="btn"
                  popoverTarget="popover-1"
                  style={{ anchorName: "--anchor-1" }}
                >
                  Switch org
                </button>

                <ul
                  id="popover-1"
                  popover=""
                  style={{ positionAnchor: "--anchor-1" }}
                  className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                >
                  <li>
                    <Link href="/">Org 1</Link>
                  </li>
                  <li>
                    <Link href="/">Org 2</Link>
                  </li>
                  <hr />
                  <li>
                    <button type="button">New org</button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="flex-none">
            <button type="button" className="btn btn-sm">
              Logout
            </button>
          </div>
        </nav>

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </ClientProviders>
  );
}
