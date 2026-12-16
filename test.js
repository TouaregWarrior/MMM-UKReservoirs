const test = require("node:test");
const assert = require("node:assert/strict");
const {parse} = require("./sources");
const table = rows => "<table>"+rows.map(row=>"<tr>"+row.map(v=>"<td>"+v+"</td>").join("")+"</tr>").join("")+"</table>";
test("Yorkshire excludes rainfall",()=>{
  const html = "Watsit report data: <h3>May 2026</h3>"+table([["","Rainfall","Reservoir"],["Status","88%","65%"]])+
    "<span>Reservoir levels</span>"+table([["Month","2025","2026"],["May","73%","65%"]]);
  assert.deepEqual(parse(0,html),[{name:"Yorkshire",date:"May 2026",level:65,last:73}]);
});
test("North West selects last year, not average",()=>{
  const html = table([["2nd May 2026","Actual stock","Average year","Last year"],["Regional Total","0%","72%","80%"]]);
  assert.deepEqual(parse(1,html),[{name:"North West",level:0,last:80,date:"2 May 2026"}]);
});
test("South West distinguishes area and site",()=>{
  const rows = parse(2,"South West Water area is at 72% on02/05/2026. This time last year, storage was at 75%. Drift reservoir storage levels are at 100% on 02/05/2026.");
  assert.deepEqual(rows.map(r=>r.last),[75,null]);
});
test("rejects missing data and invalid levels",()=>{
  for (const i of [0,1,2]) assert.throws(()=>parse(i,"offline"));
  assert.throws(()=>parse(2,"Drift reservoir storage levels are at 101% on 02/05/2026."));
});
