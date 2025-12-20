import { useMemo, useState } from "react"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { Dialog } from "primereact/dialog"
import { Button } from "primereact/button"
import { Chart } from "primereact/chart"

const initialBooks = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008, pages: 464 },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999, pages: 352 },
  { id: 3, title: "You Don't Know JS", author: "Kyle Simpson", year: 2015, pages: 278 },
  { id: 4, title: "Refactoring", author: "Martin Fowler", year: 1999, pages: 448 },
  { id: 5, title: "Design Patterns", author: "Erich Gamma", year: 1994, pages: 395 },
  { id: 6, title: "JavaScript: The Good Parts", author: "Douglas Crockford", year: 2008, pages: 176 },
  { id: 7, title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018, pages: 472 },
  { id: 8, title: "Effective Java", author: "Joshua Bloch", year: 2001, pages: 416 },
]

export default function BooksTable() {
  const [books] = useState(initialBooks)
  const [chartsVisible, setChartsVisible] = useState(false)

  const pagesBarData = useMemo(() => {
    return {
      labels: books.map((b) => b.title),
      datasets: [
        {
          label: "Număr pagini",
          data: books.map((b) => b.pages),
        },
      ],
    }
  }, [books])

  const authorPieData = useMemo(() => {
    const counts = new Map()
    for (const b of books) {
      counts.set(b.author, (counts.get(b.author) ?? 0) + 1)
    }

    const labels = Array.from(counts.keys())
    const data = Array.from(counts.values())

    return {
      labels,
      datasets: [
        {
          data,
        },
      ],
    }
  }, [books])

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2>Pasul 4: Grafice în Dialog + Pie Chart</h2>
        <Button
          label="Vezi grafice"
          icon="pi pi-chart-pie"
          onClick={() => setChartsVisible(true)}
        />
      </div>

      <DataTable
        value={books}
        dataKey="id"
        paginator
        rows={5}
        rowsPerPageOptions={[5, 10, 25]}
        tableStyle={{ minWidth: "70rem" }}
      >
        <Column field="id" header="ID" style={{ width: "6rem" }} sortable />

        <Column
          field="title"
          header="Titlu"
          filter
          filterPlaceholder="Caută titlu..."
          sortable
        />

        <Column
          field="author"
          header="Autor"
          filter
          filterPlaceholder="Caută autor..."
          sortable
        />

        <Column field="year" header="An" style={{ width: "10rem" }} sortable />

        {}
        <Column field="pages" header="Pagini" style={{ width: "10rem" }} sortable />
      </DataTable>

      {}
      <Dialog
        header="Grafice"
        visible={chartsVisible}
        style={{ width: "70vw", maxWidth: 1000 }}
        onHide={() => setChartsVisible(false)}
      >
        <div style={{ display: "grid", gap: 24 }}>
          <div>
            <h3 style={{ marginTop: 0 }}>Bar Chart: pagini per carte</h3>
            <Chart type="bar" data={pagesBarData} />
          </div>

          <div>
            <h3>Pie Chart: distribuție cărți per autor</h3>
            <Chart type="pie" data={authorPieData} />
          </div>
        </div>
      </Dialog>
    </div>
  )
}
