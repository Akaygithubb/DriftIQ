/** @type {import('next').NextConfig} */
const nextConfig = {
      images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "mgzehhsjgxbovigzaaja.supabase.co",
          },
          {
            protocol: "https",
            hostname: "cfwycvkidpcxdyhgtvap.supabase.co",
          },
        ],
        unoptimized: true, // Disable image optimization for external images
      },
    

    async headers(){
        return [
            {
                source:"/embed",
                headers: [
                    {
                      key: "Content-Security-Policy",
                      value: "frame-src 'self' https://driftiq-waitlist.created.app/;",
                    },
                  ],
            }
        ]
    }
};

export default nextConfig;
