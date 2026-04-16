<p align="center">
  <img src="https://i.pinimg.com/736x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg" alt="IPIntel" style="width: 200px; border-radius: 8px;">
</p>

# IPIntel

IPIntel is a fast, secure, and easy-to-use IP intelligence tool that allows you to lookup any IP address to get location, ISP, threat level, and VPN/proxy detection.

## Features

- Location tracking (country, region, city, coordinates)
- ISP & ASN information
- Threat level assessment (High/Low)
- VPN/Proxy/Hosting/Mobile detection

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Local Development

```bash
npm install
npm start
```

Then open http://localhost:5000

## API

**POST /api/lookup**

Request: `{ "ip": "8.8.8.8" }`

Response:
```json
{
  "ip": "8.8.8.8",
  "country": "United States",
  "countryCode": "US",
  "region": "California",
  "city": "Mountain View",
  "lat": 37.4223,
  "lon": -122.0847,
  "isp": "Google LLC",
  "org": "Google Public DNS",
  "as": "AS15169 Google LLC",
  "isMobile": false,
  "isVpn": false,
  "isProxy": false,
  "isHosting": true,
  "threatLevel": "Low"
}
```

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Vercel Serverless
- API: ip-api.com

---

&copy; 2026 IPIntel | Built by Himanshu
