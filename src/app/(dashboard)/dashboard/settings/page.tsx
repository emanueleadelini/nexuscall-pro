import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold">Impostazioni Progetto</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Configurazione Webhook</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">URL Webhook</label>
              <Input placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Secret Webhook</label>
              <Input type="password" />
            </div>
            <Button className="w-full">Salva Configurazione</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Prompt di Sistema Globale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              className="h-32" 
              placeholder="Prompt base per tutti i settori..." 
            />
            <Button variant="secondary" className="w-full">Salva Prompt</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
