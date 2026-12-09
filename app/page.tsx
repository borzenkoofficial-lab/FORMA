"use client";

import { useState, type FormEvent } from "react";

const services = [
  { number: "01", slug: "demontazh", title: "Демонтаж", lead: "Аккуратно разбираем то, что должно уступить место новому.", detail: "Стяжка, бетон, стены, перегородки и полный демонтаж отделки.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85", tags: ["Бетон и стяжка", "Стены и перегородки", "Демонтаж отделки"] },
  { number: "02", slug: "stroitelstvo", title: "Строительные работы", lead: "Берём в работу согласованный комплекс строительных задач.", detail: "Общестроительные и монтажные работы по составу проекта.", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85", tags: ["Общестроительные работы", "Монтаж", "Подготовка объекта"] },
  { number: "03", slug: "otdelka", title: "Отделка", lead: "Доводим помещение до чистого, аккуратного результата.", detail: "Подготовка поверхностей, покраска и укладка напольных покрытий.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85", tags: ["Подготовка", "Покраска", "Напольные покрытия"] },
  { number: "04", slug: "sborka", title: "Монтаж и сборка", lead: "Выполняем монтажные задачи и сборку на объекте.", detail: "Сборка мебели и сопутствующие работы по согласованному перечню.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85", tags: ["Сборка мебели", "Монтаж", "Работы на объекте"] }
];

const processSlides = [
  { number: "01", title: "Осмотр", kicker: "СНАЧАЛА РАЗБИРАЕМСЯ", copy: "Выезжаем на объект, изучаем задачу и фиксируем исходные условия.", side: "ОБЪЕКТ / АНАЛИЗ", mark: "01" },
  { number: "02", title: "Подготовка", kicker: "ПЛАНИРУЕМ ПРОЦЕСС", copy: "Согласовываем состав работ, последовательность этапов и организацию площадки.", side: "ПЛАН / РЕСУРСЫ", mark: "02" },
  { number: "03", title: "Выполнение", kicker: "РАБОТАЕМ НА ОБЪЕКТЕ", copy: "Выполняем согласованный объём работ и держим связь по ходу процесса.", side: "КОМАНДА / ДЕЙСТВИЕ", mark: "03" },
  { number: "04", title: "Контроль", kicker: "ПРОВЕРЯЕМ РЕЗУЛЬТАТ", copy: "Проверяем выполненные этапы и передаём результат заказчику.", side: "КАЧЕСТВО / СДАЧА", mark: "04" }
];

const projects = [
  { title: "Демонтаж помещений", type: "ДЕМОНТАЖ", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1500&q=85" },
  { title: "Подготовка основания", type: "ПОДГОТОВКА", image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1000&q=85" },
  { title: "Внутренняя отделка", type: "ОТДЕЛКА", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85" }
];

function Arrow() { return <span aria-hidden="true" className="arrow-mark">↗</span>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);\n  const [activeSlide, setActiveSlide] = useState(0);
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
    } finally { setFormSending(false); }
  }

  const closeMenu = () => setMenuOpen(false);
  const active = services[activeService];\n  const slide = processSlides[activeSlide];\n  const moveSlide = (direction: number) => setActiveSlide((current) => (current + direction + processSlides.length) % processSlides.length);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu}>forma<span>®</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen}><span /><span /></button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Основная навигация">
          <a href="#services" onClick={closeMenu}>Направления</a><a href="#about" onClick={closeMenu}>О подходе</a><a href="#work" onClick={closeMenu}>Практика</a>
        </nav>
        <div className="header-end"><span className="header-city">Москва · Московская область</span><a className="header-contact" href="#contact">Обсудить проект <Arrow /></a></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="overline"><span className="overline-dot" /> СТРОИТЕЛЬНАЯ КОМАНДА / МОСКВА</div>
          <h1>Пространство<br />начинается <i>с дела.</i></h1>
          <p className="hero-lead">Демонтаж, строительные и отделочные работы, монтаж и сборка. Работаем своей командой — от первого осмотра до завершения работ.</p>
          <div className="hero-actions"><a className="button-primary" href="#contact">Обсудить задачу <Arrow /></a><a className="quiet-link" href="#services">Наши направления <span>↓</span></a></div>
          <div className="hero-footnote"><span>01 — 03</span><span>СВОЯ БРИГАДА. ПРЯМОЙ КОНТАКТ.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" />
          <div className="photo-caption"><span>FORMA / WORK IN PROGRESS</span><span>МОСКВА, 2026</span></div>
          <div className="hero-stamp"><span>F</span><small>FORM<br/>FOLLOWS<br/>FUNCTION</small></div>
        </div>
      </section>

      <section className="intro-band">
        <p>НЕ ПОСРЕДНИКИ.<br/><em>НЕ ПЕРЕДАЁМ ЗАКАЗЫ.</em></p>
        <div><span className="intro-line" /><p>Вы общаетесь напрямую с командой, которая оценивает объём, организует процесс и выполняет работу на объекте.</p></div>
      </section>

      <section className="process-presentation" aria-labelledby="process-title">
        <div className="process-heading">
          <span className="section-index">01 / КАК МЫ РАБОТАЕМ</span>
          <h2 id="process-title">От задачи<br/><i>к результату.</i></h2>
          <p>Четыре понятных этапа — от первого знакомства с объектом до проверки выполненных работ.</p>
        </div>
        <div className="process-stage">
          <div className="process-orbit process-orbit-one" />
          <div className="process-orbit process-orbit-two" />
          <div className="process-deck" key={slide.number}>
            <div className="process-slide-shadow" />
            <article className="process-slide">
              <div className="process-slide-top"><span>FORMA / WORKFLOW</span><span>{slide.side}</span></div>
              <div className="process-slide-art" aria-hidden="true">
                <div className="process-art-plane plane-back" />
                <div className="process-art-plane plane-mid" />
                <div className="process-art-plane plane-front"><span>{slide.mark}</span></div>
                <div className="process-art-axis axis-x" /><div className="process-art-axis axis-y" />
                <div className="process-art-dot" />
              </div>
              <div className="process-slide-bottom"><span>ЭТАП {slide.number} / 04</span><strong>{slide.title}</strong><span>МОСКВА · FORMA</span></div>
            </article>
          </div>
          <div className="process-caption">
            <div><span className="process-kicker">{slide.kicker}</span><h3>{slide.title}<span>.</span></h3><p>{slide.copy}</p></div>
            <div className="process-controls">
              <span className="process-counter">0{activeSlide + 1}<i> / 04</i></span>
              <button type="button" onClick={() => moveSlide(-1)} aria-label="Предыдущий этап">←</button>
              <button type="button" onClick={() => moveSlide(1)} aria-label="Следующий этап">→</button>
            </div>
          </div>
          <div className="process-progress" aria-label="Выбор этапа">
            {processSlides.map((item, index) => <button key={item.number} type="button" className={index === activeSlide ? "is-active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Этап ${item.number}: ${item.title}`}><span /></button>)}
          </div>
        </div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-top"><div><span className="section-index">01 / НАПРАВЛЕНИЯ</span><h2>Что мы<br/><i>делаем.</i></h2></div><p className="section-note">Основные направления нашей работы.<br/>Один принцип — отвечать за результат.</p></div>
        <div className="services-showcase">
          <div className="service-selector">
            {services.map((service, index) => <button key={service.number} className={activeService === index ? "service-choice selected" : "service-choice"} onMouseEnter={() => setActiveService(index)} onFocus={() => setActiveService(index)} onClick={() => setActiveService(index)}><span>{service.number}</span><strong>{service.title}</strong><Arrow /></button>)}
            <div className="service-selector-note">ВЫБЕРИТЕ НАПРАВЛЕНИЕ<br/>ЧТОБЫ УЗНАТЬ ПОДРОБНОСТИ</div>
          </div>
          <article className="service-feature" key={active.number}>
            <div className="service-feature-image" style={{ backgroundImage: "url('" + active.image + "')" }} />
            <div className="service-feature-shade" />
            <div className="service-feature-info"><span className="feature-number">НАПРАВЛЕНИЕ {active.number}</span><h3>{active.title}</h3><p>{active.detail}</p><div className="feature-tags">{active.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href={"/services/" + active.slug}>Смотреть услугу <Arrow /></a></div>
          </article>
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-top"><span>02 / ПОДХОД</span><span>РАБОТАЕМ ЛИЧНО</span></div>
        <div className="manifesto-main"><span className="manifesto-mark">F.</span><h2>Мы отвечаем<br/>за то, что <i>делаем.</i></h2><p>Не собираем заявки для перепродажи. Сами приезжаем на объект, разбираемся в задаче, формируем состав работ и ведём процесс своей командой.</p></div>
        <div className="principles"><div><b>01</b><span>Прямой контакт<br/>с исполнителями</span></div><div><b>02</b><span>Личное участие<br/>на объекте</span></div><div><b>03</b><span>Понятный объём<br/>и этапы работ</span></div><div><b>04</b><span>Контроль<br/>результата</span></div></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-top"><div><span className="section-index">03 / ПРАКТИКА</span><h2>Работа<br/><i>в деталях.</i></h2></div><p className="section-note">Показываем ход работ, детали<br/>и реальные объекты команды.</p></div>
        <div className="work-grid">{projects.map((project, index) => <article className={"work-card work-card-" + index} key={project.title}><div className="work-image" style={{ backgroundImage: "url('" + project.image + "')" }}><span>0{index + 1}</span></div><div className="work-meta"><span>{project.type}</span><span>ВИЗУАЛЬНЫЙ ПРИМЕР</span></div><h3>{project.title}</h3></article>)}</div>
        <p className="work-disclaimer">Изображения используются как временные визуальные материалы и не являются подтверждением выполненных FORMA объектов. Перед публикацией заменим их реальными фотографиями.</p>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-intro"><span className="section-index">04 / СВЯЗЬ</span><h2>Есть<br/><i>задача?</i></h2><p>Расскажите о проекте. Мы уточним детали и договоримся об осмотре объекта.</p><div className="contact-location"><span /> МОСКВА И МОСКОВСКАЯ ОБЛАСТЬ</div></div>
        <form className="lead-form" onSubmit={handleLeadSubmit}>
          {formSent ? <div className="form-success"><span className="success-icon">✓</span><h3>Спасибо.<br/>Заявка отправлена.</h3><p>Данные переданы команде FORMA. Мы свяжемся с вами по указанному телефону.</p><button type="button" onClick={() => setFormSent(false)}>Отправить ещё одну заявку</button></div> : <>
            <div className="form-heading"><span>РАССКАЖИТЕ О ПРОЕКТЕ</span><span>ЗАПОЛНЕНИЕ / 2 МИН</span></div>
            <label>ВАШЕ ИМЯ<input required name="name" minLength={2} maxLength={80} placeholder="Как к вам обращаться" autoComplete="name" /></label>
            <label>ТЕЛЕФОН<input required name="phone" type="tel" maxLength={30} placeholder="+7 (___) ___-__-__" autoComplete="tel" /></label>
            <label>НАПРАВЛЕНИЕ<select name="service" defaultValue="" required><option value="" disabled>Выберите вид работ</option><option>Демонтаж</option><option>Строительные работы</option><option>Отделочные работы</option><option>Монтаж и сборка</option><option>Несколько видов работ</option><option>Другое</option></select></label>
            <label>ДЕТАЛИ ПРОЕКТА<textarea name="message" rows={3} maxLength={3000} placeholder="Адрес, площадь, сроки и другие детали" /></label>
            <label className="upload-field">ПРИЛОЖИТЬ ФОТО ИЛИ ПЛАН<input name="attachment" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" /></label>
            <label className="trap-field" aria-hidden="true">Не заполняйте это поле<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <label className="consent"><input type="checkbox" name="consent" value="yes" required/><span>Согласен(на) на обработку персональных данных для ответа на заявку.</span></label>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button className="form-submit" type="submit" disabled={formSending}>{formSending ? "Отправляем…" : "Отправить заявку"} <Arrow /></button>
            <p className="form-legal">Не прикладывайте документы с платёжными данными и конфиденциальной информацией. Политика обработки данных будет опубликована с реквизитами оператора перед запуском.</p>
          </>}
        </form>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#top">forma<span>®</span></a><span>СТРОИТЕЛЬНАЯ КОМАНДА</span><span>МОСКВА · МОСКОВСКАЯ ОБЛАСТЬ</span><a href="#top" className="to-top">В НАЧАЛО ↑</a><small>© {new Date().getFullYear()} FORMA. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</small></footer>
    </main>
  );
}
