// Línea A0: para quien parte de cero. w palabra | traducción | cómo suena | imagen · f frase | traducción | cómo suena · i idea · t truco
const ZERO=[];
for(const c of `
@ a0-1 | ¡Hola! | Saludar y dar las gracias
i Con seis palabras ya puedes entrar en una tienda en Londres y ser amable. Empezamos por ahí.
w hello | hola | jelóu | hand-waving
w goodbye | adiós | gudbái | door-open
w please | por favor | plíis | hands-praying
w thank you | gracias | zánk iu | heart
w yes | sí | iés | thumbs-up
w no | no | nóu | thumbs-down
f Yes, please | Sí, por favor | iés, plíis
f No, thank you | No, gracias | nóu, zánk iu
t La h inglesa **sí suena**: es como nuestra j, pero muy suave, como si echaras vaho en un cristal. *Hello* = «jelóu».
@ a0-2 | ¿Quién? | Yo, tú, él, ella
i Para decir algo, primero hay que decir **quién**. En español a veces te lo ahorras («como pan»). En inglés hay que decirlo siempre.
w I | yo | ái | user
w you | tú, vosotros | iú | hand-pointing
w he | él | jí | gender-male
w she | ella | shí | gender-female
w we | nosotros | uí | users
w they | ellos, ellas | déi | users-three
f You and I | Tú y yo | iú and ái
f He and she | Él y ella | jí and shí
t *He* y *she* se parecen. Recuerda: **s**he lleva la **s** de «**s**eñora».
@ a0-3 | Soy, eres, es | I am, you are, he is
i «Soy» y «estoy» se dicen **igual** en inglés. Solo hay tres formas: con *I*, **am**. Con *he* y *she*, **is**. Con los demás, **are**.
w am | soy, estoy (con I) | am | user
w is | es, está | is | user-focus
w are | eres, son, somos | áar | users-three
w happy | contento | jápi | smiley
w tired | cansado | táierd | smiley-sad
w here | aquí | jíar | map-pin
f I am happy | Estoy contento | ái am jápi
f She is tired | Ella está cansada | shí is táierd
f We are here | Estamos aquí | uí áar jíar
t Cántalo como una tabla: *I **am**, you **are**, he **is**, she **is**, we **are**, they **are***.
@ a0-4 | Los números | Del 1 al 10
i Los vas a usar para precios, horas y teléfonos. Apréndelos en dos grupos de cinco.
w one | uno | uán | =1
w two | dos | túu | =2
w three | tres | zríi | =3
w four | cuatro | fóor | =4
w five | cinco | fáiv | =5
w six | seis | síks | =6
w seven | siete | séven | =7
w eight | ocho | éit | =8
w nine | nueve | náin | =9
w ten | diez | tén | =10
f I am ten | Tengo diez años | ái am tén
t *Three* se dice sacando un poco la lengua entre los dientes, como la z de «zapato» en España.
@ a0-5 | La familia | Mamá, papá y los demás
i Aquí aparece *my*, que significa «mi» y también «mis». Nunca cambia: *my mum, my friends*.
w mother | madre | máder | gender-female
w father | padre | fáader | gender-male
w brother | hermano | bráder | user
w sister | hermana | síster | user
w friend | amigo, amiga | frénd | handshake
w baby | bebé | béibi | baby
w my | mi, mis | mái | heart
f She is my mother | Es mi madre | shí is mái máder
f He is my friend | Es mi amigo | jí is mái frénd
t *Mother, father* y *brother* acaban igual, en **-ther**. Suena «der», con la lengua suave, como la d de «nada».
@ a0-6 | Las cosas | A book, a key
i «Un» y «una» se dicen **a**: *a book*. Si la palabra empieza por vocal, **an**: *an egg*. En inglés las cosas no son ni masculinas ni femeninas.
w a | un, una | a | =1
w book | libro | búk | book-open
w phone | teléfono | fóun | device-mobile
w key | llave | kíi | key
w bag | bolsa, bolso | bág | bag
w car | coche | káar | car
w this | esto, este, esta | dís | hand-pointing
f This is a book | Esto es un libro | dís is a búk
f This is my car | Este es mi coche | dís is mái káar
t La **ph** suena como una f: *phone* = «fóun». Igual que en «photo».
@ a0-7 | Los colores | Red, blue, green
i El color va **delante** de la cosa, al revés que en español: «coche rojo» es *red car*. Y nunca lleva plural.
w red | rojo | réd | #d7201a
w blue | azul | blúu | #0a4dff
w green | verde | gríin | #00805a
w yellow | amarillo | iélou | #ffc400
w black | negro | blák | #14161a
w white | blanco | uáit | #ffffff
f A red car | Un coche rojo | a réd káar
f My phone is black | Mi teléfono es negro | mái fóun is blák
t Piensa en nombres que ya conoces: *Red Bull*, *BlackBerry*, *White House*. El color siempre va primero.
@ a0-8 | Comer y beber | Bread, water, coffee
i Con *I want* (quiero) puedes pedir cualquier cosa. Y si añades *please*, quedas de maravilla.
w water | agua | uóter | drop
w bread | pan | bréd | bread
w coffee | café | kófi | coffee
w milk | leche | mílk | pint-glass
w egg | huevo | ég | egg
w fish | pescado, pez | físh | fish
w want | querer | uónt | shopping-cart
f I want water, please | Quiero agua, por favor | ái uónt uóter, plíis
f I want a coffee | Quiero un café | ái uónt a kófi
t *Want* se parece a «guante». Imagina que **quieres** un guante: *I want*.
@ a0-9 | Cosas que haces | Eat, drink, sleep
i Buena noticia: el verbo no cambia. «Yo como, tú comes, nosotros comemos» es *I eat, you eat, we eat*. Solo con *he* y *she* se le pone una **s**, y eso lo verás en la línea A1.
w eat | comer | íit | fork-knife
w drink | beber | drínk | pint-glass
w sleep | dormir | slíip | bed
w work | trabajar | uérk | briefcase
w live | vivir | lív | house
w like | gustar | láik | thumbs-up
f I eat bread | Como pan | ái íit bréd
f We drink water | Bebemos agua | uí drínk uóter
f I like coffee | Me gusta el café | ái láik kófi
t *Like* ya lo usas a diario: es el **«me gusta»** de las redes sociales.
@ a0-10 | Los sitios | House, shop, street
i *In* significa «en» o «dentro de», y *the* es «el, la, los, las». Una sola palabra para las cuatro.
w house | casa | jáus | house
w school | colegio | skúul | graduation-cap
w shop | tienda | shóp | storefront
w street | calle | stríit | road-horizon
w the | el, la, los, las | de | hand-pointing
w in | en, dentro de | in | sign-in
w where | dónde | uéer | map-pin
f Where is the shop? | ¿Dónde está la tienda? | uéer is de shóp
f I am in the house | Estoy en la casa | ái am in de jáus
t *School* y *street* no llevan una e delante. Empieza directamente con una s larga: «ssskúul».
@ a0-11 | El tiempo | Today, Monday, night
i Aprende hoy, mañana y los momentos del día. Los días de la semana se escriben siempre con **mayúscula**.
w today | hoy | tudéi | calendar
w tomorrow | mañana (el día siguiente) | tumórou | fast-forward
w morning | mañana (parte del día) | móorning | sun
w night | noche | náit | moon
w Monday | lunes | mándei | calendar
w Sunday | domingo | sándei | sun
w good | bueno | gúd | thumbs-up
f Good morning | Buenos días | gúd móorning
f Good night | Buenas noches (al irte a dormir) | gúd náit
f Today is Monday | Hoy es lunes | tudéi is mándei
t **Sun**day es el día del **sol** (*sun*). **Mon**day es el día de la luna (*moon*), igual que «lunes».
@ a0-12 | Me presento | My name is...
i Última lección antes del reto final. Vas a juntar todo para presentarte como es debido.
w name | nombre | néim | identification-card
w what | qué, cuál | uót | question
w your | tu, tus | ióor | user-focus
w from | de (procedencia) | fróm | globe
w Spain | España | spéin | map-pin
w nice | agradable, bonito | náis | smiley
f What is your name? | ¿Cómo te llamas? | uót is ióor néim
f My name is Ana | Me llamo Ana | mái néim is ána
f I am from Spain | Soy de España | ái am fróm spéin
t «¿**Cómo** te llamas?» en inglés es «¿**Cuál** es tu nombre?». Por eso empieza por *what* y no por *how*.
`.trim().split(/^@ /m).slice(1)){
  const L=c.trim().split("\n"),[id,title,sub]=L[0].split("|").map(x=>x.trim()),o={id,title,sub,l:"A0",w:[],f:[]};
  for(const l of L.slice(1)){const k=l[0],p=l.slice(2).split("|").map(x=>x.trim());if(k==="w")o.w.push({en:p[0],es:p[1],pr:p[2],pic:p[3],key:`w:${id}:${p[0]}`});else if(k==="f")o.f.push({en:p[0],es:p[1],pr:p[2]});else o[k]=l.slice(2)}
  o.w.forEach(w=>w.ex=(o.f.find(f=>new RegExp("\\b"+w.en+"\\b","i").test(f.en))||{en:w.en}).en); ZERO.push(o);
}
