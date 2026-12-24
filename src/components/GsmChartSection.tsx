import { ArrowRight, Package } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  GSM_CHART_SERIES,
  GsmChartGradeSeries,
  OFFICIAL_GSM_CHART,
  OFFICIAL_GSM_NOTES,
  getOfficialGsm,
} from '../data/companyData';
import { ScrollReveal } from './ScrollReveal';

interface GsmChartSectionProps {
  surface?: 'white' | 'stone';
  initialGradeId?: string;
  onRequestQuote?: (gradeName: string, thicknessMm: number) => void;
  showHeading?: boolean;
}

const fmt = new Intl.NumberFormat('en-US');

export function GsmChartSection({
  surface = 'white',
  initialGradeId,
  onRequestQuote,
  showHeading = true,
}: GsmChartSectionProps) {
  const { t } = useLanguage();
  const defaultSeries =
    GSM_CHART_SERIES.find((s) => s.gradeId === initialGradeId)?.id ?? 'greyGrey';

  const [selectedSeriesId] =
    useState<GsmChartGradeSeries['id']>(defaultSeries);
  const [activeThickness, setActiveThickness] = useState<number>(2.0);

  const selectedSeries = useMemo(
    () => GSM_CHART_SERIES.find((s) => s.id === selectedSeriesId) ?? GSM_CHART_SERIES[0],
    [selectedSeriesId],
  );

  const activeGsmInfo = useMemo(() => {
    const exact = getOfficialGsm(selectedSeries.id, activeThickness);
    if (exact !== null) return { mm: activeThickness, gsm: exact };
    return { mm: 1.0, gsm: getOfficialGsm(selectedSeries.id, 1.0) ?? 660 };
  }, [activeThickness, selectedSeries.id]);

  const sectionBg = surface === 'white' ? 'bg-white' : 'bg-[#F7F6F2]';

  return (
    <section
      id="gsm-chart"
      className={`py-16 sm:py-20 ${sectionBg} border-y border-[#E2DFD7] scroll-mt-16`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal variant="up">
          <div className="mb-8">
            {showHeading ? (
              <div className="max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                  {t.gsm.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#0F291E] [text-wrap:balance]">
                  {t.gsm.heading}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                  {t.gsm.subheading}
                </p>
              </div>
            ) : (
              <div className="max-w-xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1">
                  Official Reference
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F291E]">
                  Standard GSM Table
                </h2>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Official GSM Chart Table matching company sheet */}
          <ScrollReveal variant="up" delayMs={60}>
            <div className="rounded-2xl overflow-hidden border border-[#E2DFD7] bg-white shadow-sm">
              <div className="h-1.5 bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80]" aria-hidden="true" />
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0F291E] text-white text-xs font-mono uppercase tracking-wider">
                      <th className="py-4 px-4 text-center whitespace-nowrap">S/No.</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">MM</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">Grey/Grey GSM</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">Grey/White GSM</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">Grey/PE GSM</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">Grey/Black GSM</th>
                      <th className="py-4 px-4 text-center whitespace-nowrap">Packaging/Bundle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE4]">
                    {OFFICIAL_GSM_CHART.map((row) => {
                      const isRowActive = row.mm === activeThickness;
                      return (
                        <tr
                          key={row.sno}
                          onClick={() => setActiveThickness(row.mm)}
                          className={`cursor-pointer transition-colors ${
                            isRowActive ? 'bg-[#ECFDF3]' : 'hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center font-mono text-[#5B635E] tabular-nums">
                            {row.sno}
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono font-semibold text-[#0F291E] whitespace-nowrap tabular-nums">
                            {row.mm.toFixed(1)} mm
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono font-medium text-[#1A1D1B] tabular-nums">
                            {row.greyGrey !== null ? fmt.format(row.greyGrey) : 'N/A'}
                          </td>
                          <td
                            className={`py-3.5 px-4 text-center font-mono tabular-nums ${
                              row.greyWhite !== null
                                ? 'font-medium text-[#1A1D1B]'
                                : 'text-[#9BA39D]'
                            }`}
                          >
                            {row.greyWhite !== null ? fmt.format(row.greyWhite) : 'N/A'}
                          </td>
                          <td
                            className={`py-3.5 px-4 text-center font-mono tabular-nums ${
                              row.greyPe !== null
                                ? 'font-medium text-[#1A1D1B]'
                                : 'text-[#9BA39D]'
                            }`}
                          >
                            {row.greyPe !== null ? fmt.format(row.greyPe) : 'N/A'}
                          </td>
                          <td
                            className={`py-3.5 px-4 text-center font-mono tabular-nums ${
                              row.greyBlack !== null
                                ? 'font-medium text-[#1A1D1B]'
                                : 'text-[#9BA39D]'
                            }`}
                          >
                            {row.greyBlack !== null ? fmt.format(row.greyBlack) : 'N/A'}
                          </td>
                          <td className="py-3.5 px-4 text-center whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0F291E] bg-[#F7F6F2] border border-[#E2DFD7] px-2.5 py-1 rounded-md">
                              <Package className="w-3.5 h-3.5 text-[#076AB1]" />
                              {row.bundleSheets}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Standard Sizes & International Tolerances Footer */}
              <div className="px-5 sm:px-6 py-5 bg-[#FAF9F6] border-t border-[#E2DFD7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-[#3F4541]">{OFFICIAL_GSM_NOTES.standardSizeNote}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F291E] pt-1">
                    {t.gsm.tolerancesTitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-[#4A524D]">
                    {OFFICIAL_GSM_NOTES.tolerances.map((tol) => (
                      <span key={tol.label}>
                        {tol.label}:{' '}
                        <span className="font-mono font-semibold text-[#0F291E] tabular-nums">
                          {tol.value}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {onRequestQuote && (
                  <button
                    type="button"
                    onClick={() => onRequestQuote(selectedSeries.fullName, activeGsmInfo.mm)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
                  >
                    Request Quote ({activeGsmInfo.mm.toFixed(1)} mm)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>
      </div>
    </section>
  );
}
