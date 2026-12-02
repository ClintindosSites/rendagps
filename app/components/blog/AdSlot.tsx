"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

import { adsense, type AdPlacement } from "@/data/adsense";

interface AdSlotProps {
  placement: AdPlacement;
  enabled?: boolean;
  className?: string;
}

// ==========================================
// TIPAGEM DO GOOGLE ADSENSE
// ==========================================

type AdSenseConfig = Record<string, unknown>;

type AdSenseWindow = Window & {
  adsbygoogle?: {
    push: (config: AdSenseConfig) => unknown;
  };
};

// ==========================================
// ALTURA RESERVADA DOS ANÚNCIOS
// ==========================================

const placementHeights: Record<AdPlacement, string> = {
  articleTop: "min-h-[250px]",
  articleMiddle: "min-h-[250px]",
  articleBottom: "min-h-[250px]",
  sidebar: "min-h-[280px]",
  home: "min-h-[250px]",
  blog: "min-h-[250px]",
  tools: "min-h-[250px]",
};

// ==========================================
// PROPRIEDADES DA UNIDADE DE ANÚNCIO
// ==========================================

interface AdUnitProps {
  placement: AdPlacement;
  publisherId: string;
  slotId: string;
  className?: string;
}

// ==========================================
// UNIDADE DE ANÚNCIO
// ==========================================

function AdUnit({
  placement,
  publisherId,
  slotId,
  className = "",
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);

  const initialized = useRef(false);

  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    if (!scriptReady) return;

    if (!adRef.current || initialized.current) {
      return;
    }

    // Evita inicializar novamente a mesma unidade
    if (adRef.current.hasAttribute("data-adsbygoogle-status")) {
      return;
    }

    try {
      const adWindow = window as AdSenseWindow;

      // Inicializa a fila com a tipagem correta
      if (!adWindow.adsbygoogle) {
        const queue: AdSenseConfig[] = [];

        adWindow.adsbygoogle = queue;
      }

      // Evita chamadas duplicadas
      initialized.current = true;

      // Solicita o anúncio
      adWindow.adsbygoogle.push({});
    } catch (error) {
      console.error("Erro ao inicializar anúncio do AdSense:", error);
    }
  }, [scriptReady]);

  return (
    <div
      className={`my-8 w-full min-w-0 ${className}`}
      aria-label="Publicidade"
    >
      {/* Script oficial do Google AdSense */}
      <Script
        id="google-adsense"
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
        crossOrigin="anonymous"
        onReady={() => setScriptReady(true)}
      />

      {/* Identificação da publicidade */}
      <p className="mb-3 text-center text-[10px] font-medium uppercase tracking-widest text-muted">
        Publicidade
      </p>

      {/* Espaço reservado para o anúncio */}
      <div className={`w-full min-w-0 ${placementHeights[placement]}`}>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{
            display: "block",
            width: "100%",
          }}
          data-ad-client={publisherId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function AdSlot({
  placement,
  enabled = true,
  className = "",
}: AdSlotProps) {
  const publisherId = adsense.publisherId;

  const slotId = adsense.slots[placement];

  // Controle global e individual
  if (!adsense.enabled || !enabled) {
    return null;
  }

  // Validação do Publisher ID
  if (!/^ca-pub-\d+$/.test(publisherId)) {
    return null;
  }

  // Validação da unidade de anúncio
  if (!/^\d+$/.test(slotId)) {
    return null;
  }

  return (
    <AdUnit
      key={`${placement}-${publisherId}-${slotId}`}
      placement={placement}
      publisherId={publisherId}
      slotId={slotId}
      className={className}
    />
  );
}
