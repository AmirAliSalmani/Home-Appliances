"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { formatNumber } from "@/lib/persian";

/** The sheet itself. Kept in its own file so its code is only downloaded when someone opens the filters. */
export default function FilterSheetDialog({ open, onClose, count, children }: { open: boolean; onClose: () => void; count: number; children: ReactNode }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="فیلتر محصولات"
      variant="sheet"
      footer={
        <Button fullWidth onClick={onClose}>
          نمایش {formatNumber(count)} محصول
        </Button>
      }
    >
      {children}
    </Dialog>
  );
}
