import { useState } from "react";

const dividerClass = "border-[rgba(36,33,31,0.1)]";

const CertificateIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M4.75 2.5H8.5L11.25 5.25V13.5H4.75V2.5Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 2.5V5.25H11.25"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    <path
      d="M6.25 8H9.75M6.25 10.25H9.75"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </svg>
);

const EndotoxinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M5.25 2.5H10.75M6.25 2.5V6.35L3.8 11.25C3.25 12.35 4.05 13.65 5.28 13.65H10.72C11.95 13.65 12.75 12.35 12.2 11.25L9.75 6.35V2.5"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 10.25H11"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </svg>
);

const LabResults = ({ entries = [], heading = "Lab results" }) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!entries.length) return null;

  return (
    <div className="mb-6">
      <h2 className="text-base font-medium text-bluum-text mb-3 leading-tight">
        {heading}
      </h2>

      <div className="grid gap-3">
        {entries.map((entry, index) => {
          const isOpen = openIndex === index;
          const hasActions = Boolean(entry.coaUrl || entry.endotoxinUrl);
          const hasDetails = Boolean(entry.report || entry.quantity);
          const expandable = hasActions || hasDetails;

          const summary = (
            <>
              <span
                className="h-[7px] w-[7px] flex-shrink-0 rounded-full bg-[#C8DAE8]"
                aria-hidden="true"
              />

              <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-sm font-medium leading-tight">
                  {entry.lot ? `LOT #${entry.lot}` : heading}
                </span>

                {entry.isCurrent && (
                  <span className="rounded-[9px] border border-[rgba(36,33,31,0.18)] bg-[#C8DAE8] px-[7px] py-px text-[9px] font-medium uppercase leading-[1.4] tracking-[0.04em]">
                    Current
                  </span>
                )}

                {(entry.date || entry.lab) && (
                  <span className="basis-full text-xs leading-tight text-[rgba(36,33,31,0.6)]">
                    {entry.date}
                    {entry.date && entry.lab ? " - " : ""}
                    {entry.lab}
                  </span>
                )}
              </span>

              <span className="inline-flex items-center justify-end gap-2 text-[rgba(36,33,31,0.55)]">
                {entry.purity && (
                  <span className="whitespace-nowrap text-sm font-semibold leading-none text-bluum-text">
                    {entry.purity}
                  </span>
                )}
                {expandable && (
                  <svg
                    className={`flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M3.5 5.25L7 8.75L10.5 5.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            </>
          );

          const summaryClass =
            "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-left";

          return (
            <div
              key={entry.lot || entry.report || index}
              className="overflow-hidden rounded-[9px] border border-[rgba(36,33,31,0.12)] bg-[#eaeaea] text-bluum-text"
            >
              {expandable ? (
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className={`${summaryClass} cursor-pointer`}
                >
                  {summary}
                </button>
              ) : (
                <div className={`${summaryClass} cursor-default`}>{summary}</div>
              )}

              {isOpen && hasActions && (
                <div
                  className={`grid grid-cols-1 border-t bg-white sm:grid-cols-2 ${dividerClass}`}
                >
                  {entry.coaUrl && (
                    <a
                      href={entry.coaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-center gap-3 px-4 py-3 text-sm font-medium text-bluum-text hover:bg-black/[0.03] transition-colors"
                    >
                      <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[9px] bg-[#C8DAE8]">
                        <CertificateIcon />
                      </span>
                      <span>Certificate of analysis</span>
                    </a>
                  )}

                  {entry.endotoxinUrl && (
                    <a
                      href={entry.endotoxinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-w-0 items-center gap-3 px-4 py-3 text-sm font-medium text-bluum-text hover:bg-black/[0.03] transition-colors ${
                        entry.coaUrl
                          ? `border-t sm:border-l sm:border-t-0 ${dividerClass}`
                          : ""
                      }`}
                    >
                      <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[9px] bg-[#C8DAE8]">
                        <EndotoxinIcon />
                      </span>
                      <span>Endotoxin Report</span>
                    </a>
                  )}
                </div>
              )}

              {isOpen && hasDetails && (
                <dl
                  className={`m-0 grid grid-cols-1 border-t bg-white sm:grid-cols-2 ${dividerClass}`}
                >
                  {entry.report && (
                    <div className="px-4 py-3">
                      <dt className="mb-0.5 text-[10px] font-medium uppercase leading-tight tracking-[0.04em] text-[rgba(36,33,31,0.55)]">
                        Report
                      </dt>
                      <dd className="m-0 text-sm leading-snug">
                        {entry.report}
                      </dd>
                    </div>
                  )}

                  {entry.quantity && (
                    <div
                      className={`px-4 py-3 ${
                        entry.report
                          ? `border-t sm:border-l sm:border-t-0 ${dividerClass}`
                          : ""
                      }`}
                    >
                      <dt className="mb-0.5 text-[10px] font-medium uppercase leading-tight tracking-[0.04em] text-[rgba(36,33,31,0.55)]">
                        Quantity
                      </dt>
                      <dd className="m-0 text-sm leading-snug">
                        {entry.quantity}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LabResults;
