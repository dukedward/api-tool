import "./globals.css";
import { ThemeProvider } from "@/components/theme-providers";
import Providers from "@/components/api-security/Providers";

export const metadata = {
    title: "API Security Console",
    description: "API monitoring & abuse-detection tool",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider>
                    <Providers>{children}</Providers>
                </ThemeProvider>
            </body>
        </html>
    );
}