import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

const data = [
  { id: 1, nome: "João", email: "joao@email.com" },
  { id: 2, nome: "Maria", email: "maria@email.com" },
  { id: 3, nome: "Carlos", email: "carlos@email.com" },
  { id: 4, nome: "Ana", email: "ana@email.com" },
  { id: 5, nome: "Pedro", email: "pedro@email.com" },
  { id: 6, nome: "Fernanda", email: "fernanda@email.com" },
  { id: 7, nome: "Lucas", email: "lucas@email.com" },
  { id: 8, nome: "Juliana", email: "juliana@email.com" },
  { id: 9, nome: "Rafael", email: "rafael@email.com" },
  { id: 10, nome: "Patrícia", email: "patricia@email.com" },
  { id: 11, nome: "Bruno", email: "bruno@email.com" },
  { id: 12, nome: "Camila", email: "camila@email.com" },
];

export default function AdminPage() {
  return (
    <DataTable
      value={data}
      showGridlines
      stripedRows
      paginator
      rows={5}
      rowsPerPageOptions={[5, 10, 25, 50]}
    >
      <Column field="id" header="ID" />
      <Column field="nome" header="Nome" />
      <Column field="email" header="Email" />
    </DataTable>
  );
}
