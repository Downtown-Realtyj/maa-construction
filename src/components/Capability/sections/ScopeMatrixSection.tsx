import { Label } from '../../ui/Button';
import {
  CAPABILITY_COLUMNS,
  CAPABILITY_MATRIX,
} from '../../../data/capabilities-data';

export function ScopeMatrixSection() {
  return (
    <section className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Label>Scope at a glance</Label>
          <h2 className="mt-6 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-evergreen sm:text-[38px]">
            What each capability involves.
          </h2>
        </div>

        <p className="self-end text-[15px] leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
          Many infrastructure assignments draw on more than one discipline.
          This overview shows where civil works, electrical works and
          workforce supply may contribute.
        </p>
      </div>

      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-160 border-collapse text-left">
          <caption className="sr-only">
            Maa Construction capability areas and the disciplines commonly
            involved in each area.
          </caption>
          <thead>
            <tr className="border-b border-evergreen">
              <th
                scope="col"
                className="py-4 pr-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Capability
              </th>
              {CAPABILITY_COLUMNS.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="w-37.5 py-4 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {CAPABILITY_MATRIX.map((row) => (
              <tr key={row.name} className="border-b border-stone">
                <th scope="row" className="py-5 pr-6 align-top">
                  <span className="block font-display text-[17px] font-semibold text-evergreen">
                    {row.name}
                  </span>
                  <span className="mt-1 block text-[14px] font-normal text-muted">
                    {row.note}
                  </span>
                </th>

                {row.cells.map((included, index) => (
                  <td
                    key={`${row.name}-${CAPABILITY_COLUMNS[index]}`}
                    className="py-5 text-center align-middle"
                  >
                    {included ? (
                      <span
                        role="img"
                        aria-label={`${CAPABILITY_COLUMNS[index]} included`}
                        className="inline-block h-2.5 w-2.5 rounded-full bg-evergreen"
                      />
                    ) : (
                      <span
                        role="img"
                        aria-label={`${CAPABILITY_COLUMNS[index]} not typically involved`}
                        className="inline-block h-px w-3 bg-stone"
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-[12px] text-muted">
        Indicative scope only. The disciplines involved depend on the specific
        project requirements and agreed scope.
      </p>
    </section>
  )
}
