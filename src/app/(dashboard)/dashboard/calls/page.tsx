import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default function CallsPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Log Chiamate</h1>
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Da</TableHead>
            <TableHead>Esito</TableHead>
            <TableHead>Azione</TableHead>
            <TableHead>Trascrizione</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>17/04/2026 09:30</TableCell>
            <TableCell>Pizzeria da Mario</TableCell>
            <TableCell>+39 333...</TableCell>
            <TableCell><Badge>Completata</Badge></TableCell>
            <TableCell>Prenotazione</TableCell>
            <TableCell className="max-w-xs truncate italic text-sm">&quot;Vorrei un tavolo per stasera alle 20...&quot;</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
