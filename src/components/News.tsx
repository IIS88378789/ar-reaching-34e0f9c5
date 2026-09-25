import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import MroNewsDialog from "./MroNewsDialog";
import NewsDetailDialog from "./NewsDetailDialog";
import TowflexxNewsDialog from "./TowflexxNewsDialog";
import TadteNewsDialog from "./TadteNewsDialog";
import newsPartnership from "@/assets/news-partnership.jpg";
import newsTowflexxDemo from "@/assets/news-towflexx-demo.jpg";
import newsTadte from "@/assets/news-tadte-2025.jpg";
import mro2026_1 from "@/assets/mro2026-1.png.asset.json";

const News = () => {
  const { t, language } = useLanguage();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isTowflexxDialogOpen, setIsTowflexxDialogOpen] = useState(false);
  const [isTadteDialogOpen, setIsTadteDialogOpen] = useState(false);
  const [isMroDialogOpen, setIsMroDialogOpen] = useState(false);
  
  const plugin = useRef(Autoplay({
    delay: 3000,
    stopOnInteraction: false,
    stopOnMouseEnter: true
  }));

  const newsItems = language === "zh" ? [
    {
      date: "2026年",
      title: "2026 新加坡 MRO 展 — TOWFLEXX TF6 遙控拖車",
      excerpt: "重型遙控式無桿航空器拖車，支援 C-130 等級軍用運輸機及 A320／B737 等窄體客機之地面拖移需求。",
      category: "展覽活動",
      image: mro2026_1,
      dialog: "mro"
    },
    {
      date: "2025年9月18日",
      title: "2025年台北國際航太暨國防工業展（TADTE 2025）",
      excerpt: "",
      category: "展覽活動",
      image: newsTadte,
      dialog: "tadte"
    },
    {
      date: "2025年5月21日",
      title: "TOWFLEXX TF5 飛特立航空 DEMO",
      excerpt: "飛特立航空採用 TOWFLEXX TF5 執行拖機工作，減少拖機作業人員負擔和增加機棚場現有區域飛機停放。",
      category: "產品展示",
      image: newsTowflexxDemo,
      dialog: "towflexx"
    },
    {
      date: "2024年10月7日",
      title: "中華科技大學簽署產學合作,尹航科技有限公司航空人才培育研究案",
      excerpt: "本公司與中華科技大學正式簽署產學合作協議，共同推動航空人才培育研究計畫，結合產業實務與學術研究，培養專業航空技術人才。",
      category: "合作夥伴",
      image: newsPartnership,
      dialog: "partnership"
    },
  ] : [
    {
      date: "2026",
      title: "2026 Singapore MRO Show — TOWFLEXX TF6 Remote-Controlled Tug",
      excerpt: "Heavy-duty remote-controlled towbarless aircraft tug supporting C-130 class military transport aircraft and A320/B737 narrow-body airliner ground towing.",
      category: "Exhibition",
      image: mro2026_1,
      dialog: "mro"
    },
    {
      date: "September 18, 2025",
      title: "2025 Taipei Aerospace & Defense Technology Exhibition (TADTE 2025)",
      excerpt: "",
      category: "Exhibition",
      image: newsTadte,
      dialog: "tadte"
    },
    {
      date: "May 21, 2025",
      title: "TOWFLEXX TF5 Demo at Fly Jet Aviation",
      excerpt: "Fly Jet Aviation adopts TOWFLEXX TF5 for aircraft towing operations, reducing operator workload and increasing hangar parking capacity.",
      category: "Product Demo",
      image: newsTowflexxDemo,
      dialog: "towflexx"
    },
    {
      date: "October 7, 2024",
      title: "Industry-Academia Cooperation with China University of Science and Technology",
      excerpt: "Our company officially signed an industry-academia cooperation agreement with China University of Science and Technology to jointly promote aviation talent cultivation research.",
      category: "Partnership",
      image: newsPartnership,
      dialog: "partnership"
    },
  ];

  const featuredNews = newsItems[0];
  const secondaryNews = newsItems.slice(1, 4);

  const renderNewsCard = (item: typeof newsItems[0], isFeatured = false, isSecondary = false) => (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 bg-card border border-border/50 group relative h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={`relative overflow-hidden bg-muted ${isFeatured ? 'h-72 md:h-96' : isSecondary ? 'h-32' : 'h-40'}`}>
        <img src={typeof item.image === "string" ? item.image : item.image.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-3 left-3 inline-block px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground border border-border rounded text-xs font-semibold tracking-wide">
          {item.category}
        </div>
      </div>
      <CardContent className={`${isFeatured ? 'p-6' : 'p-4'} relative`}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <Calendar size={12} className="text-accent" />
          <span className="font-medium">{item.date}</span>
        </div>
        <h3 className={`${isFeatured ? 'text-xl md:text-2xl' : isSecondary ? 'text-base' : 'text-lg'} font-bold mb-2 text-foreground leading-tight group-hover:text-accent transition-colors duration-300`}>
          {item.title}
        </h3>
        {!isSecondary && (
          <p className={`text-muted-foreground mb-3 ${isFeatured ? 'line-clamp-3 text-sm' : 'line-clamp-2 text-sm'} leading-relaxed`}>
            {item.excerpt}
          </p>
        )}
        <Button 
          variant="link" 
          className="p-0 h-auto text-accent hover:text-accent/80 font-semibold group/btn text-sm"
          onClick={() => {
            if (item.dialog === "mro") {
              setIsMroDialogOpen(true);
            } else if (item.dialog === "tadte") {
              setIsTadteDialogOpen(true);
            } else if (item.dialog === "towflexx") {
              setIsTowflexxDialogOpen(true);
            } else if (item.dialog === "partnership") {
              setIsDialogOpen(true);
            }
          }}
        >
          {t("news.readMore")}
          <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("news.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("news.subtitle")}</p>
        </div>

        {/* Featured and Secondary News */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Featured News - Takes 2 columns */}
            <div className="lg:col-span-2">
              {renderNewsCard(featuredNews, true)}
            </div>
            
            {/* Secondary News - Stacked in 1 column */}
            <div className="flex flex-col gap-6">
              {secondaryNews.map((item, idx) => (
                <div key={idx + 1}>
                  {renderNewsCard(item, false, true)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MroNewsDialog open={isMroDialogOpen} onOpenChange={setIsMroDialogOpen} />
      <NewsDetailDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      <TowflexxNewsDialog open={isTowflexxDialogOpen} onOpenChange={setIsTowflexxDialogOpen} />
      <TadteNewsDialog open={isTadteDialogOpen} onOpenChange={setIsTadteDialogOpen} />
    </section>
  );
};

export default News;
