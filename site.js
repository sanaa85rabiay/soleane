const ar=location.search.includes('ar'), t=(f,a)=>ar?a:f,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const pages='index ecole parcours equipe vie contact visite inscription'.split(' '),i=Math.max(0,pages.indexOf(location.pathname.split('/').pop().split('.')[0])),names=t(['Accueil','L’école','Nos cycles','L’équipe','Vie scolaire','Contact','Planifier une visite','Préinscription'],['الرئيسية','المدرسة','الأسلاك','فريقنا','الحياة المدرسية','التواصل','تحديد موعد زيارة','التسجيل الأولي'])
document.documentElement.lang=t('fr','ar');document.documentElement.dir=t('ltr','rtl');document.title=names[i]+' · École Soléane Casablanca'
const u=n=>pages[n]+'.html'+(ar?'?ar':''),link=(n,l=names[n],c='')=>`<a href="${u(n)}" class="${c}">${l}</a>`
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`
const arrow=icon('M5 19L19 5M6 5H19V18'),calendar=icon('M4 5H20V21H4ZM8 3V7M16 3V7M4 10H20M8 15L11 18L16 13')
const btn=(n,l=names[n],c='')=>link(n,l+arrow,'pill '+c)
const logo=link(0,`<svg viewBox="0 0 62 56" fill="currentColor" aria-hidden="true"><g class="logo-rays">${Array.from({length:11},(_,j)=>'<rect x="29.4" y="2" width="3.2" height="'+(j%2?10:14)+'" rx="1.6" transform="rotate('+(j-5)*16+' 31 32)"/>').join('')}</g><path class="logo-sun" d="M17 32a14 14 0 0 1 28 0Q31 34 31 39Q27 34 17 32Z"/><path class="logo-page logo-page-left" fill="white" d="M2 34Q20 34 30 42V54Q19 44 2 44Z"/><path class="logo-page logo-page-right" fill="white" d="M60 34Q42 34 32 42V54Q43 44 60 44Z"/></svg><span><small>ÉCOLE</small>Soléane</span>`,'logo')
const header=`<header>${logo}<nav>${names.slice(0,6).map((v,n)=>link(n,v,n===i?'active':'')).join('')}${link(7,names[7],'mobile')}</nav><div class="group"><a href="${pages[i]}.html${ar?'':'?ar'}">${t('العربية','Français')}</a>${btn(7,t('Admissions','التسجيل'))}<button id="menu" aria-expanded="false" aria-label="Menu">☰</button></div></header>`
const footer=`<footer><div class="row">${logo}<div>${link(1)}${link(2)}${link(3)}${link(4)}</div><div>${link(5,t('Californie · Casablanca','كاليفورنيا · الدار البيضاء'))}${link(6)}${link(7)}<span dir="ltr">contact@soleane.example</span></div></div><small>${t('École fictive · Site de démonstration. Équipe, photos et coordonnées illustratives.','مدرسة افتراضية · موقع تجريبي. الفريق والصور وبيانات التواصل للتوضيح.')}</small></footer>`
const heroScenes=[
 {
  image:'hero',
  title:t('Grandir ensemble,<br><em>rayonner demain.</em>','نكبر معًا،<br><em>ونُشرق غدًا.</em>'),
  description:t('De la maternelle au collège, une école trilingue où chaque enfant trouve sa voie.','من التعليم الأولي إلى الإعدادي، مدرسة بثلاث لغات يجد فيها كل طفل طريقه.'),
  page:1, action:t('Découvrir l’école','اكتشف المدرسة')
 },
 {
  image:'hero-equipe',
  title:t('Une équipe à vos côtés,<br><em>un campus à découvrir.</em>','فريق يواكب أبناءكم،<br><em>وفضاءات للتعلّم.</em>'),
  description:t('Rencontrez l’équipe qui accompagne les élèves, des salles de classe à la bibliothèque et aux ateliers.','تعرّفوا على الفريق الذي يواكب التلاميذ في الأقسام والمكتبة والورشات.'),
  page:3, action:t('Rencontrer l’équipe','تعرّفوا على الفريق')
 },
 {
  image:'a1',
  title:t('Sur le terrain,<br><em>on grandit ensemble.</em>','في الملعب،<br><em>نتعلّم أن نلعب معًا.</em>'),
  description:t('Au club de football, les élèves apprennent à se faire confiance, à jouer en équipe et à relever de nouveaux défis.','في نادي كرة القدم، يتعلّم التلاميذ الثقة ببعضهم واللعب بروح الفريق ومواجهة تحديات جديدة.'),
  page:4, action:t('Explorer les activités','اكتشفوا الأنشطة')
 }
]
const heroCopy=scene=>`<div class="eyebrow">${t('École privée · Casablanca','مدرسة خاصة · الدار البيضاء')}</div><h1>${scene.title}</h1><p>${scene.description}</p>`
const hero=`<div class="hero">${heroScenes.map(({image},n)=>`<img class="slide ${n?'':'current'}" src="${image}.webp" alt="" fetchpriority="${n?'low':'high'}">`).join('')}
<div class="copy"><div class="scene-text">${heroCopy(heroScenes[0])}</div><div class="actions"><a class="pill" id="scene-action" href="${u(heroScenes[0].page)}">${heroScenes[0].action+arrow}</a><a class="pill glass" href="#visite-accueil">${calendar+t('Planifier une visite','احجز زيارة')}</a></div></div>
<div class="controls"><div class="meter"><b id="num">01</b><div class="track"><div class="bar"></div></div>03<button id="pause"></button></div><a class="hint" href="#suite">${t('Défiler','اكتشف المزيد')}${icon('M12 3V21M5 14L12 21L19 14')}</a><div class="group"><button class="circle" id="prev" aria-label="${t('Précédent','السابق')}">${icon('M20 12H4M11 5L4 12L11 19')}</button><button class="circle" id="next" aria-label="${t('Suivant','التالي')}">${icon('M4 12H20M13 5L20 12L13 19')}</button></div></div></div>`
const cycles=t(['Maternelle','Primaire','Collège'],['التعليم الأولي','التعليم الابتدائي','التعليم الإعدادي'])
const detail=t(['De 3 à 5 ans · Les enfants racontent une histoire avec des marionnettes, classent les couleurs et découvrent les sons en arabe et en français. L’anglais se glisse dans les chansons.','Du CP au CE6 · Chaque classe réalise un journal bilingue. Les élèves rédigent, calculent un budget et présentent leur travail en anglais aux autres classes.','De la 1re à la 3e année · Au laboratoire, les collégiens imaginent un système d’arrosage du jardin. Ils testent leurs hypothèses et défendent leurs choix à l’oral.'],['من 3 إلى 5 سنوات · يحكي الأطفال قصصًا بالدمى ويصنّفون الألوان ويكتشفون أصوات العربية والفرنسية، ويتعرفون إلى الإنجليزية بالأناشيد.','من الأول إلى السادس · ينجز كل قسم صحيفة باللغتين العربية والفرنسية. يكتب التلاميذ ويحسبون الميزانية ويقدّمون عملهم بالإنجليزية لباقي الأقسام.','من الأولى إلى الثالثة إعدادي · يبتكر التلاميذ في المختبر نظامًا لريّ الحديقة، ويختبرون فرضياتهم ويدافعون عن اختياراتهم شفهيًا.'])
const intro=(tag,title)=>`<div class="eyebrow">${tag}</div><h2>${title}</h2>`
const photoDescriptions={
 school0:t('Des enfants construisent des tours en bois avec leur enseignante','أطفال يبنون أبراجًا خشبية مع مربيتهم'),
 school1:t('Une élève présente son cahier à la classe','تلميذة تعرض دفترها أمام زملائها'),
 school2:t('Une expérience de chimie au laboratoire','تجربة كيميائية داخل المختبر'),
 school3:t('Des élèves lisent à la bibliothèque','تلاميذ يقرؤون في المكتبة'),
 school4:t('La directrice échange avec deux parents','المديرة تتحاور مع والدين'),
 school5:t('Des élèves traversent une cour bordée d’arcades','تلاميذ يعبرون ساحة تحيط بها أقواس'),
 'club-foot':t('Des élèves s’entraînent à se faire des passes','تلاميذ يتدرّبون على تمرير الكرة')
}
const picture=x=>`<img loading="lazy" src="${x}.webp" alt="${photoDescriptions[x]||''}">`
const split=(x,k,h,p,n)=>`<section class="split">${picture(x)}<div>${intro(k,h)}<p>${p}</p>${btn(n,names[n],'dark')}</div></section>`
const welcome=split(i===1?'school5':'a2',t('Bienvenue à Soléane','مرحبًا بكم في سوليان'),t('Une école ouverte sur Casablanca','مدرسة تنفتح على الدار البيضاء'),t('Au cœur du quartier Californie, la cour plantée de palmiers relie les salles de classe, la bibliothèque et les ateliers. Les enfants y passent de la lecture au jardinage et apprennent à partager leurs découvertes en arabe, en français et en anglais.','في قلب حي كاليفورنيا، تجمع ساحة النخيل بين الأقسام والمكتبة والورشات. يتنقل الأطفال بين القراءة والبستنة ويتعلمون مشاركة اكتشافاتهم بالعربية والفرنسية والإنجليزية.'),i===1?6:1)
const parcours=`<section class="cycles">${intro(t('Le parcours Soléane','المسار الدراسي'),t('À chaque âge, ses découvertes','لكل مرحلة اكتشافاتها'))}<div class="grid">${cycles.map((c,n)=>`<article>${picture('school'+n)}<h3>${c}</h3><p>${detail[n]}</p><a class="text" href="${u(7)}#${n}">${names[7]} ↗</a></article>`).join('')}</div></section>`
const staff=t(['Nadia El Mansouri','Mehdi Bennani','Houda Amrani','Salma El Idrissi','Yassine Tazi','Leïla Berrada'],['نادية المنصوري','مهدي بناني','هدى العمراني','سلمى الإدريسي','ياسين التازي','ليلى برادة'])
const roles=t(['Directrice générale','Directeur pédagogique','Responsable des admissions','Enseignante de maternelle','Professeur de sciences et robotique','Enseignante de langues'],['المديرة العامة','المدير التربوي','مسؤولة التسجيل','مربية التعليم الأولي','أستاذ العلوم والروبوتيك','أستاذة اللغات'])
const team=`<section class="staff">${intro(t('Nos visages','وجوه سوليان'),t('Aux côtés de vos enfants','إلى جانب أطفالكم'))}<div class="tabs">${t(['Tous','Direction','Enseignants'],['الجميع','الإدارة','المدرسون']).map((x,n)=>`<button class="${n?'':'chosen'}">${x}</button>`).join('')}</div><div class="grid">${staff.map((x,n)=>`<article>${picture('p'+n)}<h3>${x}</h3><p>${roles[n]}</p></article>`).join('')}</div></section>`
const director=split('school4',t('Le mot de la directrice','كلمة المديرة'),staff[0],t('« À la fin de chaque trimestre, votre enfant choisit un travail dont il est fier et vous explique ce qu’il a appris. Ces rencontres nous permettent de décider ensemble de sa prochaine étape. »','« في نهاية كل دورة، يختار طفلكم عملًا يفتخر به ويشرح لكم ما تعلّمه. في هذه اللقاءات، نحدّد معًا خطوته المقبلة. »'),3)
const acts=t([['Robotique','Mercredi · 14 h 30','Construire un robot capable de suivre une ligne et ajuster son programme en binôme.'],['Football','Vendredi · 16 h 30','Des équipes mixtes, des rencontres entre classes et un tournoi de printemps.'],['Arts plastiques','Samedi · 10 h','Explorer la lumière de Casablanca à l’aquarelle, puis exposer les œuvres dans la cour.']], [['الروبوتيك','الأربعاء · 14:30','يعمل كل تلميذين على صنع روبوت يتتبع خطًا ويختبران تعديل برنامجه.'],['كرة القدم','الجمعة · 16:30','فرق مختلطة ومباريات بين الأقسام ودوري الربيع.'],['الفنون التشكيلية','السبت · 10:00','نرسم ضوء الدار البيضاء بالألوان المائية ثم نعرض اللوحات في الساحة.']])
const life=`<section>${intro(t('Les clubs','النوادي'),t('Après la classe','بعد الحصص'))}<div class="grid">${acts.map(([h,d,p],n)=>`<article>${picture(['a0','club-foot','a3'][n])}<h3>${h}</h3><b>${d}</b><p>${p}</p></article>`).join('')}</div></section>`
const faq=`<section>${intro(t('En pratique','دليل الأسر'),t('Les questions des familles','أسئلة الأسر'))}${t([['À quelle heure commence la journée ?','L’accueil ouvre à 8 h. Les cours commencent à 8 h 30 et se terminent à 16 h 15, sauf le mercredi à 12 h 30.'],['Quels quartiers sont desservis ?','Les circuits de transport couvrent Californie, Oasis et Sidi Maârouf. Les familles choisissent un arrêt lors de l’inscription.'],['Comment se passe le déjeuner ?','Le réfectoire propose un repas chaud. Un espace est aussi réservé aux enfants qui apportent leur panier-repas.'],['Quelles sont les étapes de l’admission ?','Une demande de préinscription, une rencontre avec la famille et une activité adaptée à l’âge de l’enfant précèdent la décision de l’équipe.']], [['ما أوقات الدراسة؟','نستقبل الأطفال من الثامنة، وتبدأ الدروس في الثامنة والنصف وتنتهي في الرابعة والربع، ويوم الأربعاء في الثانية عشرة والنصف.'],['ما الأحياء التي يشملها النقل؟','تشمل المسارات كاليفورنيا والوازيس وسيدي معروف. تختار الأسرة المحطة عند التسجيل.'],['كيف يتناول الأطفال الغداء؟','يقدّم المطعم وجبة ساخنة مع فضاء خاص بالأطفال الذين يحضرون وجباتهم من البيت.'],['ما مراحل القبول؟','يبدأ المسار بطلب التسجيل الأولي، ثم لقاء الأسرة ونشاط يناسب عمر الطفل، قبل قرار الفريق التربوي.']]).map(([q,r])=>`<details><summary>${q}</summary><p>${r}</p></details>`).join('')}<div class="actions">${btn(7)}${btn(6,names[6],'dark')}</div></section>`
const mapURL='https://www.google.com/maps?q=Californie,Casablanca,Maroc'
const contact=`<section class="split" id="localisation"><div>${intro(t('Notre quartier','حيّنا'),t('Californie, Casablanca','كاليفورنيا، الدار البيضاء'))}<p>${t('12, allée des Jasmins · Adresse fictive. La carte situe le quartier uniquement.','12، ممر الياسمين · عنوان افتراضي. الخريطة تشير إلى الحي فقط.')}</p><h3>${t('Accueil des familles','استقبال الأسر')}</h3><p>${t('Du lundi au vendredi, de 8 h à 17 h.','من الإثنين إلى الجمعة، من الثامنة إلى الخامسة.')}<br>contact@soleane.example</p><a class="text" href="${mapURL}" target="_blank" rel="noopener">Google Maps ↗</a><div class="actions">${btn(6)}</div></div>
<div class="map"><svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice"><defs><pattern id="roads" patternUnits="userSpaceOnUse" width="120" height="88" patternTransform="rotate(-24)"><rect width="120" height="88" fill="#f5eedc"/><path d="M0 0H120V88H0ZM60 0V88M0 44H120" stroke="white" stroke-width="6" fill="none"/></pattern></defs><rect width="500" height="400" fill="url(#roads)"/><path fill="#bcdcb8" d="M25 120L140 70L173 139L60 190ZM330 245L480 180L530 280L370 340Z"/><g fill="none" stroke="white" stroke-width="18"><path d="M0 328L500 106M140 0L330 400M0 60Q180 240 500 340"/><path d="M0 328L500 106" stroke="#ffce70" stroke-width="9"/></g><path d="M250 201Q188 127 250 119Q312 127 250 201" fill="#094e42"/><circle cx="250" cy="148" r="11" fill="#ffcf69"/><rect x="173" y="205" width="154" height="41" rx="18" fill="white"/><text x="250" y="232" font-weight="bold" text-anchor="middle">Californie</text></svg><button class="pill dark" id="loadmap">${t('Afficher Google Maps','عرض خرائط غوغل')}</button></div></section>`
const levels=t(['Petite section','Moyenne section','Grande section','CP','CE2','CE3','CE4','CE5','CE6','1re année collège','2e année collège','3e année collège'],['الأول الصغير','القسم المتوسط','القسم الكبير','الأول ابتدائي','الثاني ابتدائي','الثالث ابتدائي','الرابع ابتدائي','الخامس ابتدائي','السادس ابتدائي','الأولى إعدادي','الثانية إعدادي','الثالثة إعدادي'])
const day=d=>[d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-'),tom=new Date();tom.setDate(tom.getDate()+1)
const field=(label,type='text',extra='')=>`<label>${label}${Array.isArray(type)?'<select required><option value="">'+t('Choisir','اختيار')+'</option>'+type.map(x=>'<option>'+x+'</option>').join('')+'</select>':`<input required type="${type}" maxlength="80" ${extra}>`}</label>`
const formPage=visit=>`<section class="split formwrap" data-request="${visit?'visit':'registration'}"><div>${intro('Soléane · Casablanca',visit?t('Rencontrons-nous','لنلتقِ في المدرسة'):t('La prochaine rentrée','الدخول المدرسي المقبل'))}<p>${visit?t('Choisissez un créneau du lundi au vendredi pour une visite de 45 minutes avec la responsable des admissions.','اختاروا موعدًا من الإثنين إلى الجمعة لزيارة مدتها 45 دقيقة مع مسؤولة التسجيل.'):t('Indiquez la classe souhaitée et les services dont votre famille aurait besoin.','حدّدوا المستوى المطلوب والخدمات التي تحتاجها أسرتكم.')}</p>${link(visit?7:6,names[visit?7:6]+' ↗','text')}</div><form autocomplete="off"><p>${t('Démonstration · Utilisez des données fictives. Le récapitulatif reste sur cet appareil. Aucun envoi ni réservation réelle.','عرض تجريبي · استخدموا بيانات وهمية. يبقى الملخص على جهازكم دون إرسال طلب أو حجز فعلي.')}</p><div class="fields">
${field(t('Nom du parent','اسم ولي الأمر'),'text','pattern=".*[^ ].*"')}${field(t('Téléphone','الهاتف'),'tel','pattern="[+]?[0-9 ]{9,18}" placeholder="06 00 00 00 00" dir="ltr"')}
${visit?'':field(t('Prénom de l’enfant','اسم الطفل'))+field(t('Année scolaire','الموسم الدراسي'),['2026–2027','2027–2028'])}
${field(t('Classe souhaitée','المستوى المطلوب'),levels)}
${visit?field(t('Nombre de visiteurs','عدد الزوار'),[1,2,3,4])+field(t('Date souhaitée','التاريخ المرغوب'),'date','min="'+day(tom)+'"')+field(t('Heure de visite','وقت الزيارة'),['09:00','10:30','14:30','15:30']):field(t('Services souhaités','الخدمات المطلوبة'),t(['Aucun','Transport','Cantine','Transport et cantine'],['لا شيء','النقل','المطعم','النقل والمطعم']))}
<label class="wide">${t('Votre question (facultatif)','سؤالكم (اختياري)')}<textarea maxlength="400" rows="3"></textarea></label></div><div class="actions"><button class="pill dark">${t('Vérifier ma demande','مراجعة الطلب')} ${arrow}</button></div></form><div class="receipt" tabindex="-1" hidden></div></section>`
const library=split('school3',t('La bibliothèque','المكتبة'),t('Un endroit pour lire et échanger','فضاء للقراءة والنقاش'),t('Les élèves choisissent un livre en arabe, en français ou en anglais. Au club de lecture, chacun raconte un passage qui l’a marqué et écoute les découvertes des autres.','يختار التلاميذ كتابًا بالعربية أو الفرنسية أو الإنجليزية. وفي نادي القراءة، يشارك كلّ تلميذ مقطعًا لفت انتباهه ويستمع إلى اكتشافات زملائه.'),i===4?6:4)
const stats=[
 [55,t('Équipe éducative','الطاقم التربوي')],
 [17,t('Années d’expérience','سنوات الخبرة')],
 [479,t('Élèves inscrits','التلاميذ المسجّلون')],
 [32,t('Activités mensuelles','الأنشطة الشهرية'),t('h','ساعة')]
]
const numberFormat=new Intl.NumberFormat(ar?'ar-MA':'fr-MA')
const statsStrip=`<section class="stats"><h2>${t('Soléane en chiffres','مدرستنا بالأرقام')}</h2>
 <dl>${stats.map(([n,label,unit])=>`<div><dt>${label}</dt><dd aria-hidden="true"><span data-count="${n}">${numberFormat.format(n)}</span>${unit?' <span class="stat-unit">'+unit+'</span>':''}</dd><dd class="visually-hidden">${numberFormat.format(n)}${unit?' '+unit:''}</dd></div>`).join('')}</dl>
 <small>${t('Chiffres fictifs pour la démonstration','أرقام افتراضية لأغراض العرض')}</small></section>`
const homeAdmissions=`<section id="admissions" class="home-admissions"><h2>${t('Inscriptions et visites','التسجيل وزيارة المدرسة')}</h2>
 <details open><summary>${names[7]}</summary>${formPage(false)}</details>
 <details id="visite-accueil"><summary>${names[6]}</summary>${formPage(true)}</details></section>`
const content=[
 welcome+statsStrip+parcours+library+contact+homeAdmissions+faq,
 welcome+director+faq,parcours+faq,team,life+faq,contact+faq,formPage(true),formPage(false)
]
document.body.className=i?'inner':'home'
document.body.innerHTML=header+'<main>'+(i?`<div class="intro"><div class="eyebrow">Soléane · Casablanca</div><h1>${names[i]}</h1></div>`:hero)+'<div id="suite">'+content[i]+'</div></main>'+footer
const homeVisit=$('#visite-accueil')
if(homeVisit) {
 const showVisit=()=>{if(location.hash==='#visite-accueil') homeVisit.open=true}
 window.addEventListener('hashchange',showVisit)
 showVisit()
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
all('.tabs button').forEach((b,n)=>b.onclick=()=>{all('.tabs button').forEach(x=>x.classList.toggle('chosen',x===b));all('article').forEach((x,k)=>x.hidden=!!n&&(n===1?k>=3:k<3))})
if($('#loadmap'))$('#loadmap').onclick=()=>{$('.map').innerHTML=`<iframe title="Californie Casablanca" src="${mapURL}&hl=${ar?'ar':'fr'}&output=embed"></iframe>`}
const motion=matchMedia('(prefers-reduced-motion: no-preference)').matches
if(!i){
 const slides=all('.slide'),pause=$('#pause'),heroEl=$('.hero')
 let k=0,paused=!motion
 function move(n) {
  slides[k].classList.remove('current')
  k=(k+n+slides.length)%slides.length
  slides[k].classList.add('current')
  const scene=heroScenes[k]
  const copy=$('.scene-text')
  copy.innerHTML=heroCopy(scene)
  if(motion) copy.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
  const action=$('#scene-action')
  action.href=u(scene.page)
  action.innerHTML=scene.action+arrow
  $('#num').textContent='0'+(k+1)
  $('.track').innerHTML='<div class="bar"></div>'
 }
 function sync(){heroEl.classList.toggle('paused',paused);pause.innerHTML=icon(paused?'M6 3L20 12L6 21Z':'M8 4V20M16 4V20');pause.setAttribute('aria-label',paused?t('Lecture','تشغيل'):t('Pause','إيقاف'))}
 sync();pause.onclick=()=>{paused=!paused;sync()}
 $('#next').onclick=()=>move(1);$('#prev').onclick=()=>move(-1)
 $('.track').addEventListener('animationend',()=>{if(!paused)move(1)})
 let start;heroEl.ontouchstart=e=>start=e.touches[0].clientX;heroEl.ontouchend=e=>{let delta=start-e.changedTouches[0].clientX;if(Math.abs(delta)>60)move(Math.sign(delta))}
}
if(motion&&'IntersectionObserver' in window){
 const rise=(e,d)=>e.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:840,delay:d,fill:'backwards',easing:'cubic-bezier(.18,.72,.22,1)'})
 all('.copy>*').forEach((x,n)=>rise(x,110*n))
 const io=new IntersectionObserver(entries=>entries.filter(x=>x.isIntersecting).forEach(({target},n)=>{rise(target,Math.min(n,3)*85);io.unobserve(target)}),{threshold:.06})
 all('section>img,section h2,section article,section details,.split p,.map').forEach(x=>io.observe(x))
}
const statsSection=$('.stats')
if(statsSection&&motion&&'IntersectionObserver' in window) {
 const counters=all('[data-count]')
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting)) return
  observer.disconnect()
  const start=performance.now()
  function update(now) {
   const progress=Math.min(1,(now-start)/1400)
   const eased=1-Math.pow(1-progress,3)
   for(const counter of counters) {
    counter.textContent=numberFormat.format(Math.round(Number(counter.dataset.count)*eased))
   }
   if(progress<1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
 },{threshold:.2})
 observer.observe(statsSection)
}

for(const panel of all('[data-request]')) {
 const visit=panel.dataset.request==='visit'
 const form=panel.querySelector('form')
 const out=panel.querySelector('.receipt')
 const date=form.querySelector('input[type=date]')
 const tel=form.querySelector('input[type=tel]')
 if(date) date.oninput=()=>date.setCustomValidity([0,6].includes(new Date(date.value+'T12:00').getDay())?t('Choisissez un jour du lundi au vendredi.','اختاروا يومًا من الإثنين إلى الجمعة.'):'')
 tel.oninput=()=>tel.setCustomValidity(tel.value.replace(/[^0-9]/g,'').length<9?t('Au moins 9 chiffres','تسعة أرقام على الأقل'):'')
 if(i===7&&/^#[012]$/.test(location.hash)) form.querySelectorAll('select')[1].selectedIndex=[1,4,10][+location.hash[1]]
 form.onsubmit=event=>{
  event.preventDefault()
  form.hidden=true
  out.hidden=false
  out.innerHTML=`<h3>${names[visit?6:7]}</h3><p>${t('Simulation · Demande non envoyée.','محاكاة · لم يُرسل الطلب.')}</p>`
  form.querySelectorAll('label').forEach(label=>{
   const line=document.createElement('p')
   line.textContent=label.firstChild.textContent+' — '+(label.lastElementChild.value||'—')
   out.append(line)
  })
  out.insertAdjacentHTML('beforeend',`<div class="actions"><button class="pill dark" data-edit>${t('Modifier','تعديل')}</button><button class="pill" data-print>${t('Imprimer / PDF','طباعة أو حفظ PDF')}</button></div>`)
  out.querySelector('[data-edit]').onclick=()=>{
   out.hidden=true
   form.hidden=false
   form.querySelector('input').focus()
  }
  out.querySelector('[data-print]').onclick=()=>{
   out.classList.add('print-receipt')
   try { window.print() } finally { out.classList.remove('print-receipt') }
  }
  out.focus()
 }
}
