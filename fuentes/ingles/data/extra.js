// Prueba de nivel. s: g gramática, v vocabulario, r lectura, l escucha. La primera opción es la correcta.
const TEST = {
A1:[
["g","She ___ from Brazil.","is","are","be"],["g","___ you like coffee?","Do","Are","Does"],["g","There ___ two chairs in the kitchen.","are","is","have"],["g","He ___ to school by bus.","goes","go","going"],["g","I can ___ very well.","swim","to swim","swimming"],
["v","My mother's brother is my ___.","uncle","cousin","nephew"],["v","You sleep in the ___.","bedroom","kitchen","bathroom"],
["r","¿Cuándo está cerrada la tienda?","On Sunday","On Monday","In the evening","Open Monday to Saturday, 9 a.m. to 8 p.m."],["r","¿Qué pide Ana?","Milk","Money","A phone call","Hi Tom! There isn't any milk at home. Can you buy some? Thanks, Ana"],
["l","¿A qué hora empieza la clase?","At 8:30","At 9:30","At 8:00","The class starts at half past eight."],["l","¿Dónde está el gato?","Under the table","On the table","In the garden","The cat is under the table."]],
A2:[
["g","We ___ to the cinema last night.","went","go","have gone"],["g","This hotel is ___ than the other one.","cheaper","more cheap","cheapest"],["g","I've never ___ Indian food.","eaten","ate","eat"],["g","You ___ smoke in here. It's forbidden.","mustn't","don't have to","needn't"],["g","I was having a shower when the phone ___.","rang","was ringing","rings"],
["v","I need to ___ some money from the cash machine.","take out","put on","get off"],["v","It's cloudy and a bit ___: take a jacket.","chilly","boiling","dry"],
["r","¿Qué debe hacer quien llegue tarde?","Wait for the break","Go in quietly","Buy another ticket","Latecomers will not be admitted until the interval."],["r","¿Por qué escribe Sam?","To change the plan","To say thank you","To invite Leo","Hi Leo, I'm afraid I can't make it at six. How about eight instead? Sam"],
["l","¿Qué va a hacer el sábado?","Visit her grandmother","Go shopping","Work","I'm not working on Saturday. I'm going to see my grandmother."],["l","¿Cómo fue el viaje?","Long but nice","Short and easy","Terrible","The journey took nine hours, but the views were beautiful."]],
B1:[
["g","I ___ here since 2018.","have lived","live","am living"],["g","If I ___ you, I'd talk to her.","were","am","would be"],["g","The museum ___ in 1890.","was built","built","has built"],["g","She asked me where ___.","I worked","did I work","do I work"],["g","I'm not used to ___ so early.","getting up","get up","got up"],
["v","We've ___ of time. We have to stop.","run out","given up","turned off"],["v","He ___ the job because the salary was low.","turned down","put off","took after"],
["r","¿Qué opina el autor del restaurante?","Good food, poor service","Good value","Not worth visiting for the food","The dishes were superb, but we waited an hour and nobody apologised."],["r","¿Qué ha pasado con el concierto?","It has been postponed","It has been cancelled","It has changed venue","Due to illness, Friday's concert has been put off until next month. Tickets remain valid."],
["l","¿Qué problema tiene?","He can't find his keys","He lost his job","He missed the bus","I must have put my keys somewhere, but I've looked everywhere and they've vanished."],["l","¿Qué le aconseja?","To see a doctor","To go to work","To take a holiday","If I were you, I'd get that cough checked before it gets worse."]],
B2:[
["g","If I'd known, I ___ earlier.","would have come","would come","had come"],["g","By June, they ___ the bridge.","will have finished","will finish","are finishing"],["g","I regret ___ him the truth. It was a mistake.","telling","to tell","tell"],["g","___ feeling ill, she finished the race.","Despite","Although","However"],["g","You ___ me! I was worried.","should have called","must have called","should called"],
["v","The company has ___ a lot of progress this year.","made","done","taken"],["v","She's very ___; the smallest criticism hurts her.","sensitive","sensible","sensational"],
["r","¿Qué sugiere el texto?","The plan has critics","Everybody backs the plan","The plan was dropped","While the scheme has been praised by ministers, residents remain far from convinced."],["r","¿Qué ocurrió con las ventas?","They fell, then recovered","They rose steadily","They never recovered","After a sharp drop in spring, sales had bounced back by autumn."],
["l","¿Qué siente la persona?","Regret","Pride","Relief","I wish I'd taken that job in Dublin when I had the chance."],["l","¿Qué dice del informe?","It could have been finished sooner","It is excellent","It is not needed","The report's fine, but honestly, it needn't have taken three weeks."]],
C1:[
["g","Not until I got home ___ my wallet was missing.","did I notice","I noticed","I did notice"],["g","It is essential that he ___ on time.","be","is being","will be"],["g","___ the contract, she put down her pen.","Having signed","Signing it","Having sign"],["g","If you had listened, we ___ in this mess now.","wouldn't be","wouldn't have been being","won't be"],["g","What he did was ___ the whole story.","invent","invented","inventing"],
["v","It's ___ unlikely that they'll win.","highly","strongly","deeply"],["v","They ___ corners to save money, and the roof fell in.","cut","took","turned"],
["r","¿Cuál es el tono del autor?","Sceptical","Enthusiastic","Neutral","The author would have us believe that technology alone will solve the crisis, a claim that hardly withstands scrutiny."],["r","¿Qué da a entender?","He might not be sincere","He is very generous","He gives in secret","His generosity, invariably on display when cameras are present, is well documented."],
["l","¿Qué opina de la propuesta?","It has merit but needs work","It is perfect","It should be rejected","It's not without its merits, though I'd say it still leaves a fair amount to be desired."],["l","¿Qué ocurrió?","He backed out at the last minute","He was ill","He arrived late","He was all set to sign, and then he got cold feet."]]
};
// Mazos: palabra = traducción = ejemplo
const DECKS = `
@ A1 | gente | Personas y familia
husband = marido = Her husband is a cook. = jásband = Su marido es cocinero. = No confundas con *wife*: *husband* es siempre él.
wife = mujer, esposa = My wife works in a school. = uáif = Mi mujer trabaja en un colegio. = En plural cambia a *wives*.
daughter = hija = Their daughter is ten. = dóota = Su hija tiene diez años. = La *gh* es muda: no intentes pronunciarla.
son = hijo = Our son lives in Leeds. = sán = Nuestro hijo vive en Leeds. = Suena igual que *sun* (sol): tu hijo es un sol.
grandparents = abuelos = My grandparents live in a village. = gránpearents = Mis abuelos viven en un pueblo. = *Grand* (gran) + *parents* (padres): los «gran padres».
neighbour = vecino = Our neighbour has a dog. = néiba = Nuestro vecino tiene un perro. = La *gh* es muda; suena «néiba».
friend = amigo = She's my best friend. = frénd = Es mi mejor amiga. = La *i* no se oye: piensa en «frend».
young = joven = He's a young doctor. = iáng = Es un médico joven. = Lo contrario de *old* (viejo, mayor).
tall = alto (persona) = My brother is very tall. = tóol = Mi hermano es muy alto. = Para personas y edificios; para montañas, *high*.
kind = amable = She's kind to everyone. = káind = Es amable con todos. = También significa «tipo»: *a kind of* es «un tipo de».
tired = cansado = I'm tired today. = táiad = Hoy estoy cansado. = Acaba en *-ed*, pero no lo digas como «táired».
busy = ocupado = Are you busy now? = bísi = ¿Estás ocupado ahora? = La *u* suena «i»: «bísi».
mother = madre = My mother is a nurse. = máda = Mi madre es enfermera. = Se parece a «madre»: empieza por *m* y lleva *th*.
father = padre = His father drives a bus. = fáda = Su padre conduce un autobús. = La *f* de *father* es la *p* de «padre».
brother = hermano = I have one brother. = bráda = Tengo un hermano. = Misma terminación que *mother* y *father*.
sister = hermana = My sister lives in York. = sísta = Mi hermana vive en York. = *Sis* es la forma cariñosa, como «hermanita».
uncle = tío = My uncle has a farm. = ánkel = Mi tío tiene una granja. = Va en pareja con *aunt* (tía).
aunt = tía = Our aunt makes great cakes. = áant = Nuestra tía hace tartas buenísimas. = La *u* no se oye: suena como una «a» larga.
cousin = primo = Your cousin is very funny. = kásin = Tu primo es muy divertido. = Vale igual para primo y prima.
happy = feliz = The children are happy. = jápi = Los niños están felices. = *Happy birthday* es «feliz cumpleaños».
@ A1 | casa | Casa y comida
kitchen = cocina (habitación) = We eat in the kitchen. = kíchin = Comemos en la cocina. = Suena casi como «quiche»: es donde se hace.
bathroom = cuarto de baño = The bathroom is upstairs. = báazrum = El baño está arriba. = *Bath* (bañera) + *room* (habitación).
fridge = nevera = The milk is in the fridge. = frích = La leche está en la nevera. = Es el «frigo», en corto.
window = ventana = Open the window, please. = uíndou = Abre la ventana, por favor. = Dentro lleva *wind* (viento): por la ventana entra.
spoon = cuchara = I need a spoon for the soup. = spúun = Necesito una cuchara para la sopa. = Una *teaspoon* es la cucharilla del té.
knife = cuchillo = Be careful with that knife. = náif = Cuidado con ese cuchillo. = La *k* es muda.
breakfast = desayuno = I have breakfast at seven. = brékfast = Desayuno a las siete. = *Break* (romper) + *fast* (ayuno): des-ayuno.
bread = pan = We need some bread. = bréd = Necesitamos pan. = La *ea* suena «e»: «bred».
cheese = queso = I love Spanish cheese. = chíis = Me encanta el queso español. = Se dice *cheese* para sonreír en las fotos.
chicken = pollo = The chicken is delicious. = chíkin = El pollo está riquísimo. = No confundas con *kitchen* (cocina).
vegetables = verduras = Eat your vegetables! = véchtabols = ¡Cómete las verduras! = Se parece a «vegetales».
water = agua = Can I have some water? = uóta = ¿Me pones agua? = La *r* final no suena en inglés británico.
bedroom = dormitorio = My bedroom is very small. = bédrum = Mi dormitorio es muy pequeño. = *Bed* (cama) + *room* (habitación).
table = mesa = The keys are on the table. = téibol = Las llaves están en la mesa. = Piensa en «tabla»: una tabla con patas.
chair = silla = Sit on this chair. = chéa = Siéntate en esta silla. = *Armchair* es el sillón: silla con brazos.
bed = cama = The cat is on my bed. = béd = El gato está en mi cama. = La palabra parece una cama: *b* cabecero, *d* pies.
fork = tenedor = I eat salad with a fork. = fóok = Como la ensalada con tenedor. = También es una bifurcación: el camino en forma de tenedor.
plate = plato = Put it on a plate. = pléit = Ponlo en un plato. = Casi «plato»; el plato de comida preparada es *dish*.
egg = huevo = I want a fried egg. = ég = Quiero un huevo frito. = Dos *g*, como dos huevos juntos.
milk = leche = Do you take milk? = mílk = ¿Lo tomas con leche? = *Milkshake* es un batido: leche agitada.
@ A1 | dia | El día a día
wake up = despertarse = I wake up at six. = uéik áp = Me despierto a las seis. = *Wake up* es abrir los ojos; *get up*, salir de la cama.
get dressed = vestirse = I get up and get dressed. = guét drést = Me levanto y me visto. = *Dress* es vestido: *get dressed*, ponerse vestido.
work = trabajar = They work in a factory. = uéek = Trabajan en una fábrica. = No confundas con *walk* (caminar), que suena «uóok».
learn = aprender = I want to learn English. = léen = Quiero aprender inglés. = *Learn* es aprender; *teach*, enseñar.
buy = comprar = Where can I buy a ticket? = bái = ¿Dónde puedo comprar un billete? = Suena igual que *bye*: compras y adiós.
pay = pagar = Can I pay by card? = péi = ¿Puedo pagar con tarjeta? = Se paga *for* algo: *pay for the coffee*.
street = calle = The shop is in this street. = stríit = La tienda está en esta calle. = Sin «e» delante: empieza directamente por la *s*.
cheap = barato = This hotel is cheap. = chíip = Este hotel es barato. = Lo contrario es *expensive* (caro).
heavy = pesado = The bag is heavy. = jévi = La bolsa pesa mucho. = El *heavy metal* es «metal pesado».
early = temprano = I go to bed early. = éeli = Me acuesto temprano. = Lo contrario es *late* (tarde).
tomorrow = mañana (día siguiente) = See you tomorrow! = tumórou = ¡Hasta mañana! = Una *m* y dos *r*.
week = semana = There are seven days in a week. = uíik = La semana tiene siete días. = *Weekend* es el fin (*end*) de semana.
get up = levantarse = I get up at seven. = guét áp = Me levanto a las siete. = *Up* es arriba: te pones en pie.
sleep = dormir = I sleep eight hours. = slíip = Duermo ocho horas. = No confundas con *slip* (resbalar), de vocal corta.
read = leer = I read before bed. = ríid = Leo antes de acostarme. = En pasado se escribe igual, pero suena «red».
write = escribir = Write your name here. = ráit = Escribe tu nombre aquí. = La *w* es muda: suena igual que *right*.
walk = caminar = We walk to school. = uóok = Vamos andando al colegio. = La *l* es muda.
late = tarde (con retraso) = Sorry, I'm late. = léit = Perdón, llego tarde. = *Later* es «más tarde»: *see you later*.
today = hoy = Today is my birthday. = tudéi = Hoy es mi cumpleaños. = Lleva *day* (día) dentro.
yesterday = ayer = I saw her yesterday. = iéstadei = La vi ayer. = También acaba en *day* (día).
@ A1 | ropa | Ropa y colores
shirt = camisa = He wears a white shirt. = shéet = Lleva una camisa blanca. = No confundas con *skirt* (falda).
T-shirt = camiseta = I like your T-shirt. = tíi shéet = Me gusta tu camiseta. = Extendida tiene forma de *T*.
trousers = pantalones = These trousers are too long. = tráusas = Estos pantalones son muy largos. = Siempre en plural, como «pantalones».
skirt = falda = She has a long skirt. = skéet = Tiene una falda larga. = *Skirt* con *k*, de abajo; *shirt* con *h*, de arriba.
dress = vestido = What a pretty dress! = drés = ¡Qué vestido tan bonito! = *Get dressed* (vestirse) sale de aquí.
shoes = zapatos = Take off your shoes. = shúus = Quítate los zapatos. = *A pair of shoes* es un par de zapatos.
socks = calcetines = My socks are wet. = sóks = Tengo los calcetines mojados. = Van por parejas: *a pair of socks*.
coat = abrigo = Put your coat on. = kóut = Ponte el abrigo. = No confundas con *cot* (cuna).
hat = sombrero = That hat looks great. = ját = Ese sombrero te queda genial. = Con *a*: *hat*; con *o*: *hot* (caliente).
red = rojo = The bus is red. = réd = El autobús es rojo. = Los autobuses de Londres son *red*.
blue = azul = The sky is blue. = blúu = El cielo es azul. = El *blues* es música «triste», y *blue* también significa triste.
green = verde = The grass is green. = gríin = La hierba es verde. = Un *green* de golf es la zona verde del hoyo.
yellow = amarillo = I have a yellow umbrella. = iélou = Tengo un paraguas amarillo. = *Yolk*, la yema del huevo, es *yellow*.
black = negro = My dog is black. = blák = Mi perro es negro. = *Blackboard* es la pizarra: tabla negra.
@ A1 | super | Comida en el súper
apple = manzana = I eat an apple every day. = ápol = Como una manzana al día. = La Gran Manzana es *the Big Apple*.
banana = plátano = This banana is very ripe. = banána = Este plátano está muy maduro. = Se escribe como «banana», pero con la fuerza en medio.
orange = naranja (fruta) = Do you want an orange? = órinch = ¿Quieres una naranja? = También es el color naranja.
potato = patata = I'd like a baked potato. = potéitou = Quiero una patata asada. = Plural con *-es*: *potatoes*.
tomato = tomate = Add one tomato to the salad. = tomáatou = Añade un tomate a la ensalada. = En británico, «tomáatou»; plural *tomatoes*.
onion = cebolla = Chop the onion, please. = ánion = Pica la cebolla, por favor. = La primera *o* suena «a».
rice = arroz = We have rice on Sundays. = ráis = Comemos arroz los domingos. = No confundas con *price* (precio).
meat = carne = I don't eat meat. = míit = No como carne. = Suena igual que *meet* (quedar con alguien).
fish = pescado = The fish is very fresh. = físh = El pescado está muy fresco. = *Fish and chips*: pescado con patatas fritas.
butter = mantequilla = I put butter on my toast. = báta = Pongo mantequilla en la tostada. = *Butterfly* (mariposa) la lleva dentro.
sugar = azúcar = No sugar for me, thanks. = shúga = Sin azúcar para mí, gracias. = La *s* suena «sh».
salt = sal = Can you pass the salt? = sóolt = ¿Me pasas la sal? = Como «sal», con una *t* al final.
juice = zumo = I'd like some orange juice. = yúus = Quiero zumo de naranja. = El «jugo» de toda la vida.
bag = bolsa = Do you need a bag? = bág = ¿Necesita una bolsa? = *Handbag* es el bolso de mano.
@ A1 | tiempo | Tiempo y naturaleza
weather = tiempo (clima) = The weather is nice today. = uéda = Hoy hace buen tiempo. = *Weather* es el tiempo del cielo; *time*, el del reloj.
sun = sol = The sun is very strong. = sán = El sol pega muy fuerte. = *Sunday* es el día del sol.
rain = lluvia = I love the sound of rain. = réin = Me encanta el sonido de la lluvia. = *Rainbow* es el arcoíris: arco de lluvia.
snow = nieve = The children play in the snow. = snóu = Los niños juegan en la nieve. = *Snowman* es el muñeco de nieve.
wind = viento = The wind is cold tonight. = uínd = El viento es frío esta noche. = *Windy* es ventoso.
cloud = nube = There isn't a cloud today. = kláud = Hoy no hay ni una nube. = Guardar «en la nube» es *in the cloud*.
hot = caluroso = It's very hot in summer. = jót = En verano hace mucho calor. = Un *hot dog* es un «perro caliente».
cold = frío = My hands are cold. = kóuld = Tengo las manos frías. = También es «resfriado»: *I've got a cold*.
warm = templado = The water is warm. = uóom = El agua está templada. = Entre *cold* y *hot*: agradable.
tree = árbol = There's a bird in the tree. = tríi = Hay un pájaro en el árbol. = No confundas con *three* (tres), que lleva *h*.
flower = flor = This flower smells lovely. = fláua = Esta flor huele muy bien. = Suena igual que *flour* (harina).
river = río = We walk along the river. = ríva = Paseamos junto al río. = Piensa en la «ribera» del río.
sea = mar = I want to swim in the sea. = síi = Quiero nadar en el mar. = Suena igual que *see* (ver): ver el mar.
mountain = montaña = That mountain is very high. = máuntin = Esa montaña es muy alta. = Se parece a «montaña».
@ A1 | tiendas | La calle y las tiendas
shop = tienda = The shop opens at nine. = shóp = La tienda abre a las nueve. = *Shopping* es ir de tiendas.
supermarket = supermercado = There's a supermarket near my house. = súupamaakit = Hay un supermercado cerca de casa. = *Super* + *market* (mercado).
bakery = panadería = The bakery sells fresh rolls. = béikari = La panadería vende panecillos recién hechos. = *Bake* es hornear.
market = mercado = We buy fruit at the market. = máakit = Compramos fruta en el mercado. = Piensa en «márquetin».
school = colegio = The school is next door. = skúul = El colegio está al lado. = Como «escuela», pero sin la «e».
station = estación = Where is the train station? = stéishon = ¿Dónde está la estación de tren? = Las palabras en *-tion* suenan «shon».
park = parque = Let's meet in the park. = páak = Quedamos en el parque. = *Park* también es aparcar.
corner = esquina = The café is on the corner. = kóona = La cafetería está en la esquina. = El córner del fútbol es la esquina.
road = carretera = This road goes to Bristol. = róud = Esta carretera va a Bristol. = *Road trip* es un viaje por carretera.
bridge = puente = Cross the bridge and turn. = brích = Cruza el puente y gira. = *Cambridge* lleva dentro *bridge*: puente sobre el río Cam.
left = izquierda = Turn left at the bank. = léft = Gira a la izquierda en el banco. = También es el pasado de *leave* (irse).
right = derecha = The museum is on your right. = ráit = El museo está a tu derecha. = También significa «correcto».
near = cerca = Is the hotel near here? = nía = ¿Está cerca el hotel? = Lo contrario es *far* (lejos).
money = dinero = I haven't got much money. = máni = No tengo mucho dinero. = No tiene plural: *much money*, nunca *many*.
@ A1 | ocio | Animales y tiempo libre
dog = perro = My dog likes to play. = dóg = A mi perro le gusta jugar. = Un *hot dog* es un perrito caliente.
cat = gato = The cat is sleeping. = kát = El gato está durmiendo. = Se parece a «gato»: *c* por *g*.
bird = pájaro = A bird is singing outside. = béed = Un pájaro canta fuera. = *Early bird* es un madrugador: el pájaro tempranero.
horse = caballo = She rides a horse. = jóos = Monta a caballo. = No confundas con *house* (casa).
cow = vaca = The cow gives milk. = káu = La vaca da leche. = Un *cowboy* es un «chico de vacas».
rabbit = conejo = Their rabbit is white. = rábit = Su conejo es blanco. = *Rabbit* suena a «rabito»: el rabo corto del conejo.
music = música = I listen to music. = miúusik = Escucho música. = Casi «música», empezando por «miú».
film = película = Let's watch a film tonight. = fílm = Veamos una película esta noche. = En británico, *film*; en americano, *movie*.
song = canción = This is my favourite song. = sóng = Esta es mi canción favorita. = *Sing* es cantar; *song*, lo que cantas.
game = juego = Do you know this game? = guéim = ¿Conoces este juego? = Un *gamer* es quien juega videojuegos.
swim = nadar = I can swim very well. = suím = Sé nadar muy bien. = *Swimming pool* es la piscina.
run = correr = I run in the morning. = rán = Corro por la mañana. = Un *runner* es un corredor.
dance = bailar = They dance at the party. = dáans = Bailan en la fiesta. = Como «danzar».
sing = cantar = We sing in the car. = síng = Cantamos en el coche. = Un *singer* es un cantante.
@ A2 | viajes | Viajes
luggage = equipaje = Where's your luggage? = láguich = ¿Dónde está tu equipaje? = No tiene plural: nunca *luggages*.
flight = vuelo = Our flight is at noon. = fláit = Nuestro vuelo es a mediodía. = Viene de la familia de *fly* (volar).
delay = retraso = There's a two-hour delay. = diléi = Hay dos horas de retraso. = Se parece a «dilación».
journey = viaje (trayecto) = It was a long journey. = yéeni = Fue un viaje largo. = *Trip* es el viaje entero; *journey*, el trayecto.
return ticket = billete de ida y vuelta = A return ticket to Bath, please. = ritéen tíkit = Un billete de ida y vuelta a Bath. = *Return* es volver; solo ida es *single*.
platform = andén = The train leaves from platform four. = plátfoom = El tren sale del andén cuatro. = Como «plataforma».
abroad = en el extranjero = She lives abroad. = abróod = Vive en el extranjero. = No lleva *in*: se dice *live abroad*.
map = mapa = Can you read a map? = máp = ¿Sabes leer un mapa? = «Mapa» sin la última *a*.
crowded = abarrotado = The beach was crowded. = kráudid = La playa estaba abarrotada. = *Crowd* es multitud.
book = reservar = I'd like to book a room. = búk = Quiero reservar una habitación. = Antes la reserva se apuntaba en un libro (*book*).
miss = perder (un transporte) = Hurry or we'll miss the bus. = mís = Corre o perdemos el autobús. = También es «echar de menos»: *I miss you*.
arrive = llegar = What time did you arrive? = aráiv = ¿A qué hora llegaste? = Se parece a «arribar».
suitcase = maleta = My suitcase is too heavy. = súutkeis = Mi maleta pesa demasiado. = *Suit* (traje) + *case* (estuche).
passport = pasaporte = Show me your passport, please. = páaspoot = Enséñeme su pasaporte, por favor. = *Pass* (pasar) + *port* (puerto).
boarding pass = tarjeta de embarque = Here is my boarding pass. = bóoding páas = Aquí está mi tarjeta de embarque. = *Board* es embarcar.
passenger = pasajero = Every passenger needs a ticket. = pásinya = Todo pasajero necesita billete. = Se parece a «pasajero».
coach = autocar = We went to London by coach. = kóuch = Fuimos a Londres en autocar. = Como «coche», pero uno grande; también es entrenador.
ferry = ferri = The ferry leaves at ten. = féri = El ferri sale a las diez. = Es casi la misma palabra en español.
customs = aduana = We waited a long time at customs. = kástams = Esperamos mucho en la aduana. = *Custom* es costumbre; en plural, la aduana.
leave = marcharse = We leave on Friday. = líiv = Nos marchamos el viernes. = No confundas con *live* (vivir), de vocal corta.
@ A2 | trabajo | Trabajo y estudios
boss = jefe = My boss is on holiday. = bós = Mi jefe está de vacaciones. = Como «el boss» que ya se oye en España.
salary = sueldo = The salary is good. = sálari = El sueldo es bueno. = Se parece a «salario».
meeting = reunión = I have a meeting at ten. = míiting = Tengo una reunión a las diez. = Viene de *meet* (reunirse): como «mitin».
interview = entrevista = The interview went well. = íntaviu = La entrevista fue bien. = *Inter* (entre) + *view* (vista).
colleague = compañero de trabajo = This is my colleague, Eva. = kólig = Esta es mi compañera, Eva. = Se parece a «colega», pero del trabajo.
earn = ganar (dinero) = How much do you earn? = éen = ¿Cuánto ganas? = *Earn* es ganar trabajando; *win*, ganar un juego.
staff = personal, plantilla = The staff are friendly. = stáaf = El personal es amable. = Un cartel de *Staff only*: solo personal.
skill = habilidad = Cooking is a useful skill. = skíl = Cocinar es una habilidad útil. = *Soft skills* son las habilidades personales.
fail = suspender, fracasar = I don't want to fail the exam. = féil = No quiero suspender el examen. = Piensa en «fallar».
pass = aprobar = Did you pass the test? = páas = ¿Aprobaste el examen? = Pasas de curso si *pass*.
part-time = a media jornada = He works part-time. = páat táim = Trabaja a media jornada. = *Part* (parte) del *time* (tiempo).
improve = mejorar = I want to improve my English. = imprúuv = Quiero mejorar mi inglés. = *Improve* no es «improvisar» (*improvise*).
job = empleo = She has a new job. = yób = Tiene un empleo nuevo. = *Job* se cuenta (*a job*); *work*, no.
office = oficina = I work in a small office. = ófis = Trabajo en una oficina pequeña. = Se parece a «oficina».
degree = título universitario = He has a degree in history. = digríi = Tiene un título en Historia. = También es «grado» de temperatura.
course = curso = I'm doing an English course. = kóos = Estoy haciendo un curso de inglés. = *Of course* significa «por supuesto».
holiday = vacaciones = We need a holiday. = jólidei = Necesitamos vacaciones. = *Holy* (santo) + *day* (día): día de fiesta.
apply = solicitar = I want to apply for this job. = aplái = Quiero solicitar este empleo. = Lleva *for*: *apply for a job*.
training = formación = New staff get free training. = tréining = Los nuevos reciben formación gratuita. = Como un «entrenamiento» para el puesto.
full-time = a jornada completa = Is the job full-time? = fúl táim = ¿El trabajo es a jornada completa? = *Full* (lleno) + *time* (tiempo).
@ A2 | salud | Cuerpo y salud
headache = dolor de cabeza = I've got a headache. = jédeik = Me duele la cabeza. = *Head* (cabeza) + *ache* (dolor).
throat = garganta = My throat hurts. = zróut = Me duele la garganta. = No confundas con *threat* (amenaza).
knee = rodilla = He broke his knee. = níi = Se rompió la rodilla. = La *k* es muda.
shoulder = hombro = My shoulder is sore. = shóulda = Tengo el hombro dolorido. = La *l* no se traga: «shóulda», con la *ou* larga.
cough = tos = That's a bad cough. = kóf = Esa tos suena mal. = Aquí la *gh* suena «f».
fever = fiebre = She has a fever. = fíiva = Tiene fiebre. = Se parece a «fiebre».
chemist = farmacia = Is there a chemist near here? = kémist = ¿Hay una farmacia por aquí? = Suena a «químico»: el que despacha medicinas.
healthy = sano = It's a healthy meal. = jélzi = Es una comida sana. = *Health* (salud) + *-y*.
hurt = doler = Does it hurt? = jéet = ¿Duele? = También es hacer daño: *Don't hurt him*.
rest = descansar = You need to rest. = rést = Necesitas descansar. = Si *rest*, «restas» actividad.
feel = sentirse = How do you feel? = fíil = ¿Cómo te sientes? = *Feeling* es sentimiento, y ya se usa en español.
appointment = cita (médico) = I have an appointment at five. = apóintment = Tengo cita a las cinco. = Para médico o negocios; la romántica es *a date*.
back = espalda = My back hurts today. = bák = Hoy me duele la espalda. = *Backpack* es la mochila: paquete a la espalda.
stomach = estómago = My stomach feels strange. = stámak = Tengo el estómago raro. = Se parece a «estómago», y la *ch* suena «k».
tooth = diente = I've lost a tooth. = túuz = Se me ha caído un diente. = Plural irregular: *teeth*.
medicine = medicamento = Take this medicine after lunch. = médsin = Toma este medicamento después de comer. = Como «medicina»; suena corto.
flu = gripe = He's in bed with flu. = flúu = Está en cama con gripe. = Es el trozo central de *influenza*.
blood = sangre = They need to test my blood. = blád = Necesitan analizarme la sangre. = La doble *o* suena «a».
dizzy = mareado = I feel dizzy when I stand. = dísi = Me mareo al levantarme. = Dos *z* que dan vueltas, como tu cabeza.
sick = enfermo, con náuseas = I think I'm going to be sick. = sík = Creo que voy a vomitar. = *Be sick* suele ser «vomitar».
@ A2 | restaurante | En el restaurante
menu = carta = Could we see the menu? = méniu = ¿Nos trae la carta? = La carta es *menu*; el menú del día, *set menu*.
waiter = camarero = The waiter is very polite. = uéita = El camarero es muy educado. = *Wait* (esperar) + *-er*: el que te atiende.
bill = cuenta = Can we have the bill? = bíl = ¿Nos trae la cuenta? = En americano se dice *check*.
tip = propina = We left a small tip. = típ = Dejamos una pequeña propina. = También es un consejo: un *tip*.
starter = entrante = I'll have soup as a starter. = stáata = De entrante tomaré sopa. = Viene de *start* (empezar).
main course = plato principal = The main course was excellent. = méin kóos = El plato principal estaba excelente. = *Main* es principal.
dessert = postre = Would you like a dessert? = diséet = ¿Quiere postre? = Con dos *s*; *desert* (desierto) solo tiene una.
order = pedir (en un restaurante) = Are you ready to order? = óoda = ¿Están listos para pedir? = También es «orden» y «pedido».
napkin = servilleta = Can I have another napkin? = nápkin = ¿Me trae otra servilleta? = En británico, *nappy* es pañal: no los confundas.
glass = vaso = A glass of water, please. = gláas = Un vaso de agua, por favor. = También es «cristal»; *glasses*, gafas.
bottle = botella = We ordered a bottle of water. = bótol = Pedimos una botella de agua. = Se parece a «botella».
tasty = sabroso = This sauce is really tasty. = téisti = Esta salsa está muy sabrosa. = *Taste* es sabor.
spicy = picante = I don't like spicy food. = spáisi = No me gusta la comida picante. = *Spice* es especia.
drink = bebida = Would you like a drink? = drínk = ¿Quieres algo de beber? = Sirve para beber y para la bebida.
@ A2 | hotel | Hotel y aeropuerto
reception = recepción = Please leave your key at reception. = risépshon = Deje la llave en recepción. = Casi igual que en español.
key = llave = I can't find my key. = kíi = No encuentro mi llave. = También es la «tecla» de un teclado.
single room = habitación individual = I need a single room. = síngol rúum = Necesito una habitación individual. = *Single* es también «soltero»: una sola persona.
double room = habitación doble = We booked a double room. = dábol rúum = Reservamos una habitación doble. = *Double* es doble: cama para dos.
lift = ascensor = The lift is out of order. = líft = El ascensor está averiado. = *Lift* es levantar; en americano, *elevator*.
floor = planta, piso = Our room is on the third floor. = flóo = La habitación está en la tercera planta. = También es el suelo que pisas.
towel = toalla = Can I have a clean towel? = táuel = ¿Me da una toalla limpia? = Se parece a «toalla».
pillow = almohada = This pillow is very soft. = pílou = Esta almohada es muy blanda. = Una pelea de almohadas es *a pillow fight*.
check in = registrarse, facturar = We can check in after two. = chék ín = Podemos registrarnos después de las dos. = En hotel y aeropuerto se usa «hacer el *check-in*».
gate = puerta de embarque = Go to gate twelve. = guéit = Vaya a la puerta doce. = También es la verja de un jardín.
departure = salida (de un viaje) = Check the departure time. = dipáacha = Comprueba la hora de salida. = Viene de *depart* (partir).
seat = asiento = Is this seat free? = síit = ¿Está libre este asiento? = *Seat belt* es el cinturón de seguridad.
take off = despegar = The plane will take off soon. = téik óf = El avión despegará pronto. = También es quitarse la ropa.
land = aterrizar = We land at nine o'clock. = lánd = Aterrizamos a las nueve. = *Land* es tierra: tocar tierra.
@ A2 | tareas | La casa y las tareas
living room = salón = We watch TV in the living room. = líving rúum = Vemos la tele en el salón. = La habitación donde se hace la vida (*living*).
garden = jardín = The garden needs some water. = gáadn = El jardín necesita agua. = Se parece a «jardín».
stairs = escaleras = Be careful on the stairs. = stéas = Cuidado en las escaleras. = *Upstairs* es arriba; *downstairs*, abajo.
ceiling = techo = The ceiling is very high. = síiling = El techo es muy alto. = Por dentro es *ceiling*; el tejado es *roof*.
wall = pared = There's a clock on the wall. = uóol = Hay un reloj en la pared. = También es muro o muralla.
sink = fregadero = The sink is full of plates. = sínk = El fregadero está lleno de platos. = *Sink* también es hundirse.
cooker = cocina (aparato) = Is the cooker still on? = kúka = ¿Sigue encendida la cocina? = El *cooker* es el aparato; el *cook*, la persona.
washing machine = lavadora = The washing machine is broken. = uóshing mashíin = La lavadora está rota. = Literalmente, «máquina de lavar».
tidy = ordenar = Please tidy your room. = táidi = Ordena tu cuarto, por favor. = También es «ordenado»: *a tidy desk*.
clean = limpiar = I clean the house on Saturdays. = klíin = Limpio la casa los sábados. = También es el adjetivo «limpio».
iron = planchar = I need to iron my shirt. = áian = Tengo que planchar la camisa. = *Iron* es hierro: las planchas eran de hierro.
rubbish = basura = Can you take out the rubbish? = rábish = ¿Puedes sacar la basura? = En americano se dice *trash*.
wash up = fregar los platos = I cook and you wash up. = uósh áp = Yo cocino y tú friegas. = En británico es fregar los cacharros.
hoover = pasar la aspiradora = I hoover the carpet every week. = júuva = Paso la aspiradora cada semana. = Nació de una marca de aspiradoras y ya es un verbo común.
@ A2 | deporte | Deporte y aficiones
team = equipo = Our team plays on Sunday. = tíim = Nuestro equipo juega el domingo. = *Teamwork* es trabajo en equipo.
match = partido = Did you watch the match? = mách = ¿Viste el partido? = También es una cerilla.
player = jugador = He's a very good player. = pléia = Es un jugador muy bueno. = *Play* (jugar) + *-er*.
ball = pelota = Throw me the ball. = bóol = Lánzame la pelota. = *Football*: *foot* (pie) + *ball* (pelota).
win = vencer = I think we can win. = uín = Creo que podemos vencer. = El *winner* es el ganador.
draw = empatar = I hope they don't draw. = dróo = Espero que no empaten. = También es «dibujar».
train = entrenar = We train twice a week. = tréin = Entrenamos dos veces por semana. = *Train* también es «tren»; como verbo, entrenar.
score = marcar (un tanto) = Who will score first? = skóo = ¿Quién marcará primero? = *Score* es también el resultado.
hiking = senderismo = We go hiking in spring. = jáiking = Hacemos senderismo en primavera. = *Hike* es una caminata larga.
cycling = ciclismo = Cycling is good for your legs. = sáikling = El ciclismo es bueno para las piernas. = De la familia de *bicycle*.
gym = gimnasio = I go to the gym after work. = yím = Voy al gimnasio después del trabajo. = Abreviatura de *gymnasium*.
hobby = afición = My favourite hobby is painting. = jóbi = Mi afición favorita es pintar. = En español también decimos «hobby».
join = apuntarse = I want to join a club. = yóin = Quiero apuntarme a un club. = Como «unirse»: *join us* es «únete».
race = carrera = She won the race easily. = réis = Ganó la carrera con facilidad. = La carrera universitaria no es *race*, sino *degree*.
@ A2 | phrasal | Verbos con preposición
look for = buscar = I look for my glasses every morning. = lúk fóo = Busco mis gafas cada mañana. = *Look* es mirar; *look for*, mirar para encontrar.
turn on = encender = Turn on the light, please. = téen ón = Enciende la luz, por favor. = *On* es encendido, como en los botones.
turn off = apagar = Don't forget to turn off the TV. = téen óf = No olvides apagar la tele. = *Off* es apagado.
put on = ponerse (ropa) = Put on your jacket. = pút ón = Ponte la chaqueta. = *On*: encima de ti.
look after = cuidar = Can you look after my cat? = lúk áafta = ¿Puedes cuidar de mi gato? = Mirar (*look*) tras (*after*) alguien.
give up = dejar, rendirse = Never give up. = guív áp = No te rindas nunca. = Levantar las manos y entregar (*give*).
fill in = rellenar = Please fill in this form. = fíl ín = Rellene este formulario, por favor. = *Fill* es llenar.
find out = averiguar = I need to find out the price. = fáind áut = Tengo que averiguar el precio. = *Find* es encontrar; *find out*, enterarse.
pick up = recoger = I pick up the children at five. = pík áp = Recojo a los niños a las cinco. = *Pick* (coger) + *up* (arriba).
try on = probarse = Can I try on these shoes? = trái ón = ¿Puedo probarme estos zapatos? = *Try* (probar) + *on* (puesto).
sit down = sentarse = Please sit down here. = sít dáun = Siéntese aquí, por favor. = *Down* es abajo; lo contrario, *stand up*.
come back = volver = What time will you come back? = kám bák = ¿A qué hora volverás? = *Come* (venir) + *back* (de vuelta).
run out of = quedarse sin = We often run out of milk. = rán áut ov = A menudo nos quedamos sin leche. = La leche «corre fuera» hasta que no queda.
get on = subirse (a un transporte) = Get on the bus here. = guét ón = Súbete aquí al autobús. = Para bajarse, *get off*.
@ B1 | mente | Carácter y emociones
reliable = de fiar = He's a reliable friend. = riláiabol = Es un amigo de fiar. = *Rely* (confiar) + *-able*.
stubborn = terco = My son is so stubborn. = stában = Mi hijo es muy terco. = Imagina a alguien clavado como un tocón (*stub*).
shy = tímido = I was a shy child. = shái = De niño era tímido. = Suena como «¡shh!»: el tímido habla bajito.
selfish = egoísta = Don't be selfish. = sélfish = No seas egoísta. = *Self* (uno mismo) + *-ish*.
proud = orgulloso = I'm proud of you. = práud = Estoy orgulloso de ti. = Lleva *of*: *proud of*.
embarrassed = avergonzado = I felt embarrassed. = imbárast = Me dio vergüenza. = Falso amigo: no es «embarazada» (*pregnant*).
jealous = celoso = He gets jealous easily. = yélas = Se pone celoso con facilidad. = Lleva *of*: *jealous of*.
confident = seguro de sí mismo = She's a confident speaker. = kónfident = Habla con mucha seguridad. = No es «confidente» (*confidant*).
disappointed = decepcionado = We were disappointed with the food. = disapóintid = La comida nos decepcionó. = *Disappoint* no es «desapuntar»: es decepcionar.
upset = disgustado = Why are you upset? = apsét = ¿Por qué estás disgustado? = *Up* + *set*: te han puesto del revés.
behave = comportarse = The kids behave well. = bijéiv = Los niños se portan bien. = *Behaviour* es el comportamiento.
trust = confiar en = I trust her completely. = trást = Confío totalmente en ella. = Sin preposición: *I trust you*.
generous = generoso = It was very generous of you. = yéneras = Fue muy generoso por tu parte. = Casi «generoso».
lazy = perezoso = I feel lazy on Sundays. = léisi = Los domingos me da pereza. = El *lazy dog* de la famosa frase de teclado.
cheerful = alegre = She's always cheerful at work. = chíaful = Siempre está alegre en el trabajo. = *Cheer* (ánimo) + *-ful* (lleno de).
worried = preocupado = My parents are worried about me. = uárid = Mis padres están preocupados por mí. = *Don't worry* es «no te preocupes».
annoyed = molesto = He was annoyed with the noise. = anóid = Le molestaba el ruido. = *Annoying* es lo que molesta; *annoyed*, quien lo sufre.
hard-working = trabajador = Our new colleague is very hard-working. = jáad uéeking = El nuevo compañero es muy trabajador. = *Hard* (duro) + *working*.
thoughtful = considerado, detallista = That was a thoughtful present. = zóotful = Fue un regalo muy detallista. = *Thought* (pensamiento): piensa en los demás.
mood = estado de ánimo = I'm in a good mood. = múud = Estoy de buen humor. = *Moody* es de humor cambiante.
@ B1 | ciudad | Ciudad y sociedad
neighbourhood = barrio = It's a quiet neighbourhood. = néibajud = Es un barrio tranquilo. = *Neighbour* (vecino) + *-hood* (conjunto).
rent = alquiler = The rent is too high. = rént = El alquiler es demasiado caro. = No es «renta» de Hacienda: es el alquiler.
traffic jam = atasco = We were stuck in a traffic jam. = tráfik yám = Nos quedamos en un atasco. = *Jam* es mermelada: el tráfico se espesa.
pollution = contaminación = Air pollution is a problem. = polúushon = La contaminación del aire es un problema. = Se parece a «polución».
waste = desperdiciar = Don't waste water. = uéist = No malgastes agua. = También es «residuos».
government = gobierno = The government has changed the law. = gávament = El Gobierno ha cambiado la ley. = *Govern* es gobernar.
law = ley = It's against the law. = lóo = Va contra la ley. = Un *lawyer* es un abogado.
crime = delincuencia = Crime has fallen this year. = kráim = La delincuencia ha bajado este año. = No es solo «crimen»: cualquier delito.
issue = asunto, problema = Housing is a big issue. = íshu = La vivienda es un gran problema. = También es el número de una revista.
increase = aumentar = Prices increase every year. = inkríis = Los precios suben cada año. = Se parece a «incrementar».
environment = medio ambiente = We must protect the environment. = inváirenment = Debemos proteger el medio ambiente. = No te comas la *n* de *-ron-*.
afford = permitirse (pagar) = I can't afford a new car. = afóod = No puedo permitirme un coche nuevo. = Suele ir con *can* o *can't*.
council = ayuntamiento = The council is building a library. = káunsil = El ayuntamiento está construyendo una biblioteca. = Como «concejo» municipal.
suburb = zona residencial de las afueras = They moved to a quiet suburb. = sábeeb = Se mudaron a las afueras. = *Sub* (bajo, junto a) + urbe.
citizen = ciudadano = Every citizen has rights. = sítisen = Todo ciudadano tiene derechos. = Lleva *city* casi entero.
housing = vivienda = Housing is expensive in big cities. = jáusing = La vivienda es cara en las grandes ciudades. = De *house*, con la *s* sonando como zumbido.
pavement = acera = Don't park on the pavement. = péivment = No aparques en la acera. = Es la parte «pavimentada» para andar.
public transport = transporte público = I use public transport every day. = páblik tránspoot = Uso el transporte público a diario. = Las mismas palabras que en español.
homeless = sin hogar = The charity helps homeless people. = jóumles = La ONG ayuda a personas sin hogar. = *Home* (hogar) + *-less* (sin).
volunteer = voluntario = My aunt is a volunteer there. = volantía = Mi tía es voluntaria allí. = La fuerza va al final: «volantía».
@ B1 | verbos | Verbos muy útiles
achieve = lograr = You can achieve your goals. = achíiv = Puedes lograr tus metas. = Un *achievement* es un logro.
avoid = evitar = I avoid sugar. = avóid = Evito el azúcar. = Detrás va *-ing*: *avoid driving*.
borrow = pedir prestado = Can I borrow your pen? = bórou = ¿Me prestas tu boli? = *Borrow* recibe; *lend* da.
lend = prestar = Can you lend me ten euros? = lénd = ¿Me prestas diez euros? = *Lend* sale de ti; *borrow* entra.
complain = quejarse = Customers often complain. = kompléin = Los clientes se quejan a menudo. = No es «complacer»: es quejarse.
deserve = merecer = You deserve a holiday. = diséev = Te mereces unas vacaciones. = No confundas con *reserve* (reservar).
expect = esperar (prever) = I expect good news. = ikspékt = Espero buenas noticias. = *Wait* es esperar con el reloj; *expect*, prever.
manage = arreglárselas = Did you manage to finish? = mánich = ¿Conseguiste terminar? = Un *manager* es quien se las arregla para todo.
notice = notar, fijarse = I didn't notice the sign. = nóutis = No me fijé en el cartel. = Falso amigo: «noticia» es *news*.
realise = darse cuenta = I didn't realise it was so late. = ríalais = No me di cuenta de la hora. = Falso amigo: no es «realizar».
share = compartir = We share a flat. = shéa = Compartimos piso. = El botón *share* de compartir.
warn = advertir = They warn drivers about ice. = uóon = Avisan del hielo a los conductores. = Un *warning* es un aviso.
suggest = sugerir = I suggest taking the train. = sayést = Sugiero coger el tren. = Detrás va *-ing*, no *to*.
refuse = negarse = They refuse to pay. = rifiúus = Se niegan a pagar. = Se parece a «rehusar».
encourage = animar = My teachers encourage me to speak. = inkárich = Mis profesores me animan a hablar. = Dentro está *courage* (valor): dar valor.
prevent = impedir = This helps prevent accidents. = privént = Esto ayuda a impedir accidentes. = Como «prevenir», pero es evitar que pase.
remind = recordar (a alguien) = Remind me to call Ana. = rimáind = Recuérdame que llame a Ana. = *Remember* es acordarte tú; *remind*, avisar a otro.
pretend = fingir = Don't pretend you're asleep. = priténd = No finjas que duermes. = Falso amigo: no es «pretender».
apologise = disculparse = You should apologise to her. = apólochais = Deberías pedirle perdón. = *Apology* (disculpa) no es «apología».
develop = desarrollar = We want to develop new ideas. = divélop = Queremos desarrollar ideas nuevas. = *Developer* es quien desarrolla programas.
@ B1 | tecnologia | Tecnología e internet
screen = pantalla = My phone screen is broken. = skríin = La pantalla del móvil está rota. = *Screenshot* es la captura de pantalla.
keyboard = teclado = This keyboard is very noisy. = kíibood = Este teclado hace mucho ruido. = *Key* (tecla) + *board* (tabla).
password = contraseña = I've forgotten my password. = páasueed = He olvidado mi contraseña. = *Pass* (pasar) + *word* (palabra).
download = descargar = You can download it for free. = dáunloud = Puedes descargarlo gratis. = *Down* (abajo) + *load* (cargar).
upload = subir (archivos) = I want to upload these photos. = aplóud = Quiero subir estas fotos. = *Up* (arriba), lo contrario de *download*.
website = página web = Check the website for prices. = uébsait = Mira los precios en la web. = *Site* es sitio: «sitio web».
charger = cargador = Can I borrow your charger? = cháacha = ¿Me dejas tu cargador? = De *charge* (cargar).
battery = batería = My battery is almost empty. = bátari = Casi no me queda batería. = Sirve también para las pilas.
delete = borrar = Don't delete that message. = dilíit = No borres ese mensaje. = La tecla *Delete* o *Supr*.
save = guardar = Save the file before closing. = séiv = Guarda el archivo antes de cerrar. = También es «salvar»: salvas tu trabajo.
link = enlace = Send me the link, please. = línk = Envíame el enlace, por favor. = Un eslabón que une dos páginas.
device = aparato, dispositivo = This device uses very little power. = diváis = Este aparato gasta muy poco. = No confundas con *advice* (consejo).
search engine = buscador = Type it into a search engine. = séech ényin = Escríbelo en un buscador. = Literalmente, «motor de búsqueda».
update = actualizar = You should update the app. = apdéit = Deberías actualizar la aplicación. = *Up to date* es «al día».
@ B1 | ambiente | Medio ambiente
climate = clima = The climate is changing fast. = kláimit = El clima está cambiando rápido. = *Climate* es el de años; *weather*, el de hoy.
global warming = calentamiento global = Global warming affects us all. = glóubal uóoming = El calentamiento global nos afecta. = *Warm* (templado) + *-ing*.
recycle = reciclar = We recycle glass and paper. = risáikol = Reciclamos vidrio y papel. = *Re* + *cycle* (ciclo): otra vuelta.
drought = sequía = The drought lasted all summer. = dráut = La sequía duró todo el verano. = De la familia de *dry* (seco).
flood = inundación = The flood damaged many houses. = flád = La inundación dañó muchas casas. = La doble *o* suena «a», como en *blood*.
forest = bosque = A fire destroyed the forest. = fórist = Un incendio destruyó el bosque. = Se parece a «floresta» y «forestal».
wildlife = fauna silvestre = The park protects local wildlife. = uáildlaif = El parque protege la fauna local. = *Wild* (salvaje) + *life* (vida).
renewable = renovable = Wind is a renewable source. = riniúuabol = El viento es una fuente renovable. = *Renew* (renovar) + *-able*.
fuel = combustible = Fuel is getting more expensive. = fiúual = El combustible está subiendo. = *Fossil fuels* son los combustibles fósiles.
litter = basura en el suelo = There's litter all over the beach. = líta = Hay basura tirada por toda la playa. = *Rubbish* va al cubo; *litter* está tirada.
endangered = en peligro de extinción = Tigers are an endangered species. = indéinyad = Los tigres están en peligro de extinción. = Lleva *danger* (peligro) dentro.
protect = proteger = We should protect our rivers. = protékt = Deberíamos proteger nuestros ríos. = Como «proteger», con *ct*.
sustainable = sostenible = We need a more sustainable lifestyle. = sastéinabol = Necesitamos una vida más sostenible. = *Sustain* es sostener.
reduce = reducir = Try to reduce your energy use. = ridiúus = Intenta reducir tu consumo de energía. = Como «reducir», acabado en *-ce*.
@ B1 | estudios | Estudios y exámenes
subject = asignatura = Maths is my favourite subject. = sábyikt = Las mates son mi asignatura favorita. = En un correo, *subject* es el «asunto».
mark = nota = I got a good mark. = máak = Saqué buena nota. = La «marca» que pone el profesor.
revise = repasar = I have to revise for tomorrow. = riváis = Tengo que repasar para mañana. = Es «revisar» los apuntes.
homework = deberes = Have you done your homework? = jóumueek = ¿Has hecho los deberes? = *Home* (casa) + *work*; sin plural.
lecture = clase magistral = The lecture lasted two hours. = lékcha = La clase duró dos horas. = Falso amigo: «lectura» es *reading*.
research = investigación = Her research is about sleep. = riséech = Su investigación trata del sueño. = No lleva plural: *some research*.
essay = redacción = I must write an essay. = ései = Tengo que escribir una redacción. = Como «ensayo» escrito.
attend = asistir a = All students must attend the class. = aténd = Todos deben asistir a clase. = Falso amigo: «atender» es *pay attention*.
scholarship = beca = She won a scholarship to Oxford. = skólaship = Ganó una beca para Oxford. = *Scholar* es un estudioso.
term = trimestre = The term ends in December. = téem = El trimestre acaba en diciembre. = También es «término».
library = biblioteca = You can study at the library. = láibrari = Puedes estudiar en la biblioteca. = Falso amigo: «librería» es *bookshop*.
hand in = entregar = Please hand in your work today. = jánd ín = Entregad hoy el trabajo. = Poner en la mano (*hand*) del profesor.
graduate = graduarse = He hopes to graduate next year. = gráyueit = Espera graduarse el año que viene. = Como sustantivo suena «gráyuit»: graduado.
enrol = matricularse = I want to enrol on a course. = inróul = Quiero matricularme en un curso. = Tu nombre entra en el rollo (*roll*), la lista.
@ B1 | dinero | Dinero y compras
save up = ahorrar = I want to save up for a bike. = séiv áp = Quiero ahorrar para una bici. = *Save* (guardar) hasta llenar el montón (*up*).
spend = gastar = I spend too much on clothes. = spénd = Gasto demasiado en ropa. = También es pasar tiempo: *spend a day*.
bargain = ganga = These boots were a bargain. = báagin = Estas botas fueron una ganga. = También es regatear.
receipt = recibo, tique = Keep the receipt, just in case. = risíit = Guarda el tique por si acaso. = La *p* es muda. Falso amigo: «receta» es *recipe*.
refund = reembolso = I asked for a refund. = ríifand = Pedí un reembolso. = *Re* + *fund* (fondos): te devuelven el dinero.
discount = descuento = Students get a ten percent discount. = dískaunt = Los estudiantes tienen un diez por ciento. = Se parece a «descuento».
sales = rebajas = I bought it in the sales. = séils = Lo compré en las rebajas. = *Sale* es venta; *for sale*, «se vende».
cash = dinero en efectivo = Can I pay in cash? = kásh = ¿Puedo pagar en efectivo? = Pariente de «caja»: lo que hay dentro.
budget = presupuesto = We have a small budget. = báyit = Tenemos un presupuesto pequeño. = Un vuelo *budget* es de bajo coste.
owe = deber (dinero) = I owe you five pounds. = óu = Te debo cinco libras. = *IOU* suena como *I owe you*: pagaré.
exchange = cambiar (por otro) = Can I exchange this jumper? = ikschéinch = ¿Puedo cambiar este jersey? = *Ex* + *change* (cambiar).
queue = cola = There was a long queue. = kiúu = Había una cola muy larga. = De cinco letras solo suena la primera, como la *Q*.
guarantee = garantía = It has a two-year guarantee. = garantíi = Tiene dos años de garantía. = La fuerza va al final.
customer = cliente = The customer wants her money back. = kástama = La clienta quiere su dinero. = En una tienda, *customer*; de un abogado, *client*.
@ B1 | relaciones | Relaciones y problemas
get on with = llevarse bien con = I get on with my flatmates. = guét ón uíz = Me llevo bien con mis compañeros. = Con ellos la cosa va «hacia delante» (*on*).
fall out = pelearse, enemistarse = Friends sometimes fall out over money. = fóol áut = A veces los amigos se pelean por dinero. = La amistad «cae fuera».
make up = hacer las paces = They always make up quickly. = méik áp = Siempre hacen las paces enseguida. = También es maquillaje: *make-up*.
break up = romper (una pareja) = They decided to break up. = bréik áp = Decidieron romper. = *Break* es romper.
argument = discusión = We had a silly argument. = áagiument = Tuvimos una discusión tonta. = Suele ser bronca, no solo «argumento».
forgive = perdonar = I can't forgive that lie. = foguív = No puedo perdonar esa mentira. = Lleva *give* (dar): das el perdón.
advice = consejo = Can you give me some advice? = adváis = ¿Me das un consejo? = Sin plural: *a piece of advice*.
relationship = relación = We have a good relationship. = riléishonship = Tenemos una buena relación. = *Relation* + *-ship*.
engaged = prometido = My cousins got engaged last month. = inguéicht = Mis primos se prometieron el mes pasado. = También es «ocupado» al teléfono.
misunderstanding = malentendido = It was just a misunderstanding. = misandastánding = Solo fue un malentendido. = *Mis-* (mal) + *understanding*.
lie = mentira = He told me a lie. = lái = Me contó una mentira. = *Liar* es mentiroso.
promise = promesa = I made you a promise. = prómis = Te hice una promesa. = Se hace con *make*: *make a promise*.
cope = sobrellevar = It's hard to cope alone. = kóup = Es difícil sobrellevarlo solo. = Se usa con *with*: *cope with stress*.
let down = defraudar = I won't let you down. = lét dáun = No te fallaré. = Dejar (*let*) caer (*down*) a alguien.
@ B2 | ideas | Opinar y debatir
argue = discutir, sostener = Some people argue that it's unfair. = áagiu = Hay quien sostiene que es injusto. = *Argue* con alguien es discutir; *argue that*, defender.
evidence = pruebas = There's no evidence of that. = évidens = No hay pruebas de eso. = Sin plural. Más fuerte que «evidencia»: son pruebas.
claim = afirmar = They claim it works. = kléim = Aseguran que funciona. = También es reclamar.
drawback = inconveniente = The main drawback is the price. = dróobak = La pega principal es el precio. = Algo que tira (*draw*) hacia atrás (*back*).
reliable source = fuente fiable = Always check a reliable source. = riláiabol sóos = Consulta siempre una fuente fiable. = *Source* suena igual que *sauce* (salsa) en británico.
biased = parcial, sesgado = The article is biased. = báiast = El artículo es parcial. = *Bias* es el sesgo.
overall = en general = Overall, it was a success. = ouvaróol = En general, fue un éxito. = *Over* + *all*: por encima de todo.
raise = plantear, subir = I'd like to raise a question. = réis = Quisiera plantear una pregunta. = *Raise* algo; *rise* sube solo.
support = apoyar = I support your decision. = sapóot = Apoyo tu decisión. = Falso amigo: «soportar» es *stand* o *bear*.
point out = señalar = Let me point out a mistake. = póint áut = Déjame señalar un error. = *Point* es apuntar con el dedo.
widespread = generalizado = There is widespread concern. = uáidspred = Hay una preocupación generalizada. = *Wide* (ancho) + *spread* (extendido).
trend = tendencia = It's a growing trend. = trénd = Es una tendencia al alza. = El *trending topic* de las redes.
agree = estar de acuerdo = I completely agree with you. = agríi = Estoy totalmente de acuerdo contigo. = No se dice *I am agree*: solo *I agree*.
disagree = discrepar = I disagree with that idea. = disagríi = No estoy de acuerdo con esa idea. = *Dis-* niega *agree*.
whereas = mientras que = He's quiet, whereas she talks a lot. = uearás = Él es callado, mientras que ella habla. = Sirve para contrastar dos cosas.
nevertheless = sin embargo = It was raining. Nevertheless, we went. = nevadelés = Llovía; sin embargo, fuimos. = Son tres palabras pegadas: *never the less*.
assume = suponer = I assume you've heard the news. = asiúum = Supongo que has oído la noticia. = *Assume* es dar algo por hecho. Asumir un cargo es *take on*.
stance = postura = What's your stance on this? = stáans = ¿Cuál es tu postura sobre esto? = De la familia de *stand* (estar de pie).
persuade = persuadir = You can't persuade me to go. = pasuéid = No me vas a convencer de ir. = Como «persuadir», pero acaba en «suéid».
highlight = destacar = I'd like to highlight two points. = jáilait = Quiero destacar dos puntos. = El *highlighter* es el subrayador fluorescente.
@ B2 | negocio | Trabajo y dinero
deadline = plazo límite = The deadline is Friday. = dédlain = El plazo acaba el viernes. = *Dead* (muerto) + *line*: línea de no retorno.
hire = contratar = We need to hire two people. = jáia = Necesitamos contratar a dos personas. = Suena igual que *higher* (más alto).
resign = dimitir = She decided to resign. = risáin = Decidió dimitir. = Falso amigo: «resignarse» es *resign yourself*.
overtime = horas extra = I'm paid for overtime. = óuvataim = Me pagan las horas extra. = *Over* (más allá) + *time*.
profit = beneficio = The company made a profit. = prófit = La empresa tuvo beneficios. = Se parece a «provecho».
loss = pérdida = They reported a loss. = lós = Declararon pérdidas. = De la familia de *lose* (perder).
loan = préstamo = We got a loan from the bank. = lóun = El banco nos dio un préstamo. = De la familia de *lend* (prestar).
debt = deuda = He's in debt. = dét = Tiene deudas. = La *b* es muda.
growth = crecimiento = Growth has slowed. = gróuz = El crecimiento se ha frenado. = De *grow* (crecer).
deal = trato = It's a good deal. = díil = Es un buen trato. = *Deal!* es «¡trato hecho!».
demanding = exigente = It's a demanding job. = dimáanding = Es un trabajo exigente. = *Demand* es exigir.
workload = carga de trabajo = My workload is huge. = uéekloud = Tengo muchísima carga de trabajo. = *Work* + *load* (carga).
wage = salario, jornal = The minimum wage has gone up. = uéich = Ha subido el salario mínimo. = *Wage* suele pagarse por hora o semana; *salary*, al año.
promotion = ascenso = He got a promotion last week. = promóushon = Le ascendieron la semana pasada. = También es «promoción» de tienda.
sack = echar del trabajo = They can't sack him for that. = sák = No pueden echarlo por eso. = Te dan el «saco» para llevarte tus cosas.
supplier = proveedor = We've changed our paper supplier. = sapláia = Hemos cambiado de proveedor de papel. = *Supply* es suministrar.
invoice = factura = Please send me the invoice. = ínvois = Envíeme la factura, por favor. = *Receipt* prueba que pagaste; *invoice* pide que pagues.
pension = pensión = She'll get her pension soon. = pénshon = Pronto cobrará su pensión. = La pensión de jubilación; el hostal es *guest house*.
freelance = autónomo = I work as a freelance designer. = fríilaans = Trabajo como diseñador autónomo. = Una «lanza libre»: sin jefe fijo.
investor = inversor = The company needs a new investor. = invésta = La empresa necesita un nuevo inversor. = De *invest* (invertir).
@ B2 | precision | Adjetivos precisos
exhausting = agotador = It was an exhausting trip. = igsóosting = Fue un viaje agotador. = La *h* no suena.
thorough = minucioso = She did a thorough check. = zára = Hizo una revisión minuciosa. = No confundas con *through* (a través de).
awkward = incómodo, torpe = There was an awkward silence. = óokuad = Hubo un silencio incómodo. = Lleva dos *w*, tan raras como la situación.
harmful = dañino = Smoking is harmful. = jáamful = Fumar es dañino. = *Harm* (daño) + *-ful*.
worthwhile = que merece la pena = It was a worthwhile effort. = ueezuáil = Fue un esfuerzo que mereció la pena. = *Worth* (vale) + *while* (el rato).
tough = duro = It was a tough decision. = táf = Fue una decisión dura. = Aquí *gh* suena «f».
unlikely = improbable = It's unlikely to rain. = anláikli = Es poco probable que llueva. = *Un-* + *likely* (probable).
essential = imprescindible = Sleep is essential. = isénshal = Dormir es imprescindible. = Como «esencial».
straightforward = sencillo = The process is straightforward. = streitfóouad = El proceso es sencillo. = *Straight* (recto) + *forward* (adelante).
outdated = anticuado = The system is outdated. = autdéitid = El sistema está anticuado. = *Out of date*: fuera de fecha.
lively = animado = It's a lively area. = láivli = Es una zona animada. = De *live*: llena de vida.
wealthy = adinerado = They're a wealthy family. = uélzi = Son una familia adinerada. = *Wealth* es riqueza.
reckless = temerario = He was fined for reckless driving. = rékles = Le multaron por conducción temeraria. = *Reck* (preocuparse, antiguo) + *-less*: sin cuidado.
tedious = tedioso = Filling in forms is tedious. = tíidias = Rellenar formularios es tedioso. = Como «tedio».
overwhelming = abrumador = The response was overwhelming. = ouvauélming = La respuesta fue abrumadora. = Algo que te pasa por encima (*over*).
accurate = preciso, exacto = We need accurate figures. = ákiurat = Necesitamos cifras exactas. = *Accuracy* es la precisión.
flawed = defectuoso = The plan is deeply flawed. = flóod = El plan tiene graves fallos. = *Flaw* es un defecto.
remarkable = extraordinario = She has made remarkable progress. = rimáakabol = Ha progresado de forma extraordinaria. = Digno de *remark* (comentar).
blunt = demasiado directo, brusco = Sorry to be so blunt. = blánt = Perdona que sea tan directo. = Un cuchillo *blunt* no corta: está romo.
cosy = acogedor = The flat is small but cosy. = kóusi = El piso es pequeño pero acogedor. = La palabra para una casa con manta y luz suave.
@ B2 | noticias | Noticias y opinión
headline = titular = I only read the headline. = jédlain = Solo leí el titular. = *Head* (cabeza) + *line*: la línea de arriba.
journalist = periodista = The journalist asked difficult questions. = yéenalist = El periodista hizo preguntas difíciles. = Trabaja en un *journal*, un diario.
broadcast = emitir = They broadcast the news at nine. = bróodkaast = Emiten las noticias a las nueve. = *Broad* (ancho) + *cast* (lanzar).
coverage = cobertura = The story got wide coverage. = kávarich = La noticia tuvo mucha cobertura. = De *cover* (cubrir).
survey = encuesta = A recent survey shows this. = séevei = Una encuesta reciente lo muestra. = También es un estudio de un terreno o casa.
rumour = rumor = It's only a rumour. = rúuma = Es solo un rumor. = Como «rumor», con *ou*.
statement = declaración = The firm issued a short statement. = stéitment = La empresa emitió un breve comunicado. = De *state* (declarar).
misleading = engañoso = That headline is very misleading. = mislíiding = Ese titular es muy engañoso. = *Mis-* (mal) + *lead* (guiar).
reveal = revelar = The report will reveal the truth. = rivíil = El informe revelará la verdad. = Como «revelar».
deny = negar = The company continues to deny it. = dinái = La empresa lo sigue negando. = Se parece a «denegar».
allegedly = presuntamente = He allegedly lied about his age. = aléyidli = Presuntamente mintió sobre su edad. = Lo que dicen que pasó, sin probar.
readership = lectores (de un medio) = The magazine has a young readership. = ríidaship = La revista tiene lectores jóvenes. = *Reader* (lector) + *-ship* (conjunto).
unbiased = imparcial = We want unbiased information. = anbáiast = Queremos información imparcial. = *Un-* niega *biased*.
backlash = reacción en contra = The decision caused a public backlash. = báklash = La decisión provocó rechazo público. = Un latigazo (*lash*) de vuelta (*back*).
@ B2 | cambio | Tecnología y cambio
breakthrough = avance decisivo = Scientists have made a breakthrough. = bréikzruu = Los científicos han logrado un gran avance. = Romper (*break*) a través (*through*).
artificial intelligence = inteligencia artificial = Artificial intelligence is changing many jobs. = aatifíshal intélichens = La inteligencia artificial cambia muchos empleos. = *AI* es nuestra «IA» al revés.
gadget = cacharro, chisme = He loves every new gadget. = gáyit = Le encanta cada chisme nuevo. = Aparato pequeño e ingenioso.
upgrade = mejorar de versión = It's time to upgrade your computer. = apgréid = Toca renovar tu ordenador. = *Up* (arriba) + *grade* (grado).
privacy = privacidad = Many users worry about privacy. = prívasi = A muchos usuarios les preocupa la privacidad. = En británico suele sonar con «i»: «prívasi».
hack = piratear = Someone tried to hack my account. = ják = Alguien intentó piratear mi cuenta. = El *hacker* es quien lo hace.
automate = automatizar = We can automate this boring task. = óotomeit = Podemos automatizar esta tarea aburrida. = Más corta que en español.
cutting-edge = de vanguardia = They use cutting-edge technology. = káting ech = Usan tecnología de vanguardia. = El filo (*edge*) que corta (*cutting*).
user-friendly = fácil de usar = The new app is user-friendly. = iúusa fréndli = La nueva aplicación es fácil de usar. = «Amigable con el usuario».
rely on = depender de = We rely on our phones. = rilái ón = Dependemos de nuestros móviles. = De ahí sale *reliable*.
shift = giro, cambio de rumbo = There's been a shift in attitudes. = shíft = Ha habido un cambio de actitud. = La tecla *Shift* cambia las letras.
replace = sustituir = Will robots replace us? = ripléis = ¿Nos sustituirán los robots? = *Re* + *place*: poner en su sitio.
remote = a distancia, en remoto = Remote work is very common now. = rimóut = El teletrabajo es muy común ahora. = Como «remoto»; el mando es *remote control*.
network = red = The network is down again. = nétueek = La red se ha vuelto a caer. = *Net* (red) + *work*.
@ B2 | habitos | Salud y hábitos
habit = hábito = Reading is a good habit. = jábit = Leer es un buen hábito. = «Hábito» sin la *o*.
well-being = bienestar = Exercise improves your well-being. = uél bíing = El ejercicio mejora tu bienestar. = *Well* (bien) + *being* (estar).
diet = dieta, alimentación = A balanced diet is important. = dáiat = Una alimentación equilibrada es importante. = No es solo adelgazar: es lo que comes.
workout = sesión de ejercicio = I did a quick workout. = uéekaut = Hice una sesión rápida de ejercicio. = *Work out* es hacer ejercicio.
sedentary = sedentario = Office work is often sedentary. = sédentri = El trabajo de oficina suele ser sedentario. = Como «sedentario», más corto al hablar.
obesity = obesidad = Childhood obesity is rising. = oubíisiti = La obesidad infantil va en aumento. = La *-ty* inglesa es nuestro «-dad».
mindfulness = atención plena = She practises mindfulness every morning. = máindfulnes = Practica atención plena cada mañana. = *Mind* (mente) + *full* (llena).
insomnia = insomnio = Stress can cause insomnia. = insómnia = El estrés puede causar insomnio. = Como «insomnio», acabado en *a*.
nutrient = nutriente = Fruit is full of nutrients. = niúutrient = La fruta está llena de nutrientes. = Empieza «niú» en británico.
screen time = tiempo de pantalla = Limit your screen time at night. = skríin táim = Limita las pantallas por la noche. = *Screen* (pantalla) + *time*.
cut down on = reducir el consumo de = I'm trying to cut down on coffee. = kát dáun on = Intento tomar menos café. = Recortar (*cut*) hacia abajo (*down*).
check-up = revisión médica = I have a check-up in May. = chék ap = Tengo una revisión en mayo. = *Check* es comprobar.
immune system = sistema inmunitario = Sleep helps your immune system. = imiúun sístem = Dormir ayuda a tus defensas. = Como «inmune», pero con dos *m*.
burnout = síndrome del trabajador quemado = Long hours can lead to burnout. = béenaut = Las jornadas largas pueden quemarte. = *Burn* (quemar) + *out*: quemado del todo.
@ B2 | expresiones | Expresiones con get, take y make
get rid of = deshacerse de = We need to get rid of this sofa. = guét ríd ov = Hay que deshacerse de este sofá. = *Rid* es librar: quedar libre de algo.
get used to = acostumbrarse a = You'll get used to the noise. = guét iúust tu = Te acostumbrarás al ruido. = Detrás va sustantivo o *-ing*.
get over = superar = It took me weeks to get over it. = guét óuva = Tardé semanas en superarlo. = Pasar por encima (*over*) del problema.
get away with = salirse con la suya = You won't get away with it. = guét auéi uíz = No te saldrás con la tuya. = Escaparte (*away*) con ello, sin castigo.
take for granted = dar por sentado = Don't take your health for granted. = téik fo gráantid = No des por sentada tu salud. = *Granted* es «concedido».
take part in = participar en = Anyone can take part in the race. = téik páat in = Cualquiera puede participar en la carrera. = Tomar (*take*) parte, igual que en español.
take over = tomar el control de = A bigger firm will take over ours. = téik óuva = Una empresa mayor absorberá la nuestra. = También es relevar a alguien.
take after = parecerse a (un familiar) = I take after my mother. = téik áafta = He salido a mi madre. = Solo vale para familiares mayores que tú.
take up = empezar (una afición) = I'd like to take up painting. = téik áp = Me gustaría empezar a pintar. = También es ocupar espacio o tiempo.
make an effort = esforzarse = Please make an effort to come. = méik an éfat = Haz un esfuerzo por venir. = El esfuerzo se «hace», como en español.
make sense = tener sentido = Your plan doesn't make sense. = méik séns = Tu plan no tiene sentido. = No se dice *have sense*.
make the most of = aprovechar al máximo = Let's make the most of the sun. = méik de móust ov = Aprovechemos bien el sol. = Sacar lo máximo (*the most*).
make up your mind = decidirse = You need to make up your mind. = méik áp io máind = Tienes que decidirte. = Componer (*make up*) tu mente.
make do with = conformarse con = We'll have to make do with less. = méik dúu uíz = Habrá que conformarse con menos. = Apañarse con lo que hay.
@ C1 | matices | Verbos con matiz
undermine = socavar = Lies undermine trust. = andamáin = Las mentiras minan la confianza. = *Under* + *mine*: excavar por debajo.
foster = fomentar = Schools should foster curiosity. = fósta = La escuela debe fomentar la curiosidad. = *Foster parents* son padres de acogida: cuidar y criar.
hinder = dificultar = Fear can hinder progress. = jínda = El miedo puede frenar el progreso. = De la familia de *behind*: te deja atrás.
overlook = pasar por alto = It's easy to overlook details. = ouvalúk = Es fácil pasar por alto detalles. = Mirar (*look*) por encima (*over*).
convey = transmitir = Words can't convey how I feel. = konvéi = No hay palabras para transmitir lo que siento. = Un *conveyor belt* es una cinta transportadora.
thrive = prosperar = Some plants thrive in the shade. = zráiv = Algunas plantas prosperan a la sombra. = No confundas con *drive* (conducir).
acknowledge = reconocer = He won't acknowledge his mistake. = aknólich = No reconoce su error. = Lleva *knowledge* (conocimiento) dentro.
tackle = abordar = We must tackle the problem. = tákol = Debemos abordar el problema. = La entrada del fútbol: ir a por ello.
withstand = resistir = It can withstand high temperatures. = uizstánd = Aguanta temperaturas altas. = *With* (contra, en antiguo) + *stand*.
alleviate = aliviar = This will alleviate the pain. = alíivieit = Esto aliviará el dolor. = Como «aliviar».
bolster = reforzar = The news will bolster confidence. = bóulsta = La noticia reforzará la confianza. = Un *bolster* es un cojín alargado de apoyo.
curb = poner freno a = We need to curb spending. = kéeb = Hay que frenar el gasto. = Como el «freno» de un caballo.
dwindle = menguar = Our savings began to dwindle. = duíndol = Nuestros ahorros empezaron a menguar. = Para lo que baja poco a poco: ahorros, ventas, apoyo.
grasp = captar (una idea) = I couldn't grasp the concept. = gráasp = No lograba captar el concepto. = Literalmente, agarrar con la mano.
linger = persistir, quedarse = The smell will linger for days. = línga = El olor persistirá varios días. = Lo que se alarga (*long*) sin irse.
mislead = inducir a error = The advert could mislead buyers. = mislíid = El anuncio podría confundir a compradores. = *Mis-* (mal) + *lead* (guiar).
outweigh = pesar más que = The benefits outweigh the risks. = autuéi = Los beneficios superan a los riesgos. = *Out* (superar) + *weigh* (pesar).
yearn = anhelar = I yearn for a quieter life. = iéen = Anhelo una vida más tranquila. = Lleva *for*: *yearn for*.
@ C1 | formal | Lenguaje culto
albeit = aunque (formal) = It was a success, albeit a small one. = oolbíit = Fue un éxito, aunque modesto. = Contiene *all*, *be* e *it*: «aunque sea».
hence = de ahí que = It's handmade, hence the price. = jéns = Es artesanal, de ahí el precio. = Suele ir seguido de un nombre, sin verbo.
thereby = de ese modo = He quit, thereby losing his bonus. = deabái = Dimitió, perdiendo así su prima. = *There* + *by*: «por ahí».
ubiquitous = omnipresente = Phones are ubiquitous. = iubíkuitas = Los móviles están en todas partes. = Como «ubicuo».
compelling = convincente = She made a compelling case. = kompéling = Presentó un argumento convincente. = Algo que te «compele» a creerlo.
shortcoming = deficiencia = It has one shortcoming. = shóotkaming = Tiene una deficiencia. = Algo que se queda corto (*short*).
scarce = escaso = Water is scarce here. = skéas = Aquí escasea el agua. = Cuidado: *scare* es asustar.
feasible = viable = Is the plan feasible? = fíisibol = ¿Es viable el plan? = Que se puede hacer; como «factible».
prone = propenso = He's prone to exaggeration. = próun = Tiende a exagerar. = Lleva *to*: *prone to*.
staggering = asombroso = The cost was staggering. = stágaring = El coste fue asombroso. = *Stagger* es tambalearse: te deja KO.
notwithstanding = no obstante = Notwithstanding the delay, we finished. = notuizstánding = No obstante el retraso, terminamos. = *Not* + *withstanding*: que no lo resiste.
henceforth = de ahora en adelante = Henceforth, all requests need approval. = jensfóoz = En adelante, toda solicitud requiere aprobación. = *Hence* + *forth* (hacia delante).
whereby = mediante el cual = We have a system whereby staff vote. = ueabái = Hay un sistema mediante el cual votan. = *Where* + *by*: «por el cual».
paramount = primordial = Safety is of paramount importance. = páramaunt = La seguridad es de vital importancia. = Lo que está en lo alto del monte (*mount*).
meticulous = meticuloso = He keeps meticulous records. = metíkiulas = Lleva registros meticulosos. = Casi idéntica al español.
plausible = verosímil = That's a plausible explanation. = plóosibol = Es una explicación verosímil. = Como «plausible», pero significa creíble, no loable.
detrimental = perjudicial = Lack of sleep is detrimental. = detriméntal = La falta de sueño es perjudicial. = Como «en detrimento de».
ascertain = cerciorarse = We must ascertain the facts. = asatéin = Debemos cerciorarnos de los hechos. = Dentro está *certain* (seguro).
@ C1 | giros | Expresiones y giros hechos
a blessing in disguise = no hay mal que por bien no venga = Losing that job was a blessing in disguise. = a blésing in disgáis = Perder ese empleo fue una suerte. = Una bendición (*blessing*) disfrazada (*disguise*).
once in a blue moon = de Pascuas a Ramos = We eat out once in a blue moon. = uáns in a blúu múun = Salimos a comer de Pascuas a Ramos. = Una «luna azul» es muy rara.
the last straw = la gota que colma el vaso = That email was the last straw. = de láast stróo = Ese correo fue la gota final. = La última paja que rompe la espalda del camello.
a piece of cake = pan comido = The test was a piece of cake. = a píis ov kéik = El examen fue pan comido. = Ellos comen tarta donde nosotros pan.
under the weather = pachucho, indispuesto = I'm feeling a bit under the weather. = ánda de uéda = Estoy un poco pachucho. = Como si el mal tiempo te cayera encima.
on the fence = indeciso, sin mojarse = He's still on the fence. = on de féns = Sigue sin decantarse. = Sentado en la valla, sin elegir lado.
call it a day = dejarlo por hoy = Let's call it a day. = kóol it a déi = Dejémoslo por hoy. = Declarar que la jornada ya está hecha.
cut corners = hacer chapuzas para ahorrar = Builders sometimes cut corners. = kát kóonas = Los albañiles a veces hacen chapuzas. = Atajar cortando las esquinas.
the tip of the iceberg = la punta del iceberg = This is just the tip of the iceberg. = de típ ov di áisbeeg = Esto es solo la punta del iceberg. = La misma imagen que en español.
bite the bullet = apechugar = I had to bite the bullet. = báit de búlit = Tuve que apechugar. = Morder una bala para aguantar el dolor.
hit the nail on the head = dar en el clavo = You've hit the nail on the head. = jít de néil on de jéd = Has dado en el clavo. = En inglés se da al clavo «en la cabeza».
out of the blue = de repente = She called me out of the blue. = áut ov de blúu = Me llamó de repente. = Como un rayo en cielo azul.
in the long run = a la larga = It's cheaper in the long run. = in de lóng rán = A la larga sale más barato. = En la carrera (*run*) larga.
break the ice = romper el hielo = A joke helps to break the ice. = bréik di áis = Un chiste ayuda a romper el hielo. = Idéntica a la española.
@ C1 | reuniones | Reuniones y negociación
agenda = orden del día = What's next on the agenda? = ayénda = ¿Qué sigue en el orden del día? = Falso amigo: tu «agenda» es un *diary*.
minutes = acta = Who is taking the minutes? = mínits = ¿Quién levanta acta? = Se escribe igual que «minutos».
adjourn = suspender hasta otro día = Let's adjourn the meeting until Monday. = ayéen = Aplacemos la reunión hasta el lunes. = Lleva *journ*, como «jornada» en francés: para otro día.
postpone = aplazar = We had to postpone the talks. = poustpóun = Tuvimos que aplazar las conversaciones. = Como «posponer».
compromise = acuerdo con concesiones = Both sides reached a compromise. = kómpromais = Ambas partes cedieron y pactaron. = Falso amigo: «compromiso» suele ser *commitment*.
leverage = ventaja negociadora = The strike gave workers more leverage. = líivarich = La huelga dio más fuerza negociadora. = De *lever* (palanca).
stakeholder = parte interesada = Every stakeholder was consulted. = stéikjoulda = Se consultó a todas las partes. = Quien sostiene (*hold*) una apuesta (*stake*).
consensus = consenso = We finally reached a consensus. = konsénsas = Por fin alcanzamos un consenso. = Como «consenso», acabado en *-us*.
proposal = propuesta = The board rejected our proposal. = propóusal = La junta rechazó nuestra propuesta. = De *propose* (proponer).
bottom line = lo fundamental = The bottom line is we're late. = bótom láin = En resumen, vamos con retraso. = La última línea de las cuentas.
follow up = hacer seguimiento = I'll follow up with an email. = fólou áp = Haré seguimiento con un correo. = Seguir (*follow*) el asunto.
deadlock = punto muerto = The negotiations reached a deadlock. = dédlok = Las negociaciones llegaron a punto muerto. = Una cerradura (*lock*) muerta: no se mueve.
concede = ceder = We won't concede that point. = konsíid = No cederemos en ese punto. = Como «conceder».
wrap up = concluir = Let's wrap up the meeting. = ráp áp = Vamos a cerrar la reunión. = Envolver (*wrap*) el asunto; la *w* es muda.
@ C1 | ciencia | Ciencia y datos
hypothesis = hipótesis = The data support our hypothesis. = jaipózisis = Los datos apoyan nuestra hipótesis. = El plural es *hypotheses*.
findings = hallazgos = The findings were published last month. = fáindings = Los hallazgos se publicaron el mes pasado. = Lo que se encuentra (*find*).
sample = muestra = The sample was too small. = sáampol = La muestra era demasiado pequeña. = Un *sample* de música es un fragmento de muestra.
dataset = conjunto de datos = We analysed a large dataset. = déitaset = Analizamos un gran conjunto de datos. = *Data* (datos) + *set* (conjunto).
correlation = correlación = Correlation does not imply causation. = koreléishon = Correlación no implica causalidad. = Como en español, acabada en *-tion*.
outlier = valor atípico = We removed one obvious outlier. = áutlaia = Quitamos un valor claramente atípico. = El que se queda (*lie*) fuera (*out*).
peer review = revisión por pares = The paper passed peer review. = pía riviúu = El artículo superó la revisión por pares. = *Peer* es un igual, un par.
variable = variable = Age is an important variable. = véariabol = La edad es una variable importante. = Se escribe igual; cambia el sonido.
yield = arrojar (resultados) = The study may yield new insights. = iíld = El estudio puede aportar ideas nuevas. = También es el rendimiento de una cosecha.
skewed = distorsionado = The results are slightly skewed. = skiúud = Los resultados están algo distorsionados. = *Skew* es torcer hacia un lado.
threshold = umbral = The value exceeds the safety threshold. = zréshould = El valor supera el umbral de seguridad. = El umbral de una puerta y el de una cifra.
assess = evaluar = We need to assess the risks. = asés = Debemos evaluar los riesgos. = *Assessment* es la evaluación.
breakdown = desglose = Here is a breakdown by age. = bréikdaun = Aquí hay un desglose por edades. = También es una avería.
replicate = reproducir (un experimento) = Other teams couldn't replicate the results. = réplikeit = Otros equipos no lograron reproducirlos. = Como hacer una réplica.
`;
const VERBS = "be was/were been ser, estar|become became become convertirse|begin began begun empezar|bite bit bitten morder|blow blew blown soplar|break broke broken romper|bring brought brought traer|build built built construir|buy bought bought comprar|catch caught caught atrapar|choose chose chosen elegir|come came come venir|cost cost cost costar|cut cut cut cortar|do did done hacer|draw drew drawn dibujar|drink drank drunk beber|drive drove driven conducir|eat ate eaten comer|fall fell fallen caer|feel felt felt sentir|fight fought fought pelear|find found found encontrar|fly flew flown volar|forget forgot forgotten olvidar|forgive forgave forgiven perdonar|freeze froze frozen congelar|get got got conseguir|give gave given dar|go went gone ir|grow grew grown crecer|have had had tener|hear heard heard oír|hide hid hidden esconder|hit hit hit golpear|hold held held sostener|keep kept kept guardar|know knew known saber|lead led led dirigir|leave left left irse, dejar|lend lent lent prestar|let let let permitir|lose lost lost perder|make made made hacer|mean meant meant significar|meet met met conocer, quedar|pay paid paid pagar|put put put poner|read read read leer|ride rode ridden montar|ring rang rung sonar|rise rose risen subir|run ran run correr|say said said decir|see saw seen ver|sell sold sold vender|send sent sent enviar|shake shook shaken agitar|shine shone shone brillar|shoot shot shot disparar|show showed shown mostrar|shut shut shut cerrar|sing sang sung cantar|sit sat sat sentarse|sleep slept slept dormir|speak spoke spoken hablar|spend spent spent gastar|stand stood stood estar de pie|steal stole stolen robar|swim swam swum nadar|take took taken tomar|teach taught taught enseñar|tell told told contar|think thought thought pensar|throw threw thrown lanzar|understand understood understood entender|wake woke woken despertar|wear wore worn llevar puesto|win won won ganar|write wrote written escribir".split("|").map(l=>{const p=l.split(" ");return[p[0],p[1],p[2],p.slice(3).join(" ")]});
// Textos: líneas "A: ..." para diálogos. Preguntas: [pregunta, correcta, otras...]
const TEXTS = [
{id:"cafe",l:"A1",t:"En la cafetería",d:"Diálogo",x:["A: Good morning! What can I get you?","B: Hi. Can I have a white coffee and a sandwich, please?","A: Of course. Cheese or chicken?","B: Cheese, please. Is there any orange juice?","A: Yes, there is. Large or small?","B: Small, thanks. How much is that?","A: That's seven pounds fifty.","B: Can I pay by card?","A: Sure. Here you are. Have a nice day!"],q:[["What sandwich does she want?","Cheese","Chicken","Ham"],["What size is the juice?","Small","Large","Medium"],["How much does she pay?","£7.50","£7.15","£5.70"],["How does she pay?","By card","In cash","By phone"]]},
{id:"rutina",l:"A1",t:"Un día con Ruth",d:"Lectura",x:["Ruth is a nurse in a small hospital in Wales.","She gets up at half past five and has breakfast alone, because her family is still asleep.","She doesn't drive to work. She always goes by bike, even when it rains.","Her job starts at seven and finishes at three.","In the afternoon she picks up her two children from school, and they often go to the park.","Ruth never watches TV in the evening. She reads for an hour and goes to bed at ten.","She is tired every night, but she loves her job."],q:[["Why does Ruth have breakfast alone?","Her family is sleeping","She lives alone","Her family is at work"],["How does she go to work?","By bike","By car","By bus"],["What time does she finish work?","At three","At seven","At ten"],["What does she do in the evening?","She reads","She watches TV","She works"]]},
{id:"vuelo",l:"A2",t:"El vuelo equivocado",d:"Lectura",x:["Last summer, Daniel wanted to visit Sydney, in Australia.","He found a very cheap ticket online and bought it without reading the details.","At the airport everything was normal, but the second plane was strangely small.","He looked at the map on the screen and saw that they were flying over Canada.","His ticket wasn't to Sydney, Australia. It was to Sydney, a quiet town in Nova Scotia.","Daniel had only summer clothes, and it was eight degrees outside.","The people in the town were wonderful. A family lent him a coat and invited him to dinner.","He never saw a kangaroo, but he says it was the best holiday of his life."],q:[["Why did he buy the wrong ticket?","He didn't read the details","The website had an error","A friend bought it"],["When did he discover the mistake?","On the second plane","At the first airport","When he arrived"],["What was his problem when he arrived?","He had the wrong clothes","He had no money","He lost his bags"],["How does he feel about the trip now?","Happy","Angry","Embarrassed"]]},
{id:"medico",l:"A2",t:"En la consulta",d:"Diálogo",x:["A: Come in and sit down. What's the matter?","B: I've had a terrible headache since Monday, and I can't sleep.","A: Have you got a temperature?","B: I don't think so. But I've been very tired.","A: How many hours a day do you spend in front of a screen?","B: About eleven. I've just started a new job.","A: I see. You should take a short break every hour, and you must drink more water.","B: Do I have to take any medicine?","A: Not for now. Come back next week if you don't feel better."],q:[["How long has he had the headache?","Since Monday","For a month","Since yesterday"],["What has changed in his life?","He has a new job","He has moved house","He has a baby"],["What should he do every hour?","Take a break","Take a pill","Drink coffee"],["When should he come back?","If he isn't better","Tomorrow","He shouldn't come back"]]},
{id:"piso",l:"B1",t:"Compartir piso",d:"Diálogo",x:["A: Have you got a minute? There's something I'd like to talk about.","B: Sure, what's up?","A: It's about the kitchen. I've been doing the washing-up every day for two weeks.","B: Oh. I hadn't noticed. I've been working late, so I usually just eat something and go to bed.","A: I know you're busy, but if we don't share the work, I'll end up doing everything.","B: You're right, and I'm sorry. What if we made a rota?","A: That might work. I could cook, and you could clean up afterwards.","B: Deal. I used to hate cooking anyway. And I'll do the bathroom this weekend to make up for it.","A: Thanks. I was worried you'd be annoyed.","B: Not at all. You should have told me sooner!"],q:[["What is the problem?","One person does all the washing-up","The kitchen is too small","Someone eats her food"],["Why hadn't he noticed?","He has been working late","He doesn't care","He never eats at home"],["What do they agree?","One cooks and the other cleans","To hire a cleaner","To eat out"],["What does «make up for it» mean?","Compensate","Finish quickly","Forget it"]]},
{id:"faro",l:"B1",t:"La mujer del faro",d:"Lectura",x:["When Ingrid turned fifty, she gave up her job in a bank and moved to a lighthouse.","Her friends thought she had gone mad. The nearest shop was two hours away by boat.","At first, the silence frightened her. She used to leave the radio on all night, just to hear a voice.","After a few months, however, she got used to it, and then she began to enjoy it.","She learned to repair engines, grow vegetables and predict storms by watching the birds.","If the weather was bad, nobody could reach her for weeks.","She has been living there for twelve years now, and she has written three novels.","People often ask whether she feels lonely. She says she felt much lonelier in the bank, surrounded by people."],q:[["What did Ingrid do before?","She worked in a bank","She wrote novels","She repaired engines"],["Why did she leave the radio on?","The silence scared her","She loved music","To hear the weather"],["How long has she lived there?","Twelve years","Fifty years","A few months"],["What is the main idea of the ending?","You can feel lonely among people","Banks are bad places to work","She wants to go back"]]},
{id:"sueno",l:"B2",t:"La siesta del cerebro",d:"Lectura",x:["We tend to think of sleep as time lost, a pause between two productive days.","Yet researchers have shown that the sleeping brain is anything but idle.","During deep sleep it replays the day's experiences, strengthening some memories and discarding others.","This is why staying up all night before an exam is likely to do more harm than good.","Had you gone to bed, much of what you studied would have been consolidated for free.","Naps can help too, provided they are short. After about half an hour you risk waking up groggier than before.","None of this means that sleep is a magic solution. Despite sleeping well, nobody learns a language without practice.","But if you do your vocabulary in the evening and review it the next morning, you will be letting your brain do part of the work."],q:[["What does «anything but idle» mean here?","Very active","Completely inactive","Slightly tired"],["Why is studying all night a bad idea?","You lose the memory work of sleep","You miss the exam","You learn too much"],["What does the text say about naps?","Short ones are better","The longer, the better","They are useless"],["What does the writer recommend?","Study in the evening and review in the morning","Study only in the morning","Sleep instead of practising"]]},
{id:"entrevista",l:"B2",t:"Una entrevista de trabajo",d:"Diálogo",x:["A: So, what made you apply for this position?","B: Well, I've been following your company for years, and I was impressed by the way you handled last year's crisis.","A: That's kind of you. I see you left your previous job after only eight months.","B: Yes. In hindsight, I should have asked more questions at the interview. The role turned out to be very different from what I'd been told.","A: Fair enough. Can you tell me about a time you dealt with conflict?","B: Certainly. Two of my colleagues weren't speaking to each other, which was holding the whole team back. I sat down with each of them, and it turned out to be a misunderstanding.","A: And if you were offered the job, when could you start?","B: I'd have to give two weeks' notice, so by the end of the month at the latest.","A: Great. We'll be making a decision by Friday."],q:[["Why did she leave her last job so soon?","It wasn't what she had been told","She was fired","The salary was low"],["What was behind her colleagues' conflict?","A misunderstanding","Money","A promotion"],["When could she start?","By the end of the month","On Friday","In two months"],["What does «holding the team back» mean?","Slowing it down","Keeping it together","Leading it"]]},
{id:"ruido",l:"C1",t:"Elogio del aburrimiento",d:"Lectura",x:["Seldom do we allow ourselves to be bored. At the first hint of an empty minute, out comes the phone.","What we have gained in distraction, however, we may well have lost in imagination.","Boredom, unpleasant as it is, serves as a nudge: it signals that the mind has spare capacity and is casting about for something to do with it.","Deprived of ready-made entertainment, it starts to wander, and it is in that wandering that unexpected connections tend to be made.","It could be argued that this is mere nostalgia. Our grandparents, after all, would have given anything for a screen on a long train journey.","Nor is every idle moment fertile; more often than not, staring out of the window yields nothing but a view.","But were we to fill each and every gap, we would never find out.","Perhaps, then, the sensible course is not to renounce our devices but to leave the odd silence unfilled."],q:[["What is the writer's main point?","Some empty time is worth keeping","Phones should be given up","Boredom is always creative"],["What is the purpose of mentioning grandparents?","To present a counterargument","To prove the main point","To tell a personal story"],["What does «casting about for» mean?","Searching for","Throwing away","Complaining about"],["What does «the odd silence» mean?","An occasional silence","A strange silence","A long silence"]]},
{id:"radio",l:"C1",t:"Debate en la radio",d:"Diálogo",x:["A: So, should cities ban cars altogether? Let me start with you.","B: I'd stop short of an outright ban, but I do think we've been far too timid. What we need is a proper alternative, not another token cycle lane.","A: Surely that's easier said than done? People have jobs to get to.","B: Granted. But no sooner had other cities closed their centres to traffic than shops reported more customers, not fewer.","A: Some shops. Others went under.","B: To some extent that's true, and I wouldn't want to gloss over it. Had they been given support, though, many would still be open.","A: And who would foot the bill?","B: We're already footing it, in hospital beds and wasted hours. It's just that nobody sends us an invoice."],q:[["What is the guest's position?","Go further, without a total ban","Ban all cars now","Leave things as they are"],["What does she admit?","Some shops closed","Traffic got worse","Cycle lanes work"],["What does «foot the bill» mean?","Pay","Walk","Complain"],["What does the last remark suggest?","The current costs are hidden","Hospitals are too expensive","Invoices are late"]]}
];

// Historias con decisiones
const HIST = `@ A0 | gatezero | Puerta siete | Dos decisiones · Tres finales · Lectura
p Sam: Your ticket, please. = El billete, por favor.
? Entrega tu billete.
+ Here you are. = Aquí tienes. || Here you are se usa al entregar algo.
~ Ticket? = ¿Billete? || Here you are se usa al entregar algo.
- I'm seven. = Tengo siete años. || Here you are se usa al entregar algo.
p Sam: Gate seven, next to the café. = Puerta siete, junto a la cafetería.
? Confirma la puerta.
+ Gate seven, right? = La puerta siete, ¿verdad? || Seven es siete y eleven es once.
~ Seven? = ¿Siete? || Seven es siete y eleven es once.
- Gate eleven, right? = La puerta once, ¿verdad? || Seven es siete y eleven es once.
F+ You're on the plane! = ¡Estás en el avión!
F~ Sam shows you the gate. = Sam te indica la puerta.
F- You miss the flight. = Pierdes el vuelo.
@ A1 | keys27 | Las llaves del piso | Dos decisiones · Tres finales · Lectura
p Mia: The keys are on the table. = Las llaves están en la mesa.
? Confirma dónde están.
+ On the table, right? = En la mesa, ¿verdad? || On indica contacto con la superficie.
~ The keys? = ¿Las llaves? || On indica contacto con la superficie.
- Under the table? = ¿Debajo de la mesa? || On indica contacto con la superficie.
p Mia: Please leave one key for me. = Déjame una llave, por favor.
? Acepta y di dónde la dejas.
+ Sure, it's by the door. = Claro, está junto a la puerta. || By aquí significa junto a.
~ OK. = Vale. || By aquí significa junto a.
- I need both keys. = Necesito las dos llaves. || By aquí significa junto a.
F+ We both have keys now. = Ya tenemos llaves los dos.
F~ Mia gets a spare key. = Mia consigue una llave de repuesto.
F- Mia is locked out. = Mia se queda fuera sin poder entrar.
@ A2 | clue27 | El pasajero del andén | Dos decisiones · Tres finales · Lectura
p Jo: I saw a man in a red coat at half past six. = Vi a un hombre con abrigo rojo a las seis y media.
? Confirma la hora y el color.
+ A red coat at six thirty? = ¿Un abrigo rojo a las seis y media? || Half past six equivale a six thirty.
~ A man? = ¿Un hombre? || Half past six equivale a six thirty.
- A blue coat at seven? = ¿Un abrigo azul a las siete? || Half past six equivale a six thirty.
p Jo: He got off at York, not Leeds. = Se bajó en York, no en Leeds.
? Pide comprobar la cámara correcta.
+ Can we check the camera at York? = ¿Podemos mirar la cámara de York? || Get off significa bajarse de un transporte.
~ Is there a camera? = ¿Hay una cámara? || Get off significa bajarse de un transporte.
- Let's go to Leeds. = Vamos a Leeds. || Get off significa bajarse de un transporte.
F+ The camera shows his ticket number. = La cámara muestra el número de su billete.
F~ You have a witness but no picture. = Tienes un testigo pero ninguna imagen.
F- The trail goes cold. = Pierdes la pista.
@ B1 | bill27 | La factura duplicada | Dos decisiones · Tres finales · Lectura
p Alex: We paid invoice 42 twice. = Pagamos dos veces la factura 42.
? Pide justificantes de los dos pagos.
+ Could you send both payment receipts? = ¿Podrías enviar los dos justificantes de pago? || Both especifica que necesitas los dos.
~ Do you have any paperwork? = ¿Tienes algún documento? || Both especifica que necesitas los dos.
- Please pay it again. = Vuelve a pagarla, por favor. || Both especifica que necesitas los dos.
p Alex: We need the money back by Friday. = Necesitamos recuperar el dinero como muy tarde el viernes.
? Ofrece verificarlo sin prometer la devolución.
+ I'll check with our accounts team today. = Hoy lo consultaré con contabilidad. || Check with implica consultar a alguien.
~ I'll see. = Ya veré. || Check with implica consultar a alguien.
- I guarantee a refund today. = Garantizo la devolución hoy. || Check with implica consultar a alguien.
F+ Accounts confirms the refund. = Contabilidad confirma la devolución.
F~ The customer asks for an update. = El cliente pide novedades.
F- The customer files a complaint. = El cliente presenta una reclamación.
@ B2 | dock27 | El camión retenido | Dos decisiones · Tres finales · Lectura
p Kim: Unless we unload by noon, we'll incur a fee. = Si no descargamos antes de las doce, tendremos un recargo.
? Propón cambiar el turno con otro transportista.
+ Could we swap slots with another carrier? = ¿Podríamos intercambiar turnos con otro transportista? || Slot es una franja horaria asignada.
~ Can we do something? = ¿Podemos hacer algo? || Slot es una franja horaria asignada.
- Let's wait until two. = Esperemos hasta las dos. || Slot es una franja horaria asignada.
p Kim: The carrier will agree provided we cover the cost. = El transportista aceptará siempre que cubramos el coste.
? Pide un presupuesto antes de decidir.
+ Could you quote a figure before we commit? = ¿Podrías darnos una cifra antes de comprometernos? || Quote a figure significa dar una cifra.
~ Is it expensive? = ¿Es caro? || Quote a figure significa dar una cifra.
- We'll pay whatever it costs. = Pagaremos lo que cueste. || Quote a figure significa dar una cifra.
F+ You avoid the fee and stay within budget. = Evitas el recargo sin salirte del presupuesto.
F~ The goods arrive a day late. = La mercancía llega un día tarde.
F- The cost doubles. = El coste se duplica.
@ C1 | audit27 | El informe incompleto | Dos decisiones · Tres finales · Lectura
p Morgan: The discrepancy may stem from an unrecorded delivery. = El descuadre podría deberse a una entrega sin registrar.
? Reconoce la hipótesis sin darla por cierta.
+ That seems plausible, though we need corroborating evidence. = Parece plausible, aunque necesitamos pruebas que lo respalden. || May expresa posibilidad, no certeza.
~ Maybe. = Puede ser. || May expresa posibilidad, no certeza.
- That settles it beyond doubt. = Eso lo resuelve sin lugar a dudas. || May expresa posibilidad, no certeza.
p Morgan: The board wants a statement by close of business. = La dirección quiere un comunicado antes de que termine la jornada.
? Propón un informe provisional con salvedades.
+ Let's issue an interim report outlining the limitations. = Emitamos un informe provisional que detalle las limitaciones. || Interim indica que habrá una revisión posterior.
~ We could write something. = Podríamos escribir algo. || Interim indica que habrá una revisión posterior.
- Let's omit the uncertainty. = Omitamos la incertidumbre. || Interim indica que habrá una revisión posterior.
F+ The board approves a targeted review. = La dirección aprueba una revisión específica.
F~ The board requests clarification. = La dirección pide aclaraciones.
F- The report is withdrawn. = Se retira el informe.
@ A0 | hostal | Llegas al hostal | Tu primera noche en Inglaterra: saluda a Tom, que pone nota a todos sus huéspedes
p Tom: Hello! I'm Tom. = ¡Hola! Soy Tom.
? Saluda y di que eres Leo.
+ Hello! I'm Leo. = ¡Hola! Soy Leo. || *Hello* es «hola» y con *I'm* dices quién eres. || Tom: Hello, Leo! = ¡Hola, Leo!
~ Leo. = Leo. || Se entiende, pero queda muy seco. Mejor saluda y di *Hello! I'm Leo*. || Tom: Hello… Leo. = Hola… Leo.
- Goodbye! I'm Leo. = ¡Adiós! Soy Leo. || En España a veces saludamos con un «adiós», pero *Goodbye* es solo para irse. Al llegar se dice *Hello*. || Tom: Goodbye?! No, no! Hello! = ¿Adiós? ¡No, no! ¡Hola!
p Tom: Leo… seven. = Leo… la siete.
? Tom te da la habitación siete. Repite el número para confirmar.
+ Seven. Thank you. = Siete. Gracias. || *Seven* es «siete», y con *Thank you* das las gracias. || Tom: Yes! Seven. = ¡Sí! La siete.
~ Seven. = Siete. || El número está bien, pero falta dar las gracias: *Seven. Thank you*. || Tom: Yes… seven. = Sí… la siete.
- Six. Thank you. = Seis. Gracias. || *Six* es «seis». El siete es *seven*. || Tom: No, no! Seven! = ¡No, no! ¡La siete!
p Tom: One? Two? Three? = ¿Una? ¿Dos? ¿Tres?
? Te pregunta cuántas noches. Te quedas tres.
+ Three, please. = Tres, por favor. || *Three* es «tres» y *please* lo hace amable. || Tom: Three. Yes! = Tres. ¡Sí!
~ Three. = Tres. || Es correcto, pero sin *please* suena seco. Di *Three, please*. || Tom: Three… OK. = Tres… vale.
- Tree, please. = Un árbol, por favor. || *Tree* es «árbol». El tres es *three*, con *th*, sacando un poco la lengua. || Tom: No, no… Three! One, two, three. = No, no… ¡Tres! Uno, dos, tres.
p Tom: Two? Yes? = ¿Dos? ¿Sí?
? Tom te ofrece dos toallas, pero ya traes las tuyas. Dile que no.
+ No, thank you. = No, gracias. || *No, thank you* rechaza algo con educación. || Tom: OK! = ¡Vale!
~ No. = No. || Se entiende, pero suena cortante. Añade las gracias: *No, thank you*. || Tom: OK, OK… = Vale, vale…
- Thank you. = Gracias. || En inglés un *Thank you* solo suele sonar a «sí». Para rechazar di *No, thank you*. || Tom: Yes! One, two! = ¡Sí! ¡Una y dos!
p Tom: Goodbye, Leo! = ¡Adiós, Leo!
F+ Tom: Ten, Leo! Thank you! = ¡Un diez, Leo! ¡Gracias!
F~ Tom: Six, Leo. = Un seis, Leo.
F- Tom: One, Leo… one. = Un uno, Leo… un uno.

@ A1 | cafe | El desayuno de Maggie | Pides tu primer desayuno en una cafetería de Londres
n It's nine o'clock. You are very hungry. = Son las nueve. Tienes mucha hambre.
p Maggie: Morning, love! What would you like? = ¡Buenos días, cielo! ¿Qué te pongo?
? Quieres un café. Pídelo con educación.
+ Can I have a coffee, please? = ¿Me pones un café, por favor? || *Can I have… please?* es la forma normal y amable de pedir. || Maggie: Of course you can! = ¡Claro que sí!
~ Give me a coffee. = Dame un café. || Se entiende, pero suena a orden. Di *Can I have a coffee, please?* || Maggie: Ooh! Yes, sir! = ¡Uy! ¡A sus órdenes!
- I am a coffee. = Soy un café. || *I am* es «soy». Para pedir usa *Can I have*. || Maggie: Nice to meet you, Coffee! = ¡Encantada, Café!
p Maggie: Small or large? = ¿Pequeño o grande?
? Tienes sueño. Quieres el grande.
+ Large, please. = Grande, por favor. || *Large* es «grande» cuando hablamos de tamaños. || Maggie: A big one for a big day! = ¡Uno grande para un gran día!
~ The large. = El grande. || Se entiende, pero suena seco y raro. Di *Large, please*. || Maggie: The large it is… = Pues el grande…
- Long, please. = Largo, por favor. || *Long* es «largo» de longitud. El tamaño grande es *large*. || Maggie: Long? My cups aren't snakes! = ¿Largo? ¡Mis tazas no son serpientes!
p Maggie: Anything to eat? = ¿Algo de comer?
? Quieres unas tostadas.
+ Some toast, please. = Unas tostadas, por favor. || *Some toast* es la forma natural: *toast* no se cuenta de una en una. || Maggie: Good choice! = ¡Buena elección!
~ Two toasts, please. = Dos tostadas, por favor. || Se entiende, pero *toast* no tiene plural. Di *some toast* o *two slices of toast*. || Maggie: Two slices of toast. Right. = Dos rebanadas de pan tostado. Muy bien.
- A toasted, please. = Un tostado, por favor. || *Toasted* describe algo que está tostado, no es el nombre. Las tostadas son *toast*. || Maggie: A toasted what? My shoe? = ¿Un qué tostado? ¿Mi zapato?
p Maggie: We've got lots of jam. = Tenemos un montón de mermeladas.
? Quieres mermelada de fresa.
+ Strawberry jam, please. = Mermelada de fresa, por favor. || *Jam* es «mermelada», y la fruta va delante: *strawberry jam*. || Maggie: Lovely! = ¡Estupendo!
~ Jam of strawberry, please. = Mermelada de fresa, por favor. || Se entiende, pero el orden es al revés que en español: *strawberry jam*. || Maggie: Strawberry jam. Got it! = Mermelada de fresa. ¡Entendido!
- Strawberry ham, please. = Jamón de fresa, por favor. || *Ham* es «jamón». La mermelada es *jam*, con un sonido parecido a «ch». || Maggie: Pink ham? We don't sell that! = ¿Jamón rosa? ¡De eso no vendemos!
n You finish your breakfast. = Terminas el desayuno.
p Maggie: Was everything OK? = ¿Todo bien?
? Estaba todo muy rico. Díselo.
+ Yes, it was delicious, thank you. = Sí, estaba riquísimo, gracias. || *It was* es «estaba», porque el desayuno ya ha terminado. || Maggie: Aw, you're sweet! = ¡Ay, qué encanto!
~ Yes, is delicious. = Sí, «está» delicioso. || Falta *it* y ya has terminado: di *Yes, it was delicious*. || Maggie: It was! You've eaten it all! = ¡Estaba! ¡Te lo has comido todo!
- Yes, I was delicious. = Sí, yo estaba riquísimo. || *I* es «yo». Para hablar de la comida usa *it*: *it was delicious*. || Maggie: Were you? I don't eat customers! = ¿Ah, sí? ¡Yo no me como a los clientes!
p Maggie: That's six pounds, please. = Son seis libras, por favor.
? Quieres pagar con tarjeta.
+ Can I pay by card? = ¿Puedo pagar con tarjeta? || *Pay by card* es «pagar con tarjeta». || Maggie: Of course, here you are. = Claro, aquí tienes.
~ Can I pay in card? = ¿Puedo pagar en tarjeta? || Se dice *in cash* para el efectivo, pero con tarjeta es *by card*. || Maggie: By card? Yes, here. = ¿Con tarjeta? Sí, aquí.
- Can I pay with a cart? = ¿Puedo pagar con un carro? || *Cart* es un carro. La tarjeta es *card*, con *d*. || Maggie: A cart? Where's your horse? = ¿Un carro? ¿Y el caballo?
p Maggie: Bye! See you tomorrow! = ¡Adiós! ¡Hasta mañana!
F+ Maggie gives you a free biscuit. You have a new favourite café. = Maggie te regala una galleta. Ya tienes cafetería favorita.
F~ Maggie smiles, but there is no biscuit today. = Maggie sonríe, pero hoy no hay galleta.
F- Maggie tells everybody about you. The whole café is laughing. = Maggie se lo cuenta a todos. La cafetería entera se ríe.

@ A1 | tienda | Unos vaqueros nuevos | Se te ha roto el pantalón y compras otro con la ayuda de Raj
n Your trousers have a big hole. You go into a shop. = Tu pantalón tiene un agujero enorme. Entras en una tienda.
p Raj: Hi there! Can I help you? = ¡Hola! ¿Te puedo ayudar?
? Buscas unos vaqueros.
+ Yes, please. I'm looking for some jeans. = Sí, por favor. Busco unos vaqueros. || *I'm looking for* es «estoy buscando». || Raj: Jeans! My favourite thing! = ¡Vaqueros! ¡Lo que más me gusta!
~ Yes. I look for jeans. = Sí. «Busco» vaqueros. || Lo que haces ahora mismo se dice *I'm looking for*. || Raj: You're looking for jeans? This way! = ¿Buscas vaqueros? ¡Por aquí!
- Yes, I'm looking some jeans. = Sí, estoy mirando unos vaqueros. || Sin *for*, *looking* no significa «buscando». Di *looking for*. || Raj: Looking? OK, look. They're very nice! = ¿Mirando? Vale, mira. ¡Son muy bonitos!
p Raj: What size are you? = ¿Qué talla usas?
? Usas la talla cuarenta.
+ I'm a size forty. = Uso la cuarenta. || Para la talla se usa *I'm a size* y el número. || Raj: Forty. Got it! = Cuarenta. ¡Entendido!
~ My size is the forty. = Mi talla es la cuarenta. || Se entiende, pero sobra *the*. Lo natural es *I'm a size forty*. || Raj: Forty, OK. = Cuarenta, vale.
- I have forty. = Tengo cuarenta. || *I have forty* es «tengo cuarenta cosas». Para la talla di *I'm a size forty*. || Raj: Forty what? Forty trousers? = ¿Cuarenta qué? ¿Cuarenta pantalones?
p Raj: Here you are. Blue ones. = Aquí tienes. Azules.
? Quieres probártelos.
+ Can I try them on? = ¿Puedo probármelos? || *Try on* es «probarse ropa», y *them* se refiere a los vaqueros. || Raj: Sure! The fitting room is there. = ¡Claro! El probador está ahí.
~ Can I try it on? = ¿Puedo probármelo? || En inglés *jeans* es plural: se dice *try them on*. || Raj: Try them on? Sure, over there. = ¿Probártelos? Claro, por allí.
- Can I prove them? = ¿Puedo demostrarlos? || *Prove* es «demostrar». Probarse ropa es *try on*. || Raj: Prove them? They're real jeans, I promise! = ¿Demostrarlos? ¡Son vaqueros de verdad, lo juro!
n You come out of the fitting room. = Sales del probador.
p Raj: How are they? = ¿Qué tal te quedan?
? Te quedan demasiado grandes.
+ They're too big. = Me quedan demasiado grandes. || *Too big* es «demasiado grande», o sea, un problema. || Raj: Yes, there's room for two people! = ¡Sí, ahí caben dos personas!
~ They're very big. = Son muy grandes. || *Very* es «muy», pero no dice que sea un problema. Di *too big*. || Raj: Very big… and is that bad? = Muy grandes… ¿y eso es malo?
- They're two big. = Son dos grandes. || *Two* es «dos». «Demasiado» se escribe *too*. || Raj: Two? No, it's only one pair! = ¿Dos? ¡No, es solo un pantalón!
p Raj: Let me help. = Déjame ayudarte.
? Pide una talla más pequeña.
+ Have you got a smaller size? = ¿Tenéis una talla más pequeña? || *Smaller* es «más pequeña» y *Have you got…?* es como se pregunta en una tienda. || Raj: One moment… here you are! = Un momento… ¡aquí tienes!
~ Have you got a more small size? = ¿Tenéis una talla «más pequeña»? || Con palabras cortas no se usa *more*. Di *smaller*. || Raj: A smaller one? Here! = ¿Una más pequeña? ¡Toma!
- Have you got a minor size? = ¿Tenéis una talla de poca importancia? || *Minor* es «de poca importancia». «Más pequeña» es *smaller*. || Raj: All my sizes are important! = ¡Todas mis tallas son importantes!
p Raj: These are perfect! = ¡Estos te quedan perfectos!
? Te encantan. Di que te los llevas.
+ Great, I'll take them. = Genial, me los llevo. || *I'll take them* es «me los llevo». || Raj: Fantastic! = ¡Fantástico!
~ Great, I buy them. = Genial, los compro. || Se entiende, pero al decidirlo en el momento se dice *I'll take them*. || Raj: You'll take them? Great! = ¿Te los llevas? ¡Genial!
- Great, I'll carry them. = Genial, yo los cargo. || *Carry* es llevar algo en las manos. Para comprar di *I'll take them*. || Raj: Carry them where? Pay first! = ¿Cargarlos adónde? ¡Primero se paga!
F+ Raj gives you a discount. You look great and you pay less. = Raj te hace descuento. Vas genial y pagas menos.
F~ You leave with your new jeans. Raj waves goodbye. = Sales con tus vaqueros nuevos. Raj te dice adiós con la mano.
F- You have new jeans, and Raj has a new story for his friends. = Tienes vaqueros nuevos, y Raj una anécdota nueva para sus amigos.

@ A1 | piso | Primer día en el piso | Conoces a Chloe, tu compañera de piso, que ama el orden y a su gato
n You arrive at your new flat with two bags. = Llegas a tu piso nuevo con dos bolsas.
p Chloe: Hi! I'm Chloe. How are you? = ¡Hola! Soy Chloe. ¿Qué tal estás?
? Estás bien. Contesta y pregunta por ella.
+ I'm fine, thanks. And you? = Bien, gracias. ¿Y tú? || *I'm fine* dice cómo estás y *And you?* devuelve la pregunta. || Chloe: Very well, thanks! = ¡Muy bien, gracias!
~ Fine. = Bien. || Se entiende, pero suena a pocas ganas de hablar. Di *I'm fine, thanks. And you?* || Chloe: Oh… good. = Ah… bien.
- I have fine, thanks. = Tengo bien, gracias. || *Have* es «tener». Para decir cómo estás se usa *I'm*. || Chloe: You have what? Is it in your bag? = ¿Que tienes qué? ¿Está en tu bolsa?
p Chloe: This is Biscuit, my cat. Do you like cats? = Este es Biscuit, mi gato. ¿Te gustan los gatos?
? Te gustan mucho los gatos.
+ Yes, I love cats! = ¡Sí, me encantan los gatos! || Para hablar de los gatos en general se usa *cats*, en plural y sin nada delante. || Chloe: Great! He likes you. = ¡Genial! Le gustas.
~ Yes, I like the cats. = Sí, me gustan los gatos esos. || Con *the* hablas de unos gatos concretos. En general es *I like cats*. || Chloe: There's only one cat here! = ¡Aquí solo hay un gato!
- Yes, I like cat. = Sí, me gusta comer gato. || *Cat* en singular y sin *a* suena a comida. Di *I like cats*. || Chloe: Biscuit, run! = ¡Biscuit, corre!
p Chloe: Come and see your room. = Ven a ver tu habitación.
? La habitación es muy bonita. Díselo.
+ It's a lovely room! = ¡Es una habitación preciosa! || En inglés la descripción va delante: *lovely room*. || Chloe: I painted it last week. = La pinté la semana pasada.
~ Is a lovely room. = «Es» una habitación preciosa. || En inglés no puede faltar el *it*: *It's a lovely room*. || Chloe: It is, isn't it? = Sí que lo es, ¿verdad?
- It's a lovely habitation! = ¡Es un hábitat precioso! || *Habitation* no es «habitación», y suena casi a madriguera. Di *room*. || Chloe: Habitation? Do you think I'm a rabbit? = ¿Un hábitat? ¿Te crees que soy un conejo?
p Chloe: Rule number one: a clean kitchen. = Norma número uno: la cocina, limpia.
? Pregunta dónde está la cocina.
+ Where's the kitchen? = ¿Dónde está la cocina? || *Where's* es «dónde está», y *kitchen* es «cocina». || Chloe: Here. And it's very clean! = Aquí. ¡Y está muy limpia!
~ Where the kitchen is? = ¿Dónde la cocina está? || En las preguntas, *is* va antes: *Where is the kitchen?* || Chloe: Where is it? Here! = ¿Que dónde está? ¡Aquí!
- Where's the chicken? = ¿Dónde está el pollo? || *Chicken* es «pollo». La cocina es *kitchen*. || Chloe: There's no chicken, and Biscuit is sad. = No hay pollo, y Biscuit está triste.
p Chloe: Can you clean on Fridays? = ¿Puedes limpiar los viernes?
? Aceptas. Di que no hay problema.
+ Sure, no problem. = Claro, sin problema. || *Sure, no problem* suena natural y con buena disposición. || Chloe: You're the best! = ¡Eres lo más!
~ Yes, I can to clean. = Sí, puedo «a» limpiar. || Después de *can* no va *to*. Di *Yes, I can*. || Chloe: You can? Good. = ¿Puedes? Bien.
- Of course not. = Claro que no. || *Of course not* suena a que te niegas. Para aceptar di *Sure, no problem*. || Chloe: Not? But Biscuit has so much hair! = ¿Que no? ¡Pero si Biscuit suelta muchísimo pelo!
p Chloe: Would you like a cup of tea? = ¿Quieres una taza de té?
? Tienes frío y te apetece mucho.
+ Yes, please. I'm a bit cold. = Sí, por favor. Tengo un poco de frío. || *I'm cold* es «tengo frío»: en inglés se usa *I'm*, no *I have*. || Chloe: I'll make it now! = ¡Ahora mismo lo preparo!
~ Yes, I want. I'm cold. = Sí, quiero. Tengo frío. || *Yes, I want* suena cortado. Se contesta *Yes, please*. || Chloe: Yes, please, you mean! = ¡Querrás decir «sí, por favor»!
- Yes, please. I have a cold. = Sí, por favor. Tengo un resfriado. || *A cold* es «un resfriado». Tener frío es *I'm cold*. || Chloe: A cold? Don't kiss my cat! = ¿Un resfriado? ¡No le des besos a mi gato!
F+ Chloe gives you the best cup in the house. Biscuit sleeps on your bed. = Chloe te da la mejor taza de la casa. Biscuit duerme en tu cama.
F~ Chloe is nice to you. Biscuit is still thinking about it. = Chloe es amable contigo. Biscuit todavía se lo está pensando.
F- Chloe writes a new list of rules. Rule one is English lessons. = Chloe escribe una nueva lista de normas. La primera es dar clases de inglés.

@ A2 | maleta | La maleta perdida | Aterrizas en Mánchester, pero tu maleta ha preferido irse a otro sitio
n Everyone has their bags. You don't. = Todo el mundo tiene su maleta. Tú no.
p Gary: Lost luggage desk. What's happened? = Mostrador de equipaje perdido. ¿Qué ha pasado?
? Tu maleta no ha llegado.
+ My suitcase hasn't arrived. = Mi maleta no ha llegado. || *Hasn't arrived* cuenta algo que aún sigue pasando: la estás esperando. || Gary: Oh dear. Let's find it. = Vaya. Vamos a buscarla.
~ My suitcase doesn't arrive. = Mi maleta no llega nunca. || Así parece que no llega nunca, por costumbre. Di *My suitcase hasn't arrived*. || Gary: It hasn't arrived? Let's see. = ¿No ha llegado? A ver.
- I haven't arrived with my suitcase. = Yo no he llegado con mi maleta. || Así dices que quien no ha llegado eres tú. Empieza por *My suitcase*. || Gary: You're here. I can see you! = Usted sí ha llegado. ¡Le estoy viendo!
p Gary: Where did you fly from? = ¿Desde dónde ha volado?
? Vienes de Sevilla.
+ I flew from Seville. = He volado desde Sevilla. || *Flew* es el pasado de *fly*, y *from* indica de dónde vienes. || Gary: Seville! Lovely and sunny. = ¡Sevilla! Qué solecito.
~ I flied from Seville. = He «volado» desde Sevilla. || *Fly* es irregular: su pasado es *flew*. || Gary: You flew from Seville. Right. = Voló desde Sevilla. Muy bien.
- I flew since Seville. = He volado desde los tiempos de Sevilla. || *Since* es «desde» para el tiempo. Para un lugar se usa *from*. || Gary: Since Seville? You must be very tired! = ¿Desde los tiempos de Sevilla? ¡Estará agotado!
p Gary: What does your suitcase look like? = ¿Cómo es su maleta?
? Es grande y roja.
+ It's a big red suitcase. = Es una maleta grande y roja. || Las descripciones van delante, primero el tamaño y luego el color: *big red suitcase*. || Gary: Big and red. Easy! = Grande y roja. ¡Fácil!
~ It's a red big suitcase. = Es una maleta roja grande. || En inglés el tamaño va antes del color: *big red*. || Gary: A big red one. OK. = Una grande y roja. Vale.
- It's a great red suitcase. = Es una maleta roja estupenda. || *Great* es «estupendo», no «grande». Para el tamaño di *big*. || Gary: Great? I'm sure you love it. = ¿Estupenda? Seguro que le tiene mucho cariño.
p Gary: Is there anything important inside? = ¿Hay algo importante dentro?
? Dentro está tu ropa. Toda.
+ All my clothes are inside. = Toda mi ropa está dentro. || *Clothes* es «ropa» y siempre va en plural: *clothes are*. || Gary: All of them? Poor you! = ¿Toda? ¡Pobre!
~ All my clothes is inside. = Toda mi ropa están dentro. || *Clothes* es plural, así que lleva *are*. || Gary: All your clothes are there? Oh no. = ¿Está ahí toda su ropa? Oh, no.
- All my cloths are inside. = Todos mis trapos están dentro. || *Cloths* son trapos. La ropa es *clothes*. || Gary: You travel with cleaning cloths? = ¿Viaja con trapos de limpiar?
p Gary: Where are you staying? = ¿Dónde se aloja?
? Estás en casa de una amiga.
+ I'm staying at a friend's house. = Estoy en casa de una amiga. || *Staying at* es «quedarse» en un sitio unos días. || Gary: Good. Write the address here. = Bien. Apunte aquí la dirección.
~ I'm staying in the house of a friend. = Me quedo en la casa de una amiga. || Se entiende, pero suena traducido. Lo natural es *at a friend's house*. || Gary: A friend's house. Write it here. = En casa de una amiga. Apúntelo aquí.
- I'm staying in a friend. = Me estoy quedando dentro de una amiga. || Falta la casa: di *at a friend's house*. || Gary: That sounds very uncomfortable for her! = ¡Eso suena muy incómodo para ella!
p Gary: We'll call you tomorrow. = Le llamaremos mañana.
? Pregunta si te la pueden llevar a casa.
+ Could you send it to the house? = ¿Podrían enviarla a la casa? || *Could you…?* pide un favor con mucha educación. || Gary: Of course. It's free. = Claro. Es gratis.
~ You send it to the house? = ¿La envían a la casa? || Para preguntar así falta empezar por *Could you* o *Do you*. || Gary: Can we send it? Yes, we can. = ¿Que si la enviamos? Sí.
- Could you send me to the house? = ¿Podrían enviarme a mí a la casa? || *Me* eres tú. La maleta es *it*. || Gary: You? In a van? No, sorry! = ¿A usted? ¿En furgoneta? ¡No, lo siento!
p Gary: Don't worry. We always find them. Almost always. = No se preocupe. Siempre las encontramos. Casi siempre.
F+ Your suitcase arrives the next morning, with a voucher from Gary. = Tu maleta llega a la mañana siguiente, con un vale de parte de Gary.
F~ Your suitcase arrives two days later. You're wearing your friend's jumper. = Tu maleta llega dos días después. Llevas puesto un jersey de tu amiga.
F- Gary's notes are very strange. Your suitcase visits three countries first. = Las notas de Gary son rarísimas. Tu maleta visita antes tres países.

@ A2 | medico | En la consulta | Te encuentras fatal y la doctora Patel quiere saber exactamente qué te pasa
n You feel terrible. You're at the doctor's. = Te encuentras fatal. Estás en el médico.
p Dr Patel: Come in. What's the matter? = Pase. ¿Qué le ocurre?
? Te duele la cabeza.
+ I've got a headache. = Me duele la cabeza. || *I've got a headache* es la forma normal de decir que te duele la cabeza. || Dr Patel: I see. Sit down, please. = Entiendo. Siéntese, por favor.
~ The head hurts me. = La cabeza me duele. || Se entiende, pero suena traducido. Di *My head hurts* o *I've got a headache*. || Dr Patel: A headache. Sit down, please. = Dolor de cabeza. Siéntese, por favor.
- I've got a headline. = Tengo un titular de periódico. || *Headline* es el titular de una noticia. El dolor de cabeza es *headache*. || Dr Patel: A headline? Are you a journalist? = ¿Un titular? ¿Es usted periodista?
p Dr Patel: How long have you felt like this? = ¿Desde cuándo se encuentra así?
? Llevas así tres días.
+ For three days. = Desde hace tres días. || *For* se usa para decir cuánto tiempo dura algo. || Dr Patel: Three days. OK. = Tres días. De acuerdo.
~ Since three days. = Desde tres días. || Para decir cuánto tiempo dura algo se usa *for*: *For three days*. || Dr Patel: So, for three days. = O sea, desde hace tres días.
- I have three days. = Me quedan tres días. || Así suena a que solo te quedan tres días. Para decir cuánto llevas así, di *For three days*. || Dr Patel: No, no! You're not dying! = ¡No, hombre, no! ¡Que no se va a morir!
p Dr Patel: Have you got any other problems? = ¿Tiene alguna otra molestia?
? Estás resfriado, con la nariz tapada.
+ I've got a blocked nose. = Tengo la nariz tapada. || *A blocked nose* es «la nariz tapada». || Dr Patel: Yes, I can hear it. = Sí, se le nota en la voz.
~ My nose is closed. = Mi nariz está cerrada. || Se entiende, pero una nariz tapada está *blocked*, no *closed*. || Dr Patel: A blocked nose. I see. = Nariz tapada. Ya veo.
- I'm very constipated. = Estoy muy estreñido. || *Constipated* es «estreñido», no «constipado». Di *I've got a cold* o *a blocked nose*. || Dr Patel: Oh! That's a different medicine. = ¡Ah! Para eso la medicina es otra.
p Dr Patel: Are you taking any medicine? = ¿Está tomando alguna medicina?
? No estás tomando nada.
+ No, I'm not taking anything. = No, no estoy tomando nada. || Con *not* se usa *anything*, y *I'm not taking* habla de ahora. || Dr Patel: Good. = Bien.
~ No, I'm not taking nothing. = No, no estoy tomando nada. || En inglés no se juntan dos negaciones. Di *not… anything*. || Dr Patel: Nothing. Good. = Nada. Bien.
- No, I don't drink medicine. = No, no bebo medicinas. || Las medicinas se toman con *take*, no con *drink*. Así parece que no las bebes nunca. || Dr Patel: Never? Well, today you will. = ¿Nunca? Pues hoy sí.
p Dr Patel: Are you allergic to anything? = ¿Tiene alguna alergia?
? Eres alérgico a los frutos secos.
+ Yes, I'm allergic to nuts. = Sí, soy alérgico a los frutos secos. || Se dice *allergic to*, y *nuts* son los frutos secos. || Dr Patel: Thank you. That's important. = Gracias. Eso es importante.
~ Yes, I'm allergic at nuts. = Sí, soy alérgico en los frutos secos. || Después de *allergic* va *to*. || Dr Patel: Allergic to nuts. Noted. = Alergia a los frutos secos. Anotado.
- Yes, I have allergy to dry fruits. = Sí, tengo alergia a la fruta desecada. || *Dried fruit* son pasas y similares. Los frutos secos son *nuts*. || Dr Patel: So no raisins? How sad. = ¿Entonces nada de pasas? Qué pena.
p Dr Patel: It's just a bad cold. Stay at home and rest. = Es solo un resfriado fuerte. Quédese en casa y descanse.
? Pregunta si necesitas receta.
+ Do I need a prescription? = ¿Necesito una receta? || *Prescription* es la receta del médico. || Dr Patel: No, you don't. = No, no hace falta.
~ I need a prescription? = ¿Necesito una receta? || Las preguntas empiezan con *Do I*: *Do I need…?* || Dr Patel: Do you need one? No. = ¿Que si la necesita? No.
- Do I need a recipe? = ¿Necesito una receta de cocina? || *Recipe* es la de cocinar. La del médico es *prescription*. || Dr Patel: Only if you're making soup! = ¡Solo si va a hacer sopa!
p Dr Patel: Drink lots of water. Feel better soon! = Beba mucha agua. ¡Que se mejore!
F+ You get the right advice. On Monday you feel great. = Recibes el consejo adecuado. El lunes estás como nuevo.
F~ You feel better on Monday, after a very long visit. = El lunes estás mejor, después de una visita larguísima.
F- Dr Patel writes three pages of notes. None of them are about your cold. = La doctora Patel escribe tres hojas de notas. Ninguna habla de tu resfriado.

@ A2 | tren | El tren equivocado | Vas a York, pero algo te dice que este tren no va allí
n You're on a train. The next station isn't yours. = Vas en un tren. La siguiente estación no es la tuya.
p Mr Higgins: Tickets, please! = ¡Billetes, por favor!
? Entrégale tu billete.
+ Here you are. = Aquí tiene. || *Here you are* es lo que se dice al entregar algo. || Mr Higgins: Thank you kindly. = Muy amable.
~ Take. = Toma. || Se entiende, pero suena brusco. Al entregar algo di *Here you are*. || Mr Higgins: I'll take it, then. = Pues lo cojo.
- Here I am. = Aquí estoy. || *Here I am* anuncia que has llegado tú. Para entregar algo es *Here you are*. || Mr Higgins: Yes, there you are. And your ticket? = Sí, ahí está usted. ¿Y el billete?
p Mr Higgins: This ticket is for York. This train goes to Hull. = Este billete es para York. Este tren va a Hull.
? Explica que te has equivocado de tren.
+ I've got on the wrong train. = Me he subido al tren equivocado. || *Get on* es «subirse» y *wrong* es «equivocado». || Mr Higgins: You certainly have! = ¡Desde luego que sí!
~ I've got in the bad train. = Me he metido en el tren malo. || *Bad* es «malo». El equivocado es *wrong*, y a un tren se sube con *get on*. || Mr Higgins: The wrong train, you mean. = El tren equivocado, querrá decir.
- I'm wrong train. = Soy un tren equivocado. || Así el tren eres tú. Di *I've got on the wrong train*. || Mr Higgins: You don't look like a train! = ¡Pues no tiene pinta de tren!
p Mr Higgins: Don't panic. It happens every day. = Que no cunda el pánico. Pasa todos los días.
? Pregúntale qué debes hacer.
+ What should I do? = ¿Qué debería hacer? || *Should* sirve para pedir consejo. || Mr Higgins: Listen carefully. = Escuche con atención.
~ What I have to do? = ¿Qué yo tengo que hacer? || En la pregunta falta *do*: *What do I have to do?* || Mr Higgins: What do you do? Listen. = ¿Que qué hace? Escuche.
- What must I make? = ¿Qué tengo que fabricar? || *Make* es crear o fabricar algo. Para acciones se usa *do*. || Mr Higgins: A cake would be nice. But listen. = Un bizcocho estaría bien. Pero escuche.
p Mr Higgins: Get off at the next station and change there. = Bájese en la próxima estación y haga transbordo.
? Pregunta a qué hora sale el tren a York.
+ What time does the train to York leave? = ¿A qué hora sale el tren a York? || En la pregunta va *does* y después *leave*, que es «salir» un tren. || Mr Higgins: At quarter past five. = A las cinco y cuarto.
~ What time leaves the train to York? = ¿A qué hora sale el tren a York? || Falta *does*: *What time does the train leave?* || Mr Higgins: When does it leave? At quarter past five. = ¿Que cuándo sale? A las cinco y cuarto.
- What time does the train to York quit? = ¿A qué hora dimite el tren a York? || *Quit* es dejar un trabajo. Un tren «sale» con *leave*. || Mr Higgins: Never! It loves its job. = ¡Jamás! Le encanta su trabajo.
p Mr Higgins: You've got ten minutes there. = Allí tendrá diez minutos.
? Pregunta si tienes que pagar otra vez.
+ Do I have to pay again? = ¿Tengo que pagar otra vez? || *Do I have to…?* pregunta si es obligatorio, y *again* es «otra vez». || Mr Higgins: Not this time. = Esta vez no.
~ Must I to pay again? = ¿Debo a pagar otra vez? || Después de *must* no va *to*. Lo normal es *Do I have to pay again?* || Mr Higgins: Pay again? No. = ¿Pagar otra vez? No.
- Do I have to pay another time? = ¿Tengo que pagar en otro momento? || *Another time* es «en otra ocasión». «Otra vez» es *again*. || Mr Higgins: Later? No, not later and not now! = ¿Luego? ¡No, ni luego ni ahora!
p Mr Higgins: This is your stop. = Esta es su parada.
? Dale las gracias por ayudarte.
+ Thanks for your help. = Gracias por su ayuda. || Después de *thanks* va *for* para decir por qué. || Mr Higgins: My pleasure! = ¡Un placer!
~ Thanks for help me. = Gracias por ayudarme. || Después de *for* el verbo acaba en *-ing*: *for helping me*. || Mr Higgins: Happy to help! = ¡Encantado de ayudar!
- Thanks for your attendance. = Gracias por haber venido. || *Attendance* es asistir a un sitio, no ayudar. Di *Thanks for your help*. || Mr Higgins: I had to come. I work here! = Tenía que venir. ¡Trabajo aquí!
p Mr Higgins: Off you go. Quickly! = Venga, baje. ¡Rápido!
F+ You catch the train to York and you even get a window seat. = Coges el tren a York y hasta te toca ventanilla.
F~ You catch the train, but you have to run. = Coges el tren, pero te toca correr.
F- You get to York at midnight, with a very good story. = Llegas a York a medianoche, con una anécdota buenísima.

@ B1 | queja | La sopa fría | Cena especial en un restaurante donde Vincent, el camarero, cree que todo es perfecto
n You've been waiting for your soup for forty minutes. When it arrives, it's cold. = Llevas cuarenta minutos esperando la sopa. Cuando llega, está fría.
p Vincent: Your soup. A masterpiece, as always. = Su sopa. Una obra maestra, como siempre.
? Avísale de que hay un problema, con educación.
+ Excuse me, I'm afraid this soup is cold. = Perdone, me temo que esta sopa está fría. || *I'm afraid* suaviza una mala noticia sin dejar de decirla claramente. || Vincent: Cold? Impossible… oh. It is. = ¿Fría? Imposible… ah. Pues sí.
~ Hey, this soup is cold. = Oiga, esta sopa está fría. || *Hey* suena a bronca. Empieza por *Excuse me* y suaviza con *I'm afraid*. || Vincent: Hey to you too. Let me see. = Oiga usted también. A ver.
- Excuse me, this soup is fresh. = Perdone, esta sopa está recién hecha. || *Fresh* es «recién hecho», no «fresquito». Si no está caliente, di *cold*. || Vincent: Of course it's fresh! = ¡Claro que está recién hecha!
p Vincent: Perhaps it's meant to be cold? = ¿Y si es una sopa que se toma fría?
? No te convence. Dile que pediste la sopa caliente del día.
+ Actually, I ordered the hot soup of the day. = En realidad, pedí la sopa caliente del día. || *Actually* corrige con suavidad y *ordered* es «pedí». || Vincent: Ah. So you did. = Ah. Pues es verdad.
~ No. I ordered the hot soup. = No. Yo pedí la sopa caliente. || Un *No* a secas suena a discusión. Queda mejor empezar con *Actually*. || Vincent: All right, all right. The hot one. = Vale, vale. La caliente.
- Actually, I asked the hot soup. = En realidad, le hice una pregunta a la sopa caliente. || *Ask* sin *for* es preguntar. Pedir comida es *order* o *ask for*. || Vincent: And what did the soup say? = ¿Y qué le contestó la sopa?
p Vincent: I could put it in the microwave. = Puedo meterla en el microondas.
? Prefieres una nueva. Pídela con educación.
+ Would you mind bringing me a fresh one? = ¿Le importaría traerme una recién hecha? || *Would you mind* y un verbo en *-ing* es una forma muy educada de pedir. || Vincent: For you, of course. = Para usted, por supuesto.
~ I want you to bring a new one. = Quiero que traiga una nueva. || Es correcto, pero suena a jefe enfadado. Prueba *Would you mind bringing…?* || Vincent: Yes, your majesty. = Sí, majestad.
- Would you mind to bring me another? = ¿Le importaría a traerme otra? || Después de *mind* no va *to*, va el verbo en *-ing*: *bringing*. || Vincent: To bring, to eat, to sleep… I'm confused. = Traer, comer, dormir… me he perdido.
n Ten minutes later, a hot soup arrives. Then the bill. = Diez minutos después llega una sopa caliente. Luego, la cuenta.
p Vincent: Here's your bill. = Aquí tiene su cuenta.
? Te han cobrado dos sopas. Díselo.
+ I think there's a mistake. We only had one soup. = Creo que hay un error. Solo hemos tomado una sopa. || *I think there's a mistake* señala el fallo sin acusar a nadie. || Vincent: Let me check that. = Déjeme comprobarlo.
~ You are wrong. It was only one soup. = Se equivoca usted. Era solo una sopa. || *You are wrong* acusa directamente. Es mejor *I think there's a mistake*. || Vincent: Am I? Let me check. = ¿Yo? Déjeme ver.
- I think there's a fault. We only took one soup. = Creo que hay una avería. Solo nos hemos llevado una sopa. || *Fault* suena a defecto o culpa, y *take* es llevarse. Di *mistake* y *had*. || Vincent: You took a soup? With the bowl? = ¿Se han llevado una sopa? ¿Con el plato?
p Vincent: You're right. My apologies. = Tiene razón. Le pido disculpas.
p Vincent: And how was the hot soup? = ¿Y qué tal la sopa caliente?
? Estaba buena, aunque un poco salada. Dilo con tacto.
+ It was nice, but a bit salty. = Estaba buena, pero un poco salada. || *A bit* suaviza la crítica y *salty* es «salado». || Vincent: I'll tell the chef. = Se lo diré al cocinero.
~ It was good, but too much salty. = Estaba buena, pero demasiado salada. || *Too much* no va delante de un adjetivo, y suena duro. Di *a bit salty*. || Vincent: Too salty? I'll tell the chef. = ¿Demasiado salada? Se lo diré al cocinero.
- It was nice, but a bit salad. = Estaba buena, pero un poco ensalada. || *Salad* es «ensalada». «Salado» es *salty*. || Vincent: A salad soup? The chef will be surprised. = ¿Una sopa ensalada? El cocinero va a alucinar.
p Vincent: Would you like to speak to the manager? = ¿Quiere hablar con el encargado?
? No hace falta. Ya está todo arreglado.
+ No, it's fine. Thanks for sorting it out. = No, está bien. Gracias por solucionarlo. || *Sort out* es «solucionar», y así cierras el tema de buen humor. || Vincent: You're very kind. = Es usted muy amable.
~ No. It's not necessary. = No. No es necesario. || Se entiende, pero suena frío, como si siguieras enfadado. Añade *it's fine, thanks*. || Vincent: Very well. = Muy bien.
- No, thanks for arranging it. = No, gracias por organizarlo. || *Arrange* es organizar algo de antemano. Arreglar un problema es *sort out*. || Vincent: Organising it? I didn't plan your cold soup! = ¿Organizarlo? ¡Yo no planeé su sopa fría!
p Vincent: I hope we'll see you again. = Espero que volvamos a verle.
F+ Vincent brings you a free dessert. Even the chef says sorry. = Vincent te trae un postre gratis. Hasta el cocinero pide perdón.
F~ Vincent fixes everything, but there's no free dessert. = Vincent lo arregla todo, pero no hay postre gratis.
F- Vincent tells the chef everything. They're still laughing. = Vincent se lo cuenta todo al cocinero. Aún se están riendo.

@ B1 | amigo | Un amigo nuevo | En un grupo de senderismo conoces a Sam, que habla mucho y pregunta más
n You've joined a walking group. A man with a huge hat walks next to you. = Te has apuntado a un grupo de senderismo. Un hombre con un sombrero enorme camina a tu lado.
p Sam: I'm Sam. How long have you been living here? = Soy Sam. ¿Cuánto tiempo llevas viviendo aquí?
? Llevas seis meses viviendo allí.
+ I've been living here for six months. = Llevo seis meses viviendo aquí. || *I've been living* y *for* cuentan algo que empezó antes y sigue ahora. || Sam: Six months! You're almost local. = ¡Seis meses! Ya casi eres de aquí.
~ I live here for six months. = Vivo aquí durante seis meses. || Para «llevo viviendo» no vale el presente simple. Di *I've been living here for…*. || Sam: So you've been here six months. = O sea, que llevas aquí seis meses.
- I lived here for six months. = Viví aquí seis meses. || *I lived* dice que aquello ya se acabó. Si sigues allí, di *I've been living*. || Sam: Lived? So are you a ghost now? = ¿Viviste? ¿Y ahora eres un fantasma?
p Sam: And what do you do for fun? = ¿Y qué haces para divertirte?
? Te gusta mucho cocinar.
+ I really enjoy cooking. = Me gusta mucho cocinar. || Después de *enjoy* el verbo va en *-ing*. || Sam: A cook! I enjoy eating. We're a team. = ¡Un cocinitas! A mí me gusta comer. Hacemos equipo.
~ I enjoy to cook. = Disfruto a cocinar. || Con *enjoy* no se usa *to*. Di *I enjoy cooking*. || Sam: Cooking? Great! = ¿Cocinar? ¡Genial!
- I really enjoy the kitchen. = Me lo paso genial con el mueble de la cocina. || *Kitchen* es el lugar. La actividad es *cooking*. || Sam: The kitchen? Do you talk to the fridge? = ¿La cocina? ¿Hablas con la nevera?
p Sam: I once cooked a fish. My neighbours still remember it. = Una vez cociné un pescado. Mis vecinos todavía se acuerdan.
p Sam: Have you ever been to Scotland? = ¿Has estado alguna vez en Escocia?
? Nunca has ido, pero te encantaría.
+ No, I've never been, but I'd love to. = No, nunca he estado, pero me encantaría. || *I've never been* habla de toda tu vida, y *I'd love to* muestra ganas. || Sam: You must go! = ¡Tienes que ir!
~ No, I never went, but I would like. = No, nunca fui, pero me gustaría. || Mejor *I've never been*, y al final falta *to*: *I'd like to*. || Sam: Never been? You must go! = ¿Nunca has estado? ¡Tienes que ir!
- No, I've never been, but I'd love. = No, nunca he estado, pero yo amaría. || Sin *to*, *I'd love* se queda a medias, como si fueras a declarar tu amor. Di *I'd love to*. || Sam: Love who? Tell me everything! = ¿Amar a quién? ¡Cuéntamelo todo!
p Sam: My sister lives in Edinburgh. She's very funny. = Mi hermana vive en Edimburgo. Es muy graciosa.
? Pregunta cómo es su hermana de carácter.
+ What's she like? = ¿Cómo es ella? || *What's she like?* pregunta por la forma de ser de alguien. || Sam: Loud. Very loud. = Ruidosa. Muy ruidosa.
~ How is her character? = ¿Qué tal su carácter? || Suena traducido. Lo natural es *What's she like?* || Sam: Her character? Loud! = ¿Su carácter? ¡Ruidosa!
- How is she? = ¿Qué tal está? || *How is she?* pregunta si está bien. Para su forma de ser es *What's she like?* || Sam: She's fine. She had a bit of a cold. = Está bien. Ha estado un poco resfriada.
p Sam: Do you live near the station? = ¿Vives cerca de la estación?
? Vives cerca: a diez minutos andando.
+ Yes, it's a ten-minute walk. = Sí, está a diez minutos andando. || *A ten-minute walk* es la forma natural, con *minute* en singular. || Sam: Oh, that's handy! = ¡Anda, qué bien te viene!
~ Yes, at ten minutes walking. = Sí, en diez minutos caminando. || Se entiende, pero suena traducido. Di *it's a ten-minute walk*. || Sam: Ten minutes on foot? Handy! = ¿Diez minutos a pie? ¡Qué bien!
- Yes, I live to ten minutes of foot. = Sí, vivo para diez minutos de pie. || «A pie» es *on foot*, y la distancia se dice *ten minutes away*. || Sam: Only ten minutes a day on your feet? Lucky you! = ¿Solo estás de pie diez minutos al día? ¡Qué suerte!
p Sam: We're having a quiz night on Thursday. Fancy coming? = El jueves tenemos noche de preguntas. ¿Te apuntas?
? Te apetece, pero tienes que mirar tu agenda.
+ Sounds great! Let me check and I'll let you know. = ¡Suena genial! Lo miro y te digo. || *I'll let you know* es «ya te aviso», y suena a que te interesa. || Sam: Brilliant. Here's my number. = Estupendo. Toma mi número.
~ Maybe. I will see. = Puede. Ya veré. || Suena a que no te apetece nada. Di *Sounds great! I'll let you know*. || Sam: OK… here's my number, just in case. = Vale… toma mi número, por si acaso.
- Sounds great! I'll advise you. = ¡Suena genial! Te aconsejaré. || *Advise* es «aconsejar». Para «avisar» di *let you know*. || Sam: Advise me? About my hat? = ¿Aconsejarme? ¿Sobre mi sombrero?
p Sam: Look, we're at the top! Smile! = ¡Mira, hemos llegado arriba! ¡Sonríe!
F+ Sam adds you to the group chat. You've made your first real friend here. = Sam te mete en el grupo de mensajes. Ya tienes tu primer amigo de verdad aquí.
F~ Sam says goodbye kindly. Maybe you'll see him next week. = Sam se despide con cariño. Puede que le veas la semana que viene.
F- Sam tells everyone about your funny answers. You're famous now. = Sam les cuenta a todos tus respuestas. Ya eres famoso.

@ B1 | entrevista | La entrevista | Quieres trabajar en un hotel y la señora Whitmore no pierde un detalle
n You have an interview at a hotel. Ms Whitmore has a very sharp pencil. = Tienes una entrevista en un hotel. La señora Whitmore lleva un lápiz muy afilado.
p Ms Whitmore: Tell me about your experience. = Hábleme de su experiencia.
? Has trabajado tres años en recepción y ya no estás allí.
+ I worked as a receptionist for three years. = Trabajé tres años como recepcionista. || *Worked* indica que esa etapa terminó, y *as* dice de qué trabajabas. || Ms Whitmore: Three years. Good. = Tres años. Bien.
~ I worked like a receptionist for three years. = Trabajé como si fuera recepcionista tres años. || *Like* es «igual que». Para tu puesto se usa *as*. || Ms Whitmore: As a receptionist. I see. = De recepcionista. Ya veo.
- I have worked in a reception since three years. = He trabajado en un convite desde hace tres años. || *A reception* es una fiesta, y *since* no vale para una duración. Di *as a receptionist for three years*. || Ms Whitmore: At a wedding? For so long? = ¿En una boda? ¿Tanto tiempo?
p Ms Whitmore: Why do you want this job? = ¿Por qué quiere este puesto?
? Te interesa mucho trabajar con gente de otros países.
+ I'm really keen to work with people from other countries. = Tengo muchas ganas de trabajar con gente de otros países. || *Keen to* expresa interés de verdad y suena muy natural. || Ms Whitmore: We have plenty of those. = De esos tenemos muchos.
~ I'm very interesting in working with foreigners. = Soy muy interesante trabajando con extranjeros. || Tú estás *interested*. *Interesting* es algo que despierta interés. || Ms Whitmore: Interested. Yes, I hope so. = Interesado. Sí, eso espero.
- I pretend to work with people from other countries. = Finjo que trabajo con gente de otros países. || *Pretend* es «fingir». «Pretender» es *hope to* o *want to*. || Ms Whitmore: You pretend? At least you're honest. = ¿Finge? Al menos es sincero.
p Ms Whitmore: What's your biggest strength? = ¿Cuál es su punto fuerte?
? Eres una persona sensata y tranquila.
+ I'm sensible and I stay calm. = Soy sensato y mantengo la calma. || *Sensible* es «sensato», y *stay calm* es no perder los nervios. || Ms Whitmore: We need that on Mondays. = Eso nos hace falta los lunes.
~ I'm a person sensible and tranquil. = Soy una persona sensata y apacible. || El adjetivo va delante, y para personas se dice *calm*: *a sensible, calm person*. || Ms Whitmore: Sensible and calm. Noted. = Sensato y tranquilo. Anotado.
- I'm very sensitive and I stay quiet. = Soy muy sensible y me quedo callado. || *Sensitive* es «sensible» y *quiet* es «callado». Di *sensible* y *calm*. || Ms Whitmore: A silent receptionist. How unusual. = Un recepcionista mudo. Qué original.
p Ms Whitmore: A guest is shouting at you. What do you do? = Un huésped le está gritando. ¿Qué hace?
? Primero escuchas y luego intentas solucionarlo.
+ I'd listen carefully and then try to help. = Escucharía con atención y luego intentaría ayudar. || *I'd* es «yo haría», perfecto para una situación imaginada. || Ms Whitmore: A good answer. = Buena respuesta.
~ I will listen him and then help. = Le escucharé y luego ayudaré. || *Listen* necesita *to*, y para un caso imaginado es mejor *I'd*. || Ms Whitmore: You'd listen to him. Good. = Le escucharía. Bien.
- I'd listen carefully and then contest him. = Escucharía con atención y luego le llevaría la contraria. || *Contest* es discutir o impugnar. «Contestar» es *answer* o *reply*. || Ms Whitmore: Contest him? That would be a long night. = ¿Llevarle la contraria? Menuda noche nos esperaría.
p Ms Whitmore: When could you start? = ¿Cuándo podría empezar?
? Puedes empezar dentro de dos semanas.
+ I could start in two weeks. = Podría empezar dentro de dos semanas. || *In two weeks* es «dentro de dos semanas». || Ms Whitmore: That suits us. = Nos viene bien.
~ I can start after two weeks. = Puedo empezar después de dos semanas. || *After* es «después de», y suena impreciso. «Dentro de dos semanas» es *in two weeks*. || Ms Whitmore: In two weeks. Fine. = En dos semanas. De acuerdo.
- I could start for two weeks. = Podría empezar durante dos semanas. || *For* indica duración, y parece que solo quieres trabajar quince días. Di *in two weeks*. || Ms Whitmore: Only for two weeks? How short! = ¿Solo dos semanas? ¡Qué poco!
p Ms Whitmore: Any questions for me? = ¿Alguna pregunta?
? Quieres saber cómo es el horario.
+ Could you tell me what the working hours are? = ¿Podría decirme cuál es el horario? || Después de *Could you tell me* el verbo va al final: *what the hours are*. || Ms Whitmore: Early. Very early. = Temprano. Muy temprano.
~ Could you tell me what are the working hours? = ¿Podría decirme cuáles son las horas de trabajo? || Dentro de otra frase el orden cambia: *what the working hours are*. || Ms Whitmore: The hours? Early. = ¿El horario? Temprano.
- Could you tell me what the schedule is of the hours of work to do? = ¿Podría decirme el calendario de las horas de trabajo por hacer? || Es un lío traducido palabra por palabra. Di *what the working hours are*. || Ms Whitmore: I got lost halfway. Ah, the hours! Early. = Me he perdido a la mitad. ¡Ah, el horario! Temprano.
p Ms Whitmore: Thank you. We'll be in touch. = Gracias. Estaremos en contacto.
F+ Ms Whitmore smiles. You get the job the same afternoon. = La señora Whitmore sonríe. Esa misma tarde te dan el puesto.
F~ You get a second interview. Ms Whitmore will bring two pencils. = Pasas a una segunda entrevista. La señora Whitmore traerá dos lápices.
F- Ms Whitmore breaks her pencil. They offer you a month of English classes first. = A la señora Whitmore se le rompe el lápiz. Antes te ofrecen un mes de clases de inglés.

@ B2 | reunion | La reunión de los lunes | Tu jefe, Martin, tiene una idea brillante y muy poco realista
n Monday morning. Martin has brought doughnuts, which is a bad sign. = Lunes por la mañana. Martin ha traído rosquillas, mala señal.
p Martin: I want the new website ready by Friday. Thoughts? = Quiero la nueva web lista para el viernes. ¿Opiniones?
? No da tiempo. Dilo sin sonar negativo.
+ I see why, but I'm not sure that's realistic. = Entiendo el motivo, pero no sé si eso es realista. || Reconoces su motivo y expresas la duda con *I'm not sure*, sin dar un portazo. || Martin: Not realistic? Go on. = ¿Que no es realista? Sigue.
~ That's impossible. = Eso es imposible. || Se entiende, pero cierra la conversación. Di *I'm not sure that's realistic*. || Martin: Impossible is a big word. Explain. = Imposible es una palabra muy gorda. Explícate.
- I'm not sure that's realist. = No sé si eso es un pintor realista. || *Realist* es una persona o un artista. El adjetivo es *realistic*. || Martin: A realist? It's a website, not a painting! = ¿Un realista? ¡Es una web, no un cuadro!
p Martin: We've had two months already. = Ya hemos tenido dos meses.
? Explica que aún estáis esperando las fotos del cliente.
+ We're still waiting for the client to send the photos. = Aún estamos esperando a que el cliente mande las fotos. || *Waiting for someone to do something* explica a quién esperas y para qué. || Martin: Still? Right. = ¿Todavía? Ya veo.
~ We're still waiting that the client sends the photos. = Aún estamos esperando que el cliente manda las fotos. || Después de *wait* no va *that*. Di *waiting for the client to send*. || Martin: Waiting for the photos? Right. = ¿Esperando las fotos? Ya.
- We're still expecting the client to send us a photo of himself. = Aún confiamos en que el cliente nos mande una foto suya. || Pides las fotos del proyecto, no un retrato. Di *waiting for the client to send the photos*. || Martin: His photo? Are we in love with him? = ¿Su foto? ¿Estamos enamorados de él?
p Priya: To be honest, I haven't had time to test anything either. = La verdad, yo tampoco he tenido tiempo de probar nada.
p Martin: So what do you suggest? = Entonces, ¿qué propones?
? Propón publicar primero una versión sencilla.
+ I suggest launching a simple version first. = Propongo lanzar primero una versión sencilla. || Después de *suggest* puedes usar el verbo en *-ing*. || Martin: A simple version. Hmm. = Una versión sencilla. Mmm.
~ I suggest to launch a simple version first. = Propongo a lanzar primero una versión sencilla. || *Suggest* no admite *to*. Di *I suggest launching*. || Martin: Launching a simple one? Hmm. = ¿Lanzar una sencilla? Mmm.
- I propose launching a simple version at first. = Propongo que al principio lancemos una versión sencilla, y luego ya veremos. || *At first* es «al principio, aunque luego cambie». Para el orden de los pasos es *first*. || Martin: At first? And what happens later? Chaos? = ¿Al principio? ¿Y luego qué? ¿El caos?
p Martin: Could we at least have the shop working? = ¿Podríamos tener al menos la tienda funcionando?
? Solo se podrá si alguien os ayuda.
+ Only if we get some extra help. = Solo si conseguimos algo de ayuda extra. || Después de *if* va el presente, aunque hables del futuro. || Martin: I can lend you Tom from sales. = Os puedo prestar a Tom, de ventas.
~ Only if we will get some extra help. = Solo si conseguiremos ayuda extra. || Después de *if* no va *will*. Di *if we get*. || Martin: If you get help? Tom from sales, then. = ¿Si os ayudan? Pues Tom, de ventas.
- Only if we win some extra help. = Solo si ganamos ayuda extra en un sorteo. || *Win* es ganar un premio o un partido. Conseguir ayuda es *get*. || Martin: This isn't a raffle! But you can have Tom. = ¡Esto no es una rifa! Pero os dejo a Tom.
p Priya: Tom is great. He's only broken the printer twice. = Tom es genial. Solo ha roto la impresora dos veces.
p Martin: Fine. Can you send me a plan? = Vale. ¿Me mandas un plan?
? Te comprometes a enviarlo antes de que acabe el día.
+ You'll have it by the end of the day. = Lo tendrás antes de que acabe el día. || *By* marca el límite: como muy tarde en ese momento. || Martin: Perfect. = Perfecto.
~ You'll have it before the day finishes. = Lo tendrás antes de que el día termine. || Se entiende, pero suena traducido. La expresión es *by the end of the day*. || Martin: By tonight, then. Good. = O sea, para esta noche. Bien.
- You'll have it until the end of the day. = Podrás quedártelo hasta que acabe el día. || *Until* dice hasta cuándo dura algo. El plazo se marca con *by*. || Martin: And then what, do you take it back? = ¿Y luego qué? ¿Me lo quitas?
p Martin: Any other business? = ¿Algún otro asunto?
? Quieres recordar algo que se acordó la semana pasada: probarlo todo antes de publicar.
+ Just a reminder that we agreed to test everything first. = Solo recordar que acordamos probarlo todo primero. || *A reminder* es un recordatorio, y *agree to do* es quedar en hacer algo. || Martin: So we did. Priya, that's yours. = Cierto. Priya, eso es tuyo.
~ Just to remember that we agreed to test everything first. = Solo para acordarme de que quedamos en probarlo todo. || *Remember* es acordarse uno mismo. Para recordárselo a otros es *remind*. || Martin: Good reminder. Priya, that's yours. = Buen recordatorio. Priya, eso es tuyo.
- Just to remind that we were agree to test everything. = Solo para recordar que éramos un «de acuerdo» para probarlo todo. || *Agree* es un verbo, no lleva *be*. Di *we agreed*. || Martin: We were what? Well, Priya, you test it. = ¿Que éramos qué? Bueno, Priya, pruébalo tú.
p Martin: Meeting over. Take a doughnut. = Se acabó la reunión. Coged una rosquilla.
F+ Martin moves the date and calls it his own idea. You don't mind. = Martin cambia la fecha y dice que fue idea suya. No te importa.
F~ Martin moves the date, but he keeps looking at you strangely. = Martin cambia la fecha, pero no deja de mirarte raro.
F- Martin books another meeting to understand this one. = Martin convoca otra reunión para entender esta.

@ B2 | calefaccion | Sin calefacción | Es enero, la caldera ha muerto y Denise, de la agencia, tiene mucha calma
n It's January. Your flat is as cold as a fridge. You ring the letting agency. = Es enero. Tu piso está como una nevera. Llamas a la agencia de alquiler.
p Denise: Hillview Lettings, Denise speaking. = Agencia Hillview, le atiende Denise.
? Explica por qué llamas: la calefacción lleva sin funcionar desde el sábado.
+ I'm calling because the heating hasn't been working since Saturday. = Llamo porque la calefacción no funciona desde el sábado. || *Hasn't been working since* une el momento en que empezó con ahora. || Denise: Since Saturday? I see. = ¿Desde el sábado? Ya.
~ I'm calling because the heating doesn't work since Saturday. = Llamo porque la calefacción no funciona desde el sábado. || Con *since* no vale el presente simple. Di *hasn't been working*. || Denise: It's not been working since Saturday? I see. = ¿Que no funciona desde el sábado? Ya.
- I'm calling because the heating hasn't been working during Saturday. = Llamo porque la calefacción no funcionó a ratos el sábado. || *During Saturday* habla solo de ese día. Para «desde» es *since*. || Denise: Only Saturday? Then what's the problem? = ¿Solo el sábado? ¿Y cuál es el problema?
p Denise: Have you tried turning it off and on again? = ¿Ha probado a apagarla y encenderla?
? Ya lo has intentado varias veces, sin éxito.
+ I've tried that several times, but it made no difference. = Lo he intentado varias veces, pero no ha servido de nada. || *It made no difference* es la forma natural de decir que no sirvió. || Denise: Right. I'll make a note. = De acuerdo. Lo apunto.
~ I've tried that several times, but it didn't make any change. = Lo he intentado varias veces, pero no ha hecho ningún cambio. || Se entiende, pero la expresión es *it made no difference*. || Denise: No difference at all. Noted. = Nada de nada. Apuntado.
- I've proved that several times, but nothing. = He demostrado eso varias veces, pero nada. || *Prove* es «demostrar». Intentar o probar algo es *try*. || Denise: Proved it? Are you a scientist? = ¿Lo ha demostrado? ¿Es usted científico?
p Denise: I could send someone in two or three weeks. = Podría mandar a alguien en dos o tres semanas.
? Eso es demasiado. Exígelo con firmeza y educación.
+ I'm afraid that's not acceptable. We need someone this week. = Me temo que eso no es aceptable. Necesitamos a alguien esta semana. || *I'm afraid* mantiene la educación y *not acceptable* deja claro el límite. || Denise: I understand. Let me look. = Lo entiendo. Déjeme mirar.
~ Are you joking? Send someone now! = ¿Está de broma? ¡Mande a alguien ya! || La queja se entiende, pero así te ganas un enemigo. Mejor *I'm afraid that's not acceptable*. || Denise: There's no need to shout. Let me look. = No hace falta gritar. Déjeme mirar.
- I'm afraid that's not acceptable. We need a technical this week. = Me temo que no es aceptable. Necesitamos un «técnico de» algo esta semana. || *Technical* describe cosas, no es una persona. Di *an engineer* o *a technician*. || Denise: A technical what? Problem? You've got one! = ¿Un técnico qué? ¿Problema? ¡Ese ya lo tiene!
p Denise: The landlord has to approve it first. = Antes tiene que aprobarlo el propietario.
? Recuérdale que, según el contrato, arreglarlo le toca al propietario.
+ According to the contract, he's responsible for repairs. = Según el contrato, las reparaciones son responsabilidad suya. || *Responsible for* es «encargado de», y citar el contrato da fuerza. || Denise: Yes… that is true. = Sí… eso es cierto.
~ According to the contract, he's the responsible of the repairs. = Según el contrato, él es el responsable de las reparaciones. || Se dice *responsible for*, sin *the* delante. || Denise: He's responsible for them, yes. = Las reparaciones le tocan, sí.
- According to the contract, he's responsible for reparations. = Según el contrato, le tocan las compensaciones históricas. || *Reparations* son indemnizaciones enormes, como entre países. Los arreglos son *repairs*. || Denise: Reparations? It's a boiler, not a country! = ¿Compensaciones? ¡Es una caldera, no un país!
p Denise: I can get an engineer there on Thursday. = Puedo mandarle un técnico el jueves.
? El jueves trabajas. Pregunta si puede ser después de las seis.
+ Is there any chance he could come after six? = ¿Habría alguna posibilidad de que viniera después de las seis? || *Is there any chance…?* pide un favor con mucho tacto. || Denise: I'll ask him. = Se lo preguntaré.
~ Can he to come after six? = ¿Puede él a venir después de las seis? || Después de *can* no va *to*, y queda más suave *Is there any chance…?* || Denise: Can he come after six? I'll ask. = ¿Que si puede después de las seis? Preguntaré.
- Is there any chance he could assist after six? = ¿Habría posibilidad de que asistiera como público después de las seis? || *Assist* es ayudar, y no sirve para decir «acudir». Di *come*. || Denise: Assist whom? He's the only engineer! = ¿Ayudar a quién? ¡Si es el único técnico!
p Denise: In the meantime, do you have a heater? = Mientras tanto, ¿tiene una estufa?
? No tienes. Pide que te paguen una.
+ No. If I bought one, would you pay me back? = No. Si comprara una, ¿me devolverían el dinero? || *If I bought, would you* plantea una posibilidad, y *pay back* es devolver dinero. || Denise: Keep the receipt and we will. = Guarde el tique y se lo devolvemos.
~ No. If I would buy one, would you pay me back? = No. Si compraría una, ¿me la pagarían? || Después de *if* no va *would*. Di *If I bought one*. || Denise: If you buy one, keep the receipt. = Si la compra, guarde el tique.
- No. If I bought one, would you return me the money? = No. Si comprara una, ¿me devolverían el dinero? || Se entiende a duras penas: *return* es volver o devolver un objeto. Di *pay me back* o *refund me*. || Denise: Return you where? Just keep the receipt. = ¿Devolverle adónde? Usted guarde el tique.
p Denise: Anything else I can do for you? = ¿Puedo ayudarle en algo más?
p Denise: Stay warm! = ¡Abríguese!
F+ The engineer comes on Thursday evening, and the agency pays for your heater. = El técnico llega el jueves por la tarde y la agencia te paga la estufa.
F~ The engineer comes, but Denise takes her time to pay for the heater. = El técnico viene, pero Denise se toma con calma pagarte la estufa.
F- The engineer comes three weeks later. You now own five jumpers. = El técnico aparece tres semanas después. Ya tienes cinco jerséis.

@ C1 | sueldo | Pedir un aumento | Llevas un año bordándolo y toca convencer a Fiona, que adora los números
n Fiona's office. There's a calculator on the desk, facing you. = El despacho de Fiona. Sobre la mesa hay una calculadora mirándote.
p Fiona: You wanted a word? = ¿Querías comentarme algo?
? Plantea el tema de tu sueldo con seguridad, pero sin exigir.
+ Yes, I was hoping we could revisit my salary. = Sí, me gustaría que pudiéramos revisar mi sueldo. || *I was hoping we could* abre la puerta con firmeza y deja sitio para hablar. || Fiona: I had a feeling you might. = Me lo imaginaba.
~ Yes, I want that you raise my salary. = Sí, quiero que me suba el sueldo. || Después de *want* va la persona y *to*, y aun así suena a exigencia. Prueba *I was hoping we could…* || Fiona: Straight to the point, I see. = Directo al grano, ya veo.
- Yes, I'd like to discuss my nomination. = Sí, quiero hablar de mi candidatura a un premio. || *Nomination* no es «nómina», es una candidatura. Di *salary* o *pay*. || Fiona: A nomination? For what prize? = ¿Una candidatura? ¿A qué premio?
p Fiona: And why should we? = ¿Y por qué deberíamos?
? Explica que desde hace meses asumes tareas que no te correspondían.
+ I've taken on a lot more responsibility over the past year. = He asumido muchas más responsabilidades durante el último año. || *Take on* es asumir, y *over the past year* lo conecta con el presente. || Fiona: That's true, you have. = Es verdad.
~ I'm doing many more things since one year. = Estoy haciendo muchas más cosas desde un año. || Para una duración no vale *since*, y *things* queda pobre. Di *I've taken on more responsibility over the past year*. || Fiona: More things? Yes, you are. = ¿Más cosas? Sí, es verdad.
- Actually, I've been charged with many more things all year. = En realidad, me han acusado de muchas más cosas todo el año. || *Charged with* suele sonar a acusación, y *actually* no es «actualmente». Di *I've taken on more responsibility*. || Fiona: Charged? Should I call a lawyer? = ¿Acusado? ¿Llamo a un abogado?
p Fiona: Budgets are very tight this year. = Los presupuestos están muy ajustados este año.
? No te rindas: reconoce la situación y da un dato a tu favor.
+ I appreciate that. Still, my work has saved us a fair amount. = Lo entiendo. Aun así, mi trabajo nos ha ahorrado bastante. || *I appreciate that* reconoce su argumento y *still* vuelve al tuyo sin chocar. || Fiona: Has it? Show me. = ¿Ah, sí? A ver.
~ Yes, but my work has saved us a lot of money. = Sí, pero mi trabajo nos ha ahorrado mucho dinero. || Un *Yes, but* suena a discusión. Queda más elegante *I appreciate that. Still…* || Fiona: But has it? Show me. = ¿Pero es así? A ver.
- I comprehend. However, my work has spared us quite some money. = Comprendo. Sin embargo, mi trabajo nos ha perdonado bastante dinero. || *Spare* es librar a alguien de algo. Ahorrar dinero es *save*. || Fiona: Spared us? How merciful of you. = ¿Nos ha perdonado? Qué misericordioso.
p Fiona: I could offer you three per cent. = Podría ofrecerte un tres por ciento.
? Es poco. Recházalo dejando la negociación abierta.
+ I was hoping for something closer to eight. Is there any flexibility? = Esperaba algo más cercano a ocho. ¿Hay algún margen? || Das una cifra con suavidad y preguntas por el margen, así la conversación sigue. || Fiona: Eight is ambitious. = Ocho es ambicioso.
~ No, that's too little. I need eight. = No, es demasiado poco. Necesito un ocho. || Claro, pero tan seco que invita a otro «no». Mejor *I was hoping for something closer to eight*. || Fiona: You need eight? That's ambitious. = ¿Necesitas un ocho? Es ambicioso.
- I was waiting for eight. Is there any elasticity? = Estaba esperando a las ocho. ¿Tiene usted elasticidad? || *Waiting for* es esperar a que llegue algo. Lo que deseas es *hoping for*, y el margen es *flexibility*. || Fiona: It's only half past two. And I'm not a rubber band. = Son solo las dos y media. Y no soy una goma elástica.
p Fiona: I can't go that high today. = Hoy no puedo llegar tan arriba.
? Propón un trato: menos ahora y revisarlo en seis meses.
+ Would you be open to five now, with a review in six months? = ¿Estaría abierta a un cinco ahora, con una revisión en seis meses? || *Would you be open to…?* propone un trato sin imponerlo. || Fiona: That's something I can work with. = Con eso puedo trabajar.
~ What about five now and we review it after six months? = ¿Qué tal cinco ahora y lo revisamos tras seis meses? || Vale entre amigos, pero aquí suena informal. Prueba *Would you be open to…?* || Fiona: Five and a review. Possibly. = Cinco y revisión. Puede ser.
- Would you be open for five now, with a revision inside six months? = ¿Abriría a las cinco, con una corrección dentro de los seis meses? || *Open for* es abrir un negocio, y *revision* es repasar o corregir. Di *open to* y *review*. || Fiona: We open at nine, but I get your drift. = Abrimos a las nueve, pero te pillo la idea.
p Fiona: And what would the review depend on? = ¿Y de qué dependería esa revisión?
? Propón fijar objetivos claros entre los dos.
+ We could agree on some clear targets together. = Podríamos acordar juntos unos objetivos claros. || *Agree on* es ponerse de acuerdo sobre algo, y *targets* son metas medibles. || Fiona: I like that. = Eso me gusta.
~ We could put some clear objectives between the two. = Podríamos poner unos objetivos claros entre los dos. || Suena traducido palabra por palabra. Lo natural es *agree on… together*. || Fiona: Clear targets. I like that. = Objetivos claros. Me gusta.
- We could agree on some clear objects together. = Podríamos acordar juntos unos trastos transparentes. || *Objects* son cosas. Las metas son *objectives* o *targets*. || Fiona: Objects? You want a new desk? = ¿Objetos? ¿Quieres una mesa nueva?
p Fiona: Put it in writing and I'll take it upstairs. = Ponlo por escrito y lo llevo arriba.
F+ Fiona gets you five per cent and a review date. She even puts the calculator away. = Fiona te consigue un cinco por ciento y fecha de revisión. Hasta guarda la calculadora.
F~ Fiona gets you four per cent. «We'll see about the rest,» she says. = Fiona te consigue un cuatro por ciento. «Lo demás ya se verá», dice.
F- Fiona gets you three per cent and a voucher for a language course. = Fiona te consigue un tres por ciento y un vale para un curso de idiomas.

@ C1 | tacto | El informe de Oliver | Tu compañero está orgullosísimo de su informe. Tiene ochenta páginas y un problema
n Oliver puts a very thick report on your desk. He has drawn a star on it. = Oliver deja un informe gordísimo en tu mesa. Le ha dibujado una estrella.
p Oliver: Three weeks of my life. What do you think? = Tres semanas de mi vida. ¿Qué te parece?
? Empieza por algo positivo y sincero.
+ You've clearly put a lot of work into this. = Se nota que le has dedicado mucho trabajo. || *Put work into* es dedicarle esfuerzo, y *clearly* lo hace sentir reconocido. || Oliver: You have no idea. = No te haces una idea.
~ It's very long. = Es muy largo. || Es verdad, pero como primera reacción suena a queja. Empieza por *You've clearly put a lot of work into this*. || Oliver: It is, isn't it? = A que sí.
- You've clearly hardly worked on this. = Está claro que apenas te lo has trabajado. || *Hardly* significa «apenas», no «mucho». Di *You've put a lot of work into this*. || Oliver: Hardly? I slept next to it! = ¿Apenas? ¡Si he dormido a su lado!
p Oliver: So, is it ready for the client? = Entonces, ¿está listo para el cliente?
? Todavía no. Dilo con mucha suavidad.
+ It's nearly there, though I think it could be tighter. = Le falta poco, aunque creo que se podría condensar. || *Nearly there* anima, y *could be tighter* pide recortar sin decir que está mal. || Oliver: Tighter? Go on. = ¿Condensar? Sigue.
~ No, it isn't ready. You must change it. = No, no está listo. Tienes que cambiarlo. || *You must* suena a orden de un jefe. Entre compañeros, *I think it could be tighter*. || Oliver: Must I? Change what? = ¿Tengo que hacerlo? ¿Cambiar qué?
- It's nearly ready, though I think it could be more resumed. = Casi está, aunque creo que se podría reanudar más. || *Resume* es «reanudar». «Resumir» es *summarise*, y aquí queda muy bien *tighter*. || Oliver: Resumed? I never stopped! = ¿Reanudado? ¡Si no he parado!
p Oliver: Which part is the problem? = ¿Cuál es la parte que falla?
? El problema: la conclusión importante está escondida al final.
+ I wonder whether the key point might come across better at the start. = Me pregunto si la idea principal no llegaría mejor al principio. || *I wonder whether… might* presenta la crítica como una idea que pensar juntos. || Oliver: The start? Hmm. = ¿Al principio? Mmm.
~ The important conclusion is at the end, and that's a mistake. = La conclusión importante está al final, y eso es un error. || Se entiende perfectamente, pero *that's a mistake* le pone a la defensiva. Prueba *I wonder whether…* || Oliver: A mistake? Hmm. = ¿Un error? Mmm.
- I wonder if the key point would be better at the principle. = Me pregunto si la idea clave estaría mejor en los principios morales. || *Principle* es un principio moral o una norma. El comienzo es *the start*. || Oliver: Which principle? Honesty? = ¿Qué principio? ¿La honradez?
p Oliver: But the history section is my favourite! = ¡Pero la parte de historia es mi favorita!
? Sugiere moverla a un anexo sin herir su orgullo.
+ It's a good read. Would it work as an appendix, perhaps? = Se lee muy bien. ¿Quizá funcionaría como anexo? || Primero salvas su trabajo y luego propones el cambio en forma de pregunta. || Oliver: An appendix… with its own title? = Un anexo… ¿con su propio título?
~ Nobody will read it. Put it in an appendix. = Nadie lo va a leer. Mételo en un anexo. || La solución es buena, pero *Nobody will read it* duele mucho. || Oliver: Ouch. An appendix, then? = Ay. ¿Un anexo, entonces?
- It's a good lecture. Would it go as an appendix? = Es una buena conferencia. ¿Iría de apéndice? || *Lecture* es una conferencia o un sermón. Algo agradable de leer es *a good read*. || Oliver: A lecture? Do I sound like a professor? = ¿Una conferencia? ¿Sueno a catedrático?
p Oliver: You really think it's too long, don't you? = Te parece demasiado largo, ¿verdad?
? Sí, pero dilo pensando en el lector.
+ It's just that the client may not have time to read all of it. = Es solo que puede que el cliente no tenga tiempo de leerlo entero. || *It's just that* suaviza, y el problema pasa a ser el tiempo del cliente, no Oliver. || Oliver: Fair point. = Ahí tienes razón.
~ Yes, it's too long. = Sí, es demasiado largo. || Sincero pero a bocajarro. Explica el motivo: *the client may not have time*. || Oliver: Right. Too long. = Ya. Demasiado largo.
- It's just that the client may not support reading all of it. = Es solo que el cliente quizá no apoye que se lea entero. || *Support* es apoyar, no «soportar». Di *may not have time to read it*. || Oliver: Support it? He's paying for it! = ¿Apoyarlo? ¡Si lo paga él!
p Oliver: Would you help me cut it down? = ¿Me ayudarías a recortarlo?
? Puedes, pero solo mañana. Acepta con ganas.
+ I'd be happy to. Could we do it first thing tomorrow? = Con mucho gusto. ¿Podríamos hacerlo mañana a primera hora? || *I'd be happy to* acepta con calidez y *first thing* es «a primera hora». || Oliver: Perfect. I'll bring biscuits. = Perfecto. Yo traigo galletas.
~ OK, but tomorrow. = Vale, pero mañana. || Suena a que lo haces a regañadientes. Prueba *I'd be happy to*. || Oliver: Tomorrow it is. I'll bring biscuits. = Pues mañana. Yo traigo galletas.
- I'd be happy to. Could we do it at first hour of tomorrow? = Encantado. ¿Lo hacemos en la hora número uno de mañana? || *At first hour* es una traducción literal. Se dice *first thing tomorrow*. || Oliver: The first hour? Midnight? I'll bring coffee. = ¿La hora uno? ¿A medianoche? Llevaré café.
p Oliver: Thanks. I think. = Gracias. Creo.
F+ Oliver cuts fifty pages and thanks you in front of the whole team. = Oliver recorta cincuenta páginas y te da las gracias delante de todo el equipo.
F~ Oliver cuts the report, but he takes his star back. = Oliver recorta el informe, pero se lleva su estrella.
F- Oliver adds twenty pages to explain himself better. = Oliver añade veinte páginas para explicarse mejor.
`;
// Pistas escritas a mano
const PISTAS_T = `b2-1:C1 | La película ya había empezado. Entrar fue después: ponlo en pasado normal y corriente.
a1-1:A5 | En inglés los años no se «tienen». Mira *have* y piensa qué falta al final.
a1-1:B2 | Falta «no estoy». Junta la palabra que va con *I* y el «no», acortando.
a1-1:C0 | Es «¿eres tú de Madrid?». ¿Qué palabra de «ser» va con *you*, puesta delante?
a1-1:C1 | Preguntas si él «es» tu hermano. Piensa cómo dirías «él es» y dale la vuelta.
a1-1:C3 | Te preguntan *are you tired?* y contestas de ti. ¿Qué palabra de «estar» acompaña a *I*?
a1-2:A3 | Falta «un» delante de la profesión. Fíjate en cómo empieza a sonar *engineer*.
a1-2:A4 | Falta «un» delante de *minute*. Escucha con qué sonido empieza esa palabra.
a1-2:B3 | El primer *sandwich* es uno cualquiera, todavía sin concretar. Mira cómo empieza esa palabra.
a1-2:C3 | Hablas del *chocolate* en general, no de uno concreto. Sobra una palabra.
a1-2b:C1 | «Buenos amigos». Piensa qué va delante en inglés y cuál de las dos cambia al ser varios.
a1-2b:C3 | Mira *cars reds*: está en orden español y el color lleva una letra de más.
a1-3b:C3 | Falta «nuestro», y *car* no se repite detrás.
a1-4:A3 | Es «hay un problema». Fíjate en *a problem*: ¿es uno o son varios?
a1-4:B2 | Es «no hay baño». *A bathroom* es solo uno, y falta también el «no».
a1-4:B3 | Es «no hay tiendas». Fíjate en la *s* de *shops* y no olvides el «no».
a1-4:C0 | Preguntas «¿hay una farmacia?». *A chemist* es una sola, y va como en una pregunta.
a1-4:C1 | Preguntas «¿hay restaurantes?». Fíjate en la *s* de *restaurants*.
a1-4:C3 | Contestas «sí, hay». Usa la misma palabra que lleva la pregunta delante de *there*.
a1-4b:B2 | Fíjate en *don't*: la frase dice «no tengo nada de dinero». Falta ese «nada de».
a1-4c:B3 | «Al lado de» necesita dos palabras en inglés. Mira lo que va detrás de *next*.
a1-4c:C1 | Es «delante de mi casa». Falta la palabra del medio, la que significa «frente».
a1-4c:C3 | «Delante de» no está completo. Mira entre *front* y *the shop*.
a1-5:A3 | Falta «corres». Con *you*, piensa si hay que añadirle algo al final.
a1-5:B1 | Falta «coge». Ana es ella, así que ojo a la última letra.
a1-5b:A0 | Quieres decir «no bebo». Con *I*, ¿qué palabra de ayuda lleva el «no»?
a1-5b:A1 | Es «no come». Con *he*, la letra extra la lleva la ayuda, no la comida.
a1-5b:A2 | Falta «no trabajamos». Primero la ayuda que va con *we*, con su «no».
a1-5b:A3 | Falta «no vive». Con *she* cambia la ayuda, y la otra palabra se queda limpia.
a1-5b:B0 | Preguntas si a *you* le gusta algo. *Like* necesita una palabra de ayuda delante.
a1-5b:B3 | Preguntas dónde viven. Mira *they*: ¿qué ayuda para preguntar le toca?
a1-5b:C0 | Contestas «sí». Recupera la palabra de ayuda que abre la pregunta.
a1-6:A0 | «Siempre desayuno»: aquí desayunar es una acción normal, no «estar». ¿Dónde se coloca «siempre»?
a1-6:B0 | «Él llega tarde a menudo» usa «estar». Con esa palabra, «a menudo» cambia de sitio.
a1-6:B1 | *Tired* va con «estar». Piensa si «siempre» se pone antes o después de esa palabra.
a1-6:C2 | Es «tres veces al año». Falta «veces», y son más de dos.
a1-6:C3 | Es «una vez al mes». Ese «al» se traduce como si dijeras «un mes».
a1-6b:C1 | *1995* es un año entero. ¿Qué palabrita va delante de los años?
a1-6c:A1 | Son trece, no treinta. Fíjate bien en cómo termina cada número.
a1-6c:A2 | Son cincuenta, no quince. Mira el final de cada opción.
a1-6c:A3 | Son cuarenta, no catorce. Fíjate en el final y en cómo se escribe.
a1-6c:C0 | Fíjate en *after Tuesday*: es el día que viene después del martes.
a1-6c:C2 | *Half past nine* es una hora exacta. ¿Qué palabrita va delante de las horas?
a1-6c:C3 | *Thursdays* son «los jueves». ¿Qué palabrita va delante de los días?
a1-7:A0 | Es «sé hablar». Piensa cómo queda la palabra que sigue a «saber hacer algo».
a1-7:A1 | Es «sabe montar en bici». Aunque sea *my son*, ninguna de las dos palabras cambia.
a1-7:C0 | Pides un favor: «¿puedes ayudarme?». La palabra de «poder» pregunta sola.
a1-7:C4 | Mira el principio: para preguntar «puedes», no hace falta ayuda. Sobra una palabra.
a1-7b:A0 | Es una orden: «siéntate». En inglés las órdenes no dicen quién ni llevan nada delante.
a1-7b:A1 | Pides silencio: «estate callado». Elige la forma de «estar» que sirve para mandar.
a1-7b:B0 | Quema: es «¡no toques eso!». Una orden con «no» necesita su palabra de ayuda.
a1-7b:B1 | Es «no llegues tarde». Con *late* se usa «estar», en forma de orden con «no».
a1-7b:B3 | «No abras» no empieza como en español. Mira la primera palabra.
a1-7b:C0 | Hace sol y propones «¡vamos al parque!». Ojo: *to the park* ya está detrás.
a1-7b:C4 | Es «mejor no salgamos». Detrás de *let's*, el «no» es una palabra sola, sin ayuda.
a1-8:A0 | *Look!* avisa de que ocurre ahora mismo. Hacen falta dos piezas, como «está lloviendo».
a1-8:A1 | Falta «estoy cocinando». Son dos piezas, y *now* dice que es ahora.
a1-8:A2 | Falta «están viendo». Elige la palabra de «estar» para *they* y alarga la acción.
a1-8:A5 | Es «está haciendo una tarta». Ojo a la última letra de «hacer» al alargarla.
a1-8:B0 | *At the moment* es «ahora mismo». Falta «no está trabajando».
a1-8:B1 | Falta «no estamos durmiendo». Elige la palabra de «estar» para *we*, con su «no».
a1-8:B2 | *Listening* ya está puesto. Falta «no estoy», acortado.
a1-8:C0 | Preguntas «¿qué estás haciendo?». Va como en una pregunta: «estás» antes que «tú».
a1-8:C1 | Preguntas «¿está lloviendo?». La palabra de «estar» salta delante de *it*.
a1-8:C3 | Contestas «sí». Repite la palabra de «estar» con la que te han preguntado.
a1-8b:A3 | *Now* es ahora mismo. Falta «está andando», con sus dos piezas.
a1-8b:B3 | Responden *I'm a teacher*: preguntan a qué te dedicas siempre, no qué haces ahora.
a1-8b:C0 | Es «sé la respuesta». «Saber» no se alarga aunque sea ahora.
a1-8b:C2 | «Entender» no se usa como «estoy entendiendo». Cambia la frase entera a «no entiendo».
a1-9:A2 | La respuesta empieza por *because*. ¿Qué pregunta se contesta con «porque»?
a1-9:A3 | Contestan *On Friday*, «el viernes». ¿Qué están preguntando?
a1-9:B0 | Es «¿qué quieres?». Falta la palabra de ayuda que acompaña a *you*.
a1-9:B1 | Preguntas dónde trabaja ella. Falta la ayuda que corresponde a *she*.
a1-9:B4 | Es una pregunta sin su palabra de ayuda. Mira entre *When* y *you*.
a1-10:A2 | Estáis perdidos: es «¿puedes ayudarnos?». Falta ese «nos».
a1-10:A3 | *My parents* son dos personas. Falta «los», como en «los visito».
a1-10:C3 | Es «ven con nosotros». Detrás de *with*, «nosotros» no se dice como al principio.
a1-10b:A1 | Es «odia levantarse». Tras *hates* la acción se alarga, y ojo a las letras dobles.
a1-10b:A2 | Es «nos gusta ir». Detrás de *like*, la acción «ir» cambia de forma.
a1-10b:A4 | Mira la palabra que sigue a *like*: esa acción necesita alargarse.
a1-10b:B2 | Es «no me importa fregar». Tras *mind*, la acción «hacer» no va tal cual.
a1-10b:B4 | Mira *no likes*: ese «no» a la española no vale, y sobra una letra.
a1-10b:C2 | Es «¿qué te gusta hacer?». Tras *like*, «hacer» cambia de forma.
a2-0:A1 | Es «estaban en la fiesta». *They* son varios, y ya pasó.
a2-0:A3 | Es «estuvimos en París». Fíjate en *last year* y en que sois varios.
a2-0:B1 | Es «no teníamos hambre», dicho con «estar». *We* son varios y falta el «no».
a2-0:B4 | Mira *didn't was*: «estar» se apaña solo para decir «no». Sobra ayuda.
a2-0:C0 | *Last night* es anoche. ¿Qué forma de «estar» va con *you*, puesta delante?
a2-0:C1 | Preguntas si el examen fue difícil. *The exam* es uno solo.
a2-0:C2 | *Yesterday* es ayer, y preguntas dónde estaban. Mira *they*.
a2-1:A0 | Falta «llamé». *Yesterday* dice que ya pasó: ¿qué se añade al final?
a2-1:A1 | Falta «vimos la tele». *Last night* ya pasó, así que cambia el final.
a2-2:B3 | Falta «dio». Cuidado: «dar» cambia entera al hablar de ayer.
a2-2:C1 | Falta «perdí». La palabra «perder» no sigue la regla de añadir *ed*.
a2-2b:A0 | Es «no me gustó». La ayuda ya cuenta que pasó; la otra palabra va limpia.
a2-2b:A1 | *Yesterday* ya terminó. Es «no fue», con ayuda y la acción sin cambiar.
a2-2b:A2 | Falta «no lo vimos». Ayuda de ayer con «no», y detrás «ver» tal cual.
a2-2b:A3 | Falta «no cerraron». Si la ayuda ya dice que pasó, «cerrar» no cambia.
a2-2b:B1 | Fíjate en el primer *did*: ya marca que fue ayer. Falta «hacer» sin cambios.
a2-2b:C0 | Contestas «sí». Recupera la palabra de ayuda que abre la pregunta.
a2-3:A0 | *At nine* estabas a medias: «estaba viendo». Son dos piezas.
a2-3:A1 | Falta «estaban jugando». Elige «estar» de ayer para *they* y alarga la acción.
a2-3:A2 | *All morning* indica que duró: «estuvo lloviendo». Son dos piezas.
a2-3:B1 | Falta «no estábamos durmiendo». «Estar» de ayer para *we*, con «no».
a2-3:B2 | *Driving* ya está puesto. Falta «no estaba», hablando de ti.
a2-3:C0 | Preguntas «¿qué estabas haciendo?». Va como en una pregunta: «estabas» antes que «tú».
a2-3:C1 | Preguntas si ella estaba llorando. La palabra de «estar» de ayer va delante.
a2-3:C2 | Es «¿dónde iban?». *Going* ya está: falta «estar» de ayer para *they*.
a2-3b:B2 | Comer duraba un rato cuando se fue la luz. Falta «mientras».
a2-4:A2 | Es «no hay muchas sillas». Las sillas se pueden contar de una en una.
a2-4:B0 | Es «unas pocas preguntas». Fíjate en la *s* de *questions*: se cuentan.
a2-4:B1 | Pides «un poco de leche». *Milk* no se cuenta por unidades.
a2-4:B3 | Es «hablo un poco de inglés». Un idioma no se cuenta de uno en uno.
a2-4:C1 | Es «bebí demasiado café». *Coffee* no se cuenta, y *too* pide «mucho».
a2-4:C3 | Es «no es lo bastante mayor». Piensa dónde va «bastante» respecto a *old*.
a2-5:A0 | Es «más rápido que el tuyo». «Rápido» es corta en inglés: se alarga por detrás.
a2-5:A1 | Es «más caro». La palabra «caro» en inglés es muy larga para alargarla todavía más.
a2-5:B0 | Es «mejor que el mío». *Good* no se alarga: cambia por otra palabra.
a2-5:B1 | Es «hoy hace peor». *Bad* se transforma en una palabra distinta.
a2-5:C3 | Empiezas con «tan» (*as*). Mira *than*: en español sería «como», no «que».
a2-5b:A0 | Es «la calle más antigua». «Viejo» es corta: fíjate en que *the* ya está.
a2-5b:A1 | Es «el reloj más caro» de toda la tienda. «Caro» en inglés es una palabra larga.
a2-5b:A3 | Es «la más graciosa» que conozco. Ojo a la última letra y a lo de delante.
a2-5b:B2 | Mira *most good*: «bueno» no forma así «el mejor», tiene palabra propia.
a2-5b:C0 | Fíjate en *than*: Tom le saca años a Leo. Solo son dos.
a2-5b:C3 | Es «más barata que esa». *Than* está detrás y «barato» es corta.
a2-6b:A0 | Es «vamos a visitar». Con *we* hacen falta todas las piezas de «ir a».
a2-6b:A1 | Es «voy a estudiar». *Going* ya está: falta la pieza que acompaña a *I*.
a2-6b:A3 | Miras el cielo: «va a llover». Comprueba que la opción tenga todas las piezas.
a2-6b:B1 | Es «no va a venir». Falta la pieza para *he*, junto con el «no».
a2-6b:B2 | Es «no vamos a esperar». Falta la pieza para *we*, con su «no».
a2-6b:C0 | Es «¿qué vas a hacer?». *Going to* necesita su pareja para *you*.
a2-6b:C1 | Es «¿va ella a llamar?». *Going to* necesita delante su pareja para *she*.
a2-6b:C2 | Es «¿dónde vas a quedarte?». Detrás de *going to*, la acción no cambia.
a2-6b:C4 | Contestas «sí». Repite la palabrita que abre la pregunta.
a2-6:A0 | Fíjate en *I think*: es una opinión sobre el futuro, «aprobará».
a2-6:A1 | *Wait*: lo decides en ese momento, «te ayudaré». Son dos piezas.
a2-6:B4 | Mira *doesn't will*: la palabra de futuro se niega sola, sin ayuda.
a2-6c:A1 | Es un plan: «volamos el viernes». Alarga «volar», y ojo, no pierde letras.
a2-6c:A2 | Es un plan para *tonight*. *Having* ya está: falta su pareja para *she*.
a2-6c:B0 | Preguntas «¿qué vas a hacer tú?». Con *doing*, va como en una pregunta.
a2-6c:B1 | Es «mañana no trabajo». *Working* ya está: falta la pareja de *I* con «no».
a2-6c:B3 | Mira la primera palabra: *coming* pide otra pareja distinta para preguntar.
a2-7:A0 | Es «tengo que madrugar». Fíjate en *I*: una de las formas es para él o ella.
a2-7:C0 | Preguntas «¿tengo que pagar?». *Have to* necesita ayuda delante para preguntar.
a2-7:C2 | Es «¿a qué hora tienes que irte?». Falta «irte», sin cambios.
a2-7:C3 | Mira el principio: *have to* no pregunta solo, necesita una ayuda delante.
a2-7b:A0 | *You look tired*: le aconsejas que «debería irse» a la cama. Sin añadidos.
a2-7b:A2 | Es «deberíamos irnos ya». Detrás de *should*, la acción va limpia.
a2-7b:B1 | Es «los niños no deberían ver eso». Falta el consejo con «no».
a2-7b:B2 | Es «no deberías conducir tan rápido». Falta «conducir», sin cambios.
a2-7b:B3 | Mira *doesn't should*: el «debería» se niega solo. Sobra ayuda.
a2-7b:C1 | Es «¿deberíamos esperar?». La palabra de consejo pregunta sola.
a2-8:A0 | Es «he visto esa peli». Son dos piezas: la de «he» y «visto».
a2-8:A1 | Es «ha perdido su pasaporte». Dos piezas, pensando en *she*.
a2-8:A2 | Es «hemos fregado», o sea, «hecho los platos». Fíjate en *have*.
a2-8:A3 | Es «han terminado». *Finished* ya está: falta el «han».
a2-8:B0 | Es «no he hecho los deberes». Dos piezas, y la primera lleva el «no».
a2-8:B1 | Es «no ha llamado». Falta ese «no ha», acortado y para *he*.
a2-8:B2 | Es «no hemos cenado». «Cenar» aquí es «tener cena»: falta «tenido».
a2-8:C0 | Preguntas «¿has comido?». Mira *eaten*: ¿qué palabra va siempre con esa forma?
a2-8:C2 | Es «¿has visto a Tom?». Ojo: con *have*, «visto» no es igual que «vi».
a2-8:C3 | Contestas «sí». Repite la palabra que abre la pregunta.
a2-8b:A1 | Es «no he montado nunca». Falta «nunca», entre las dos palabras.
a2-8b:C2 | Es «todavía no ha empezado». Falta «todavía», colocado al final.
a2-8b:C4 | Mira *yet it done*: hay dos palabras fuera de su sitio.
a2-9:A0 | Es «quiero ser médico». Entre *want* y «ser» hace falta una palabrita.
a2-9:A1 | Es «decidimos coger un taxi». Detrás de *decided* no va la acción sola.
a2-9:A2 | Es «necesita dormir más». Tras *needs*, falta una palabrita antes de «dormir».
a2-9:A3 | *I'd like* es «quisiera». Falta «reservar», unido como tras *want*.
a2-9:A4 | Mira entre *wants* y *buy*: falta una palabrita que las una.
a2-9:C1 | Estudia «para aprobar». Ese «para» delante de una acción es muy corto.
b1-1:A3 | *When* pregunta por un momento ya pasado. Además, *buy* está sin cambiar.
b1-1:A4 | *Yesterday* es un momento terminado. Mira lo que va delante de *finished*: sobra algo.
b1-1:B1 | *Ever* es «alguna vez en tu vida», que sigue. Mira también *been*.
b1-1:B2 | *Today* aún no ha acabado. Falta «visto», la palabra que acompaña a *haven't*.
b1-1:C3 | *In your life* es una vida que sigue: «¿has comido alguna vez?». Revisa el principio.
b1-1:C4 | *When* pide el momento exacto, ya terminado. Cambia cómo está hecha la pregunta.
b1-2:B1 | *Since May*: empezó en mayo y siguen allí. Es «han vivido».
b1-2:C1 | Es «¿cuánto lleva trabajando aquí?». Mira *worked* y que hablas de *she*.
b1-2:C2 | Es «¿desde cuándo lo conoces?». Con *have*, «conocer» cambia de forma.
b1-2b:A0 | *All day*: empezaste antes y sigues. Elige la opción con todas las piezas.
b1-2b:A2 | Lleva lloviendo *since Monday*. Entre *has* y *raining* falta un «estado».
b1-2b:A3 | Llevan jugando toda la mañana. Falta la pareja de *been* para *they*.
b1-2b:B1 | Es «¿cuánto tiempo llevas conduciendo?». Falta la acción, alargada.
b1-2b:B2 | Es «¿llevas mucho esperando?». Mira *been*: ¿qué palabra necesita delante?
b1-2b:B3 | Es «¿cuánto llevas estudiando?», desde antes hasta hoy. Mira entre *long* y *studying*.
b1-2b:C0 | Dices cuántas: *three cakes* ya terminadas, y la mañana cuenta todavía.
b1-3:A1 | Es «si sales ahora». Detrás de *if* se habla como si fuera hoy.
b1-3:A2 | Es «si no llama». Falta la ayuda con «no» que va con *he*.
b1-3:A3 | Es «si estudia». Hablas de *she*, así que cambia el final de la palabra.
b1-3:B2 | Comiendo eso, «no tendrás» hambre *later*. Falta el futuro con «no».
b1-3:B3 | Es algo que pasa siempre: sin agua, «mueren». No hace falta ir al futuro.
b1-3:C0 | Es «cuando la vea». Aunque sea futuro, detrás de *when* se habla como hoy.
b1-3:C1 | Es «hasta que vuelva». Tras *until* se habla como hoy, y es *he*.
b1-4:A1 | Imaginas: «si supiera la respuesta». En inglés suena como si ya hubiera pasado.
b1-4:A2 | Imaginas: «si tuviéramos un jardín». Usa «tener» como si fuera ayer.
b1-4:B2 | Es «lo compraría». Falta la palabrita que da ese final «-ría».
b1-5:A0 | Los móviles no fabrican: alguien los fabrica. Y son varios.
b1-5:A2 | Las habitaciones «se limpian»: no limpian ellas. Falta la forma de «limpiadas».
b1-5:A3 | El vino no hace nada: es «hecho». Mira la palabra tras *is*.
b1-5:B1 | Las bicis «fueron robadas» *last night*, y son varias.
b1-5:B2 | La casa no construyó nada: fue «construida». Falta esa forma.
b1-5:C0 | *Next year* aún no ha llegado, y un colegio no se abre solo: alguien lo abre.
b1-5:C1 | «Puede ser hecho hoy»: falta «ser», justo detrás de *can*.
b1-5:C3 | Los resultados no publican nada: falta «publicados». Parte de *publish*.
b1-6:B2 | *Street* es un sitio. Falta el «donde» de «la calle donde nací».
b1-6:B4 | El *dog* es de la chica. Falta una palabra que significa «cuyo».
b1-6:C0 | Falta «que vimos». *Film* ya está dicho: no lo repitas detrás.
b1-7:A0 | «Yo antes era tímido». La frase afirma algo que ya no pasa.
b1-7:A1 | Detrás de *used to*, piensa cómo se dice «vivir», sin añadirle nada.
b1-7:A2 | Falta «antes había». Con *there*, «haber» no se dice igual que «tener».
b1-7:B0 | «Antes no le gustaban». *Like* pide «antes», y la frase niega algo pasado.
b1-7:B2 | Ya tienes *didn't* marcando el pasado. Mira cómo debe quedar la palabra de «antes solía».
b1-7:B3 | *Did* ya dice que es pasado. Mira la palabra que va justo antes de *to*.
b1-7:C3 | «Antes eran amigos»: falta «ser», tal cual, sin cambiar nada.
b1-7b:A2 | «No está acostumbrada a vivir sola». Aquí *used to* pide el verbo con un final especial.
b1-7b:B2 | Falta «llevar» gafas. Tras *getting used to*, el verbo cambia de final.
b1-7b:B4 | «¿Te acostumbraste a vivir allí?» Mira qué final pide «vivir» detrás de *used to*.
b1-7b:C1 | *Living* ya tiene su final: falta «estoy acostumbrado a», empezando por «estoy».
b1-8:A2 | Ella dijo que «tenía» un coche. Al contarlo, el *have* retrocede.
b1-8:A3 | Dijeron que «estaban» trabajando. ¿Cómo queda *are* al contarlo después?
b1-8:B0 | «Dijo que me ayudaría». ¿En qué se convierte *I'll* al contarlo?
b1-8:B1 | Dijo que «sabía» nadar. Lleva *can* un paso atrás.
b1-8:B2 | Dijo que lo «había perdido». Lo que contó retrocede un paso más en el tiempo.
b1-8:B3 | Dijo que «no llegaría» tarde. Mira *won't* y llévalo un paso atrás.
b1-8:C0 | Detrás hay un *me*: se dice a quién. Piensa qué «decir» admite eso.
b1-8:C1 | Detrás viene *that*, no una persona. ¿Qué «dijo» encaja así?
b1-8:C3 | Fíjate en *us*: dicen a quién. Y *was* avisa de que ya pasó.
b1-8b:A1 | Preguntó «qué hora era». Al contarlo, ya no se ordena como pregunta.
b1-8b:A2 | Mira el final: sobra una palabra, y el verbo «vivir» debe irse al pasado.
b1-8b:A4 | «Cuándo nos íbamos»: falta la palabra que acompaña a *leaving*, en pasado y para *we*.
b1-8b:B2 | Mira detrás de *asked me*: es una pregunta de sí o no, y falta el «si».
b1-8b:B4 | «Le pregunté si necesitaba ayuda»: falta ese «si» de dudar.
b1-8b:C1 | «Me pidió que la ayudara»: falta la palabrita que va entre *me* y *help*.
b1-8b:C2 | «Que no llegáramos tarde»: falta el «no» que va delante de *to*.
b1-9:A1 | «Debes de estar cansado». Detrás de *must*, «estar» va sin ningún cambio.
b1-9:B2 | «Puede que llueva»: detrás de *might*, el verbo «llover» va tal cual.
b1-9:B3 | Mira lo que hay entre *might* y *be*: sobra algo.
b1-10:A0 | *It's cold*: con frío, el abrigo te lo pones. Ojo, encender algo es otra cosa.
b1-10:A2 | «Quítate los zapatos, por favor»: falta la palabrita que convierte *take* en «quitarse».
b1-10:B1 | «Estoy buscando mis gafas»: ¿qué palabrita hace que *look* signifique «buscar»?
b1-10:B2 | «Estoy intentando dejar el azúcar». ¿Qué palabrita acompaña a *give* para «dejar»?
b1-10:C0 | La música está alta: toca bajarla. La palabra para «la» va en medio.
b1-10:C1 | «Póntelo». Cuando «lo» es una palabrita, se cuela dentro de la expresión.
b1-10:C2 | Mira el final: esa palabrita para «la tele» está mal colocada.
b1-10:C3 | «Las estoy buscando». Lo de «buscar» no se separa, y las llaves son varias.
b1-11:A1 | La frase afirma, así que la coletilla niega. ¿Qué ayuda usa *like*?
b1-11:A3 | *Went* ya pasó y la frase afirma: la coletilla «¿no?» va al revés.
b1-11:B0 | La otra persona dijo *I'm*. Repite esa misma palabra escondida en *I'm*.
b1-11:B1 | «Yo también». *Love* no trae ayuda: piensa cuál usarías para preguntarlo.
b1-11:B2 | *Went* es de ayer: elige la palabra de ayuda que mira al pasado.
b1-11:B3 | «Leo también». Recoge la palabra de «saber hacer» que usó Ana.
b1-11:C0 | «Yo tampoco». *Neither* ya niega: falta solo la ayuda de *smoke*, sin «no».
b1-11:C2 | «Yo tampoco». Mira *can't* y recuerda que *neither* ya dice que no.
b2-1:A0 | Primero perdió el trabajo y luego se disgustó. Falta «había perdido».
b2-1:A1 | Cuando llegaste, ya «habían cenado». Fue antes de otra cosa pasada.
b2-1:A2 | La rompieron antes de que tú lo vieras: «había roto».
b2-1:A3 | Ya tienes *had*: falta «visto». Ojo, no sirve la forma de «vi».
b2-1:B0 | «Tenía hambre porque no había comido». Mira *eaten*: falta «no había».
b2-1:C0 | *By the time I arrived*: cuando llegaste, todos ya «se habían ido».
b2-1b:A0 | «Llevaban una hora esperando». Tras *had been*, «esperar» cambia de final.
b2-1b:A2 | «Había estado conduciendo»: falta «estado», justo detrás de *had*.
b2-1b:A4 | Mira la última palabra: después de *had been* necesita otro final.
b2-1b:B2 | «¿Había estado llorando?» Pon «llorar» con el final de algo que dura.
b2-1b:C1 | *All morning* cuenta un rato largo que duró: «había estado escribiendo».
b2-1b:C4 | *Already* y *had*: el autobús ya «se había ido». Parte de *leave*.
b2-2:A0 | «Si lo hubiera sabido, habría venido». Falta «sabido».
b2-2:A1 | «Si hubiéramos salido antes». Ya no tiene remedio, y va en la parte del «si».
b2-2:A3 | «Habría aprobado si hubiera estudiado». Falta la última palabra de esa idea.
b2-2:B0 | «Te habría ayudado». Es el resultado, no la parte que empieza por *if*.
b2-2:B1 | «Si hubiera tenido dinero, lo habría comprado». Falta «comprado».
b2-2:C2 | La primera parte ya pasó: falta «te habría ayudado». Son tres palabras.
b2-2:C4 | Mira lo que va detrás de *would*: esa palabra no debe estar en pasado.
b2-2b:A1 | «Ojalá supiera hablar mejor». Coge el «saber» de *can* y llévalo atrás.
b2-2b:A3 | «Ojalá supiera». Tras *I wish*, mira el verbo: está en presente.
b2-2b:B1 | «Ojalá hubiera estudiado más». Falta «estudiado», detrás de *had*.
b2-2b:C1 | «Ojalá no fumaras aquí». Pides que alguien cambie: usa el «-ría» en negativo.
b2-3:A3 | «Recuerdo haberla conocido». *Years ago* dice que eso ya ocurrió.
b2-3:B1 | «No olvides traer el pasaporte». Traerlo todavía está por hacer.
b2-3:C1 | «Deja que te ayude». Detrás de *let me*, el verbo va pelado.
b2-3:C2 | «Me hizo llorar». Detrás de *made me*, pon el verbo sin nada más.
b2-3:C3 | Mira lo que va detrás de *let me*: sobra una palabra.
b2-4:A0 | «Estaré tumbado en la playa»: falta «estar», entre *I'll* y *lying*.
b2-4:A1 | A esa hora mañana el vuelo estará en marcha: «estaremos volando».
b2-4:A2 | «Estaré durmiendo», así que no llames. Parte de *sleep* y cambia el final.
b2-4:A4 | Mira entre *will* y *waiting*: falta una palabra que signifique «estar».
b2-4:B0 | «Dentro de diez años no estarán usando billetes». Niega y habla del futuro.
b2-4:B2 | «No va a estar viniendo con nosotros»: detrás de *won't be*, ¿cómo queda *come*?
b2-4:B4 | Mira el principio: no se niega el futuro con la ayuda del presente.
b2-4:C1 | «¿Qué estarás haciendo a las diez?» Falta «haciendo».
b2-4:C2 | «¿Estarán esperándonos?» Falta «estar» delante de *waiting*.
b2-4b:A0 | En junio ya estará hecho: «habré terminado». Son tres palabras.
b2-4b:A1 | «Habrán construido el puente para mayo». Falta «construido», de *build*.
b2-4b:A2 | «Habré preparado la cena» cuando llegues. Falta «preparado», hablando de cocinar.
b2-4b:A3 | «Todos se habrán ido»: falta «haber», entre *will* y *gone*.
b2-4b:B0 | «No habré terminado para el lunes». Falta el futuro en negativo.
b2-4b:B2 | Mira el verbo detrás de *have*: está como en el diccionario, y no toca.
b2-4b:B4 | «¿Habrá escrito el informe?» Falta «escrito», de *write*.
b2-5:A0 | «Me corté el pelo» en la peluquería. Lo cortado va antes de la acción.
b2-5:A1 | «Necesito llevar a arreglar el coche»: falta «arreglado», con la palabra de *repair*.
b2-5:A2 | Se las hace otra persona cada mes. Falta «hechas», partiendo de *do*.
b2-5:B1 | «¿Te imprimieron las fotos?» Falta «impresas», de *print*.
b2-5:B2 | «No llevé a lavar el coche». Falta el «no» de algo pasado.
b2-5:B4 | Mira entre *where* y *you*: una pregunta así necesita una palabra de ayuda.
b2-5:C2 | «Nos van a construir una piscina». Falta el verbo de encargar algo, igual que «tener».
b2-5:C3 | «Me arreglaron el reloj». Falta «arreglado», partiendo de *fix*.
b2-5b:A2 | «Mi coche está siendo lavado»: falta «lavado», de *wash*.
b2-5b:B0 | El premio lo recibe ella, no lo entrega. Ojo con *give*.
b2-5b:B1 | «Nos dijeron que esperáramos fuera». Falta el «fuimos» que acompaña a *told*.
b2-5b:B2 | «Me ofrecieron un trabajo». Falta «ofrecido», partiendo de *offer*.
b2-5b:B4 | Mira el principio: en inglés la frase arranca con quien recibe el reloj.
b2-5b:C0 | «Se dice que es muy generoso». Tras *is said*, ¿cómo se enlaza «ser»?
b2-5b:C1 | «Se cree que han salido del país». Falta «haber» delante de *left*.
b2-5b:C2 | «Se piensa que es la mejor». Falta «pensada», partiendo de *think*.
b2-5b:C4 | «Dicen que la casa está encantada». Falta «estar» delante de *haunted*.
b2-6:A3 | Mira justo detrás de *despite*: sobra una palabra.
b2-6:B2 | Detrás viene *the traffic*, una cosa: falta la palabrita de «a causa de».
b2-6:B4 | Mira delante de *the rain*: a *because* le falta compañía si sigue una cosa.
b2-6:C0 | Es una expresión fija que significa «con el fin de»: falta su palabra central.
b2-6:C4 | «Llamé para reservar». Falta la palabrita que arranca la expresión con *order*.
b2-7:A0 | «Deberías habérmelo dicho». Falta «haber», entre *should* y *told*.
b2-7:A1 | Estás agotado y sigues ahí: «debería haberme ido». Ya es tarde.
b2-7:A2 | «Deberíamos haber cogido un taxi». Falta «cogido», partiendo de *take*.
b2-7:A4 | Mira la palabra que va justo detrás de *should*: no puede ir en pasado.
b2-7:B0 | «No debería haber comido tanto». Falta «comido», y no vale la forma de «comí».
b2-7:B2 | «No deberían haberse ido sin él». Es un reproche sobre algo ya hecho.
b2-7:C3 | «No hacía falta que corriéramos»: falta «corrido» de prisa, partiendo de *hurry*.
b2-7b:A1 | No la encuentras: «seguro que me la dejé» en el taxi. Ya pasó.
b2-7b:A2 | «Debes de haber estado cansado». Falta «haber», entre *must* y *been*.
b2-7b:B1 | «Puede que no haya visto tu mensaje». Faltan «no» y «haber».
b2-7b:B2 | «Puede que lo haya perdido». Falta «haber», en su forma más simple.
b2-7b:B4 | Mira detrás de *might*: esa palabra no cambia aunque hables de él.
b2-7b:C1 | «¡No puedes haberte comido toda la tarta!» Falta «comido», de *eat*.
b2-7b:C3 | *It's impossible* lo decide: quieres decir que no puede ser.
b2-8:A0 | *Homework* es una tarea: piensa en «hacer» de cumplir, no de fabricar.
b2-8:A4 | El *progress* es algo que se crea. Mira el verbo que va detrás de *You're*.
b2-8:B0 | «¿Puedo hacerte una foto?» En inglés la foto no se «hace»: se «coge».
b2-8:B1 | «Vamos a hacer una pausa». En inglés la pausa se «coge».
b2-8:C0 | «Se enfadó mucho». Falta el verbo de «ponerse», y *heard* indica pasado.
b2-8:C2 | «¿A qué hora llegas a casa?» Busca un «llegar» que no pide *to*.
b2-8:C4 | «Se está haciendo de noche». Usa el verbo de «ponerse», con su final de ahora.
b2-9:A1 | «Muy descontento con el servicio». Añade a *happy* un trocito delante que niegue.
b2-9:B1 | «Gracias por tu amabilidad». Convierte *kind* en una cosa añadiendo un final.
b2-9:B3 | Detrás de *a big* va una cosa: «mejora». Alarga *improve* por el final.
b2-10:B2 | «Como consecuencia, cerraron muchas tiendas». Falta la palabra tras *as a*.
b2-10:C1 | Los *cats and dogs* son ejemplos de animales: falta «como por ejemplo».
b2-10:C2 | «Para terminar, creo que es buena idea». Falta la palabra tras *in*.
b2-10:C3 | Mira la primera palabra: «por ejemplo» no empieza así en inglés.
c1-1:A1 | Si empieza por *under no circumstances*, lo demás va como en pregunta: «¿debes abrir?».
c1-1:A2 | *Seldom* da la vuelta a la frase, como una pregunta. Fíjate: *visit* va sin *s*.
c1-1:A4 | Si la frase empieza por *rarely*, lo que sigue va como en una pregunta. ¿Cómo dirías «¿salimos?»?
c1-1:B2 | *No sooner* tiene pareja fija: la misma palabrita que usas al comparar.
c1-1:C0 | «Si hubiera sabido», pero sin *if*: la palabra que iba con *known* salta delante.
c1-1:C2 | «Yo en tu lugar». Sin *if*, el «fuera» salta al principio.
c1-1:C4 | «Si hubiera estudiado, habría aprobado». Falta «estudiado».
c1-2:A4 | Mira la primera palabra: quieres decir «lo que ella quiere».
c1-2:B0 | «Fue María quien encontró la solución». Falta ese «quien».
c1-2:B2 | «Fue en Roma donde nos conocimos». Estas frases arrancan con una palabrita vacía.
c1-2:C1 | «Sí que trabaja duro». Para insistir, mete una palabra de ayuda para *she*.
c1-2:C2 | «Sí que lo llamé». Tras *did*, piensa en «llamar» sin ningún cambio.
c1-2:C3 | Mira el verbo detrás de *does*: le sobra una letra.
c1-3:A0 | *Now* manda: el trabajo fue antes, pero «estaría viviendo» es ahora.
c1-3:A2 | Fíjate en *now*: «no estaría cansado» ahora. Falta «estar».
c1-3:B0 | *Yesterday* es pasado: «habría pedido perdón». Falta «haber».
c1-3:B2 | «Habría conseguido el trabajo». Falta «conseguido», con el comodín de *get*.
c1-4:A1 | «Como no sabía la respuesta». Parte de *know* y cambia el final.
c1-4:A2 | «Como ya había visto la peli». Falta «visto», de *see*.
c1-4:A4 | Mira la palabra detrás de *having*: está sin cambiar y debe mirar atrás.
c1-4:B0 | La novela no escribe: «fue escrita» en 1605. Parte de *write*.
c1-4:B2 | A él lo mordió el perro, no al revés. Parte de *bite*.
c1-4:B4 | Mira la primera palabra: la casa no construye nada, a ella la levantaron.
c1-4:C1 | Los documentos no reparten nada: alguien los entregó. Parte de *deliver*.
c1-4:C2 | «La primera mujer en ganar»: tras *the first*, ¿qué palabrita enlaza con *win*?
c1-5:A1 | «Espero tener noticias tuyas». Tras *look forward to*, *hear* cambia de final.
c1-5:A2 | «Escribo para disculparme». Detrás de *to*, falta «disculparse» tal cual.
c1-5:B0 | «Sugirió coger un taxi». *Suggest* quiere que «coger» acabe de cierta manera.
c1-5:B1 | Detrás de *suggest you* va «llamar» sin añadirle nada.
c1-5:B2 | Mira entre *you* y *wait*: sobra una palabra.
c1-5:C1 | Tras *it is vital that*, «ser» no cambia: se queda como en el diccionario.
c1-5:C2 | *It is essential that*: el verbo «llegar» va pelado, aunque sea *she*.
c1-5:C3 | Mira la palabra detrás de *he*: tras *demand*, va sin adornos.
c1-6:A3 | Mira el principio: para decir «parece que hay», falta el «hay».
c1-6:B3 | «Discrepo totalmente». *Disagree* suele ir con una palabra que suena a «fuerte».
c1-6:B4 | *Enormous* ya es exagerado: cambia *very* por algo como «totalmente».
c1-7:A2 | «Cuanto más difícil se pone». Alarga *hard* por el final.
c1-7:A3 | «Cuanto más, menos»: a las dos mitades les falta lo mismo delante.
c1-7:B0 | «Cuanto antes, mejor». Piensa en el «mejor» que sale de *good*.
c1-7:B1 | «Cuanto más grande, más cuesta». Falta ese segundo «más».
c1-7:B2 | «Cuanta más gente venga, mejor». Falta ese primer «más», delante de *people*.
c1-7:B3 | Mira la primera mitad: quieres decir «más barato», no solo «barato».
c1-7:C0 | «Cada vez más cara». *Expensive* es larga y no admite añadidos al final.
c1-7:C2 | «Cada vez mejor»: en inglés se repite la misma palabra tras *and*.
c1-7:C3 | Mira *each time*: «cada vez más» no se traduce palabra por palabra.
c1-8:A0 | «Negó haber robado el coche». Detrás de *denied*, «robar» cambia de final.
c1-8:A3 | Mira lo que va detrás de *denied*: ese verbo no admite *to*.
c1-8:B1 | «No me culpes por llegar tarde». Falta ese «por».
c1-8:B3 | Mira la palabrita detrás de *apologised*: no es la pareja correcta.
c1-8:C1 | «Amenazaron con llamar». Es algo aún por hacer: elige la forma que mira adelante.
c1-8:C3 | Mira lo que va detrás de *offered*: se enlaza mirando hacia delante.
a1-7:A4 | Mira entre *can* y *play*: sobra una palabra.
a2-1:B0 | «Paró de repente». *Stop* es cortito: ojo con su última letra al alargarlo.
a2-5:A2 | «Hace más calor que ayer». *Hot* es cortita: ojo con su última letra.
a2-5b:A2 | «El mes más caluroso». Alarga *hot* y vigila su última letra.
b2-9:A3 | «No seas tan impaciente»: pon delante de *patient* un trocito que niegue.`;
