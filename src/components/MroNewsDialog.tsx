import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import mro2026Detail1 from "@/assets/mro2026-1.png.asset.json";
import mro2026Detail2 from "@/assets/mro2026-2.png.asset.json";
import mro2026Detail3 from "@/assets/mro2026-3.png.asset.json";
import mro2026Detail4 from "@/assets/mro2026-4.png.asset.json";

interface MroNewsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MroNewsDialog = ({ open, onOpenChange }: MroNewsDialogProps) => {
  const { language } = useLanguage();

  const content = language === "zh" ? {
    date: "2026年",
    title: "2026 新加坡 MRO 展 — TOWFLEXX TF6 遙控拖車",
    description: "本系統應為重型遙控式無桿航空器拖車（Remote-Controlled Towbarless Aircraft Tug），適用於窄體民航客機及軍用運輸機之機棚、停機坪及飛行線航空器地面移動作業。系統應具備前起落架自動捕捉、航空器升舉、遙控操作及高機動性等功能，並具備足夠之牽引能力，以支援 C-130 等級軍用運輸機及 A320／B737 等窄體客機之地面拖移需求。",
    alt1: "2026 新加坡 MRO 展 TOWFLEXX TF6 遙控拖車展位",
    alt2: "TOWFLEXX TF6 前起落架自動捕捉機構",
    alt3: "TOWFLEXX TF6 遙控操作器",
    alt4: "參觀來賓參觀 TOWFLEXX TF6 展位"
  } : {
    date: "2026",
    title: "2026 Singapore MRO Show — TOWFLEXX TF6 Remote-Controlled Tug",
    description: "This system shall be a heavy-duty remote-controlled towbarless aircraft tug, suitable for aircraft ground movement operations in hangars, aprons and flight lines for narrow-body civil aircraft and military transport aircraft. The system shall feature automatic nose landing gear capture, aircraft lifting, remote-control operation and high manoeuvrability, with sufficient towing capacity to support ground towing requirements for C-130 class military transport aircraft and A320/B737 narrow-body airliners.",
    alt1: "TOWFLEXX TF6 remote-controlled towbarless tug at the 2026 Singapore MRO show booth",
    alt2: "TOWFLEXX TF6 automatic nose landing gear capture mechanism",
    alt3: "TOWFLEXX TF6 remote-control console",
    alt4: "Visitors at the TOWFLEXX TF6 booth"
  };

  const details = [
    { src: mro2026Detail1, alt: content.alt1 },
    { src: mro2026Detail2, alt: content.alt2 },
    { src: mro2026Detail3, alt: content.alt3 },
    { src: mro2026Detail4, alt: content.alt4 }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar size={14} className="text-accent" />
            <span className="font-medium">{content.date}</span>
          </div>
          <DialogTitle className="text-2xl md:text-3xl text-foreground leading-tight">
            {content.title}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed text-lg">
              {content.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {details.map((detail, index) => (
              <div key={index} className={`overflow-hidden rounded-lg border border-border ${index === details.length - 1 ? "md:col-span-2" : ""}`}>
                <img
                  src={detail.src.url}
                  alt={detail.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MroNewsDialog;
