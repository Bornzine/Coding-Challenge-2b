let Itemname = "Zippo Lighters"
let costperunit = 7.99;
let currentstock = 100;
let reorderlevel = 10;
let targetstock = 150;
let weeklydemand = 20;
let supplierleaderTimeweeks = 5;

let weeksofcover = weeklydemand > 0 ? currentstock / weeklydemand : Infinity;
let stockdeficit = Math.max(0, targetstock - currentstock);
let reorderquantity = (currentstock <= reorderlevel || weeksofcover <= supplierleaderTimeweeks) ? stockdeficit : 0;
let estimatedreordercost = reorderquantity * costperunit;
let reorderflow ,Boolean =currentstock <= reorderlevel || weeksofcover < supplierleaderTimeweeks;


console.log(`Item name: ${Itemname}`);
console.log(`Weeks of Cover: ${weeksofcover.toFixed(2)}`);
console.log(`Reorder Now: ${reorderlevel.toFixed(2)}`);
console.log(`Recommended Reorder Quantity: ${reorderquantity.toFixed(2)}`);
console.log(`Estimated Reorder Costs: $${estimatedreordercost.toFixed(2)}`);
