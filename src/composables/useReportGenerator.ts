import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { useCalculatorStore } from "@/stores/calculator";
import { PAL_OPTIONS } from "@/constants";

export function useReportGenerator() {
  const store = useCalculatorStore();
  const { patientData, bmiResult, ibwResult, energyResult, energyAdjustment, macroResult, macroConfig } =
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
    lines.push(`Wiek: ${patientData.value.age} lat`);
    lines.push(`Masa ciala: ${patientData.value.weight} kg`);
    lines.push(`Wzrost: ${patientData.value.height} cm`);
    lines.push("");

    lines.push(`BMI: ${bmiResult.value.value} kg/m2`);
    lines.push(`Kategoria: ${bmiResult.value.categoryLabel}`);
    lines.push("");

    if (ibwResult.value) {
      lines.push(`Nalezna masa ciala (Devine): ${ibwResult.value.devine} kg`);
      lines.push("");
    }

    lines.push(`ZAŁOŻENIA DIETY`);
    // lines.push(``);

    lines.push(`Wzor: ${formulaLabel.value}`);
    lines.push(`PAL: ${palLabel.value}`);
    lines.push(`PPM: ${energyResult.value.ppm} kcal`);
    lines.push(`CPM: ${energyResult.value.cpm} kcal`);

    if (energyAdjustment.value.type !== "none") {
      const adjustmentLabel = energyAdjustment.value.type === "deficit" ? "Deficyt" : "Nadwyzka";
      lines.push(`${adjustmentLabel}: ${energyAdjustment.value.kcal} kcal`);
    }
    lines.push(`Docelowe zapotrzebowanie: ${energyResult.value.adjustedEnergy} kcal`);
    lines.push("");

    lines.push(
      `Bialko: ${macroResult.value.proteinGrams}g (${macroResult.value.proteinKcal} kcal, ${macroResult.value.proteinPercent}%)`,
    );
    lines.push(
      `Tluszcze: ${macroResult.value.fatGrams}g (${macroResult.value.fatKcal} kcal, ${macroResult.value.fatPercent}%)`,
    );
    lines.push(
      `Weglowodany: ${macroResult.value.carbGrams}g (${macroResult.value.carbKcal} kcal, ${macroResult.value.carbPercent}%)`,
    );
    lines.push(`Blonnik: min. ${macroResult.value.fiberGrams}g`);
    lines.push("");
    lines.push(`Suma energii z makroskladnikow: ${macroResult.value.totalKcal} kcal`);
    lines.push("");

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
