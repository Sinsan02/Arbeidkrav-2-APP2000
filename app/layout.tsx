import "./globals.css";
import type {ReactNode} from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
     
    <body>
    <NavBar>
      {children}
      </NavBar>
    </body>
  </html>
  );
}
