
function get(year) {
  const r = INDICATORS[year];
  if (!r) throw new Error("No data for year " + year);
  return r;
}

/** Net salary for an employee: gross minus PDFO 18% and military levy 5%; employer adds ESV 22%. */
function salary(gross, year = 2026) {
  const r = get(year);
  const pdfo = gross * r.pdfo_rate, levy = gross * r.military_levy_rate;
  const esv = Math.min(Math.max(gross, r.min_wage), r.esv_max_base) * r.esv_rate;
  return { gross, pdfo, levy, net: gross - pdfo - levy, employerEsv: esv, employerCost: gross + esv };
}

/** Monthly taxes of a FOP (sole proprietor, simplified system). group: 1 | 2 | 3; vat: 3% rate for group 3. */
function fop(group, monthlyIncome = 0, year = 2026, vat = false) {
  const r = get(year);
  let singleTax, levy;
  if (group === 1) { singleTax = r.fop1_single_tax_max; levy = r.fop12_military_levy; }
  else if (group === 2) { singleTax = r.fop2_single_tax_max; levy = r.fop12_military_levy; }
  else if (group === 3) { singleTax = monthlyIncome * (vat ? r.fop3_single_tax_rate_vat : r.fop3_single_tax_rate); levy = monthlyIncome * r.fop3_military_levy_rate; }
  else throw new Error("group must be 1, 2 or 3");
  const esv = r.esv_min_month, total = singleTax + levy + esv;
  const limit = r["fop" + group + "_limit"];
  return { singleTax, levy, esv, total, yearly: total * 12, limit, overLimit: monthlyIncome * 12 > limit };
}

module.exports = { INDICATORS, get, salary, fop };
