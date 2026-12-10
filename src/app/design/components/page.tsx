import type { Metadata } from "next";
import { OverlayDemos } from "@/components/features/design/ComponentDemos";
import { CategoryTile } from "@/components/blocks/CategoryTile";
import { Carousel } from "@/components/blocks/Carousel";
import { ProductCard } from "@/components/blocks/ProductCard";
import { ProductCardSkeleton } from "@/components/blocks/ProductCardSkeleton";
import { SiteHeader } from "@/components/blocks/SiteHeader";
import { StickyActionBar } from "@/components/blocks/StickyActionBar";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, ChoiceGroup, Radio, Switch } from "@/components/ui/Choice";
import { Chip, RemovableChip } from "@/components/ui/Chip";
import { EmptyState, ErrorState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { NumberStepper } from "@/components/ui/NumberStepper";
import { Notice } from "@/components/ui/Notice";
import { Pagination } from "@/components/ui/Pagination";
import { Popover } from "@/components/ui/Popover";
import { PriceTag } from "@/components/ui/PriceTag";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { StockStatus } from "@/components/ui/StockStatus";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { Tabs } from "@/components/ui/Tabs";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { ToastProvider } from "@/components/ui/Toast";
import { Tooltip } from "@/components/ui/Tooltip";
import "../design.css";
import "./components.css";

export const metadata: Metadata = {
  title: "اجزای طراحی (داخلی)",
  robots: { index: false, follow: false },
};

const STATES = ["default", "hover", "focus", "active"] as const;
const state = (s: (typeof STATES)[number]) => (s === "default" ? {} : { "data-ds-state": s });

const nav = [
  { label: "سینک", href: "/category/sinks", children: [{ label: "سینک توکار", href: "/category/sinks", description: "برای کابینت‌های استاندارد" }, { label: "سینک روکار", href: "/category/sinks" }] },
  { label: "هود", href: "/category/hoods" },
  { label: "اجاق گاز", href: "/category/cooktops" },
  { label: "تماس", href: "/contact" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  return (
    <ToastProvider>
      <div className="ds ds-design ds-showcase">
        <div className="ds-wrap">
          <header className="ds-design__head">
            <h1>اجزای رابط</h1>
            <p>هر جزء با همه‌ی حالت‌هایش نمایش داده شده است. حالت‌های «شناور»، «فوکوس» و «فشرده» با ویژگی داده‌ای اجبار شده‌اند تا بدون موس هم دیده شوند.</p>
          </header>

          <Block id="c-button" title="دکمه">
            {(["primary", "secondary", "text"] as const).map((variant) => (
              <div key={variant} className="ds-demo-row" role="group" aria-label={variant}>
                {STATES.map((s) => (
                  <Button key={s} variant={variant} {...state(s)}>
                    {s}
                  </Button>
                ))}
                <Button variant={variant} disabled>
                  disabled
                </Button>
                <Button variant={variant} loading>
                  loading
                </Button>
                <Button variant={variant} icon="phone">
                  تماس
                </Button>
                <Button variant={variant} icon="phone" label="تماس" />
              </div>
            ))}
            <div className="ds-demo-row">
              <Button size="s">کوچک</Button>
              <Button size="m">متوسط</Button>
              <Button size="l">بزرگ</Button>
              <ButtonLink href="/contact" variant="secondary">
                پیوند شبیه دکمه
              </ButtonLink>
            </div>
            <div className="ds-demo-dark ds-dark" role="group" aria-label="dark surface">
              <Button>اصلی</Button>
              <Button variant="secondary">ثانویه</Button>
              <Button variant="text">متنی</Button>
            </div>
          </Block>

          <Block id="c-chip" title="چیپ، نشان و وضعیت موجودی">
            <div className="ds-demo-row">
              {STATES.map((s) => (
                <Chip key={s} {...state(s)}>
                  {s}
                </Chip>
              ))}
              <Chip selected count={12}>
                انتخاب‌شده
              </Chip>
              <Chip disabled>غیرفعال</Chip>
              <RemovableChip>سینک استیل</RemovableChip>
              <Badge>جدید</Badge>
              <Badge tone="inverse">نمونه</Badge>
            </div>
            <div className="ds-demo-row">
              <StockStatus state="in-stock" />
              <StockStatus state="on-order" detail="۳ تا ۷ روز" />
              <StockStatus state="out-of-stock" />
            </div>
          </Block>

          <Block id="c-form" title="فرم">
            <div className="ds-demo-grid">
              <TextInput label="نام" hint="نام و نام خانوادگی" autoComplete="name" />
              <TextInput label="شماره تماس" ltr inputMode="tel" placeholder="09123456789" />
              <TextInput label="ایمیل" optional ltr type="email" />
              <TextInput label="عرض" unit="سانتی‌متر" ltr inputMode="numeric" />
              <TextInput label="شماره تماس" ltr error="شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد." defaultValue="۰۹۱" />
              <TextInput label="غیرفعال" disabled defaultValue="مقدار ثابت" />
              <Select label="دسته" defaultValue="">
                <option value="" disabled>
                  انتخاب کنید
                </option>
                <option>سینک</option>
                <option>هود</option>
              </Select>
              <Textarea label="توضیحات" hint="مدل یا اندازه‌ی کابینت را بنویسید" rows={3} />
              <NumberStepper label="تعداد" min={1} max={20} defaultValue={1} />
              <RangeSlider label="حداکثر قیمت" min={1} max={100} defaultValue={40} unit="میلیون تومان" />
              <ChoiceGroup legend="نحوه‌ی دریافت">
                <Radio name="get" defaultChecked>
                  دریافت از فروشگاه
                </Radio>
                <Radio name="get">ارسال با پیک</Radio>
              </ChoiceGroup>
              <ChoiceGroup legend="گزینه‌ها" error="حداقل یک گزینه را انتخاب کنید.">
                <Checkbox name="o1">نصب</Checkbox>
                <Checkbox name="o2" defaultChecked>
                  گارانتی
                </Checkbox>
                <Switch name="o3">اطلاع از موجود شدن</Switch>
              </ChoiceGroup>
            </div>
          </Block>

          <Block id="c-feedback" title="بازخورد">
            <div className="ds-demo-grid">
              <Notice tone="info" title="نمونه">
                قیمت‌ها نمونه‌اند.
              </Notice>
              <Notice tone="success" title="ثبت شد">
                درخواست شما ثبت شد.
              </Notice>
              <Notice tone="warning" title="موجودی کم">
                فقط ۲ عدد مانده است.
              </Notice>
              <Notice tone="error" title="ارسال نشد">
                اینترنت را بررسی و دوباره امتحان کنید.
              </Notice>
            </div>
            <div className="ds-demo-grid">
              <EmptyState title="محصولی پیدا نشد" action={<Button variant="secondary">پاک کردن فیلترها</Button>}>
                فیلترها را کم کنید یا نام دیگری جستجو کنید.
              </EmptyState>
              <ErrorState title="صفحه بارگذاری نشد" action={<Button variant="secondary">تلاش دوباره</Button>}>
                اتصال قطع شد. اینترنت را بررسی کنید.
              </ErrorState>
              <div className="ds-demo-center">
                <SuccessCheck />
              </div>
              <div className="ds-demo-stack" aria-busy="true">
                <Skeleton height="1.5rem" width="60%" />
                <Skeleton height="1rem" />
                <Skeleton height="1rem" width="80%" />
              </div>
            </div>
            <OverlayDemos />
          </Block>

          <Block id="c-overlay" title="لایه‌های شناور">
            <div className="ds-demo-row">
              <Popover label="راهنمای اندازه">
                <p>عرض سینک را از داخل کابینت اندازه بگیرید، نه از روی لبه‌ی سنگ.</p>
              </Popover>
              <Tooltip text="ذخیره در فهرست">
                <Button variant="secondary" icon="list" label="ذخیره در فهرست" />
              </Tooltip>
              <span className="ds-tooltip-open">
                <span className="ds-tooltip" data-ds-state="open">
                  <Button variant="secondary" icon="compare" label="مقایسه" />
                  <span role="tooltip" className="ds-tooltip__bubble">
                    مقایسه (نمایش اجباری)
                  </span>
                </span>
              </span>
            </div>
          </Block>

          <Block id="c-nav" title="ناوبری">
            <BreadcrumbNav
              items={[
                { name: "خانه", path: "/" },
                { name: "سینک", path: "/category/sinks" },
                { name: "سینک توکار دو لگنه", path: "/product/x" },
              ]}
            />
            <div className="ds-demo-frame">
              <SiteHeader navLabel="منوی نمونه" brand={<strong>اندازه</strong>} items={nav} actions={<Button size="s" variant="secondary" icon="search" label="جستجو" />} />
            </div>
            <Tabs
              label="اطلاعات محصول"
              items={[
                { id: "a", label: "مشخصات", panel: <p>ابعاد و جنس.</p> },
                { id: "b", label: "نصب", panel: <p>نیاز به نصب حرفه‌ای دارد.</p> },
                { id: "c", label: "گارانتی", panel: <p>گارانتی فروشگاه.</p> },
              ]}
            />
            <Accordion
              exclusive
              items={[
                { id: "1", title: "ارسال به شهرستان", content: "ارسال با باربری انجام می‌شود." },
                { id: "2", title: "گارانتی", content: "گارانتی معتبر با شماره‌ی سریال." },
              ]}
            />
            <Pagination page={5} pageCount={12} href={(p) => `/products?page=${p}`} />
            <div className="ds-demo-frame ds-demo-frame--bar">
              <StickyActionBar label="اقدام اصلی">
                <ButtonLink href="tel:+98" icon="phone" fullWidth>
                  تماس با فروشگاه
                </ButtonLink>
              </StickyActionBar>
            </div>
          </Block>

          <Block id="c-cards" title="کارت‌ها و کاروسل">
            <div className="ds-demo-grid ds-demo-grid--cards">
              <ProductCard
                product={{ href: "/product/x", name: "سینک توکار دو لگنه استیل", brand: "نمونه", facts: "۸۰ × ۵۰ × ۲۰ سانتی‌متر", price: 8450000, stock: "in-stock" }}
                visual={<Icon name="sink" size={64} />}
                actions={<Button size="s" variant="text" icon="list">ذخیره</Button>}
              />
              <ProductCard
                product={{ href: "/product/y", name: "هود شیشه‌ای مورب", brand: "نمونه", price: null, stock: "on-order" }}
                visual={<Icon name="hood" size={64} />}
                actions={<Button size="s" variant="text" icon="list">ذخیره</Button>}
              />
              <ProductCard product={{ href: "/product/z", name: "اجاق گاز صفحه‌ای", brand: "نمونه", price: 12900000, stock: "out-of-stock" }} visual={<Icon name="cooktop" size={64} />} />
              <ProductCardSkeleton />
              <CategoryTile href="/category/ovens" name="فر" summary="توکار و رومیزی" icon="oven" count="۱۲ محصول" />
              <CategoryTile href="/category/ovens" name="فر (فعال)" summary="حالت نمایش شناور" icon="oven" count="۱۲ محصول" forceOn />
              <div className="ds-demo-price">
                <PriceTag amount={8450000} size="l" />
                <PriceTag amount={null} />
              </div>
            </div>
            <Carousel label="محصولات پرفروش">
              {["sink", "hood", "oven", "cooktop", "faucet", "hardware"].map((n) => (
                <ProductCard key={n} product={{ href: "/", name: `نمونه ${n}`, brand: "نمونه", price: 5000000, stock: "in-stock" }} visual={<Icon name={n as "sink"} size={56} />} />
              ))}
            </Carousel>
          </Block>
        </div>
      </div>
    </ToastProvider>
  );
}
