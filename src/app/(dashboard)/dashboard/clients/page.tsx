import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function ClientsPage() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gestione Clienti</h1>
        <Button>Aggiungi Cliente</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Settore</TableHead>
            <TableHead>Piano</TableHead>
            <TableHead>Stato</TableHead>
            <TableHead>API Key</TableHead>
            <TableHead>Azioni</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">AD Next Lab</TableCell>
            <TableCell>Formazione</TableCell>
            <TableCell>Pro</TableCell>
            <TableCell><div className="w-3 h-3 bg-green-500 rounded-full" /></TableCell>
            <TableCell><code>sk_nx_...</code></TableCell>
            <TableCell><Button variant="ghost">Modifica</Button></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
