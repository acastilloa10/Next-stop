// Página de libro de cada lección: 12 palabras del tema, diálogo con audio, preguntas, ejercicios y «Te toca». Contenido propio
// w palabra = español = cómo suena = ejemplo = ejemplo en español · F/M voz Nombre: frase = español · g idea general · q pregunta | bien | mal | mal | línea
// h hueco | respuesta | español | porqué · o frase para ordenar | español · t español | inglés / otra válida | porqué · y pregunta para ti | modelo
const PAGINAS=`
@ a2-0 | El pueblo de la abuela | Infancia y pueblos
w village = pueblo = vílich = The village was very small. = El pueblo era muy pequeño.
w neighbour = vecino, vecina = néiba = Our neighbours were nice. = Nuestros vecinos eran majos.
w quiet = tranquilo, silencioso = kuáiet = The streets were quiet. = Las calles estaban tranquilas.
w noisy = ruidoso = nóisi = The bar was noisy. = El bar era ruidoso.
w empty = vacío = émti = The house was empty. = La casa estaba vacía.
w full = lleno = ful = The bus was full. = El autobús estaba lleno.
w shy = tímido = shái = I was a shy child. = Yo era un niño tímido.
w strict = estricto = strikt = My teacher was strict. = Mi profesora era estricta.
w field = campo de cultivo = fíild = There were cows in the field. = Había vacas en el campo.
w bridge = puente = brich = The bridge was old. = El puente era viejo.
w childhood = infancia = cháildjud = My childhood was happy. = Mi infancia fue feliz.
w strange = raro, extraño = stréinch = It was a strange night. = Fue una noche rara.
F Nora: Look at this photo. This was my grandmother's village. = Mira esta foto. Este era el pueblo de mi abuela.
M Leo: It's lovely! Is this you, next to the bridge? = ¡Es precioso! ¿Esta eres tú, al lado del puente?
F Nora: Yes, I was six. I was very shy. = Sí, tenía seis años. Era muy tímida.
M Leo: You? Shy? That's strange. = ¿Tú? ¿Tímida? Qué raro.
F Nora: I was! And my grandmother was very strict. = ¡Lo era! Y mi abuela era muy estricta.
M Leo: Were there other children in the village? = ¿Había otros niños en el pueblo?
F Nora: Only two. They were our neighbours. = Solo dos. Eran nuestros vecinos.
M Leo: So it was quiet. = Así que era tranquilo.
F Nora: In winter the streets were empty. But in August it was full and very noisy. = En invierno las calles estaban vacías. Pero en agosto estaba lleno y había mucho ruido.
M Leo: Was it a happy childhood? = ¿Fue una infancia feliz?
F Nora: Yes, it was. The cows in the field were my best friends. = Sí. Las vacas del campo eran mis mejores amigas.
g What are they talking about? = ¿De qué hablan? | Nora's childhood | A holiday in London | Nora's new house
q How old was Nora in the photo? = ¿Cuántos años tenía Nora en la foto? | Six | Two | Eight | 3
q What was Nora's grandmother like? = ¿Cómo era la abuela de Nora? | Strict | Shy | Noisy | 5
q When was the village full? = ¿Cuándo estaba lleno el pueblo? | In August | In winter | At night | 9
h In winter the streets were ___. | empty | En invierno las calles estaban vacías. | *Empty* es «vacío». Lo contrario es *full*. | Escribe «vacías»
h Our ___ were very friendly. | neighbours | Nuestros vecinos eran muy simpáticos. | *Neighbours* son los vecinos. Va en plural, con **s**, porque detrás pone *were*. | Escribe «vecinos»
o The village was very quiet | El pueblo era muy tranquilo. | > El pueblo es una sola cosa (*it*), así que va con **was**, no con *were*.
t Yo era un niño tímido. | I was a shy child / I was a shy boy / I was a shy kid / I was a shy little boy / I was a shy girl | Con *I* va **was**, y *shy* se pone **delante** de *child*.
y What were you like when you were a child? = ¿Cómo eras de pequeño? | I was very quiet, and my parents were strict. = Era muy callado, y mis padres eran estrictos.
@ a2-1 | La mudanza | Casa y vecinos
w move = mudarse, mover = múuv = We moved in May. = Nos mudamos en mayo.
w flat = piso = flat = They rented a flat. = Alquilaron un piso.
w rent = alquilar, alquiler = rent = I rented a room. = Alquilé una habitación.
w furniture = muebles = férnicha = We carried the furniture. = Llevamos los muebles.
w carry = llevar, cargar = kári = He carried the boxes. = Llevó las cajas.
w paint = pintar = péint = She painted the kitchen. = Pintó la cocina.
w heavy = pesado = jévi = The sofa was heavy. = El sofá pesaba mucho.
w downstairs = abajo, en el piso de abajo = daunstéas = They live downstairs. = Viven abajo.
w knock = llamar a la puerta = nok = Someone knocked on the door. = Alguien llamó a la puerta.
w borrow = pedir prestado = bórou = I borrowed a ladder. = Pedí prestada una escalera.
w ladder = escalera de mano = láda = The ladder is in the garage. = La escalera está en el garaje.
w kind = amable = káind = She was very kind. = Fue muy amable.
F Ruth: Hi, Sam! How is the new flat? = ¡Hola, Sam! ¿Qué tal el piso nuevo?
M Sam: Great, but I'm tired. I moved on Saturday. = Genial, pero estoy cansado. Me mudé el sábado.
F Ruth: Who helped you? = ¿Quién te ayudó?
M Sam: Nobody! I carried all the furniture. The sofa was very heavy. = ¡Nadie! Llevé todos los muebles. El sofá pesaba muchísimo.
F Ruth: Poor you! And then? = ¡Pobre! ¿Y luego?
M Sam: On Sunday I painted the living room. I needed a ladder, so I knocked on a door downstairs. = El domingo pinté el salón. Necesitaba una escalera, así que llamé a una puerta de abajo.
F Ruth: And you borrowed one? = ¿Y pediste una prestada?
M Sam: Yes. An old lady opened the door. She was very kind. = Sí. Abrió la puerta una señora mayor. Fue muy amable.
F Ruth: That's good. = Qué bien.
M Sam: She looked at the yellow paint on my T-shirt and laughed. "The wall is there, dear!" = Miró la pintura amarilla de mi camiseta y se rio. «¡La pared está ahí, cielo!».
g What did Sam do at the weekend? = ¿Qué hizo Sam el fin de semana? | He moved to a new flat | He visited his mother | He worked in a shop
q Who helped Sam with the furniture? = ¿Quién ayudó a Sam con los muebles? | Nobody | Ruth | An old lady | 4
q What did Sam borrow? = ¿Qué pidió prestado Sam? | A ladder | A sofa | A T-shirt | 6
q Why did the old lady laugh? = ¿Por qué se rio la señora? | There was paint on his T-shirt | The sofa was heavy | He opened the wrong door | 10
h We ___ the furniture to the third floor. | carried | Llevamos los muebles al tercer piso. | *Carry* acaba en consonante + **y**: la y cambia a **i** y se añade *-ed*. | Escribe **carry** (llevar) en pasado simple
h Can I ___ your ladder, please? | borrow | ¿Me prestas la escalera, por favor? | *Borrow* es pedir algo prestado. Detrás de *can* va sin cambios. | Escribe la palabra que significa «pedir prestado»
o They rented a small flat | Alquilaron un piso pequeño. | > En inglés el adjetivo va delante: *a **small** flat*, no *a flat small*.
t Alguien llamó a la puerta. | Someone knocked on the door / Somebody knocked on the door / Someone knocked at the door / Somebody knocked at the door | *Knock* es regular: **knocked**. Suena «nokt»; la primera k no se dice.
y When did you last move house? Who helped you? = ¿Cuándo te mudaste por última vez? ¿Quién te ayudó? | I moved two years ago. My brother helped me, and we carried everything. = Me mudé hace dos años. Me ayudó mi hermano y lo llevamos todo.
@ a2-2 | El móvil en el taxi | Objetos perdidos
w wallet = cartera = uólet = I lost my wallet. = Perdí la cartera.
w bill = factura, cuenta = bil = I paid the bill. = Pagué la factura.
w driver = conductor = dráiva = The driver was angry. = El conductor estaba enfadado.
w forget = olvidar = fogét = I forgot my umbrella. = Olvidé el paraguas.
w lend = prestar, dejar = lend = She lent me her phone. = Me dejó su móvil.
w ring = sonar, llamar = ring = My phone rang. = Sonó mi móvil.
w send = enviar = send = He sent a message. = Envió un mensaje.
w police station = comisaría = polís stéishon = I went to the police station. = Fui a la comisaría.
w lucky = afortunado, con suerte = láki = You were lucky. = Tuviste suerte.
w worried = preocupado = uórid = I was worried. = Estaba preocupado.
w suddenly = de repente = sádenli = Suddenly it rang. = De repente sonó.
w reward = recompensa = riuórd = He got a reward. = Le dieron una recompensa.
F Ana: What happened to you last night? = ¿Qué te pasó anoche?
M Tom: I left my phone in a taxi. = Me dejé el móvil en un taxi.
F Ana: Oh no! What did you do? = ¡Ay, no! ¿Qué hiciste?
M Tom: My sister lent me her phone and I rang my number. = Mi hermana me dejó su móvil y llamé a mi número.
F Ana: And the driver spoke to you? = ¿Y habló contigo el conductor?
M Tom: No. A little girl spoke to me. She said, "Hello, this is my phone now." = No. Habló conmigo una niña pequeña. Dijo: «Hola, este móvil ahora es mío».
F Ana: Ha! Were you worried? = ¡Ja! ¿Estabas preocupado?
M Tom: Very. Then I heard her mother, and she gave me their address. = Mucho. Luego oí a su madre, y me dio su dirección.
F Ana: You were lucky. = Tuviste suerte.
M Tom: Yes. I went there and bought the girl an ice cream. That was her reward. = Sí. Fui allí y le compré un helado a la niña. Esa fue su recompensa.
F Ana: And did she give you the phone? = ¿Y te dio el móvil?
M Tom: After the second ice cream. = Después del segundo helado.
g What did Tom lose? = ¿Qué perdió Tom? | His phone | His wallet | His keys
q Who lent Tom a phone? = ¿Quién le dejó un móvil a Tom? | His sister | The driver | A little girl | 4
q Who gave Tom the address? = ¿Quién le dio la dirección a Tom? | The girl's mother | The driver | Ana | 8
q What did Tom buy? = ¿Qué compró Tom? | Two ice creams | A new phone | A taxi ticket | 12
h My sister ___ me her phone. | lent | Mi hermana me dejó su móvil. | *Lend* (prestar) cambia la d por **t**: *lend, lent*. El que presta es *lend*; el que pide, *borrow*. | Escribe **lend** (prestar) en pasado simple
h I ___ my umbrella, so I got wet. | forgot | Olvidé el paraguas, así que me mojé. | *Forget* es irregular: **forgot**. | Escribe **forget** (olvidar) en pasado simple
o She sent me a message | Me envió un mensaje. | > *Sent* es el pasado de *send*. La persona va justo detrás: *sent **me***.
t Me dejé la cartera en un taxi. | I left my wallet in a taxi / I left my wallet in the taxi / I left my wallet in a cab / I left my wallet in the cab | «Dejarse» algo en un sitio es *leave*, en pasado **left**.
y Did you lose anything last year? What happened? = ¿Perdiste algo el año pasado? ¿Qué pasó? | I lost my keys last year. I was worried, but my neighbour found them. = Perdí las llaves el año pasado. Estaba preocupado, pero las encontró mi vecina.
@ a2-2b | ¿Dónde estuviste? | Fin de semana
w weekend = fin de semana = uíkend = Did you have a good weekend? = ¿Tuviste un buen fin de semana?
w concert = concierto = kónset = I didn't go to the concert. = No fui al concierto.
w stay = quedarse = stéi = We didn't stay long. = No nos quedamos mucho.
w enjoy = disfrutar = inchói = Did you enjoy the film? = ¿Disfrutaste la película?
w crowd = multitud, gentío = kráud = There was a big crowd. = Había mucha gente.
w loud = alto, fuerte (sonido) = láud = The music was too loud. = La música estaba demasiado alta.
w bored = aburrido (cómo estás) = bord = Were you bored? = ¿Estabas aburrido?
w invite = invitar = inváit = They didn't invite me. = No me invitaron.
w guest = invitado = guest = How many guests came? = ¿Cuántos invitados vinieron?
w cake = tarta = kéik = Did you try the cake? = ¿Probaste la tarta?
w leave = irse, marcharse = líiv = When did you leave? = ¿Cuándo te fuiste?
w fun = divertido, diversión = fan = It was fun. = Fue divertido.
F Eva: Hi, Dan. Did you go to Paula's party? = Hola, Dan. ¿Fuiste a la fiesta de Paula?
M Dan: Yes, I did. Why didn't you come? = Sí. ¿Por qué no viniste tú?
F Eva: She didn't invite me! = ¡No me invitó!
M Dan: Oh. Well, you didn't miss much. = Ah. Bueno, no te perdiste gran cosa.
F Eva: Did you enjoy it? = ¿Te lo pasaste bien?
M Dan: Not really. I didn't know the other guests, and the music was too loud. = La verdad es que no. No conocía a los demás invitados, y la música estaba demasiado alta.
F Eva: Did they have cake? = ¿Había tarta?
M Dan: Yes, but I didn't eat any. = Sí, pero no comí.
F Eva: Were you bored? = ¿Te aburriste?
M Dan: A little. I left at ten and nobody noticed. = Un poco. Me fui a las diez y nadie se dio cuenta.
F Eva: Wait. Did you talk to Paula? = Espera. ¿Hablaste con Paula?
M Dan: No, I didn't see her. = No, no la vi.
F Eva: Dan, her party is tomorrow. = Dan, su fiesta es mañana.
g What was Dan's mistake? = ¿Qué error cometió Dan? | He went to the wrong party | He forgot the cake | He arrived at ten
q Why didn't Eva go to the party? = ¿Por qué no fue Eva a la fiesta? | Paula didn't invite her | She was bored | She didn't like the music | 3
q Did Dan eat any cake? = ¿Comió tarta Dan? | No, he didn't | Yes, he did | Yes, a lot | 8
q When is Paula's party? = ¿Cuándo es la fiesta de Paula? | Tomorrow | Yesterday | At ten | 13
h I ___ enjoy the concert. It was too loud. | didn't / did not | No disfruté el concierto. Había demasiado volumen. | Para decir que no en pasado: **didn't** + el verbo sin cambios (*enjoy*, no *enjoyed*). | Escribe la palabra que dice que **no** en pasado
h Did you ___ the party early? | leave | ¿Te fuiste pronto de la fiesta? | Detrás de *did* el verbo va normal: **leave**, no *left*. | Escribe **leave** (irse) en la forma que va detrás de *did*
o Why didn't they invite me | ¿Por qué no me invitaron? | > El orden es **why** + **didn't** + quién + verbo sin cambios (*invite*).
t No conocía a los invitados. | I didn't know the guests / I did not know the guests | *Know* va sin cambios porque el pasado ya lo dice **didn't**.
y What did you do last weekend? What didn't you do? = ¿Qué hiciste el fin de semana pasado? ¿Qué no hiciste? | I went to the cinema, but I didn't enjoy the film. = Fui al cine, pero no me gustó la película.
@ a2-3 | El apagón | Tareas de casa
w light = luz = láit = The light was flashing. = La luz estaba parpadeando.
w candle = vela = kándol = A candle was burning. = Ardía una vela.
w cook = cocinar = kuk = He was cooking dinner. = Estaba haciendo la cena.
w smell = oler, olor = smel = She was smelling the soup. = Estaba oliendo la sopa.
w burn = quemar, arder = bern = The rice was burning. = El arroz se estaba quemando.
w storm = tormenta = storm = It was raining during the storm. = Llovía durante la tormenta.
w wind = viento = uínd = The wind was blowing. = Soplaba el viento.
w dark = oscuro = dáak = It was getting dark. = Se estaba haciendo de noche.
w shout = gritar = sháut = Who was shouting? = ¿Quién estaba gritando?
w hide = esconderse = jáid = The cat was hiding. = El gato se estaba escondiendo.
w battery = batería, pila = bátri = The battery was dying. = Se estaba acabando la batería.
w afraid = asustado, con miedo = afréid = The dog was afraid. = El perro tenía miedo.
F Mum: What were you doing at nine o'clock? The house was dark! = ¿Qué estabais haciendo a las nueve? ¡La casa estaba a oscuras!
M Ben: Nothing, Mum. We were sitting in the living room. = Nada, mamá. Estábamos sentados en el salón.
F Mum: In the dark? = ¿A oscuras?
M Ben: There was a storm. The wind was blowing, and there was no light. = Había una tormenta. Soplaba el viento y no había luz.
F Mum: And what was your brother doing? = ¿Y qué estaba haciendo tu hermano?
M Ben: He was cooking with a candle. = Estaba cocinando con una vela.
F Mum: Cooking? I can smell it. Something was burning. = ¿Cocinando? Lo huelo. Algo se estaba quemando.
M Ben: Only the rice. = Solo el arroz.
F Mum: Why were you shouting? The neighbours heard you. = ¿Por qué gritabais? Os oyeron los vecinos.
M Ben: We weren't shouting. We were singing. The dog was afraid. = No gritábamos. Cantábamos. El perro tenía miedo.
F Mum: Of the storm? = ¿De la tormenta?
M Ben: No. Of the singing. It was hiding under the bed. = No. De cómo cantábamos. Estaba escondido debajo de la cama.
g What was the problem at nine o'clock? = ¿Qué problema había a las nueve? | There was no light | The dog was lost | The brothers were angry
q What was Ben's brother doing? = ¿Qué estaba haciendo el hermano de Ben? | He was cooking | He was sleeping | He was reading | 6
q What was burning? = ¿Qué se estaba quemando? | The rice | The bed | The sofa | 8
q Why was the dog hiding? = ¿Por qué se escondía el perro? | It was afraid of the singing | It was afraid of the storm | It was hungry | 12
h The wind was ___ all night. | blowing | Estuvo soplando el viento toda la noche. | *Was* + verbo en **-ing**: lo que estaba pasando. | Escribe **blow** (soplar) terminado en **-ing**
h We ___ singing, not shouting. | were | Estábamos cantando, no gritando. | Con *we* va **were**. | Escribe **was** o **were**: la que va con *we*
o The cat was hiding under the bed | El gato estaba escondido debajo de la cama. | > Era algo que duraba en ese momento: **was** + verbo en **-ing**.
t El arroz se estaba quemando. | The rice was burning / The rice was getting burnt / The rice was getting burned | *Rice* es una sola cosa: **was** + *burning*.
y What were you doing at nine o'clock last night? = ¿Qué estabas haciendo anoche a las nueve? | I was having dinner, and my sister was watching TV. = Estaba cenando, y mi hermana estaba viendo la tele.
@ a2-3b | Un perro en la autopista | Accidentes y sorpresas
w motorway = autopista = móutauei = We were driving on the motorway. = Íbamos por la autopista.
w brake = frenar, freno = bréik = The car braked suddenly. = El coche frenó de golpe.
w accident = accidente = áksident = I saw an accident. = Vi un accidente.
w cross = cruzar = kros = A dog was crossing the road. = Un perro estaba cruzando la carretera.
w catch = atrapar, coger = kach = He caught the ball. = Cogió la pelota.
w fall = caerse = fol = She fell on the ice. = Se cayó en el hielo.
w jump = saltar = champ = The cat jumped. = El gato saltó.
w run away = escaparse, huir = ran auéi = The dog ran away. = El perro se escapó.
w owner = dueño = óuna = The owner was crying. = El dueño lloraba.
w collar = collar (de perro) = kóla = It was wearing a red collar. = Llevaba un collar rojo.
w while = mientras = uáil = It rang while I was driving. = Sonó mientras conducía.
w safe = a salvo, seguro = séif = The dog is safe. = El perro está a salvo.
F Jill: Why are you late? = ¿Por qué llegas tarde?
M Mark: This is unbelievable. I was driving on the motorway when I saw a dog. = Es increíble. Iba por la autopista cuando vi un perro.
F Jill: On the motorway! = ¡En la autopista!
M Mark: Yes. It was crossing the road, so everybody braked. = Sí. Estaba cruzando la carretera, así que frenó todo el mundo.
F Jill: Was there an accident? = ¿Hubo un accidente?
M Mark: No. While I was calling the police, a woman got out of her car. = No. Mientras yo llamaba a la policía, una mujer salió de su coche.
F Jill: To catch the dog? = ¿Para coger al perro?
M Mark: Yes, but it ran away. She was running after it when she fell. = Sí, pero se escapó. Ella corría detrás cuando se cayó.
F Jill: Poor woman! = ¡Pobre mujer!
M Mark: Then I opened my car door, and the dog jumped in. = Entonces abrí la puerta de mi coche, y el perro saltó dentro.
F Jill: So where is it now? = ¿Y dónde está ahora?
M Mark: Don't be angry. It's safe. It's sleeping on our sofa. = No te enfades. Está a salvo. Está durmiendo en nuestro sofá.
g Why was Mark late? = ¿Por qué llegó tarde Mark? | He stopped for a dog | He had an accident | He forgot the time
q What was Mark doing when he saw the dog? = ¿Qué hacía Mark cuando vio al perro? | He was driving | He was running | He was sleeping | 2
q Who fell? = ¿Quién se cayó? | A woman | Mark | The dog | 8
q Where is the dog now? = ¿Dónde está el perro ahora? | On the sofa | In the car | With the police | 12
h I ___ driving when the phone rang. | was | Iba conduciendo cuando sonó el teléfono. | La acción larga va con **was** + -ing; la corta que interrumpe, en pasado simple (*rang*). | Escribe **was** o **were**: la que va con *I*
h She was running when she ___. | fell | Estaba corriendo cuando se cayó. | La caída es la acción corta: pasado simple de *fall*, **fell**. | Escribe **fall** (caerse) en pasado simple: es la acción corta
o The dog ran away while we were sleeping | El perro se escapó mientras dormíamos. | While we were sleeping the dog ran away | > Lo corto va en pasado simple (*ran away*). Lo largo, detrás de *while*, con **were** + **-ing**.
t Estaba cruzando la calle cuando vi a Ana. | I was crossing the street when I saw Ana / I was crossing the road when I saw Ana / When I saw Ana, I was crossing the street / When I saw Ana, I was crossing the road | La larga, *was crossing*. La corta, *saw*.
y What were you doing when you heard some big news? = ¿Qué estabas haciendo cuando te enteraste de una noticia importante? | I was working when my brother called me. = Estaba trabajando cuando me llamó mi hermano.
@ a2-4 | La receta secreta | Cocina
w flour = harina = fláua = We need a little flour. = Necesitamos un poco de harina.
w sugar = azúcar = shúga = There is too much sugar. = Hay demasiado azúcar.
w salt = sal = solt = Add a little salt. = Añade un poco de sal.
w butter = mantequilla = báta = How much butter? = ¿Cuánta mantequilla?
w spoon = cuchara = spúun = Use a big spoon. = Usa una cuchara grande.
w bowl = cuenco, bol = bóul = Put it in a bowl. = Ponlo en un bol.
w mix = mezclar = miks = Mix the eggs. = Mezcla los huevos.
w add = añadir = ad = Add a few nuts. = Añade unas pocas nueces.
w recipe = receta = résipi = It's an easy recipe. = Es una receta fácil.
w oven = horno = áven = The oven is hot. = El horno está caliente.
w enough = suficiente = ináf = We have enough milk. = Tenemos suficiente leche.
w sweet = dulce = suíit = It's too sweet. = Está demasiado dulce.
F Grace: Are you making a cake? Can I help? = ¿Estás haciendo una tarta? ¿Te ayudo?
M Paul: Yes, please. How many eggs do we have? = Sí, por favor. ¿Cuántos huevos tenemos?
F Grace: Only a few. Three. = Solo unos pocos. Tres.
M Paul: That's enough. How much flour is there? = Es suficiente. ¿Cuánta harina hay?
F Grace: A lot. Where is the recipe? = Mucha. ¿Dónde está la receta?
M Paul: It's in my head. It's a secret. = Está en mi cabeza. Es secreta.
F Grace: OK. How much sugar do you put in? = Vale. ¿Cuánto azúcar pones?
M Paul: A little. Two big spoonfuls. = Un poco. Dos cucharadas grandes.
F Grace: From this white bowl? = ¿De este bol blanco?
M Paul: Yes. Now mix it, please. I need to turn on the oven. = Sí. Ahora mézclalo, por favor. Tengo que encender el horno.
F Grace: Mmm, let me try it. Paul, it isn't sweet. = Mmm, déjame probarlo. Paul, no está dulce.
M Paul: Maybe there isn't enough sugar. = A lo mejor no hay suficiente azúcar.
F Grace: No. There is too much salt. = No. Hay demasiada sal.
g What is the problem with the cake? = ¿Qué problema tiene la tarta? | They used salt, not sugar | There are no eggs | The oven is broken
q How many eggs do they have? = ¿Cuántos huevos tienen? | Three | Two | Four | 3
q Where is the recipe? = ¿Dónde está la receta? | In Paul's head | In a book | In the white bowl | 6
q What was in the white bowl? = ¿Qué había en el bol blanco? | Salt | Sugar | Flour | 13
h There is too ___ salt in the soup. | much | Hay demasiada sal en la sopa. | La sal no se cuenta (*one salt, two salts*, no): **much**. | Escribe **much** o **many**: ¿la sal se cuenta?
h We don't have ___ butter. | enough | No tenemos suficiente mantequilla. | *Enough* es «suficiente» y va **delante** de la cosa. | Escribe «suficiente»
o How many spoons do we need | ¿Cuántas cucharas necesitamos? | > Las cucharas se pueden contar: **how many**. Con *sugar* sería *how much*.
t Añade un poco de harina. | Add a little flour / Add a bit of flour / Add a little bit of flour / Add some flour | La harina no se cuenta: **a little**. Con huevos sería *a few*.
y What do you need to make your favourite dish? = ¿Qué necesitas para hacer tu plato favorito? | I need a lot of tomatoes, a little salt and a few eggs. = Necesito muchos tomates, un poco de sal y unos huevos.
@ a2-5 | ¿Ciudad o campo? | Ciudad y campo
w countryside = campo (fuera de la ciudad) = kántrisaid = The countryside is quieter. = El campo es más tranquilo.
w traffic = tráfico = tráfik = The traffic is worse here. = El tráfico es peor aquí.
w clean = limpio = klíin = The air is cleaner. = El aire es más limpio.
w dirty = sucio = déerti = This street is dirtier. = Esta calle está más sucia.
w dangerous = peligroso = déinyeres = It's more dangerous at night. = Es más peligroso de noche.
w modern = moderno = módern = This flat is more modern. = Este piso es más moderno.
w wide = ancho = uáid = The road is wider. = La carretera es más ancha.
w narrow = estrecho = nárou = This street is narrower. = Esta calle es más estrecha.
w public transport = transporte público = páblik tránsport = Public transport is better in the city. = El transporte público es mejor en la ciudad.
w relaxed = relajado = rilákst = I'm more relaxed here. = Estoy más relajado aquí.
w busy = ocupado, con mucho movimiento = bísi = London is busier than York. = Londres tiene más movimiento que York.
w far = lejos = fáa = The shop is further away than the park. = La tienda está más lejos que el parque.
F Helen: So, is life in the countryside better than in the city? = Entonces, ¿la vida en el campo es mejor que en la ciudad?
M Oscar: Yes! The air is cleaner and I'm more relaxed. = ¡Sí! El aire es más limpio y estoy más relajado.
F Helen: And your house is bigger. = Y tu casa es más grande.
M Oscar: Bigger and cheaper. My old flat was as small as this kitchen. = Más grande y más barata. Mi piso de antes era tan pequeño como esta cocina.
F Helen: But the shops are further away. = Pero las tiendas están más lejos.
M Oscar: That's true. And public transport is worse. There is one bus a day. = Es verdad. Y el transporte público es peor. Hay un autobús al día.
F Helen: One! Isn't it more boring here? = ¡Uno! ¿No es más aburrido esto?
M Oscar: It's quieter, but it isn't boring. I sleep better. = Es más tranquilo, pero no es aburrido. Duermo mejor.
F Helen: What's that noise? = ¿Qué es ese ruido?
M Oscar: That's the neighbour's cockerel. It starts at four in the morning. = Es el gallo del vecino. Empieza a las cuatro de la mañana.
F Helen: Oscar, that's louder than the traffic. = Óscar, eso hace más ruido que el tráfico.
g What are they comparing? = ¿Qué están comparando? | The city and the countryside | Two kitchens | Two buses
q What is better in the countryside? = ¿Qué es mejor en el campo? | The air | Public transport | The shops | 2
q How many buses are there? = ¿Cuántos autobuses hay? | One a day | One an hour | Four a day | 6
q What is louder than the traffic? = ¿Qué hace más ruido que el tráfico? | The neighbour's cockerel | Oscar | The bus | 11
h The countryside is ___ than the city. | quieter | El campo es más tranquilo que la ciudad. | *Quiet* es corta: se añade **-er**. | Escribe «más tranquilo» usando **quiet**
h This road is more ___ than that one. | dangerous | Esta carretera es más peligrosa que esa. | *Dangerous* es larga: va con **more** delante, sin -er. | Escribe «peligrosa». *More* ya está puesto
o My flat is as big as yours | Mi piso es tan grande como el tuyo. | Yours is as big as my flat | > Para decir «tan… como»: **as** + adjetivo + **as**. El adjetivo no cambia.
t El tráfico es peor aquí. | The traffic is worse here / Traffic is worse here / The traffic here is worse / Traffic here is worse / The traffic's worse here | «Peor» es especial: **worse**, no *badder*.
y Is it better to live in a city or in the countryside? Why? = ¿Es mejor vivir en una ciudad o en el campo? ¿Por qué? | I prefer the countryside. It's quieter and cheaper than the city. = Prefiero el campo. Es más tranquilo y más barato que la ciudad.
@ a2-5b | El peor hotel del mundo | Opiniones y hoteles
w view = vistas = viú = It has the best view. = Tiene las mejores vistas.
w service = servicio = sérvis = The service was the worst. = El servicio fue el peor.
w comfortable = cómodo = kámftabol = the most comfortable bed = la cama más cómoda
w helpful = servicial, que ayuda = jélpful = the most helpful waiter = el camarero más servicial
w rude = maleducado = rúud = the rudest man in the hotel = el hombre más maleducado del hotel
w cheap = barato = chíip = the cheapest room = la habitación más barata
w noise = ruido = nóis = There was a lot of noise. = Había mucho ruido.
w pool = piscina = púul = the smallest pool in Spain = la piscina más pequeña de España
w complain = quejarse = kompléin = I want to complain. = Quiero quejarme.
w star = estrella = stáa = a five-star hotel = un hotel de cinco estrellas
w lovely = encantador, precioso = lávli = the loveliest beach = la playa más bonita
w review = reseña, opinión = riviú = I read the reviews. = Leí las opiniones.
F Kate: Hi, John. How was the hotel? = Hola, John. ¿Qué tal el hotel?
M John: It was the worst hotel in the world. = Fue el peor hotel del mundo.
F Kate: Really? The reviews were good. = ¿En serio? Las opiniones eran buenas.
M John: The room was the smallest in the city. And the most expensive! = La habitación era la más pequeña de la ciudad. ¡Y la más cara!
F Kate: And the pool? = ¿Y la piscina?
M John: My bath is bigger than that pool. = Mi bañera es más grande que esa piscina.
F Kate: Was the bed comfortable? = ¿Era cómoda la cama?
M John: The floor was more comfortable. = El suelo era más cómodo.
F Kate: Did you complain? = ¿Te quejaste?
M John: Yes, to the rudest man in the hotel. = Sí, al hombre más maleducado del hotel.
F Kate: What did he say? = ¿Qué te dijo?
M John: He said, "Sir, this isn't the hotel. This is my house." = Dijo: «Señor, esto no es el hotel. Esta es mi casa».
g Where did John really stay? = ¿Dónde se alojó John en realidad? | In a man's house | In a good hotel | On a boat
q What were the reviews like? = ¿Cómo eran las opiniones? | Good | Bad | Rude | 3
q What was the room like? = ¿Cómo era la habitación? | Small and expensive | Big and cheap | Quiet and clean | 4
q What was more comfortable than the bed? = ¿Qué era más cómodo que la cama? | The floor | The bath | The pool | 8
h It was the ___ day of the year. | worst | Fue el peor día del año. | «El peor» es **the worst**. *Worse* es «peor» al comparar dos. | Escribe «peor». *The* ya está puesto
h This is the most ___ bed in the shop. | comfortable | Esta es la cama más cómoda de la tienda. | *Comfortable* es larga: **the most** + palabra sin cambios. | Escribe «cómoda». *The most* ya está puesto
o She is the rudest person I know | Es la persona más maleducada que conozco. | > *Rude* es una palabra corta: **the rudest**, con *-est* en vez de *most*.
t Es la habitación más barata del hotel. | It's the cheapest room in the hotel / It is the cheapest room in the hotel / This is the cheapest room in the hotel / That's the cheapest room in the hotel | *Cheap* es corta: **the cheapest**. Y «del hotel» es *in the hotel*.
y What's the best place you know? Why? = ¿Cuál es el mejor sitio que conoces? ¿Por qué? | The best place I know is a small beach in Cádiz. It has the loveliest view. = El mejor sitio que conozco es una playa pequeña de Cádiz. Tiene las vistas más bonitas.
@ a2-6b | Los planes de Año Nuevo | Planes y propósitos
w plan = plan = plan = We're going to change our plans. = Vamos a cambiar los planes.
w save = ahorrar, salvar = séiv = I'm going to save money. = Voy a ahorrar dinero.
w quit = dejar (un hábito, un trabajo) = kuít = She's going to quit her job. = Va a dejar el trabajo.
w smoke = fumar, humo = smóuk = He isn't going to smoke. = No va a fumar.
w exercise = hacer ejercicio = éksesais = I'm going to exercise more. = Voy a hacer más ejercicio.
w wedding = boda = uéding = They're going to have a small wedding. = Van a hacer una boda pequeña.
w goal = objetivo, meta, gol = góul = I'm going to set three goals. = Voy a marcarme tres objetivos.
w bake = hornear = béik = We're going to bake bread. = Vamos a hacer pan.
w build = construir = bild = They're going to build a house. = Van a construir una casa.
w sell = vender = sel = I'm going to sell my car. = Voy a vender el coche.
w promise = prometer, promesa = prómis = It's a promise. = Es una promesa.
w lazy = vago, perezoso = léisi = I'm not going to be lazy. = No voy a ser vago.
F Megan: What are you going to do next year? = ¿Qué vas a hacer el año que viene?
M Rob: I'm going to change my life. = Voy a cambiar de vida.
F Megan: Again? = ¿Otra vez?
M Rob: This time it's a promise. I'm going to exercise every morning. = Esta vez es una promesa. Voy a hacer ejercicio todas las mañanas.
F Megan: At what time? = ¿A qué hora?
M Rob: At six. And I'm going to save money. = A las seis. Y voy a ahorrar.
F Megan: Are you going to sell your motorbike? = ¿Vas a vender la moto?
M Rob: No, I'm not. But I'm not going to buy takeaway coffee. = No. Pero no voy a comprar café para llevar.
F Megan: Good. And you aren't going to be lazy. = Bien. Y no vas a ser un vago.
M Rob: Never again. I'm going to start tomorrow. = Nunca más. Voy a empezar mañana.
F Megan: Tomorrow is the first of January. The gym is going to be closed. = Mañana es uno de enero. El gimnasio va a estar cerrado.
M Rob: Oh, what a pity. I'm going to sleep, then. = Oh, qué pena. Entonces voy a dormir.
g What is Rob talking about? = ¿De qué habla Rob? | His plans for next year | His old job | A trip to the gym
q What is Rob going to do every morning? = ¿Qué va a hacer Rob todas las mañanas? | Exercise | Buy coffee | Bake bread | 4
q What isn't Rob going to sell? = ¿Qué no va a vender Rob? | His motorbike | His house | His coffee | 8
q Why can't Rob go to the gym tomorrow? = ¿Por qué no puede ir Rob mañana al gimnasio? | It's going to be closed | He's going to work | It's too expensive | 11
h I'm going to ___ money this year. | save | Voy a ahorrar dinero este año. | Detrás de *going to* el verbo va sin cambios: **save**. | Escribe «ahorrar»
h She ___ going to quit her job. | is | Va a dejar el trabajo. | Con *she*, **is** + going to. | Escribe **am**, **is** o **are**: la que va con *she*
o Are you going to sell your car | ¿Vas a vender el coche? | > En la pregunta, **are** pasa delante de *you*. Después, *going to* + verbo.
t No van a construir una casa. | They aren't going to build a house / They are not going to build a house / They're not going to build a house / They won't build a house / They aren't building a house / They're not building a house | El «no» va en *are*: **aren't**. Luego *going to* + *build*.
y What are you going to do next weekend? = ¿Qué vas a hacer el fin de semana que viene? | I'm going to visit my parents, and I'm not going to work. = Voy a visitar a mis padres, y no voy a trabajar.
@ a2-6 | Dentro de cien años | Tecnología y futuro
w future = futuro = fiúcha = In the future, things will change. = En el futuro, las cosas cambiarán.
w robot = robot = róubot = A robot will do it. = Lo hará un robot.
w screen = pantalla = skríin = The screen will be bigger. = La pantalla será más grande.
w engine = motor = énchin = It won't need an engine. = No necesitará motor.
w planet = planeta = plánet = We'll live on another planet. = Viviremos en otro planeta.
w space = espacio = spéis = She'll travel to space. = Viajará al espacio.
w disappear = desaparecer = disapía = Cash will disappear. = El dinero en efectivo desaparecerá.
w cash = dinero en efectivo = kash = Will we need cash? = ¿Necesitaremos efectivo?
w smart = inteligente, listo = smáat = Phones will be smarter. = Los móviles serán más listos.
w broken = roto, estropeado = bróuken = It'll be broken by Friday. = Estará roto antes del viernes.
w probably = probablemente = próbabli = It will probably rain. = Probablemente lloverá.
w fix = arreglar = fiks = I'll fix it for you. = Yo te lo arreglo.
F Mia: Grandpa, what will life be like in a hundred years? = Abuelo, ¿cómo será la vida dentro de cien años?
M Ted: I don't know. I won't be here. = No lo sé. Yo no estaré.
F Mia: I think robots will cook and clean. = Yo creo que los robots cocinarán y limpiarán.
M Ted: Good. Your uncle will be happy. = Bien. Tu tío estará contento.
F Mia: And people will live on other planets. = Y la gente vivirá en otros planetas.
M Ted: Will there be good coffee in space? = ¿Habrá buen café en el espacio?
F Mia: Probably not. And cash will disappear. = Probablemente no. Y el dinero en efectivo desaparecerá.
M Ted: In my pocket, it always disappears. = En mi bolsillo siempre desaparece.
F Mia: Phones will be smarter than people. = Los móviles serán más listos que las personas.
M Ted: Mine is already smarter than me. And the screen is black again. = El mío ya es más listo que yo. Y la pantalla está negra otra vez.
F Mia: Give it to me. I'll fix it. = Dámelo. Yo lo arreglo.
M Ted: Is it broken? = ¿Está roto?
F Mia: No, Grandpa. You'll need to turn it on. = No, abuelo. Tendrás que encenderlo.
g What are they talking about? = ¿De qué hablan? | Life in the future | A trip to space | A new kitchen
q What will robots do? = ¿Qué harán los robots? | Cook and clean | Live on other planets | Make coffee | 3
q What will disappear? = ¿Qué desaparecerá? | Cash | Phones | Coffee | 7
q What was wrong with the phone? = ¿Qué le pasaba al móvil? | It was off | It was broken | It was old | 13
h I think it ___ rain tomorrow. | will | Creo que lloverá mañana. | Lo que crees que pasará va con **will** + verbo sin cambios. | Escribe la palabra que convierte *rain* en futuro
h Don't worry. I'll ___ your phone. | fix / repair / mend | No te preocupes. Yo te arreglo el móvil. | Detrás de *'ll* (will) el verbo va normal: **fix**. | Escribe «arreglar»
o We won't need cash in the future | No necesitaremos efectivo en el futuro. | In the future we won't need cash | > *Won't* es *will not*. Detrás va el verbo sin cambios: *need*.
t Los robots harán las tareas. | Robots will do the housework / Robots will do the chores / The robots will do the housework / Robots will do the household chores / The robots will do the chores / Robots will do the tasks / The robots will do the tasks | *Will* + verbo sin cambios: **will do**.
y What will your life be like in ten years? = ¿Cómo será tu vida dentro de diez años? | I'll live near the sea, and I'll probably have a dog. = Viviré cerca del mar y probablemente tendré un perro.
@ a2-6c | La agenda de Clara | Citas y quedadas
w diary = agenda, diario = dáieri = Let me check my diary. = Déjame mirar la agenda.
w free = libre, gratis = fríi = Are you free on Friday? = ¿Estás libre el viernes?
w dentist = dentista = déntist = I'm seeing the dentist at four. = Voy al dentista a las cuatro.
w hairdresser = peluquero, peluquería = jéadresa = She's going to the hairdresser. = Va a la peluquería.
w lunch = comida (de mediodía) = lanch = We're having lunch on Monday. = Comemos juntos el lunes.
w meet = quedar con, conocer = míit = I'm meeting Leo at six. = He quedado con Leo a las seis.
w cancel = cancelar = kánsel = They're cancelling the match. = Van a cancelar el partido.
w booked = reservado = bukt = The table is booked. = La mesa está reservada.
w tonight = esta noche = tunáit = What are you doing tonight? = ¿Qué haces esta noche?
w perhaps = quizá = pejáps = Perhaps next week. = Quizá la semana que viene.
w date = cita, fecha = déit = He's got a date tonight. = Tiene una cita esta noche.
w nervous = nervioso = nérves = I'm nervous about it. = Estoy nervioso por eso.
M Hugo: Hi, Clara. What are you doing on Thursday? = Hola, Clara. ¿Qué haces el jueves?
F Clara: I'm seeing the dentist at five. = Voy al dentista a las cinco.
M Hugo: And after that? = ¿Y después?
F Clara: I'm having dinner with my boss. = Ceno con mi jefe.
M Hugo: OK. Are you free on Friday? = Vale. ¿Estás libre el viernes?
F Clara: Let me check my diary. No, I'm meeting my sister. We're going to the hairdresser. = Déjame mirar la agenda. No, he quedado con mi hermana. Vamos a la peluquería.
M Hugo: Saturday? = ¿El sábado?
F Clara: I'm flying to Rome on Saturday morning. = Vuelo a Roma el sábado por la mañana.
M Hugo: You're very busy. = Estás muy ocupada.
F Clara: Yes. Why are you asking? = Sí. ¿Por qué lo preguntas?
M Hugo: Well, I'm a bit nervous. I'm organising your surprise party. = Bueno, estoy un poco nervioso. Estoy organizando tu fiesta sorpresa.
F Clara: Hugo! = ¡Hugo!
M Hugo: Oh. Perhaps it isn't a surprise now. = Ay. Quizá ya no sea una sorpresa.
g What does Hugo want to know? = ¿Qué quiere saber Hugo? | When Clara is free | Where Clara works | What Clara eats
q What is Clara doing on Thursday at five? = ¿Qué hace Clara el jueves a las cinco? | She's seeing the dentist | She's having dinner | She's flying | 2
q Who is Clara meeting on Friday? = ¿Con quién ha quedado Clara el viernes? | Her sister | Her boss | Hugo | 6
q What is Hugo organising? = ¿Qué está organizando Hugo? | A party | A trip to Rome | A dinner with the boss | 11
h I'm ___ Leo at six tomorrow. | meeting | He quedado con Leo mañana a las seis. | Plan ya cerrado: *am* + verbo en **-ing**. | Escribe **meet** (quedar con) terminado en **-ing**
h What ___ you doing tonight? | are | ¿Qué haces esta noche? | Con *you* va **are**, delante de la persona porque es pregunta. | Escribe **am**, **is** o **are**: la que va con *you*
o She is flying to Rome on Saturday | Vuela a Roma el sábado. | On Saturday she is flying to Rome | > Es un plan ya cerrado, con día puesto: **is** + *flying*. Con los días se usa **on**.
t Mañana comemos con Ana. | We're having lunch with Ana tomorrow / We are having lunch with Ana tomorrow / Tomorrow we're having lunch with Ana / Tomorrow we are having lunch with Ana / We're meeting Ana for lunch tomorrow | Ya está quedado: **we're having**. Comer a mediodía es *have lunch*.
y What are you doing this week? = ¿Qué planes tienes esta semana? | I'm meeting a friend on Friday, and I'm seeing the dentist on Monday. = He quedado con un amigo el viernes, y voy al dentista el lunes.
@ a2-7 | El primer día de trabajo | Trabajo y normas
w uniform = uniforme = iúnifom = You have to wear a uniform. = Tienes que llevar uniforme.
w rule = norma, regla = rúul = It's an important rule. = Es una norma importante.
w break = descanso = bréik = You have a break at eleven. = Tienes un descanso a las once.
w customer = cliente = kástoma = You must be nice to customers. = Debes ser amable con los clientes.
w manager = encargado, gerente = mánicha = You have to call the manager. = Tienes que llamar al encargado.
w shift = turno = shift = My shift starts at eight. = Mi turno empieza a las ocho.
w allowed = permitido = aláud = Phones aren't allowed. = No se permiten móviles.
w wear = llevar puesto = uéa = You don't have to wear a tie. = No hace falta llevar corbata.
w tie = corbata = tái = He's wearing a tie. = Lleva corbata.
w sign = firmar, cartel = sáin = You have to sign here. = Tienes que firmar aquí.
w on time = a la hora, puntual = on táim = You must be on time. = Tienes que ser puntual.
w wash = lavar = uósh = You must wash your hands. = Debes lavarte las manos.
F Emma: Welcome to the factory! Are you ready for your first day? = ¡Bienvenido a la fábrica! ¿Listo para tu primer día?
M Joe: Yes. What time do I have to be here? = Sí. ¿A qué hora tengo que estar aquí?
F Emma: Your shift starts at eight. You must be on time. = Tu turno empieza a las ocho. Tienes que ser puntual.
M Joe: Do I have to wear a tie? = ¿Tengo que llevar corbata?
F Emma: No, you don't have to. But you have to wear this uniform. = No, no hace falta. Pero tienes que llevar este uniforme.
M Joe: It's very yellow. = Es muy amarillo.
F Emma: And you mustn't use your phone. It isn't allowed. = Y no puedes usar el móvil. No está permitido.
M Joe: OK. When do I have a break? = Vale. ¿Cuándo tengo descanso?
F Emma: At eleven. You must wash your hands before you come back. = A las once. Debes lavarte las manos antes de volver.
M Joe: And do I have to talk to the other workers? = ¿Y tengo que hablar con los demás trabajadores?
F Emma: No, you don't. They can't answer. = No. No pueden contestar.
M Joe: Why not? = ¿Por qué no?
F Emma: They're robots, Joe. You're the only person here. = Son robots, Joe. Eres la única persona aquí.
g Where is Joe going to work? = ¿Dónde va a trabajar Joe? | In a factory | In a restaurant | In a bank
q What time does Joe's shift start? = ¿A qué hora empieza el turno de Joe? | At eight | At eleven | At nine | 3
q What doesn't Joe have to wear? = ¿Qué no tiene que llevar Joe? | A tie | A uniform | Yellow clothes | 5
q What mustn't Joe do? = ¿Qué no puede hacer Joe? | Use his phone | Have a break | Wash his hands | 7
h You don't ___ to wear a tie. | have / need | No hace falta que lleves corbata. | *Don't have to* es «no hace falta». Con *don't* se dice **have**, no *has*. | Escribe la palabra que falta para decir «no hace falta que…»
h You ___ use your phone here. It isn't allowed. | mustn't | No puedes usar el móvil aquí. No está permitido. | Está prohibido: **mustn't**. *Don't have to* solo diría que no hace falta. | Está prohibido. Escribe **mustn't** o **don't have to**
o She has to sign this paper | Tiene que firmar este papel. | > Con *she* se dice **has to**, no *have to*.
t Tienes que ser puntual. | You have to be on time / You must be on time / You need to be on time / You've got to be on time / You have to be punctual / You must be punctual | Obligación: **have to** o **must**. «Puntual» es *on time*.
y What do you have to do at work or at home? What don't you have to do? = ¿Qué tienes que hacer en el trabajo o en casa? ¿Qué no te hace falta hacer? | I have to get up at seven, but I don't have to wear a uniform. = Tengo que levantarme a las siete, pero no tengo que llevar uniforme.
@ a2-7b | No puedo dormir | Salud y consejos
w asleep = dormido = aslíip = I should be asleep. = Debería estar dormido.
w dream = sueño, soñar = dríim = I had a bad dream. = Tuve un mal sueño.
w stress = estrés = stres = Stress isn't good. = El estrés no es bueno.
w pill = pastilla = pil = You shouldn't take that pill. = No deberías tomar esa pastilla.
w relax = relajarse = riláks = You should relax. = Deberías relajarte.
w breathe = respirar = bríid = Breathe slowly. = Respira despacio.
w awake = despierto = auéik = I was awake all night. = Estuve despierto toda la noche.
w pain = dolor = péin = I have a pain in my back. = Tengo un dolor en la espalda.
w advice = consejo, consejos = adváis = That's good advice. = Es un buen consejo.
w worry = preocuparse = uóri = You shouldn't worry. = No deberías preocuparte.
w habit = costumbre, hábito = jábit = It's a bad habit. = Es una mala costumbre.
w bath = baño, bañera = báaz = You should have a hot bath. = Deberías darte un baño caliente.
M Nick: I'm so tired. I was awake all night again. = Estoy cansadísimo. Pasé otra noche despierto.
F Lucy: You should see a doctor. = Deberías ir al médico.
M Nick: I did. She said I shouldn't drink coffee. = Ya fui. Me dijo que no debería tomar café.
F Lucy: That's good advice. How many cups do you have? = Es un buen consejo. ¿Cuántas tazas tomas?
M Nick: Six. But small ones. = Seis. Pero pequeñas.
F Lucy: Nick! You should drink water. And you shouldn't look at your phone in bed. = ¡Nick! Deberías beber agua. Y no deberías mirar el móvil en la cama.
M Nick: It's a bad habit, I know. What should I do? = Es una mala costumbre, lo sé. ¿Qué debería hacer?
F Lucy: You should have a hot bath and breathe slowly. = Deberías darte un baño caliente y respirar despacio.
M Nick: Should I count sheep? = ¿Debería contar ovejas?
F Lucy: Yes, why not? = Sí, ¿por qué no?
M Nick: I did that last night. At number four hundred, one ran away. = Lo hice anoche. En la número cuatrocientos se me escapó una.
F Lucy: So? = ¿Y?
M Nick: So I was awake until six. I was looking for it. = Pues que estuve despierto hasta las seis. La estaba buscando.
g What is Nick's problem? = ¿Qué problema tiene Nick? | He can't sleep | He has a headache | He lost his phone
q What shouldn't Nick drink? = ¿Qué no debería beber Nick? | Coffee | Water | Milk | 3
q How many cups does he have? = ¿Cuántas tazas toma? | Six | Four | Two | 5
q Why was Nick awake until six? = ¿Por qué estuvo despierto Nick hasta las seis? | He was looking for a sheep | He was working | He was having a bath | 13
h You ___ drink so much coffee at night. | shouldn't / should not | No deberías tomar tanto café por la noche. | «No es buena idea»: **shouldn't** + verbo sin cambios. | Escribe «no deberías» (*you* ya está puesto)
h You should ___ a hot bath. | have / take | Deberías darte un baño caliente. | «Darse un baño» es **have** a bath. Detrás de *should* va sin cambios. | Escribe la palabra que falta para decir «darte un baño»
o You should not worry so much | No deberías preocuparte tanto. | > **Should not** + verbo sin cambios. No se dice *don't should*.
t Deberías relajarte. | You should relax / You ought to relax | *Should* + verbo, sin *to*: **should relax**.
y A friend can't sleep. What advice can you give? = Un amigo no puede dormir. ¿Qué consejos le das? | You should go to bed early, and you shouldn't use your phone at night. = Deberías acostarte pronto, y no deberías usar el móvil por la noche.
@ a2-8 | Todo listo para la boda | Fiestas y preparativos
w bride = novia (en la boda) = bráid = The bride has arrived. = La novia ha llegado.
w groom = novio (en la boda) = grúum = The groom has disappeared. = El novio ha desaparecido.
w flower = flor = fláua = Have you bought the flowers? = ¿Has comprado las flores?
w invitation = invitación = invitéishon = We've sent the invitations. = Hemos enviado las invitaciones.
w decorate = decorar = dékoreit = They've decorated the room. = Han decorado la sala.
w suit = traje = súut = He has lost his suit. = Ha perdido el traje.
w dress = vestido = dres = She has chosen a dress. = Ha elegido un vestido.
w choose = elegir = chúus = We've chosen the music. = Hemos elegido la música.
w church = iglesia = cherch = We've found a small church. = Hemos encontrado una iglesia pequeña.
w list = lista = list = I've made a list. = He hecho una lista.
w ready = listo, preparado = rédi = Is everything ready? = ¿Está todo listo?
w gift = regalo = guift = They've opened the gifts. = Han abierto los regalos.
F Sara: Tomorrow is the big day. Have you done everything on the list? = Mañana es el gran día. ¿Has hecho todo lo de la lista?
M Luke: Yes. I've bought the flowers. = Sí. He comprado las flores.
F Sara: Good. Have you called the church? = Bien. ¿Has llamado a la iglesia?
M Luke: I have. And we've decorated the room. = Sí. Y hemos decorado la sala.
F Sara: Have the guests answered? = ¿Han contestado los invitados?
M Luke: Eighty people have said yes. = Han dicho que sí ochenta personas.
F Sara: Great. And the music? = Genial. ¿Y la música?
M Luke: I've chosen forty songs. = He elegido cuarenta canciones.
F Sara: Perfect! Has your suit arrived? = ¡Perfecto! ¿Ha llegado tu traje?
M Luke: Yes, it has. It's very elegant. = Sí. Es muy elegante.
F Sara: Then everything is ready. = Entonces está todo listo.
M Luke: Yes. I've only forgotten one thing. = Sí. Solo he olvidado una cosa.
F Sara: What? = ¿Qué?
M Luke: I haven't asked you to marry me. = No te he pedido que te cases conmigo.
g What are they preparing? = ¿Qué están preparando? | A wedding | A concert | A trip
q What has Luke bought? = ¿Qué ha comprado Luke? | The flowers | A church | The songs | 2
q How many people have said yes? = ¿Cuántas personas han dicho que sí? | Eighty | Forty | Eighteen | 6
q What has Luke forgotten? = ¿Qué ha olvidado Luke? | To ask Sara to marry him | To buy a suit | To call the church | 14
h She has ___ a white dress. | chosen | Ha elegido un vestido blanco. | *Choose, chose, **chosen***: detrás de *has* va la tercera forma. | Escribe la tercera forma de **choose** (elegir), como *done* en *do, did, done*
h ___ you sent the invitations? | Have | ¿Has enviado las invitaciones? | Con *you* va **have**, delante porque es pregunta. | Es una pregunta. Escribe **have** o **has**: la que va con *you*
o We have not found a church | No hemos encontrado una iglesia. | > Con *we* se usa **have**. *Found* es el participio de *find*.
t He hecho una lista. | I've made a list / I have made a list / I've written a list / I have written a list | «Hacer una lista» es *make*: *make, made, **made***.
y What have you done today? = ¿Qué has hecho hoy? | I've worked all morning, and I've bought some food. = He trabajado toda la mañana y he comprado comida.
@ a2-8b | Nunca he montado en globo | Experiencias
w balloon = globo = balúun = Have you ever been in a balloon? = ¿Has subido alguna vez a un globo?
w climb = escalar, subir = kláim = I've never climbed a mountain. = Nunca he escalado una montaña.
w dive = bucear = dáiv = Have you ever dived? = ¿Has buceado alguna vez?
w camel = camello = kámel = He has never ridden a camel. = Nunca ha montado en camello.
w tent = tienda de campaña = tent = We've already bought a tent. = Ya hemos comprado una tienda.
w shark = tiburón = sháak = She has just seen a shark. = Acaba de ver un tiburón.
w scary = que da miedo = skéari = It was scary. = Daba miedo.
w brave = valiente = bréiv = You're very brave. = Eres muy valiente.
w height = altura = jáit = I don't like heights. = No me gustan las alturas.
w ticket = billete, entrada = tíket = I've already got the tickets. = Ya tengo las entradas.
w dinner = cena = dína = We haven't had dinner yet. = Todavía no hemos cenado.
w adventure = aventura = advéncha = It was an adventure. = Fue una aventura.
F Zoe: Have you ever been in a balloon? = ¿Has subido alguna vez a un globo?
M Max: No, never. Have you? = No, nunca. ¿Y tú?
F Zoe: Yes, twice. And I've climbed mountains and dived with sharks. = Sí, dos veces. Y he escalado montañas y he buceado con tiburones.
M Max: You're very brave. I've never done anything scary. = Eres muy valiente. Yo nunca he hecho nada que dé miedo.
F Zoe: Never? Have you ever slept in a tent? = ¿Nunca? ¿Has dormido alguna vez en una tienda de campaña?
M Max: In my garden. It rained, and I went inside. = En mi jardín. Llovió, y me metí en casa.
F Zoe: Well, I've just bought two balloon tickets. = Pues acabo de comprar dos billetes de globo.
M Max: For you and your sister? = ¿Para ti y tu hermana?
F Zoe: No. For you and me. I've already paid. = No. Para ti y para mí. Ya he pagado.
M Max: But I don't like heights! = ¡Pero no me gustan las alturas!
F Zoe: You haven't tried it yet. = Todavía no lo has probado.
M Max: Can we have dinner first? = ¿Podemos cenar primero?
F Zoe: Of course. The restaurant is in the balloon. = Claro. El restaurante está en el globo.
g What does Zoe want to do? = ¿Qué quiere hacer Zoe? | Go up in a balloon with Max | Sleep in Max's garden | Buy a tent
q How many times has Zoe been in a balloon? = ¿Cuántas veces ha subido Zoe a un globo? | Twice | Once | Never | 3
q Where has Max slept in a tent? = ¿Dónde ha dormido Max en una tienda? | In his garden | On a mountain | On a beach | 6
q What has Zoe just done? = ¿Qué acaba de hacer Zoe? | She has bought two tickets | She has had dinner | She has seen a shark | 7
h Have you ___ ridden a camel? | ever | ¿Has montado alguna vez en camello? | En preguntas, «alguna vez» es **ever** y va delante de la tercera forma. | Escribe «alguna vez»
h I haven't bought the tickets ___. | yet | Todavía no he comprado las entradas. | «Todavía no» es *haven't* … **yet**, con *yet* al final. | Escribe la palabra que, al final, significa «todavía»
o She has just seen a shark | Acaba de ver un tiburón. | > «Acaba de» se dice **has just** + participio (*seen*).
t Nunca he buceado. | I've never dived / I have never dived / I've never been diving / I have never been diving / I've never been scuba diving | **Never** va entre *have* y la tercera forma, y el verbo va sin *not*.
y What have you never done? What have you already done this year? = ¿Qué no has hecho nunca? ¿Qué has hecho ya este año? | I've never been in a balloon, but I've already visited two countries. = Nunca he subido a un globo, pero ya he visitado dos países.
@ a2-9 | Quiero dejar de roncar | Aficiones y decisiones
w knit = tejer, hacer punto = nit = My aunt loves knitting. = A mi tía le encanta hacer punto.
w fish = pescar = fish = He enjoys fishing. = Le gusta pescar.
w draw = dibujar = dro = I want to draw better. = Quiero dibujar mejor.
w decide = decidir = disáid = We decided to go. = Decidimos ir.
w hope = esperar (tener esperanza) = jóup = I hope to see you. = Espero verte.
w avoid = evitar = avóid = You should avoid eating late. = Deberías evitar cenar tarde.
w practise = practicar = práktis = I practise speaking every day. = Practico todos los días hablando.
w miss = echar de menos, perder = mis = I miss living there. = Echo de menos vivir allí.
w offer = ofrecer(se) = ófa = She offered to help. = Se ofreció a ayudar.
w refuse = negarse = rifiúus = He refused to leave. = Se negó a irse.
w snore = roncar = snor = My dog can't stop snoring. = Mi perro no puede dejar de roncar.
w class = clase = kláas = I started going to a class. = Empecé a ir a una clase.
F Iris: I've decided to learn something new this year. = He decidido aprender algo nuevo este año.
M Alan: Good idea. What do you want to do? = Buena idea. ¿Qué quieres hacer?
F Iris: I'd like to start drawing. I've always enjoyed looking at paintings. = Me gustaría empezar a dibujar. Siempre me ha gustado mirar cuadros.
M Alan: There's a class on Mondays. I offered to help the teacher. = Hay una clase los lunes. Me ofrecí a ayudar al profesor.
F Iris: Do you like drawing? = ¿Te gusta dibujar?
M Alan: No, I hate drawing. = No, odio dibujar.
F Iris: Then why did you decide to go? = Entonces, ¿por qué decidiste ir?
M Alan: I needed to sit down for two hours. = Necesitaba sentarme dos horas.
F Iris: To sit down? = ¿Sentarte?
M Alan: Yes. I'm the model. I'm very good at doing nothing. = Sí. Soy el modelo. Se me da muy bien no hacer nada.
F Iris: Ha! I hope to draw you one day. = ¡Ja! Espero dibujarte algún día.
M Alan: Great. But I can't stop snoring. = Genial. Pero no puedo dejar de roncar.
g What does Iris want to learn? = ¿Qué quiere aprender Iris? | To draw | To knit | To fish
q When is the class? = ¿Cuándo es la clase? | On Mondays | On Fridays | Every day | 4
q What does Alan think about drawing? = ¿Qué opina Alan de dibujar? | He hates it | He loves it | He's very good at it | 6
q What does Alan do in the class? = ¿Qué hace Alan en la clase? | He's the model | He's the teacher | He's a student | 10
h She offered ___ me with the boxes. (help) | to help | Se ofreció a ayudarme con las cajas. | Detrás de *offer* va **to** + verbo: *offer to help*. | Escribe **help** (ayudar) como lo pide *offer*: con *to* o con *-ing*
h He can't stop ___. (snore) | snoring | No puede dejar de roncar. | Detrás de *stop* (dejar de) va **-ing**, y *snore* pierde la e. | Escribe **snore** (roncar) como lo pide *stop*: con *to* o con *-ing*
o I hope to see you soon | Espero verte pronto. | > Detrás de *hope* va **to** + verbo: *hope **to see***.
t Hemos decidido ir a la clase. | We've decided to go to the class / We have decided to go to the class / We decided to go to the class / We've decided to go to class / We have decided to go to class / We decided to go to class | *Decide* pide **to**: *decide to go*.
y What do you enjoy doing? What do you want to learn? = ¿Qué te gusta hacer? ¿Qué quieres aprender? | I enjoy cooking, and I want to learn to swim. = Me gusta cocinar, y quiero aprender a nadar.
`;
