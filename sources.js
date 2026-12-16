const urls = [
  "https://www.yorkshirewater.com/about-us/what-we-do/open-data/watsit-report/",
  "https://www.unitedutilities.com/help-and-support/your-water-supply/your-reservoirs/reservoir-levels/",
  "https://www.southwestwater.co.uk/environment/water-resources/reservoir-levels"
];
const clean = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ")
  .replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();

function tables(html) {
  return Array.from(html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi), t =>
    Array.from(t[1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi), r =>
      Array.from(r[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi), c => clean(c[1]))));
}

function percent(value) {
  const m = value?.match(/^(\d+(?:\.\d+)?)\s*%$/);
  return m && +m[1] <= 100 ? +m[1] : null;
}

function yorkshire(html) {
  const data = tables(html);
  const summary = data.find(t => t[0]?.includes("Reservoir"));
  const date = clean(html).match(/Watsit report data:\s*([A-Za-z]+) (20\d\d)/i);
  if (!summary || !date) return [];
  const history = tables(html.split(/>Reservoir levels</i)[1] || "").find(t => t[0]?.[0] === "Month" && t[0].includes(date[2]) &&
    t.some(row => row[1]?.endsWith("%")));
  return [{
    name:"Yorkshire", date:date[1].slice(0,3)+" "+date[2],
    level:percent(summary.find(r => r[0] === "Status")?.[summary[0].indexOf("Reservoir")]),
    last:percent(history?.find(r => r[0] === date[1])?.[history[0].indexOf(String(date[2]-1))])
  }];
}

function northWest(html) {
  const table = tables(html).find(t => t[0]?.includes("Actual stock"));
  const d = table?.[0][0].match(/(\d+)(?:st|nd|rd|th)? (\w+) (20\d\d)/i);
  if (!d) return [];
  const aliases = {"Regional Total":"North West","Dee & Vyrnwy Reservoirs":"Dee & Vyrnwy"};
  return table.slice(1).map(r => ({
    name:aliases[r[0]] || r[0], date:d[1]+" "+d[2].slice(0,3)+" "+d[3],
    level:percent(r[table[0].indexOf("Actual stock")]), last:percent(r[table[0].indexOf("Last year")])
  }));
}

function southWest(html) {
  const rows = [];
  const pattern = /(?:South West Water area is|([A-Za-z]+) reservoir storage levels? (?:are|is)) at (\d+(?:\.\d+)?%) on\s*(\d{1,2})\/(\d{1,2})\/(20\d\d)(?:\. This time last year, storage was at (\d+(?:\.\d+)?%))?/gi;
  for (const [,name,value,day,month,year,last] of clean(html).matchAll(pattern)) {
    const mon = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[month-1];
    if (mon) rows.push({name:name || "South West", date:+day+" "+mon+" "+year,level:percent(value),last:percent(last)});
  }
  return rows;
}

function parse(i,html) {
  const rows = [yorkshire,northWest,southWest][i](html).filter(r => r.level !== null);
  if (!rows.length) throw Error("No recognised readings");
  return rows;
}
module.exports = {urls,parse};
