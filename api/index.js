const axios = require('axios');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { ip } = req.body;
    const cleanIp = ip ? ip.trim() : '';

    if (!cleanIp) {
        return res.status(400).json({ error: 'Please enter an IP address' });
    }

    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(cleanIp)) {
        return res.status(400).json({ error: 'Invalid IP address' });
    }

    try {
        const response = await axios.get(`http://ip-api.com/json/${cleanIp}?fields=status,country,countryCode,region,regionName,city,lat,lon,isp,org,as,mobile,proxy,hosting`);
        const data = response.data;

        if (data.status !== 'success') {
            return res.status(400).json({ error: 'Unable to fetch data' });
        }

        const isVpn = data.proxy || data.hosting;
        const threatLevel = isVpn ? 'High' : 'Low';

        res.json({
            ip: cleanIp,
            country: data.country || 'Unknown',
            countryCode: data.countryCode || '',
            region: data.regionName || 'Unknown',
            city: data.city || 'Unknown',
            lat: data.lat || 0,
            lon: data.lon || 0,
            isp: data.isp || 'Unknown',
            org: data.org || 'Unknown',
            as: data.as || 'Unknown',
            isMobile: data.mobile || false,
            isVpn: isVpn,
            isProxy: data.proxy || false,
            isHosting: data.hosting || false,
            threatLevel: threatLevel
        });
    } catch (e) {
        res.status(500).json({ error: 'Server error' });
    }
};
