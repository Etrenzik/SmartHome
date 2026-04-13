// ============================================================
// ENERGY CALCULATIONS — SREC, ROI, ESG, Incentives
// Covers: ASHRAE 90.1, DLC, DSIRE, ENERGY STAR, SREC
// ============================================================

export interface ROIInput {
  currentFixtureCount: number
  currentWattsPerFixture: number
  proposedWattsPerFixture: number
  hoursPerDay: number
  daysPerYear: number
  utilityRateKwh: number   // in dollars
  implementationCost: number
  stateAbbr: string
  dlcRebatePerFixture?: number
  utilityRebatePerFixture?: number
}

export interface ROIResult {
  currentAnnualKwh: number
  proposedAnnualKwh: number
  annualSavingsKwh: number
  annualSavingsDollars: number
  annualCO2AvoidedLbs: number
  annualCO2AvoidedTons: number
  implementationCost: number
  totalRebates: number
  netCost: number
  simplePaybackYears: number
  roi3Year: number
  roi5Year: number
  roi10Year: number
  npv10Year: number
  treesEquivalent: number
  homesEquivalentYears: number
  percentEnergyReduction: number
}

export function calculateROI(input: ROIInput): ROIResult {
  const {
    currentFixtureCount,
    currentWattsPerFixture,
    proposedWattsPerFixture,
    hoursPerDay,
    daysPerYear,
    utilityRateKwh,
    implementationCost,
    dlcRebatePerFixture = 0,
    utilityRebatePerFixture = 0,
  } = input

  const annualHours = hoursPerDay * daysPerYear

  const currentAnnualKwh = (currentWattsPerFixture * currentFixtureCount * annualHours) / 1000
  const proposedAnnualKwh = (proposedWattsPerFixture * currentFixtureCount * annualHours) / 1000
  const annualSavingsKwh = currentAnnualKwh - proposedAnnualKwh
  const annualSavingsDollars = annualSavingsKwh * utilityRateKwh

  // CO2: EPA average 0.386 kg CO2e per kWh (US grid average 2024)
  const co2PerKwhLbs = 0.851  // lbs CO2 per kWh
  const annualCO2AvoidedLbs = annualSavingsKwh * co2PerKwhLbs
  const annualCO2AvoidedTons = annualCO2AvoidedLbs / 2000

  // Eq: 1 tree absorbs ~48 lbs CO2/year; 1 home uses ~10,500 kWh/year
  const treesEquivalent = Math.round(annualCO2AvoidedLbs / 48)
  const homesEquivalentYears = parseFloat((annualSavingsKwh / 10500).toFixed(2))

  const totalRebates = (dlcRebatePerFixture + utilityRebatePerFixture) * currentFixtureCount
  const netCost = Math.max(0, implementationCost - totalRebates)

  const simplePaybackYears = annualSavingsDollars > 0
    ? parseFloat((netCost / annualSavingsDollars).toFixed(2))
    : 999

  // NPV calculation (10-year, 5% discount rate)
  const discountRate = 0.05
  let npv10Year = -netCost
  for (let yr = 1; yr <= 10; yr++) {
    npv10Year += annualSavingsDollars / Math.pow(1 + discountRate, yr)
  }

  const roi3Year = netCost > 0
    ? parseFloat((((annualSavingsDollars * 3 - netCost) / netCost) * 100).toFixed(1))
    : 100
  const roi5Year = netCost > 0
    ? parseFloat((((annualSavingsDollars * 5 - netCost) / netCost) * 100).toFixed(1))
    : 100
  const roi10Year = netCost > 0
    ? parseFloat((((annualSavingsDollars * 10 - netCost) / netCost) * 100).toFixed(1))
    : 100

  const percentEnergyReduction = currentAnnualKwh > 0
    ? parseFloat(((annualSavingsKwh / currentAnnualKwh) * 100).toFixed(1))
    : 0

  return {
    currentAnnualKwh: Math.round(currentAnnualKwh),
    proposedAnnualKwh: Math.round(proposedAnnualKwh),
    annualSavingsKwh: Math.round(annualSavingsKwh),
    annualSavingsDollars: parseFloat(annualSavingsDollars.toFixed(2)),
    annualCO2AvoidedLbs: Math.round(annualCO2AvoidedLbs),
    annualCO2AvoidedTons: parseFloat(annualCO2AvoidedTons.toFixed(2)),
    implementationCost,
    totalRebates: parseFloat(totalRebates.toFixed(2)),
    netCost: parseFloat(netCost.toFixed(2)),
    simplePaybackYears,
    roi3Year,
    roi5Year,
    roi10Year,
    npv10Year: parseFloat(npv10Year.toFixed(2)),
    treesEquivalent,
    homesEquivalentYears,
    percentEnergyReduction,
  }
}

// ─── ASHRAE 90.1 Lighting Power Density (LPD) ───────────────
export const ASHRAE_901_LPD: Record<string, { w_per_sqft: number; standard: string }> = {
  office: { w_per_sqft: 0.98, standard: 'ASHRAE 90.1-2019' },
  retail: { w_per_sqft: 1.26, standard: 'ASHRAE 90.1-2019' },
  warehouse: { w_per_sqft: 0.66, standard: 'ASHRAE 90.1-2019' },
  school_classroom: { w_per_sqft: 1.08, standard: 'ASHRAE 90.1-2019' },
  healthcare_exam: { w_per_sqft: 1.66, standard: 'ASHRAE 90.1-2019' },
  hotel_lobby: { w_per_sqft: 1.06, standard: 'ASHRAE 90.1-2019' },
  parking_garage: { w_per_sqft: 0.18, standard: 'ASHRAE 90.1-2019' },
  restaurant: { w_per_sqft: 1.07, standard: 'ASHRAE 90.1-2019' },
}

export function checkASHRAECompliance(
  spaceType: string,
  squareFootage: number,
  totalWatts: number
): { compliant: boolean; actualLPD: number; maxLPD: number; standard: string } {
  const lpd = ASHRAE_901_LPD[spaceType]
  if (!lpd) return { compliant: true, actualLPD: 0, maxLPD: 0, standard: 'Unknown' }
  const actualLPD = totalWatts / squareFootage
  return {
    compliant: actualLPD <= lpd.w_per_sqft,
    actualLPD: parseFloat(actualLPD.toFixed(3)),
    maxLPD: lpd.w_per_sqft,
    standard: lpd.standard,
  }
}

// ─── DLC Rebate Estimator ────────────────────────────────────
export function estimateDLCRebate(
  fixtureCount: number,
  dlcTier: 'standard' | 'premium',
  utilityName?: string
): { perFixture: number; total: number; note: string } {
  // Average US utility rebate per DLC fixture (2024 data)
  const baseRebate = dlcTier === 'premium' ? 45 : 25
  const total = baseRebate * fixtureCount
  return {
    perFixture: baseRebate,
    total,
    note: `Estimated average. Actual rebate varies by utility. Contact Etrenzik for your specific ${utilityName || 'utility'} rebate amount.`,
  }
}

// ─── State Energy Incentives (DSIRE-sourced sample data) ────
export const STATE_INCENTIVES: Record<string, {
  state: string
  programs: Array<{
    name: string
    type: string
    amount: string
    provider: string
    url: string
    dlcRequired: boolean
  }>
}> = {
  GA: {
    state: 'Georgia',
    programs: [
      {
        name: 'Georgia Power Commercial Lighting Rebate',
        type: 'Utility Rebate',
        amount: '$0.06–$0.15/kWh saved (DLC Premium = higher tier)',
        provider: 'Georgia Power',
        url: 'https://www.georgiapower.com/business/products-services/energy-efficiency',
        dlcRequired: true,
      },
      {
        name: 'EPAct 179D Commercial Building Tax Deduction',
        type: 'Federal Tax Deduction',
        amount: 'Up to $5.00/sq ft',
        provider: 'IRS / Federal',
        url: 'https://www.irs.gov/pub/irs-drop/n-23-29.pdf',
        dlcRequired: false,
      },
      {
        name: 'USDA REAP Grant (Rural Businesses)',
        type: 'Federal Grant',
        amount: 'Up to 50% of project cost',
        provider: 'USDA Rural Development',
        url: 'https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-guaranteed-loans',
        dlcRequired: false,
      },
    ],
  },
  NC: {
    state: 'North Carolina',
    programs: [
      {
        name: 'Duke Energy Progress Commercial Lighting',
        type: 'Utility Rebate',
        amount: '$25–$75 per DLC fixture',
        provider: 'Duke Energy Progress',
        url: 'https://www.duke-energy.com/business/products/business-energy-efficiency',
        dlcRequired: true,
      },
    ],
  },
  FL: {
    state: 'Florida',
    programs: [
      {
        name: 'FPL Business Energy Evaluation Rebate',
        type: 'Utility Rebate',
        amount: '$0.05/kWh saved',
        provider: 'Florida Power & Light',
        url: 'https://www.fpl.com/business/products/energy-management.html',
        dlcRequired: true,
      },
    ],
  },
}

// ─── SREC Calculations ───────────────────────────────────────
export interface SRECCalculation {
  state: string
  systemSizeKw: number
  annualProductionKwh: number
  annualSRECs: number
  currentPricePerSREC: number
  annualRevenue: number
  tenYearRevenue: number
}

export function calculateSRECRevenue(
  systemSizeKw: number,
  state: string,
  annualProductionKwhPerKw = 1300 // US average
): SRECCalculation {
  const srecPrices: Record<string, number> = {
    NJ: 220,
    MA: 300,
    PA: 35,
    MD: 60,
    DC: 400,
    OH: 8,
    IL: 90,
    DEFAULT: 25,
  }
  const price = srecPrices[state] ?? srecPrices.DEFAULT
  const annualProductionKwh = systemSizeKw * annualProductionKwhPerKw
  const annualSRECs = Math.floor(annualProductionKwh / 1000) // 1 SREC = 1 MWh
  const annualRevenue = annualSRECs * price
  return {
    state,
    systemSizeKw,
    annualProductionKwh,
    annualSRECs,
    currentPricePerSREC: price,
    annualRevenue,
    tenYearRevenue: annualRevenue * 10,
  }
}

// ─── ESG Metrics ─────────────────────────────────────────────
export function generateESGMetrics(projects: {
  fixturesInstalled: number
  totalKwhSaved: number
  state: string
}[]) {
  const totalKwhSaved = projects.reduce((a, b) => a + b.totalKwhSaved, 0)
  const totalFixtures = projects.reduce((a, b) => a + b.fixturesInstalled, 0)

  const co2TonsSaved = (totalKwhSaved * 0.851) / 2000
  const treesEquivalent = Math.round((totalKwhSaved * 0.851) / 48)
  const homesPowered = Math.round(totalKwhSaved / 10500)

  return {
    totalKwhSaved: Math.round(totalKwhSaved),
    totalMwhSaved: parseFloat((totalKwhSaved / 1000).toFixed(1)),
    co2TonsSaved: parseFloat(co2TonsSaved.toFixed(1)),
    co2LbsSaved: Math.round(totalKwhSaved * 0.851),
    treesEquivalent,
    homesPowered,
    totalFixtures,
    sdgGoals: ['SDG 7: Affordable and Clean Energy', 'SDG 11: Sustainable Cities', 'SDG 13: Climate Action'],
    certifications: ['DLC Partner', 'ENERGY STAR Partner', 'Georgia Clean Energy Standard'],
    reportingYear: new Date().getFullYear(),
  }
}

// ─── Title 24 / IECC Compliance Notes ───────────────────────
export const ENERGY_CODES = {
  federal: {
    name: 'IECC 2021',
    description: 'International Energy Conservation Code — requires LED or better for all new commercial construction',
    lightingRequirement: 'LED or equivalent. LPD must meet ASHRAE 90.1-2019 minimums.',
  },
  georgia: {
    name: 'Georgia Energy Code (2015 IECC with amendments)',
    description: 'Georgia adopted 2015 IECC. Commercial projects must comply with ASHRAE 90.1-2013 LPD.',
    lightingRequirement: 'LED strongly recommended. DLC listed fixtures qualify for utility rebates.',
    adoptedYear: 2016,
    adoptedCode: 'ASHRAE 90.1-2013',
  },
  california: {
    name: 'Title 24 Part 6',
    description: 'California\'s Building Energy Efficiency Standards — most stringent in US',
    lightingRequirement: 'LED required, DLC Premium required for many categories, occupancy sensors required.',
  },
}
