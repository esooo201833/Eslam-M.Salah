
const platforms = [
  { name: 'Amazon Egypt', code: 'AZ', role: 'Flat-file uploads · Sponsored Products · FBA / FBM · Flex inbound' },
  { name: 'Noon', code: 'NO', role: 'ZSKU templates · Attribute mapping · Validation & QC' },
  { name: 'Jumia', code: 'JU', role: 'Seller Center · Product creation · Catalog monitoring' },
  { name: 'Kenzz', code: 'KZ', role: 'Bulk templates · Arabic / English content · Category mapping' }
];

const lifecycle = [
  ['01','Photography','Pure-white backgrounds and label cleanup'],['02','Content','Arabic / English titles, descriptions and attributes'],
  ['03','Architecture','Parent / child SKUs built on model–colour–size–weight'],['04','Pricing','Cost, margin, commission, tax and fulfilment considered'],
  ['05','Upload','Native marketplace templates prepared and submitted'],['06','Validation','Automated checks passed, then manually reviewed'],
  ['07','Inbound','Stock, inventory and FBA / Flex movements monitored'],['08','Optimize','Ads, sales and returns used to improve performance']
];

document.querySelector('#app').innerHTML = `
  <nav class="nav" aria-label="Primary navigation">
    <a class="brand" href="#top" aria-label="Return to top"><span class="brand-mark">ES</span><span>EMS / Portfolio</span></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
    <div class="nav-links" id="nav-links">
      <a href="#work">Work</a><a href="#catalog">Catalog</a><a href="#campaign">Campaign</a><a href="#experience">Experience</a>
      <a class="nav-contact" href="#contact">Let's talk <span>↗</span></a>
    </div>
  </nav>
  <main id="top">
    <section class="hero section">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-copy reveal">
        <p class="eyebrow"><span></span> E-commerce operations / GCC market</p>
        <h1>Turning marketplace operations into <em>measurable growth.</em></h1>
        <p class="hero-lead">I build, manage and optimise scalable e-commerce operations across Amazon, Noon, Jumia and Kenzz.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#work">Explore my work <span>↓</span></a>
          <a class="button button-ghost" href="/assets/Eslam_Mohamed_Salah_CV.pdf" download>Download CV <span>↗</span></a>
        </div>
      </div>
      <div class="hero-visual reveal" data-tilt>
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="data-core"><div class="core-top">OPERATIONS CORE</div><div class="core-value">4<span>x</span></div><div class="core-label">marketplaces in sync</div><div class="core-pulse"></div></div>
        ${platforms.map((p,i)=>`<div class="platform-node node-${i+1}"><b>${p.code}</b><span>${p.name}</span></div>`).join('')}
        <div class="flow-line line-1"></div><div class="flow-line line-2"></div><div class="flow-line line-3"></div>
      </div>
      <div class="hero-status"><span>Available for opportunities</span><b>Giza, Egypt</b></div>
    </section>
    <section class="metrics section" aria-label="Performance overview">
      <div class="metric"><span class="metric-index">01</span><strong>4,376</strong><sup>+</sup><p><b>Unique products</b><br>My own catalog count across four marketplaces.</p></div>
      <div class="metric"><span class="metric-index">02</span><strong>4</strong><p><b>Marketplaces managed</b><br>One operating workflow across each platform.</p></div>
      <div class="metric"><span class="metric-index">03</span><strong>300</strong><sup>+</sup><p><b>Daily SKUs</b><br>Uploaded per platform using native templates.</p></div>
      <div class="metric"><span class="metric-index">04</span><strong>21.74</strong><sup>x</sup><p><b>Campaign ROAS</b><br>One Amazon Sponsored Products campaign.</p></div>
    </section>
    <section class="about section" id="about">
      <div class="section-tag"><span>02</span> About</div>
      <div class="about-layout"><h2>Beyond<br><em>product listings.</em></h2><div class="about-copy">
        <p>I manage the complete product lifecycle — from photography and SKU architecture to catalogue uploads, inventory, advertising and returns.</p>
        <p>My work combines marketplace knowledge with commercial discipline: structured data, protected margins, quality control and decisions based on sales and performance.</p>
        <div class="about-signature"><span>ESLAM MOHAMED SALAH</span><small>E-commerce & Marketplace Operations Specialist</small></div>
      </div></div>
    </section>
    <section class="ecosystem section" id="work">
      <div class="section-head"><div class="section-tag"><span>03</span> Ecosystem</div><h2>One operation.<br><em>Four marketplaces.</em></h2></div>
      <div class="platform-grid">${platforms.map((p,i)=>`<article class="platform-card" tabindex="0"><span class="platform-number">0${i+1}</span><div class="platform-logo">${p.code}</div><h3>${p.name}</h3><p>${p.role}</p><button aria-label="View ${p.name} details">View scope <span>↗</span></button></article>`).join('')}</div>
    </section>
    <section class="catalog section" id="catalog">
      <div class="catalog-heading"><div class="section-tag"><span>04</span> Catalog management</div><h2>Building catalogs<br><em>at scale.</em></h2></div>
      <div class="catalog-grid">
        <div class="sku-panel"><p class="panel-label">Interactive SKU architecture</p>
          <div class="sku-code" id="sku-code"><button data-part="Brand">GS</button><i>·</i><button data-part="Product">333</button><i>·</i><button data-part="Serial">55555</button><i>·</i><button data-part="Color">BLACK</button><i>·</i><button data-part="Size">XXL</button><i>·</i><button data-part="Weight">100KG</button></div>
          <div class="sku-explanation" id="sku-explanation"><span>BRAND</span><strong>GS</strong><p>Standardized identifier used across marketplaces and Flex inbound.</p></div>
        </div>
        <div class="batch-panel"><p class="panel-label">Documented upload batches <span>Sep 23 — Nov 30, 2026</span></p><div class="batch-chart">
          ${[['Amazon',860,197],['Noon',928,216],['Jumia',880,206],['Kenzz',738,179]].map(([n,s,m])=>`<div class="batch-row"><span>${n}</span><div class="batch-track"><i style="--size:${s/928*100}%"></i></div><b>${s}</b><small>${m} models</small></div>`).join('')}
        </div><div class="batch-note"><strong>239</strong><span>distinct models across upload files</span><strong>139</strong><span>appear in all four platform files</span></div><p class="source-note">Source: retained upload files. Separate from the 4,376-product catalog claim.</p></div>
      </div>
    </section>
    <section class="campaign section" id="campaign">
      <div class="campaign-copy"><div class="section-tag"><span>05</span> Case study</div><h2>Performance that<br><em>speaks in numbers.</em></h2><p>One Amazon Sponsored Products campaign on the abaya range, over approximately 40 days since creation.</p><div class="campaign-note"><span>Evidence</span><b>Account name & ID removed</b></div></div>
      <div class="campaign-dashboard"><div class="roas-ring"><div><strong>21.74<span>x</span></strong><small>ROAS</small></div></div><div class="campaign-stats">
        <article><span>Attributed sales</span><strong>279,526.72 <small>EGP</small></strong></article><article><span>Ad spend</span><strong>12,860.40 <small>EGP</small></strong></article>
        <article><span>Orders</span><strong>272</strong></article><article><span>ACOS</span><strong>4.60<small>%</small></strong></article>
      </div></div><p class="source-note campaign-disclaimer">One campaign result — not total account revenue or an account-wide total.</p>
    </section>
    <section class="lifecycle section">
      <div class="section-head"><div class="section-tag"><span>06</span> Process</div><h2>From product creation<br><em>to marketplace delivery.</em></h2></div>
      <div class="lifecycle-grid">${lifecycle.map(([num,title,text])=>`<article><span>${num}</span><div class="lifecycle-icon"></div><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
    </section>
    <section class="work section" id="proof">
      <div class="section-tag"><span>07</span> Proof of work</div><div class="work-heading"><h2>Real operations.<br><em>Documented evidence.</em></h2><p>Sanitized previews from my own marketplace work — sensitive identifiers and pricing removed.</p></div>
      <div class="work-grid">
        <article class="work-card featured"><div class="catalog-visual"><div class="visual-toolbar"><b>Catalog Health</b><span>4 marketplaces</span></div><div class="visual-metrics"><div><span>LIVE PRODUCTS</span><strong>4,376</strong></div><div><span>DAILY UPLOADS</span><strong>300+</strong></div></div><div class="visual-bars">${[['Amazon',860],['Noon',928],['Jumia',880],['Kenzz',738]].map(([name,value])=>`<div><span>${name}</span><i><b style="width:${value/928*100}%"></b></i><strong>${value}</strong></div>`).join('')}</div></div><div><span>01 / Catalog</span><h3>Catalog coverage at a glance</h3><p>A marketplace performance view based on retained upload batches and live catalog scale.</p></div></article>
        <article class="work-card"><div class="workflow-visual"><div class="workflow-title"><b>Listing Workflow</b><span>VALIDATED</span></div><div class="workflow-track">${[['01','Content'],['02','SKU'],['03','Upload'],['04','QC']].map(([num,label])=>`<div><i>${num}</i><span>${label}</span></div>`).join('')}</div></div><div><span>02 / Operations</span><h3>Structured listing workflow</h3><p>From prepared content and SKU architecture to validation and quality review.</p></div></article>
        <article class="work-card data-card"><div class="sheet-preview"><b>Noon bulk upload / sanitised</b><div class="sheet-head"><span>Model</span><span>Size</span><span>SKU</span><span>Status</span></div>${['GS-333-BLK-XXL','GS-333-BLK-L','GS-334-NVY-M'].map((sku,i)=>`<div class="sheet-row"><span>GS-3${i+33}</span><span>${['XXL','L','M'][i]}</span><span>${sku}</span><span class="ok">Validated</span></div>`).join('')}</div><div><span>03 / Data</span><h3>Bulk upload structure</h3><p>Real workbook patterns, presented without prices or account information.</p></div></article>
      </div>
    </section>
    <section class="skills section"><div class="section-tag"><span>08</span> Expertise</div><div class="skills-layout"><h2>Tools built<br><em>around operations.</em></h2><div class="skill-list">
      ${[['Marketplace platforms','Amazon Seller Central · Noon Seller Lab · Jumia · Kenzz'],['Catalog operations','Bulk listing · SKU architecture · Inbound · Returns'],['Advertising','Amazon Sponsored Products · Sales / spend analysis'],['Data & reporting','Advanced Excel · CSV preparation · Validation'],['Content','Arabic / English copy · Category & attribute mapping'],['Fulfilment','FBA · FBM · Amazon Flex inbound']].map(([a,b])=>`<article><h3>${a}</h3><p>${b}</p><span>↗</span></article>`).join('')}
    </div></div></section>
    <section class="experience section" id="experience"><div class="section-tag"><span>09</span> Experience</div><div class="timeline">
      <article class="timeline-main"><div class="timeline-date">APR 2026 — PRESENT</div><div><p>GAMAL SONS FOR ABAYA · GIZA</p><h2>E-commerce & Marketplace<br>Operations Specialist</h2><ul><li>Own the full product lifecycle across Amazon, Noon, Jumia and Kenzz.</li><li>Build catalog structures, native bulk uploads, pricing and validation workflows.</li><li>Track sales, advertising and returns to improve listings and commercial decisions.</li></ul></div></article>
      <article class="timeline-education"><div class="timeline-date">2024 · GRADUATED</div><div><p>THEBES HIGHER INSTITUTE</p><h3>BSc in Management Information Systems</h3></div></article>
    </div></section>
    <section class="contact section" id="contact"><div class="contact-orb"></div><p class="eyebrow"><span></span> Start a conversation</p><h2>Let's build something<br><em>that scales.</em></h2><div class="contact-actions"><a class="button button-primary" href="mailto:eslammohamed201533@gmail.com">Contact me <span>↗</span></a><a class="button button-ghost" href="https://wa.me/201000266564" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></div><div class="contact-details"><a href="mailto:eslammohamed201533@gmail.com">eslammohamed201533@gmail.com</a><a href="tel:+201131563126">+20 113 156 3126</a><span>Giza, Egypt</span></div></section>
  </main>
  <footer><a class="brand" href="#top"><span class="brand-mark">ES</span><span>EMS / Portfolio</span></a><p>© 2026 Eslam Mohamed Salah</p><a href="#top">Back to top ↑</a></footer>
`;

document.querySelector('.menu-toggle').addEventListener('click',(e)=>{const open=document.querySelector('.nav-links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal,.metric,.platform-card,.lifecycle-grid article,.work-card,.skill-list article').forEach(el=>observer.observe(el));
const skuParts={Brand:['BRAND','GS','Standardized identifier used across marketplaces and Flex inbound.'],Product:['PRODUCT','333','Product family or main model code.'],Serial:['SERIAL','55555','Unique serial identifier within the product family.'],Color:['COLOR','BLACK','Consistent Arabic / English colour mapping.'],Size:['SIZE','XXL','Marketplace and child-SKU size attribute.'],Weight:['WEIGHT','100KG','Weight captured for catalog and inbound consistency.']};
document.querySelectorAll('#sku-code button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('#sku-code button').forEach(b=>b.classList.remove('active'));button.classList.add('active');const [label,value,text]=skuParts[button.dataset.part];document.querySelector('#sku-explanation').innerHTML=`<span>${label}</span><strong>${value}</strong><p>${text}</p>`}));
const tilt=document.querySelector('[data-tilt]');
if(tilt&&matchMedia('(pointer:fine)').matches){tilt.addEventListener('mousemove',e=>{const r=tilt.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`rotateY(${x*5}deg) rotateX(${y*-5}deg)`});tilt.addEventListener('mouseleave',()=>{tilt.style.transform=''})}
