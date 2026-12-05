
module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const league = (req.query.league || "").toUpperCase();

  if (!/^[A-Z0-9]{2,5}$/.test(league)) {
    return res.status(400).json({
      error: "Invalid league code"
    });
  }

  const apiKey = process.env.FOOTBALL_DATA_TOKEN;

  if (!apiKey) {
    return res.status(500).json({
      error: "Football data token is missing"
    });
  }

  try {
    const response = await fetch(
      `https://api.football-data.org/v4/competitions/${league}/standings`,
      {
        headers: {
          "X-Auth-Token": apiKey
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "Standings request failed",
        details: data.message || "Check league access and API plan"
      });
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=300"
    );

    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Could not retrieve standings"
    });
  }
};
