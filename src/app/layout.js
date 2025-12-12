import "./globals.css"
export const metadata = {
  title: "Dashboard UI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="flex">
        {children}
      </body>
    </html>
  );
}
