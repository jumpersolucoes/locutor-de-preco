import type { AnchorHTMLAttributes, MouseEvent } from "react";

import { offer } from "@/config/offer";
import { trackInitiateCheckout } from "@/lib/tracking";

type CheckoutLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function CheckoutLink({ children, onClick, ...props }: CheckoutLinkProps) {
  if (!offer.checkoutUrl) {
    return (
      <span {...props} aria-disabled="true">
        Matrículas abrem em breve
      </span>
    );
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackInitiateCheckout();
    onClick?.(event);
  };

  return (
    <a {...props} href={offer.checkoutUrl} onClick={handleClick}>
      {children}
    </a>
  );
}
