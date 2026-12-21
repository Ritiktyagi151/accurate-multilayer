import { ArrowRight, Package } from 'lucide-react';
import { useMemo, useState } from 'react';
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

const MAX_CHART_GSM = 2800;
const Y_TICKS = [2800, 2100, 1400, 700, 0];
const fmt = new Intl.NumberFormat('en-US');

export function GsmChartSection({
  surface = 'white',
  initialGradeId,
  onRequestQuote,
  showHeading = true,
}: GsmChartSectionProps) {
  const defaultSeries =
    GSM_CHART_SERIES.find((s) => s.gradeId === initialGradeId)?.id ?? 'greyGrey';

  const [selectedSeriesId, setSelectedSeriesId] =
    useState<GsmChartGradeSeries['id']>(defaultSeries);
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');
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
  const cardBg = surface === 'white' ? 'bg-[#F7F6F2]' : 'bg-white';

  return (
    <section
      id="gsm-chart"
      className={`py-16 sm:py-20 ${sectionBg} border-y border-[#E2DFD7] scroll-mt-16`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & View Toggle */}
        <ScrollReveal variant="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            {showHeading ? (
              <div className="max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                  Standard Mill Reference · 1.0 – 4.0 mm
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F291E] [text-wrap:balance]">
                  GSM Chart & Bundle Packaging
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                  Official thickness-to-GSM specifications and shrink-wrap bundle sheet counts for
                  our core rigid board grades.
                </p>
              </div>
            ) : (
              <div className="max-w-xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1">
                  Interactive Reference
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F291E]">
                  Standard GSM Table & Thickness Chart
                </h2>
              </div>
            )}

            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EAE7DF] self-start lg:self-auto"
              role="tablist"
              aria-label="GSM chart view mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'table'}
                onClick={() => setViewMode('table')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'table'
                    ? 'bg-white text-[#0F291E] shadow-xs'
                    : 'text-[#4A524D] hover:text-[#0F291E]'
                }`}
              >
                Official Table
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'chart'}
                onClick={() => setViewMode('chart')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'chart'
                    ? 'bg-white text-[#0F291E] shadow-xs'
                    : 'text-[#4A524D] hover:text-[#0F291E]'
                }`}
              >
                Visual Chart
              </button>
            </div>
          </div>
        </ScrollReveal>

        {viewMode === 'table' ? (
          /* Official GSM Chart Table matching company sheet */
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
                    Standard International Tolerances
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
        ) : (
          /* Visual Bar Chart comparing thicknesses for selected grade */
          <ScrollReveal variant="scale" delayMs={60}>
            <div className={`rounded-2xl border border-[#E2DFD7] ${cardBg} p-5 sm:p-8`}>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {GSM_CHART_SERIES.map((series) => {
                  const active = series.id === selectedSeries.id;
                  return (
                    <button
                      key={series.id}
                      type="button"
                      onClick={() => {
                        setSelectedSeriesId(series.id);
                        if (getOfficialGsm(series.id, activeThickness) === null) {
                          setActiveThickness(1.0);
                        }
                      }}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F291E] text-white border-[#0F291E]'
                          : 'bg-white text-[#3F4541] border-[#DFDBD0] hover:border-[#15803D]'
                      }`}
                    >
                      {series.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E2DFD7]">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#0F291E]">
                    {selectedSeries.fullName}
                  </h3>
                  <p className="text-xs text-[#5B635E] mt-0.5">
                    Available: <span className="font-mono">{selectedSeries.rangeLabel}</span> ·{' '}
                    <span className="font-mono">{selectedSeries.gsmRangeLabel}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="px-3.5 py-2 rounded-lg bg-white border border-[#E2DFD7]">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#5B635E]">
                      At {activeGsmInfo.mm.toFixed(1)} mm
                    </div>
                    <div className="font-mono text-base font-bold text-[#0F291E] tabular-nums">
                      {fmt.format(activeGsmInfo.gsm)} GSM{' '}
                      <span className="text-[11px] font-normal text-[#5B635E]">
                        ({fmt.format(Math.round(activeGsmInfo.gsm * 0.97))}–
                        {fmt.format(Math.round(activeGsmInfo.gsm * 1.03))})
                      </span>
                    </div>
                  </div>

                  {onRequestQuote && (
                    <button
                      type="button"
                      onClick={() => onRequestQuote(selectedSeries.fullName, activeGsmInfo.mm)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#0F291E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Quote {activeGsmInfo.mm.toFixed(1)} mm
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="min-w-[500px] flex gap-3 sm:gap-4 items-stretch pt-6">
                  <div
                    className="flex flex-col justify-between text-right pr-1 pb-7 text-[11px] font-mono text-[#646D67] tabular-nums shrink-0 w-12"
                    aria-hidden="true"
                  >
                    {Y_TICKS.map((tick) => (
                      <span key={tick}>{fmt.format(tick)}</span>
                    ))}
                  </div>

                  <div className="relative flex-1 flex flex-col">
                    <div className="relative h-56 sm:h-64 flex items-end justify-between gap-2 sm:gap-3 px-2 border-b border-[#C9C4B8]">
                      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                        {Y_TICKS.map((tick) => (
                          <div
                            key={tick}
                            className={`w-full border-t ${
                              tick === 0 ? 'border-transparent' : 'border-dashed border-[#DFDBD0]'
                            }`}
                          />
                        ))}
                      </div>

                      {OFFICIAL_GSM_CHART.map((row) => {
                        const gsm = row[selectedSeries.id];
                        const isAvailable = gsm !== null;
                        const isActive = isAvailable && row.mm === activeGsmInfo.mm;
                        const heightPct = isAvailable
                          ? Math.max(4, (gsm / MAX_CHART_GSM) * 100)
                          : 0;

                        return (
                          <button
                            key={row.mm}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => {
                              if (isAvailable) setActiveThickness(row.mm);
                            }}
                            aria-label={
                              isAvailable
                                ? `${row.mm.toFixed(1)} mm equals ${gsm} GSM (${row.bundleSheets} per bundle)`
                                : `${row.mm.toFixed(1)} mm not available for ${selectedSeries.label}`
                            }
                            className={`relative z-10 flex-1 h-full flex flex-col items-center justify-end group ${
                              isAvailable ? 'cursor-pointer' : 'cursor-default opacity-45'
                            }`}
                          >
                            {isAvailable ? (
                              <div className="relative w-full h-full flex items-end justify-center">
                                <div
                                  style={{ height: `${heightPct}%` }}
                                  className={`relative w-full max-w-[56px] rounded-t-md transition-all duration-300 ${
                                    isActive
                                      ? 'bg-[#076AB1]'
                                      : 'bg-[#0F291E] group-hover:bg-[#076AB1]/80'
                                  }`}
                                >
                                  <span
                                    className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-[11px] font-mono tabular-nums transition-colors ${
                                      isActive
                                        ? 'font-bold text-[#0F291E]'
                                        : 'font-medium text-[#525954] group-hover:text-[#0F291E]'
                                    }`}
                                  >
                                    {fmt.format(gsm)}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <span className="mb-2 text-[10px] font-mono text-[#7C857F]">
                                N/A
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-between gap-2 sm:gap-3 px-2 pt-2.5">
                      {OFFICIAL_GSM_CHART.map((row) => {
                        const isAvailable = row[selectedSeries.id] !== null;
                        const isActive = isAvailable && row.mm === activeGsmInfo.mm;
                        return (
                          <div
                            key={row.mm}
                            className={`flex-1 text-center text-[11px] font-mono tabular-nums ${
                              isActive
                                ? 'font-bold text-[#15803D]'
                                : isAvailable
                                  ? 'text-[#4A524D]'
                                  : 'text-[#9BA39D]'
                            }`}
                          >
                            {row.mm.toFixed(1)} mm
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
