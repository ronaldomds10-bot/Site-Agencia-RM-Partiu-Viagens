import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/*": [
      "./index.html",
      "./planejar.html",
      "./passagens-baratas.html",
      "./pacotes-de-viagem.html",
      "./cruzeiros.html",
      "./hoteis.html",
      "./carnaval-2027.html",
    ],
  },
};

export default nextConfig;
