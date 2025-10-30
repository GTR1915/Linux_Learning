import http.server
import socketserver
import webbrowser
import random
import os

# Custom request handler to prevent caching
class NoCacheHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Expires', '0')
        self.send_header('Pragma', 'no-cache')
        super().end_headers()

# Try up to 5 random ports before giving up
for attempt in range(5):
    PORT = random.randint(9100, 9900)
    try:
        with socketserver.TCPServer(("", PORT), NoCacheHTTPRequestHandler) as httpd:
            print(f"\nServing at http://localhost:{PORT}")
            print("Press Ctrl+C to stop the server")
            
            # Try to clear browser cache (works in Pydroid's browser)
            os.system('rm -rf .cache/* 2>/dev/null')
            
            # Open browser (use try-except in case browser open fails)
            try:
                webbrowser.open(f"http://localhost:{PORT}?t={random.random()}")
            except:
                print(f"Couldn't open browser, please visit http://localhost:{PORT} manually")
            
            httpd.serve_forever()
            
    except OSError:
        print(f"Port {PORT} in use, trying another...")
        continue
    except KeyboardInterrupt:
        print("\nServer stopped by user")
        break

print("\nServer stopped")