import type { Metadata } from "next";
import Link from "next/link";

import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PageHeading } from "@/components/site/page-heading";
import { getStoreInfo } from "@/lib/api";

import styles from "@/components/site/storefront.module.css";

export const metadata: Metadata = { title: "Ödeme", robots: { index: false } };

// Odeme acik/kapali ve test modu bilgisi sunucudan; her istekte taze
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const store = await getStoreInfo();

  return (
    <div className={`${styles.container} ${styles.page}`}>
      <PageHeading
        eyebrow="Alışverişin"
        title={store?.checkout?.enabled ? "Ödeme" : "Teslimat ve ödeme"}
        meta={store?.checkout?.enabled ? "Adres bilgilerini gir, ödemeni iyzico güvencesiyle tamamla." : undefined}
      />
      <div className="mt-8">
        {store?.checkout ? (
          <CheckoutForm store={store} />
        ) : (
          <div className={styles.emptyState}>
            <h2>Mağaza bilgileri yüklenemedi</h2>
            <p>Lütfen kısa bir süre sonra tekrar deneyin.</p>
            <Link href="/sepet" className={styles.textLink}>Sepete dön</Link>
          </div>
        )}
      </div>
    </div>
  );
}
