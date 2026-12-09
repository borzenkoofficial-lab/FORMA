"use client";

import { useState, type FormEvent } from "react";

const services = [
  {
    number: "01",
    slug: "demontazh",
    title: "Демонтаж",
    description: "Стяжка, стены, перегородки, напольные покрытия и полный демонтаж отделки.",
    tags: ["Стяжка и бетон", "Стены и перегородки", "Отделка"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
  },
  {
    number: "02",
    slug: "elektromontazh",
    title: "Электромонтаж",
    description: "Прокладка кабеля, сборка и монтаж электрощитов, розетки и освещение.",
    tags: ["Электрощиты", "Кабельные линии", "Электрика под ключ"],
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85"
  },
  {
    number: "03",
    slug: "otdelka",
    title: "Отделочные работы",
    description: "Подготовка поверхностей, грунтование, покраска стен и укладка ламината.",
    tags: ["Покраска", "Грунтовка", "Ламинат"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
  }
];

const projects = [
  { title: "Демонтаж помещений", type: "ДЕМОНТАЖ", area: "Коммерческие и частные объекты", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85" },
  { title: "Подготовка основания", type: "ДЕМОНТАЖ / ПОДГОТОВКА", area: "Полы и бетонные основания", image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1200&q=85" },
  { title: "Монтаж и отделка", type: "ОТДЕЛКА", area: "Внутренние работы", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85" }
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleLeadSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSending(true);
    setFormError("");
    try {
      const response = await fetch("/api/leads", { method: "POST", body: new FormData(event.currentTarget) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Не удалось отправить заявку. Попробуйте ещё раз.");
      setFormSent(true);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Ошибка отправки. Попробуйте ещё раз.");
    } finally {
      setFormSending(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="FORMA — на главную">FORMA<span>.</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Основная навигация">
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#approach" onClick={closeMenu}>Подход</a>
          <a href="#projects" onClick={closeMenu}>Объекты</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
        <div className="header-right">
          <span className="header-location"><i /> Москва и область</span>
          <a className="header-cta" href="#contacts">Обсудить объект <ArrowUpRight /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>СТРОИТЕЛЬНАЯ БРИГАДА / МОСКВА</span>
          <span>РАБОТАЕМ НАПРЯМУЮ С ЗАКАЗЧИКОМ</span>
        </div>
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> СВОЯ КОМАНДА. СВОЯ ОТВЕТСТВЕННОСТЬ.</p>
          <h1>НЕ ПЕРЕДАЁМ<br />ЗАКАЗЫ. <em>ДЕЛАЕМ</em><br />САМИ<span className="orange-dot">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-description">Демонтаж, электромонтаж и отделочные работы.<br />Вы общаетесь напрямую с теми, кто выполняет работу.</p>
            <a className="round-link" href="#services" aria-label="Посмотреть услуги"><span>↓</span></a>
          </div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>04</span></div>
        <div className="hero-note">ОТ ПЕРВОГО ВЫЕЗДА<br />ДО СДАЧИ ОБЪЕКТА</div>
      </section>

      <section className="proof-strip">
        <div className="proof-intro">КАК МЫ РАБОТАЕМ</div>
        <div className="proof-item"><b>01</b><span>Прямой контакт<br />с исполнителями</span></div>
        <div className="proof-item"><b>02</b><span>Личное участие<br />на объекте</span></div>
        <div className="proof-item"><b>03</b><span>Контроль каждого<br />этапа работ</span></div>
        <div className="proof-item"><b>04</b><span>Ответственность<br />за результат</span></div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> ЧТО МЫ ДЕЛАЕМ</p><h2>РАБОТЫ,<br /><em>КОТОРЫЕ</em> МЫ<br />ВЫПОЛНЯЕМ.</h2></div>
          <p className="section-aside">Основные направления нашей работы.<br />Без лишних звеньев между вами<br />и мастерами на объекте.</p>
        </div>
        <div className="services-layout">
          <div className="service-list">
            {services.map((service, index) => (
              <button className={activeService === index ? "service-row active" : "service-row"} key={service.number} onMouseEnter={() => setActiveService(index)} onFocus={() => setActiveService(index)} onClick={() => setActiveService(index)}>
                <span className="service-number">{service.number}</span>
                <span className="service-title">{service.title}</span>
                <span className="service-arrow"><ArrowUpRight /></span>
              </button>
            ))}
          </div>
          <div className="service-feature" key={services[activeService].number}>
            <div className="service-photo" style={{ backgroundImage: "url('" + services[activeService].image + "')" }} />
            <div className="service-feature-overlay" />
            <div className="service-feature-content">
              <span className="service-kicker">НАПРАВЛЕНИЕ / {services[activeService].number}</span>
              <h3>{services[activeService].title}</h3>
              <p>{services[activeService].description}</p>
              <div className="service-tags">{services[activeService].tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="service-actions"><a href={"/services/" + services[activeService].slug} className="text-link">Подробнее об услуге <ArrowUpRight /></a><a href="#contacts" className="service-discuss">Обсудить задачу</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className="statement" id="approach">
        <div className="statement-top"><span>02 / НАШ ПОДХОД</span><span>FORMA — РАБОТАЕМ ЛИЧНО</span></div>
        <p className="statement-label">НЕ АГРЕГАТОР. НЕ ПОСРЕДНИК.</p>
        <h2>ВЫ ЗНАЕТЕ,<br />КТО <em>ДЕЛАЕТ</em><br />ВАШ ОБЪЕКТ<span>.</span></h2>
        <div className="statement-bottom"><p>Мы — частная бригада. Сами выезжаем на объект, оцениваем объём работ, организуем процесс и выполняем задачи своей командой.</p><a href="#contacts" className="statement-link">ПОЗНАКОМИТЬСЯ И ОБСУДИТЬ ОБЪЕКТ <ArrowUpRight /></a></div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading projects-heading">
          <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> ПРАКТИКА, А НЕ ОБЕЩАНИЯ</p><h2>НАШИ<br /><em>ОБЪЕКТЫ.</em></h2></div>
          <p className="section-aside">Показываем реальные работы,<br />процесс и результат. Здесь будут<br />наши фотографии с объектов.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={"project-card project-" + index} key={project.title}>
              <div className="project-image" style={{ backgroundImage: "url('" + project.image + "')" }}><span className="project-number">0{index + 1}</span><span className="project-open"><ArrowUpRight /></span></div>
              <div className="project-meta"><span>{project.type}</span><span>{project.area}</span></div>
              <h3>{project.title}</h3>
            </article>
          ))}
        </div>
        <p className="projects-disclaimer">Фотографии на этом этапе — визуальные заглушки. Перед публикацией заменим их реальными фотографиями вашей бригады и объектов.</p>
      </section>

      <section className="contact-section" id="contacts">
        <div className="contact-left">
          <p className="eyebrow"><span className="eyebrow-line" /> ЕСТЬ ЗАДАЧА?</p>
          <h2>ДАВАЙТЕ<br /><em>ОБСУДИМ</em><br />ОБЪЕКТ<span>.</span></h2>
          <p className="contact-copy">Расскажите, что нужно сделать. Можно сразу приложить фотографии или план — так мы быстрее поймём задачу.</p>
          <div className="contact-location"><span className="location-dot" /> МОСКВА И МОСКОВСКАЯ ОБЛАСТЬ</div>
        </div>
        <form className="contact-form" onSubmit={handleLeadSubmit}>
          {formSent ? (
            <div className="form-success"><span>✓</span><h3>ЗАЯВКА ОТПРАВЛЕНА</h3><p>Данные переданы команде FORMA. Мы свяжемся с вами по указанному телефону.</p><button type="button" onClick={() => setFormSent(false)}>Отправить ещё одну заявку</button></div>
          ) : (
            <>
              <label>КАК К ВАМ ОБРАЩАТЬСЯ<input required name="name" minLength={2} maxLength={80} placeholder="Ваше имя" autoComplete="name" /></label>
              <label>ТЕЛЕФОН<input required name="phone" type="tel" maxLength={30} placeholder="+7 (___) ___-__-__" autoComplete="tel" /></label>
              <label>ЧТО НУЖНО СДЕЛАТЬ<select name="service" defaultValue="" required><option value="" disabled>Выберите направление</option><option>Демонтаж</option><option>Электромонтаж</option><option>Отделочные работы</option><option>Несколько видов работ</option><option>Другое</option></select></label>
              <label>КОРОТКО О ЗАДАЧЕ<textarea name="message" rows={3} maxLength={3000} placeholder="Адрес, площадь, сроки и детали объекта" /></label>
              <label className="file-field">ФОТОГРАФИИ ИЛИ ПЛАН ОБЪЕКТА<input name="attachment" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" /></label>
              <label className="honeypot" aria-hidden="true">Не заполняйте это поле<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <label className="consent-field"><input type="checkbox" name="consent" value="yes" required /> <span>Согласен(на) на обработку персональных данных для ответа на заявку.</span></label>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <button className="submit-button" type="submit" disabled={formSending}>{formSending ? "Отправляем…" : "Отправить заявку"} <ArrowUpRight /></button>
              <p className="form-note">Не прикладывайте документы с платёжными данными и другой конфиденциальной информацией. Перед публичным запуском добавим политику оператора с его юридическими реквизитами.</p>
            </>
          )}
        </form>
      </section>

      <footer className="footer">
        <a className="wordmark footer-logo" href="#top">FORMA<span>.</span></a>
        <span>ЧАСТНАЯ СТРОИТЕЛЬНАЯ БРИГАДА</span>
        <span>МОСКВА / МОСКОВСКАЯ ОБЛАСТЬ</span>
        <a href="#top" className="back-top">НАВЕРХ ↑</a>
        <small>© {new Date().getFullYear()} FORMA. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</small>
      </footer>
    </main>
  );
}
