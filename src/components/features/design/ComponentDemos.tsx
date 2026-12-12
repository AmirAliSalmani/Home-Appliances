"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";

/** Interactive demos that need state: they exist only on the internal /design/components page. */
export function OverlayDemos() {
  const [dialog, setDialog] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const toast = useToast();
  return (
    <div className="ds-demo-row">
      <Button variant="secondary" onClick={() => setDialog(true)}>
        باز کردن پنجره
      </Button>
      <Button variant="secondary" onClick={() => setDrawer(true)}>
        باز کردن کشو
      </Button>
      <Button variant="secondary" onClick={() => toast.show("فهرست شما ذخیره شد")}>
        پیام موفقیت
      </Button>
      <Button variant="secondary" onClick={() => toast.show("ارسال نشد. اینترنت را بررسی و دوباره امتحان کنید.", "error")}>
        پیام خطا
      </Button>

      <Dialog
        open={dialog}
        onClose={() => setDialog(false)}
        title="حذف از فهرست"
        footer={
          <>
            <Button variant="text" onClick={() => setDialog(false)}>
              انصراف
            </Button>
            <Button onClick={() => setDialog(false)}>حذف</Button>
          </>
        }
      >
        <p>این کالا از فهرست شما برداشته می‌شود. هر وقت خواستید دوباره اضافه‌اش کنید.</p>
      </Dialog>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title="فیلتر محصولات" variant="drawer" footer={<Button onClick={() => setDrawer(false)}>نمایش نتیجه‌ها</Button>}>
        <p>اینجا فیلترها قرار می‌گیرند. کشو با Escape، دکمه‌ی بستن یا کلیک بیرون از آن بسته می‌شود.</p>
      </Dialog>
    </div>
  );
}
