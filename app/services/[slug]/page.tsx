import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const services = {
  demontazh: {
    number: "01",
    title: "Демонтаж",
    lead: "Демонтажные работы для частных и коммерческих помещений — от отдельных конструкций до комплексной подготовки пространства.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85",
    scope: ["Демонтаж стяжки и бетонных оснований", "Разбор стен и перегородок", "Снятие напольных покрытий", "Демонтаж старой отделки"],
    note: "Состав работ, технология и последовательность определяются после осмотра объекта и согласования задачи."
  },
  stroitelstvo: {
    number: "02",
    title: "Строительные работы",
    lead: "Общестроительные и монтажные задачи для помещений и коммерческих объектов — в рамках согласованного состава работ.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=85",
    scope: ["Общестроительные работы", "Монтажные работы", "Подготовка помещений и оснований", "Комплекс задач по согласованному перечню"],
    note: "Точный состав работ, материалы и последовательность фиксируются после обсуждения задачи и осмотра объекта."
  },
  otdelka: {
    number: "03",
    title: "Отделочные работы",
    lead: "Подготовка поверхностей и внутренняя отделка помещений с понятной последовательностью работ и контролем результата.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85",
    scope: ["Подготовка и грунтование поверхностей", "Покраска стен", "Укладка ламината", "Подготовительные отделочные работы"],
    note: "Перечень операций, материалы и требования к финишному качеству фиксируются до начала работ."
  },
  sborka: {
    number: "04",
    title: "Монтаж и сборка",
    lead: "Сборка мебели и сопутствующие монтажные задачи на объекте по согласованному перечню.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    scope: ["Сборка мебели", "Монтаж элементов интерьера", "Сопутствующие работы на объекте", "Проверка результата после сборки"],
    note: "Возможность выполнения и состав работ уточняются по типу мебели, объёму и условиям на объекте."
  }
} satisfies Record<string, {
  number: string; title: string; lead: string; image: string; scope: string[]; note: string;
}>;

type ServiceSlug = keyof typeof services;

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in services)) return {};
  const service = services[slug as ServiceSlug];
  return {
    title: `${service.title} в Москве и области — FORMA`,
    description: service.lead
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in services)) notFound();
  const service = services[slug as ServiceSlug];

  return (
    <main className="service-page">
      <header className="header service-page-header">
        <Link className="wordmark" href="/">FORMA<span>.</span></Link>
        <nav className="nav service-page-nav" aria-label="Навигация">
          <Link href="/#services">Услуги</Link>
          <Link href="/#about">Подход</Link>
          <Link href="/#work">Объекты</Link>
        </nav>
        <div className="header-right">
          <span className="header-location"><i /> Москва и область</span>
          <Link className="header-cta" href="/#contact">Обсудить объект <span aria-hidden="true" className="arrow">↗</span></Link>
        </div>
      </header>

      <section className="service-page-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(13,15,16,.88),rgba(13,15,16,.28)),url('${service.image}')` }}>
        <div className="service-page-topline"><span>УСЛУГИ / {service.number}</span><span>МОСКВА И МОСКОВСКАЯ ОБЛАСТЬ</span></div>
        <div className="service-page-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> FORMA — СВОЯ БРИГАДА</p>
          <h1>{service.title}<span>.</span></h1>
          <p>{service.lead}</p>
          <Link className="service-page-cta" href="/#contacts">Обсудить задачу <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-page-index">{service.number} <span /> 04</div>
      </section>

      <section className="service-page-content">
        <div className="service-page-intro">
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> СОСТАВ РАБОТ</p>
          <h2>ЧТО МОЖЕМ<br /><em>ВЫПОЛНИТЬ</em></h2>
        </div>
        <div className="service-scope">
          {service.scope.map((item, index) => (
            <div className="service-scope-row" key={item}>
              <span>0{index + 1}</span><h3>{item}</h3><span aria-hidden="true">↗</span>
            </div>
          ))}
          <p className="service-scope-note">{service.note}</p>
        </div>
      </section>

      <section className="service-page-bottom">
        <div><p className="eyebrow"><span className="eyebrow-line" /> ПРЯМОЙ КОНТАКТ С ИСПОЛНИТЕЛЯМИ</p><h2>ЕСТЬ<br /><em>ОБЪЕКТ?</em></h2></div>
        <div><p>Опишите задачу, укажите адрес и примерный объём. Обсудим детали и договоримся об осмотре.</p><Link href="/#contacts" className="service-page-cta">Связаться с FORMA <span aria-hidden="true">↗</span></Link></div>
      </section>

      <footer className="footer">
        <Link className="wordmark footer-logo" href="/">FORMA<span>.</span></Link>
        <span>ЧАСТНАЯ СТРОИТЕЛЬНАЯ БРИГАДА</span>
        <span>МОСКВА / МОСКОВСКАЯ ОБЛАСТЬ</span>
        <Link href="/" className="back-top">НА ГЛАВНУЮ ↑</Link>
        <small>© {new Date().getFullYear()} FORMA. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</small>
      </footer>
    </main>
  );
}
