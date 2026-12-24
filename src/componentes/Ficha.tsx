import type { Fila } from '../datos'

export function Ficha({ filas }: { filas: Fila[] }) {
  return (
    <dl>
      {filas.map(([parte, madera]) => (
        <div key={parte}>
          <dt>{parte}</dt>
          <dd>{madera}</dd>
        </div>
      ))}
    </dl>
  )
}
