# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Nutri-Calc is a nutrition calculator application built with Vue 3, TypeScript, and Tailwind CSS. It calculates BMI, ideal body weight, energy requirements (PPM/CPM), and macronutrient distribution for patients/users based on various formulas and physical activity levels.

The app is in Polish (UI labels and BMI categories use Polish text).

## Development Commands

```bash
# Development server with hot reload
npm run dev

# Build (runs type-check and build-only in parallel)
npm run build

# Type checking only
npm run type-check

# Build without type checking
npm run build-only

# Preview production build
npm run preview

# Linting (auto-fix enabled, uses cache)
npm run lint

# Format code with Prettier
npm run format
```

## Architecture

### State Management (Pinia)

The app uses a single Pinia store (`stores/calculator.ts`) that:
- Stores patient data (age, weight, height, gender, PAL, PPM formula)
- Stores macronutrient configuration (protein/fat/carb calculation methods and values)
- Stores energy adjustment (deficit/surplus/none)
- Provides computed properties for all calculations (BMI, IBW, energy, macros)
- Delegates actual calculation logic to the `useCalculations` composable

**Important**: All calculations are reactive computed properties in the store. When patient data or macro config changes, results automatically update.

### Calculation Logic (Composables)

`composables/useCalculations.ts` contains pure calculation functions:
- **BMI calculation**: Uses weight and height to calculate BMI with WHO categories
- **PPM calculation**: Supports two formulas (Mifflin-St Jeor and Harris-Benedict)
- **CPM calculation**: PPM × PAL (Physical Activity Level)
- **Ideal Body Weight**: Uses Broca and Devine formulas, plus BMI range (18.5-24.9)
- **Macronutrient distribution**:
  - Protein: per kg body weight OR percentage of energy
  - Fat: percentage of energy OR per kg body weight
  - Carbs: auto-calculated from remaining energy OR manual grams
  - For obese patients, protein calculation can use ideal body weight (Devine) instead of actual weight

`composables/useReportGenerator.ts` generates formatted reports for printing/copying.

### Component Structure

**Layout**: `App.vue` → `AppHeader` / `RouterView` / `AppFooter`

**Single View**: `CalculatorView.vue` uses a 2-column grid:
- Left column: `PatientDataForm`, `MacronutrientConfig`
- Right column: `BmiDisplay`, `IdealBodyWeightDisplay`, `EnergyCalculation`, `ReportGenerator`

**Component interaction**: Components read from and write to the Pinia store. No prop drilling or events between calculator components.

### UI Components (shadcn-vue)

Located in `components/ui/`. Built with reka-ui (Radix Vue) and styled with Tailwind CSS v4.
- Uses shadcn-vue "new-york" style with neutral base color
- Path alias: `@/components/ui`
- Icon library: lucide-vue-next

### Type System

All types defined in `types/index.ts`:
- `PatientData`: User input (age, weight, height, gender, PAL, PPM formula)
- `MacroConfig`: Macronutrient calculation settings
- `BmiResult`, `EnergyResult`, `MacroResult`, `IdealBodyWeightResult`: Calculation outputs
- `EnergyAdjustment`: Caloric deficit/surplus configuration

### Constants

`constants/index.ts` contains:
- `PAL_OPTIONS`: Physical Activity Level options (1.2 to 2.2)
- `BMI_THRESHOLDS`: WHO BMI categories with Polish labels
- `KCAL_PER_GRAM`: Energy values (protein: 4, carbs: 4, fat: 9)
- `DEFAULT_PATIENT_DATA` and `DEFAULT_MACRO_CONFIG`: Initial values
- `BMI_CATEGORY_COLORS`: Tailwind color classes for BMI badges

### Path Aliases

All configured in `vite.config.ts` and `components.json`:
- `@/` → `src/`
- `@/components` → `src/components`
- `@/ui` → `src/components/ui`
- `@/lib` → `src/lib`
- `@/composables` → `src/composables`

## Key Technical Details

**Node.js version**: Requires Node.js 20.19.0+ or 22.12.0+

**Tailwind CSS**: Using v4 with Vite plugin (`@tailwindcss/vite`)

**Vue Router**: Simple SPA with single route (`/`) pointing to `CalculatorView`

**Form validation**: None currently implemented - relies on number input constraints

**Calculation precision**: All energy values rounded to whole numbers, weights/BMI to 1 decimal place

**Ideal weight for protein**: When calculating protein per kg, the app can optionally use Devine formula result instead of actual weight (useful for obese patients to avoid excessive protein intake)
