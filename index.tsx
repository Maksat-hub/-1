import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Code2, BarChart3, Sparkles, Wand2, PenTool, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CourseCard } from "@/components/site/CourseCard";
import { useEnroll } from "@/components/site/EnrollDialog";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/ui";
import { courses } from "@/data/courses";
import { teachers } from "@/data/teachers";
import { about, advantages, directions, faq, hero, learningAccent, learningSteps, reviews, studentProjects } from "@/data/home";
import heroImg from "@/assets/hero-students.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cheksyz AI — практические IT-курсы с нуля" },
      { name: "description", content: "Программирование, Data Analytics, AI, Vibe Coding и UI/UX. Реальные проекты, преподаватели-практики и портфолио после обучения." },
      { property: "og:title", content: "Cheksyz AI — практические IT-курсы с нуля" },
      { property: "og:description", content: "Получи востребованные IT-навыки и создай свой первый реальный проект." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const directionIcons = {
  programming: Code2,
  analytics: BarChart3,
  ai: Sparkles,
  vibe: Wand2,
  design: PenTool,
} as const;

function Index() {
  return (
    <>
      <Hero />
      <SkillsMarquee />
      <About />
      <Directions />
      <Courses />
      <Learning />
      <Advantages />
      <Teachers />
      <Projects />
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  );
}

function Hero() {
  const { t } = useLang();
  const { openEnroll } = useEnroll();
  return (
    <section className="surface-ink relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="lime-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-page relative grid items-center gap-10 py-10 md:py-14 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-12">
        <div className="animate-rise flex min-w-0 flex-col gap-5 md:gap-6">
          <span className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-ink-border px-3 py-1.5 text-lime">
            <span className="size-1.5 rounded-full bg-lime" /> {t(hero.eyebrow)}
          </span>
          <h1 className="text-balance text-[clamp(1.75rem,3.6vw,3.5rem)] font-semibold leading-[1.1]">
            {t(hero.titleLead)
              .split(" ")
              .map((word, i) => (
                <span key={i} className={word.includes("-") ? "whitespace-nowrap" : undefined}>
                  {word}{" "}
                </span>
              ))}
            <span className="text-lime">{t(hero.titleAccent)}</span>
          </h1>
          <p className="max-w-xl text-base text-ink-muted md:text-lg">{t(hero.subtitle)}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="lime" size="lg">
              <Link to="/courses">
                {t(ui.chooseCourse)} <ArrowRight />
              </Link>
            </Button>
            <Button variant="inkOutline" size="lg" onClick={() => openEnroll()}>
              {t(ui.enroll)}
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-foreground">
            {hero.facts.map((f) => (
              <li key={f.ru} className="flex items-center gap-1.5">
                <Check className="size-4 text-lime" aria-hidden /> {t(f)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink-border">
            <img
              src={heroImg}
              alt={t(hero.imageAlt)}
              className="aspect-[16/11] w-full object-cover lg:aspect-[4/4.2] lg:max-h-[calc(100svh-9rem)]"
            />
            <div className="absolute left-4 top-4 rounded-2xl bg-lime px-4 py-2.5 text-lime-foreground shadow-lift">
              <p className="font-mono text-[11px] uppercase tracking-wider">{t(hero.badge.label)}</p>
              <p className="font-display text-sm font-semibold md:text-base">{t(hero.badge.value)}</p>
            </div>
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-ink-border bg-ink/85 p-3 backdrop-blur-md sm:absolute sm:inset-x-4 sm:bottom-4 sm:mt-0 md:p-4">
            {hero.stats.map((s) => (
              <div key={s.value} className="min-w-0">
                <dt className="font-display text-xl font-semibold text-lime md:text-2xl">{s.value}</dt>
                <dd className="mt-0.5 text-xs leading-snug text-ink-muted md:text-sm">{t(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function SkillsMarquee() {
  const items = ["Python", "JavaScript", "React", "SQL", "Excel", "Power BI", "ChatGPT", "n8n", "Figma", "Lovable", "Cursor", "Git"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-b border-border bg-lime py-4 text-lime-foreground">
      <div className="animate-marquee flex w-max gap-10 font-display text-lg font-semibold">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10">
            {s} <span aria-hidden>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  const { t } = useLang();
  return (
    <section id="about" className="container-page py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2">
        <SectionHeading eyebrow={t(about.eyebrow)} title={t(about.title)}>
          {t(about.text)}
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2">
          {about.audiences.map((a, i) => (
            <div key={i} className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{t(a.title)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(a.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Directions() {
  const { t } = useLang();
  return (
    <section className="border-y border-border bg-secondary/50 py-20 md:py-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow={t({ ru: "Направления", ky: "Багыттар" })} title={t({ ru: "Выберите, кем хотите стать", ky: "Ким болгуңуз келгенин тандаңыз" })} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {directions.map((d) => {
            const Icon = directionIcons[d.id];
            return (
              <Link
                key={d.id}
                to="/courses"
                search={{ direction: d.id }}
                className="group flex flex-col justify-between gap-10 rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-foreground hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-secondary transition-colors group-hover:bg-lime">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{d.tag}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{t(d.title)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(d.text)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Courses() {
  const { t } = useLang();
  return (
    <section id="courses" className="container-page py-20 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow={t(ui.nav.courses)} title={t({ ru: "Курсы, после которых есть что показать", ky: "Бүткөндөн кийин көрсөтө турган нерсе бар курстар" })} />
        <Button asChild variant="outline" size="lg">
          <Link to="/courses">
            {t(ui.allCourses)} <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.slug} course={c} />
        ))}
      </div>
    </section>
  );
}

function Learning() {
  const { t } = useLang();
  return (
    <section className="surface-ink relative overflow-hidden py-20 md:py-28">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="container-page relative flex flex-col gap-14">
        <SectionHeading inverted eyebrow={t({ ru: "Как проходит обучение", ky: "Окуу кантип өтөт" })} title={t(learningAccent)} />
        <ol className="grid gap-4 md:grid-cols-5">
          {learningSteps.map((s, i) => (
            <li key={i} className={`relative flex flex-col gap-3 rounded-3xl border p-6 ${i === learningSteps.length - 1 ? "border-lime bg-lime text-lime-foreground" : "border-ink-border"}`}>
              <span className={`font-mono text-xs ${i === learningSteps.length - 1 ? "" : "text-lime"}`}>0{i + 1}</span>
              <h3 className="text-xl font-semibold">{t(s.title)}</h3>
              <p className={`text-sm ${i === learningSteps.length - 1 ? "" : "text-ink-muted"}`}>{t(s.text)}</p>
              {i < learningSteps.length - 1 ? (
                <ArrowRight className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-lime md:block" aria-hidden />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Advantages() {
  const { t } = useLang();
  return (
    <section className="container-page py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow={t({ ru: "Преимущества", ky: "Артыкчылыктар" })} title={t({ ru: "Почему учиться в Cheksyz AI", ky: "Эмне үчүн Cheksyz AIда окуу керек" })} />
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {advantages.map((a, i) => (
            <li key={i} className="flex gap-4 border-t border-border pt-5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-lime-foreground">
                <Check className="size-4" />
              </span>
              <div>
                <h3 className="font-sans text-base font-bold tracking-normal">{t(a.title)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(a.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Teachers() {
  const { t } = useLang();
  return (
    <section id="teachers" className="border-y border-border bg-secondary/50 py-20 md:py-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow={t(ui.nav.teachers)} title={t({ ru: "Учитесь у тех, кто делает", ky: "Иштеп жүргөндөрдөн үйрөнүңүз" })} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => {
            const taught = courses.filter((c) => c.teacherId === teacher.id);
            return (
              <article key={teacher.id} className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                <img src={teacher.photo} alt={t(teacher.name)} loading="lazy" className="aspect-square w-full object-cover" />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div>
                    <h3 className="text-lg font-semibold">{t(teacher.name)}</h3>
                    <p className="text-sm text-muted-foreground">{t(teacher.role)}</p>
                  </div>
                  <p className="font-mono text-xs text-foreground">{t(teacher.experience)}</p>
                  <p className="text-sm text-muted-foreground">{t(teacher.bio)}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {taught.map((c) => (
                      <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }} className="rounded-full border border-border px-2.5 py-1 text-xs font-medium hover:border-foreground">
                        {t(c.title)}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const { t } = useLang();
  return (
    <section id="results" className="container-page py-20 md:py-28">
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow={t({ ru: "Проекты студентов", ky: "Студенттердин долбоорлору" })} title={t({ ru: "Что я реально смогу сделать после курса?", ky: "Курстан кийин мен чындап эмне жасай алам?" })}>
          {t({ ru: "Сайты, веб-приложения, дашборды, аналитика, AI-инструменты и дизайн — вот работы наших студентов.", ky: "Сайттар, веб-тиркемелер, дашборддор, аналитика, AI-куралдар жана дизайн — студенттерибиздин иштери." })}
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {studentProjects.map((p, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-3xl border border-border bg-card">
              <img src={p.image} alt={t(p.title)} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <figcaption className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold">{t(p.title)}</p>
                  <p className="text-sm text-muted-foreground">{t(p.author)}</p>
                </div>
                <span className="shrink-0 rounded-full bg-lime px-3 py-1 font-mono text-xs text-lime-foreground">{t(p.type)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const { t } = useLang();
  return (
    <section className="border-y border-border bg-secondary/50 py-20 md:py-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow={t({ ru: "Отзывы", ky: "Пикирлер" })} title={t({ ru: "Истории наших выпускников", ky: "Бүтүрүүчүлөрүбүздүн окуялары" })} />
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <blockquote key={i} className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-card">
              <Quote className="size-7 text-muted-foreground" aria-hidden />
              <p className="text-lg leading-relaxed">{t(r.text)}</p>
              <footer className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-border pt-5">
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-muted-foreground">{t(r.course)}</p>
                </div>
                <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-ink-foreground">→ {t(r.result)}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { t } = useLang();
  return (
    <section id="faq" className="container-page py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow="FAQ" title={t({ ru: "Частые вопросы", ky: "Көп берилүүчү суроолор" })} />
        <Accordion type="single" collapsible className="w-full">
          {faq.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="py-5 text-left text-lg font-semibold hover:no-underline">{t(f.q)}</AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">{t(f.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  const { t } = useLang();
  const { openEnroll } = useEnroll();
  return (
    <section className="container-page pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-lime p-10 text-lime-foreground md:p-16">
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
              {t({ ru: "Начните свой путь в IT уже в этом месяце", ky: "IT жолуңузду ушул айда баштаңыз" })}
            </h2>
            <p className="mt-4 text-lg">
              {t({ ru: "Оставьте заявку — поможем выбрать направление и ответим на все вопросы.", ky: "Өтүнмө калтырыңыз — багыт тандоого жардам берип, бардык суроолорго жооп беребиз." })}
            </p>
          </div>
          <Button variant="default" size="xl" onClick={() => openEnroll()}>
            {t(ui.enrollCourse)} <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
