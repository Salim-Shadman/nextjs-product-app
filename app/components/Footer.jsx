export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground text-center p-4 mt-8">
      <div className="container mx-auto">

        &copy; {new Date().getFullYear()} FutureStore. All Rights Reserved.
        
      </div>
    </footer>
  );
}