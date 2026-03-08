export default async function handler(req, res) {

  const url = req.body.url;

  const matchId = url.match(/\d+/g).pop();

  const api = `https://site.web.api.espn.com/apis/v2/sports/cricket/scorecard?event=${matchId}`;

  const response = await fetch(api);

  const data = await response.json();

  let players = [];

  data.scorecard.innings.forEach(inning => {

    inning.batsmen.forEach(b => {

      players.push({
        player: b.athlete.displayName,
        runs: b.runs,
        balls: b.ballsFaced
      });

    });

  });

  res.status(200).json(players);
}
