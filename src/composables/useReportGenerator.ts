import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { useCalculatorStore } from "@/stores/calculator";
import { PAL_OPTIONS } from "@/constants";
import { formatPolishDisplay } from "@/lib/numberFormat";

export function useReportGenerator() {
  const store = useCalculatorStore();
  const { patientData, bmiResult, ibwResult, energyResult, energyAdjustment, macroResult, macroConfig, waterResult } =
    storeToRefs(store);

  const copyStatus = ref<"idle" | "success" | "error">("idle");

  const palLabel = computed(() => {
    const option = PAL_OPTIONS.find((o) => o.value === patientData.value.pal);
    return option?.label ?? patientData.value.pal.toString();
  });

  const genderLabel = computed(() => {
    return patientData.value.gender === "male" ? "mezczyzna" : "kobieta";
  });

  const formulaLabel = computed(() => {
    return patientData.value.ppmFormula === "mifflin" ? "Mifflin-St Jeor" : "Harris-Benedict";
  });

  const reportText = computed(() => {
    if (!bmiResult.value || !energyResult.value || !macroResult.value) {
      return "";
    }

    const lines: string[] = [];


    if (patientData.value.name) {
      lines.push(`Pacjent: ${patientData.value.name}`);
    }
    lines.push(`Plec: ${genderLabel.value}`);
    lines.push(`Wiek: ${formatPolishDisplay(patientData.value.age, 0)} lat`);
    lines.push(`Masa ciala: ${formatPolishDisplay(patientData.value.weight, 1)} kg`);
    lines.push(`Wzrost: ${formatPolishDisplay(patientData.value.height, 0)} cm`);
    lines.push("");

    lines.push(`BMI: ${formatPolishDisplay(bmiResult.value.value, 1)} kg/m2`);
    lines.push(`Kategoria: ${bmiResult.value.categoryLabel}`);
    lines.push("");

    if (ibwResult.value) {
      lines.push(`Nalezna masa ciala (Devine): ${formatPolishDisplay(ibwResult.value.devine, 1)} kg`);
      lines.push("");
    }

    lines.push(`ZAŁOŻENIA DIETY`);
    // lines.push(``);

    lines.push(`Wzor: ${formulaLabel.value}`);
    lines.push(`PAL: ${palLabel.value}`);
    lines.push(`PPM: ${formatPolishDisplay(energyResult.value.ppm, 0)} kcal`);
    lines.push(`CPM: ${formatPolishDisplay(energyResult.value.cpm, 0)} kcal`);

    if (energyAdjustment.value.type !== "none") {
      const adjustmentLabel = energyAdjustment.value.type === "deficit" ? "Deficyt" : "Nadwyzka";
      lines.push(`${adjustmentLabel}: ${formatPolishDisplay(energyAdjustment.value.kcal, 0)} kcal`);
    }
    lines.push(`Docelowe zapotrzebowanie: ${formatPolishDisplay(energyResult.value.adjustedEnergy, 0)} kcal`);
    lines.push("");

    lines.push(
      `Bialko: ${formatPolishDisplay(macroResult.value.proteinGrams, 0)}g (${formatPolishDisplay(macroResult.value.proteinKcal, 0)} kcal, ${formatPolishDisplay(macroResult.value.proteinPercent, 0)}%)`,
    );
    lines.push(
      `Tluszcze: ${formatPolishDisplay(macroResult.value.fatGrams, 0)}g (${formatPolishDisplay(macroResult.value.fatKcal, 0)} kcal, ${formatPolishDisplay(macroResult.value.fatPercent, 0)}%)`,
    );
    lines.push(
      `Weglowodany: ${formatPolishDisplay(macroResult.value.carbGrams, 0)}g (${formatPolishDisplay(macroResult.value.carbKcal, 0)} kcal, ${formatPolishDisplay(macroResult.value.carbPercent, 0)}%)`,
    );
    lines.push(`Blonnik: min. ${formatPolishDisplay(macroResult.value.fiberGrams, 0)}g`);
    lines.push("");
    lines.push(`Suma energii z makroskladnikow: ${formatPolishDisplay(macroResult.value.totalKcal, 0)} kcal`);
    lines.push("");

    if (waterResult.value) {
      lines.push(`ZAPOTRZEBOWANIE NA WODE (1 ml/kcal CPM)`);
      lines.push(`Napoje (80%): ${formatPolishDisplay(waterResult.value.fluids, 0)} ml (~${formatPolishDisplay(waterResult.value.glasses, 1)} szklanek po 250 ml)`);
      lines.push(`Z pokarmow (20%): ${formatPolishDisplay(waterResult.value.food, 0)} ml`);
      lines.push(`Lacznie: ${formatPolishDisplay(waterResult.value.total, 0)} ml`);
      lines.push("");
    }

    return lines.join("\n");
  });

  const canGenerateReport = computed(() => {
    return bmiResult.value !== null && energyResult.value !== null && macroResult.value !== null;
  });

  async function copyToClipboard() {
    if (!reportText.value) return;

    try {
      await navigator.clipboard.writeText(reportText.value);
      copyStatus.value = "success";
      setTimeout(() => {
        copyStatus.value = "idle";
      }, 2000);
    } catch {
      copyStatus.value = "error";
      setTimeout(() => {
        copyStatus.value = "idle";
      }, 2000);
    }
  }

  return {
    reportText,
    canGenerateReport,
    copyToClipboard,
    copyStatus,
  };
}
