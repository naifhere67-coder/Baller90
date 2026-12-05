
module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.API_FOOTBALL_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "API key is missing"
    });
  }

  try {
    const response = await fetch(
      "https://v3.football.api-sports.io/fixtures?live=all",
      {
        headers: {
          "x-apisports-key": apiKey
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "Football API request failed"
      });
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=60, stale-while-revalidate=30"
    );

    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Could not retrieve live matches"
    });
  }
};

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const league = req.query.league;
  const season = req.query.season;

  if (!/^\d+$/.test(league || "") ||
      !/^\d{4}$/.test(season || "")) {
    return res.status(400).json({
      error: "Invalid league or season"
    });
  }

  const apiKey = process.env.API_FOOTBALL_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "API key is missing"
    });
  }

  try {
    const response = await fetch(
      `https://v3.football.api-sports.io/standings?league=${league}&season=${season}`,
      {
        headers: {
          "x-apisports-key": apiKey
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "Standings API request failed"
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
