export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} HOUSSAINE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
