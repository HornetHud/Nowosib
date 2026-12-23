const kindName=name=>name==='После ремонта'?'Уборка после ремонта':name+' уборка'
const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q)
const services=[
['Поддерживающая',60,2400,'Протрём пыль, вымоем полы, сантехнику и рабочие поверхности на кухне.'],
['Генеральная',110,4400,'Очистим плитку, двери, плинтусы и фасады шкафов. Удалим жир и известковый налёт.'],
['После ремонта',150,6000,'Уберём строительную пыль, следы краски и клея. Вымоем двери, полы и подоконники.']]
const rub=n=>n.toLocaleString('ru-RU')+' ₽'
services.forEach(([name,rate,min,desc],i)=>{
 $('.grid').insertAdjacentHTML('beforeend',`<article><img src="room${i}.webp" alt=""><div><h3>${name}</h3><p>${desc}</p><button class="row" data-open="calc" data-index="${i}" aria-label="${name}, рассчитать от ${rub(min)}">от ${rub(min)} <svg><use href="#arrow"/></svg></button></div></article>`)
 $('#type').add(new Option(name+' · '+rate+' ₽/м²',i))
})
let summary=''
function estimate(){
 const [name,rate,min]=services[$('#type').value], area=$('#area')
 const extras=[...all('input:checked')]
 const total=extras.reduce((v,e)=>v+Number(e.value),Math.max(min,rate*area.valueAsNumber))
 $('output').textContent=area.validity.valid?'≈ '+rub(total):'Укажите 1–1000 м²'
 summary=[kindName(name),area.value+' м²',...extras.map(e=>e.parentElement.textContent.trim()),'ориентир '+rub(total)].join(', ')
}
function contact(info=''){
 $('#contact p').textContent=info||'Позвоните или напишите нам, чтобы выбрать дату и обсудить детали уборки.'
 $('#mail').href='mailto:hello@pena.example?subject='+encodeURIComponent('Уборка в Новосибирске')+'&body='+encodeURIComponent('Здравствуйте! Хочу заказать уборку. '+info)
 $('#contact').showModal()
}
$('form').oninput=estimate
$('form').onsubmit=e=>{e.preventDefault();estimate();$('#calc').close();contact(summary)}
all('[data-open]').forEach(btn=>btn.onclick=()=>{
 if(btn.dataset.open==='contact')return contact()
 if(btn.dataset.size){$('#area').value=btn.dataset.size;all('input:checked').forEach(e=>e.checked=false);$('#oven').checked=btn.dataset.oven==='true'}
 if(btn.dataset.index!==undefined)$('#type').value=btn.dataset.index
 estimate();$('#'+btn.dataset.open).showModal()
})
all('dialog').forEach(d=>{
 d.insertAdjacentHTML('beforeend','<button class="close" aria-label="Закрыть">×</button>')
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d&& !d.matches(':hover'))d.close()}
})
const quotes=['«Заказала уборку перед приездом родителей. Особенно понравилось, что протёрли даже верхние полки на кухне».','«После ремонта пыль была повсюду. К вечеру уже можно было распаковывать вещи и расставлять мебель».','«У нас два кота. Наконец-то на ковре и под диваном нет шерсти. Спасибо за внимательность!»']
let index=0
function review(n){index=(index+n+quotes.length)%quotes.length;$('blockquote').textContent=quotes[index];$('.actions b').textContent=(index+1)+' / '+quotes.length}
all('.actions button').forEach((btn,i)=>btn.onclick=()=>review(i?1:-1));review(0)
const cases=[
 ['Кухня после готовки','Убрали посуду, отмыли варочную панель и фартук от жира. Протёрли фасады и отполировали смеситель.',1,42],
 ['Ванная без налёта','Удалили следы воды с душевого стекла и сантехники. Вымыли пол, протёрли зеркало и разложили полотенца.',1,56],
 ['Комната после ремонта','Собрали мелкие остатки упаковки, удалили пыль с подоконника и плинтусов. Вымыли паркет вдоль досок.',2,68],
 ['Спальня к вечеру','Собрали вещи, заправили кровать и убрали пыль с прикроватных тумб. Пропылесосили пол у изголовья и под кроватью.',0,48],
 ['Порядок на балконе','Собрали сухие листья, вымыли пол и протёрли рамы. Мытьё остекления рассчитываем отдельно, в стоимость ниже оно не входит.',1,64],
 ['Духовка изнутри','Сняли решётку, размягчили жир на стенках и очистили внутреннее стекло. В расчёт включена чистка духовки за 600 ₽.',0,52,true],
 ['Прихожая после дождя','Убрали песок у порога, вымыли плитку и протёрли плинтусы. Поставили обувь на чистый пол после высыхания.',0,38]
]
const slider=$('#compare input')
slider.oninput=()=>{$('#compare').dataset.edge=slider.value<25?'left':slider.value>75?'right':'';$('#compare').style.setProperty('--split',slider.value+'%');slider.setAttribute('aria-valuetext','До уборки '+slider.value+'%, после уборки '+(100-slider.value)+'%')}
function selectRoom(i){
 const [title,desc,kind,size,oven=false]=cases[i]
 all('.tabs button').forEach((btn,n)=>btn.setAttribute('aria-pressed',String(n===i)))
 $('#before').src='b'+i+'.webp'
 $('#after').src='a'+i+'.webp'
 $('#before').alt=title+' — до уборки'
 $('#after').alt=title+' — после уборки'
 $('.caption button').dataset.oven=String(oven)
 slider.value=50;slider.oninput()
 $('.caption h3').textContent=title
 $('.caption p').textContent=desc
 $('.caption b').textContent='Вся квартира · '+size+' м² · ≈ '+rub(Math.max(services[kind][2],services[kind][1]*size)+(oven?600:0))
 $('.caption button').dataset.index=kind
 $('.caption button').dataset.size=size
}
all('.tabs button').forEach((btn,i)=>btn.onclick=()=>selectRoom(i))
selectRoom(0)
function menu(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
