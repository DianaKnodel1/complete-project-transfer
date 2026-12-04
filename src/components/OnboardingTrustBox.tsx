import { useState } from "react";
import { ChevronDown, Lock, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTenant } from "@/contexts/TenantContext";
import { useTeamLeader } from "@/hooks/use-team-leader";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function OnboardingTrustBox({ focus = "both" }: { focus?: "contract" | "kyc" | "both" }) {
  const [open, setOpen] = useState(false);
  const { tenant } = useTenant();
  const { leader } = useTeamLeader();

  return (
    <Card className="border-border/70 bg-muted/30">
      <CardContent className="py-3.5 px-4 space-y-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-left"
        >
          <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Lock className="h-4 w-4 text-primary shrink-0" />
            Warum wir das brauchen & Datenschutz
          </span>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>

        {open && (
          <div className="space-y-2 text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/60">
            {(focus === "contract" || focus === "both") && (
              <p>
                <strong className="text-foreground">Arbeitsvertrag:</strong> Ein Arbeitsverhältnis braucht schriftlich festgehaltene Bedingungen (Nachweisgesetz). Für Sie entstehen keinerlei Kosten.
              </p>
            )}
            {(focus === "kyc" || focus === "both") && (
              <p>
                <strong className="text-foreground">Ausweisprüfung:</strong> Arbeitgeber sind gesetzlich verpflichtet, die Identität vor Arbeitsbeginn zu prüfen (Sozialversicherung, Lohnsteuer, Nachweispflichten).
              </p>
            )}
            <p>
              <strong className="text-foreground">Datenschutz (DSGVO):</strong> Ihre Daten werden verschlüsselt übertragen und ausschließlich für das Arbeitsverhältnis genutzt. Nur die Personalabteilung von {tenant?.name ?? "Ihrem Arbeitgeber"} hat Zugriff; eine Weitergabe an Dritte erfolgt nicht. Nach Ablauf der gesetzlichen Aufbewahrungsfristen werden die Daten gelöscht.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a href="/datenschutz" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                Vollständige Datenschutzerklärung
              </a>
              <a href="/impressum" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                Impressum
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60 text-xs">
          <span className="text-muted-foreground">
            Ihr Ansprechpartner: <strong className="text-foreground">{leader.name}</strong>
          </span>
          <Button asChild size="sm" variant="ghost" className="h-7 px-2 text-xs">
            <Link to={"/chat" as any}>
              <MessageCircle className="h-3.5 w-3.5 mr-1" />
              Frage im Chat stellen
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}