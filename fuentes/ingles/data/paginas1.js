// Páginas de libro de A1. Mismo formato que paginas.js. Van después de las de A2 para no cambiar las fichas ya guardadas
const PAGINAS1=`
@ a1-1 | La clase de idiomas | Países y datos personales
w country = país = cántri = Spain is my country. = España es mi país.
w city = ciudad = síti = London is a big city. = Londres es una ciudad grande.
w Spanish = español, española = spánish = I'm Spanish. = Soy español.
w English = inglés, inglesa = ínglish = She is English. = Ella es inglesa.
w Italian = italiano, italiana = itálian = The pizza is Italian. = La pizza es italiana.
w student = estudiante = stiúdent = We are students. = Somos estudiantes.
w teacher = profesor, profesora = tíicha = He is my teacher. = Es mi profesor.
w nurse = enfermero, enfermera = ners = My sister is a nurse. = Mi hermana es enfermera.
w married = casado, casada = márid = I'm married. = Estoy casado.
w single = soltero, soltera = síngol = He is single. = Está soltero.
w surname = apellido = sérneim = My surname is Ruiz. = Mi apellido es Ruiz.
w wrong = equivocado, incorrecto = rong = This is the wrong street. = Esta es la calle equivocada.
F Julia: Hello! Are you a new student? = ¡Hola! ¿Eres un estudiante nuevo?
M Marco: Yes, I am. My name is Marco. = Sí. Me llamo Marco.
F Julia: Nice to meet you, Marco. I'm Julia. What's your surname? = Encantada, Marco. Soy Julia. ¿Cuál es tu apellido?
M Marco: It's Rossi. I'm Italian. = Es Rossi. Soy italiano.
F Julia: Are you from Rome? = ¿Eres de Roma?
M Marco: No, I'm not. I'm from a small city near Milan. Are you English? = No. Soy de una ciudad pequeña cerca de Milán. ¿Tú eres inglesa?
F Julia: No, I'm Spanish. My husband is English. He's a nurse. = No, soy española. Mi marido es inglés. Es enfermero.
M Marco: Oh, you're married. I'm single. Is the teacher nice? = Ah, estás casada. Yo estoy soltero. ¿La profesora es maja?
F Julia: Yes, she is. She's very nice. = Sí. Es muy maja.
M Marco: And is it a good English class? = ¿Y es una buena clase de inglés?
F Julia: English? No, Marco. This is a Chinese class! = ¿De inglés? No, Marco. ¡Esta es una clase de chino!
M Marco: Oh no. I'm in the wrong class! = Ay, no. ¡Estoy en la clase equivocada!
g What is Marco's problem? = ¿Qué problema tiene Marco? | He is in the wrong class | He is late | He is tired
q Where is Marco from? = ¿De dónde es Marco? | Italy | Spain | England | 4
q Is Julia's husband a teacher? = ¿El marido de Julia es profesor? | No, he's a nurse | Yes, he is | No, he's a student | 7
q Who is single? = ¿Quién está soltero? | Marco | Julia | The teacher | 8
h My sister ___ a nurse. | is | Mi hermana es enfermera. | «Mi hermana» es una sola persona (*she*), así que va con **is**. | Escribe am, is o are
h They ___ Spanish. | are | Ellos son españoles. | Con *they* va siempre **are**. | Escribe am, is o are
o I am not married | No estoy casado. | > Para negar, **not** va detrás del verbo: *I am **not***.
t Somos estudiantes. | We are students / We're students | Con *we* va **are**, y *students* lleva **s** porque son varios.
y What's your name? Where are you from? = ¿Cómo te llamas? ¿De dónde eres? | My name is Ana. I'm from Seville, and I'm single. = Me llamo Ana. Soy de Sevilla y estoy soltera.
@ a1-2 | El avión va con retraso | Trabajos
w doctor = médico, médica = dócta = He is a doctor. = Es médico.
w actor = actor = ákta = He is an actor. = Es actor.
w engineer = ingeniero, ingeniera = enchinía = She is an engineer. = Es ingeniera.
w artist = artista = áatist = My friend is an artist. = Mi amigo es artista.
w chef = chef, cocinero = shef = The chef is English. = El cocinero es inglés.
w pilot = piloto = páilot = The pilot is here. = El piloto está aquí.
w farmer = agricultor, agricultora = fáama = Her father is a farmer. = Su padre es agricultor.
w vet = veterinario, veterinaria = vet = I'm a vet. = Soy veterinario.
w hospital = hospital = jóspitol = The hospital is near my house. = El hospital está cerca de mi casa.
w restaurant = restaurante = réstront = It's a good restaurant. = Es un buen restaurante.
w airport = aeropuerto = érport = We are at the airport. = Estamos en el aeropuerto.
w plane = avión = pléin = The plane is late. = El avión va con retraso.
M Peter: Is this the plane to Madrid? = ¿Este es el avión a Madrid?
F Carmen: Yes, it is. But it's late. = Sí. Pero va con retraso.
M Peter: Oh no. Are you from Madrid? = Vaya. ¿Eres de Madrid?
F Carmen: Yes, I am. I'm a doctor in a hospital there. And you? = Sí. Soy médica en un hospital de allí. ¿Y tú?
M Peter: I'm an actor. = Yo soy actor.
F Carmen: An actor! Are you famous? = ¡Actor! ¿Eres famoso?
M Peter: No, I'm not. I'm also a waiter in a restaurant. = No. También soy camarero en un restaurante.
F Carmen: And the man with the hat? Is he a chef? = ¿Y el hombre del gorro? ¿Es cocinero?
M Peter: No, he isn't. He's the pilot! = No. ¡Es el piloto!
F Carmen: The pilot? But he's asleep! = ¿El piloto? ¡Pero si está dormido!
M Peter: Yes. And the plane is late! = Sí. ¡Y el avión va con retraso!
g Why is the plane late? = ¿Por qué va con retraso el avión? | The pilot is asleep | The weather is bad | The doctor is not there
q What is Carmen's job? = ¿En qué trabaja Carmen? | She is a doctor | She is an actor | She is a pilot | 4
q Is Peter famous? = ¿Peter es famoso? | No, he isn't | Yes, he is | No, she isn't | 7
q Who is the man with the hat? = ¿Quién es el hombre del gorro? | The pilot | A chef | A farmer | 9
h She is ___ engineer. | an | Es ingeniera. | *Engineer* empieza por sonido de vocal: **an**. | Escribe a, an o the
h He is ___ pilot of this plane. | the | Es el piloto de este avión. | Solo hay un piloto y sabemos cuál es: **the**. | Escribe a, an o the
o My uncle is a farmer | Mi tío es agricultor. | > Con los trabajos, en inglés hace falta **a**: *a farmer*. En español no decimos «un».
t Soy artista. | I am an artist / I'm an artist | Los trabajos llevan **a** o **an**. *Artist* empieza por vocal: **an**.
y What's your job? Where is your work? = ¿En qué trabajas? ¿Dónde está tu trabajo? | I'm a waiter. My work is in a small restaurant. = Soy camarero. Mi trabajo está en un restaurante pequeño.
@ a1-2b | La caja del abuelo | Personas y objetos
w box = caja = box = The box is very old. = La caja es muy vieja.
w watch = reloj de pulsera = uóch = It's a nice watch. = Es un reloj bonito.
w glasses = gafas = gláasis = My glasses are new. = Mis gafas son nuevas.
w toy = juguete = toi = The toys are for the baby. = Los juguetes son para el bebé.
w child = niño, niña, hijo = cháild = The child is six. = El niño tiene seis años.
w man = hombre = man = The man is tall. = El hombre es alto.
w woman = mujer = wúman = The woman is English. = La mujer es inglesa.
w person = persona = pérson = She is a nice person. = Es una persona maja.
w pencil = lápiz = pénsil = The pencils are blue. = Los lápices son azules.
w umbrella = paraguas = ambréla = It's a red umbrella. = Es un paraguas rojo.
w camera = cámara de fotos = cámra = The camera is very good. = La cámara es muy buena.
w photo = foto = fóutou = It's a photo of my family. = Es una foto de mi familia.
F Ellie: What's in the box, Grandpa? = ¿Qué hay en la caja, abuelo?
M Fred: My old things. Look, two watches and a camera. = Mis cosas viejas. Mira, dos relojes y una cámara.
F Ellie: Are the watches good? = ¿Son buenos los relojes?
M Fred: No, they're toys. And here are my school pencils. = No, son juguetes. Y aquí están mis lápices del colegio.
F Ellie: Who are the children in the photo? = ¿Quiénes son los niños de la foto?
M Fred: My three brothers and two friends. = Mis tres hermanos y dos amigos.
F Ellie: And the two women? = ¿Y las dos mujeres?
M Fred: My mother and my aunt. The men are farmers. = Mi madre y mi tía. Los hombres son agricultores.
F Ellie: And where are you? = ¿Y dónde estás tú?
M Fred: I'm not in the photo. = Yo no salgo en la foto.
F Ellie: Why not? = ¿Por qué no?
M Fred: Because it's my camera! = ¡Porque es mi cámara!
g What is in the box? = ¿Qué hay en la caja? | Grandpa's old things | New toys for Ellie | Food for the family
q How many watches are in the box? = ¿Cuántos relojes hay en la caja? | Two | Three | One | 2
q Who are the two women? = ¿Quiénes son las dos mujeres? | His mother and his aunt | His sisters | Two farmers | 8
q Why isn't Grandpa in the photo? = ¿Por qué no sale el abuelo en la foto? | It's his camera | He is a baby | He is late | 12
h The two ___ are in the shop. (woman) | women | Las dos mujeres están en la tienda. | *Woman* cambia por dentro: una *woman*, dos **women**. | Escribe **woman** (mujer) en plural
h My three ___ are at school. (child) | children | Mis tres hijos están en el colegio. | *Child* es especial: un *child*, tres **children**. | Escribe **child** (hijo) en plural
o The watches are in the box | Los relojes están en la caja. | > *Watch* acaba en **ch**, así que en plural lleva **-es**: *watches*.
t Las gafas son nuevas. | The glasses are new | *Glasses* va siempre en plural: **are**, no *is*.
y What's in your bag today? = ¿Qué llevas hoy en el bolso o en la mochila? | My keys, my phone and two pencils. = Mis llaves, mi móvil y dos lápices.
@ a1-3 | La bufanda más bonita | Ropa y precios
w jacket = chaqueta = chákit = This jacket is new. = Esta chaqueta es nueva.
w jeans = vaqueros = chíins = These jeans are blue. = Estos vaqueros son azules.
w boots = botas = buuts = Those boots are nice. = Esas botas son bonitas.
w scarf = bufanda = scáaf = This scarf is red. = Esta bufanda es roja.
w gloves = guantes = glavs = These gloves are black. = Estos guantes son negros.
w belt = cinturón = belt = That belt is old. = Ese cinturón es viejo.
w size = talla = sáis = What size is this? = ¿Qué talla es esta?
w big = grande = big = This coat is very big. = Este abrigo es muy grande.
w small = pequeño = smóol = Those shoes are small. = Esos zapatos son pequeños.
w expensive = caro = ikspénsiv = That dress is expensive. = Ese vestido es caro.
w price = precio = práis = The price is good. = El precio está bien.
w beautiful = precioso = biútiful = This is a beautiful hat. = Este sombrero es precioso.
F Rosa: Excuse me. How much is this jacket? = Perdone. ¿Cuánto cuesta esta chaqueta?
M Tim: That jacket is ninety pounds. = Esa chaqueta cuesta noventa libras.
F Rosa: Oh, it's expensive. And these boots? = Uy, es cara. ¿Y estas botas?
M Tim: Those boots are eighty pounds. = Esas botas cuestan ochenta libras.
F Rosa: And the gloves? What's the price? = ¿Y los guantes? ¿Qué precio tienen?
M Tim: These gloves are five pounds. = Estos guantes cuestan cinco libras.
F Rosa: But they're very small! = ¡Pero son muy pequeños!
M Tim: Yes. They're for children. = Sí. Son para niños.
F Rosa: And that scarf? It's beautiful! = ¿Y esa bufanda? ¡Es preciosa!
M Tim: This scarf? I'm sorry. = ¿Esta bufanda? Lo siento.
F Rosa: Is it expensive too? = ¿También es cara?
M Tim: No. It's my scarf! = No. ¡Es mi bufanda!
g Where are they? = ¿Dónde están? | In a shop | In a restaurant | In a school
q How much are the boots? = ¿Cuánto cuestan las botas? | Eighty pounds | Ninety pounds | Five pounds | 4
q What is the problem with the gloves? = ¿Qué problema tienen los guantes? | They are small | They are expensive | They are old | 7
q Is the scarf for sale? = ¿La bufanda está en venta? | No, it's Tim's scarf | Yes, it's ten pounds | No, it's for children | 12
h ___ boots here are new. | These | Estas botas de aquí son nuevas. | Están cerca (*here*) y son más de una: **these**. | Escribe this, that, these o those
h ___ hat there is beautiful. | That | Aquel sombrero de allí es precioso. | Está lejos (*there*) y es uno solo: **that**. | Escribe this, that, these o those
o How much is that belt | ¿Cuánto cuesta ese cinturón? | > Para preguntar el precio: **how much** + *is* + la cosa.
t Estas botas son caras. | These boots are expensive | *Boots* es plural: **these** y **are**.
y Look at your clothes. What colour are they? = Mira tu ropa. ¿De qué color es? | This T-shirt is white, and these shoes are black. = Esta camiseta es blanca y estos zapatos son negros.
@ a1-3b | La foto de familia | Familia y aspecto
w hair = pelo = jéa = Her hair is black. = Tiene el pelo negro.
w eyes = ojos = áis = His eyes are blue. = Tiene los ojos azules.
w beard = barba = bíad = My father's beard is white. = La barba de mi padre es blanca.
w moustache = bigote = mustáash = His moustache is very big. = Su bigote es muy grande.
w long = largo = long = Your hair is long. = Tienes el pelo largo.
w short = corto, bajo = short = My hair is short. = Tengo el pelo corto.
w curly = rizado = kérli = Her hair is curly. = Tiene el pelo rizado.
w blond = rubio = blond = Their baby is blond. = Su bebé es rubio.
w grandmother = abuela = gránmada = My grandmother's name is Rosa. = Mi abuela se llama Rosa.
w grandfather = abuelo = gránfaada = Her grandfather is tall. = Su abuelo es alto.
w twins = gemelos, gemelas = tuíns = My cousins are twins. = Mis primas son gemelas.
w pet = mascota = pet = Our pet is a cat. = Nuestra mascota es un gato.
M Owen: Is this your family? = ¿Esta es tu familia?
F Lily: Yes. This is my grandmother. Her name is Betty. = Sí. Esta es mi abuela. Se llama Betty.
M Owen: Her hair is beautiful. It's very long. = Tiene un pelo precioso. Es muy largo.
F Lily: And those are my brothers, Sam and Max. = Y esos son mis hermanos, Sam y Max.
M Owen: Are they twins? = ¿Son gemelos?
F Lily: Yes, they are. Sam's hair is curly, and Max's hair is short. = Sí. Sam tiene el pelo rizado y Max lo tiene corto.
M Owen: And who's that man? = ¿Y quién es ese hombre?
F Lily: That's my grandfather. His eyes are blue. = Es mi abuelo. Tiene los ojos azules.
M Owen: And is this your father? His beard is very long! = ¿Y este es tu padre? ¡Qué barba más larga!
F Lily: No, that's not my father. = No, ese no es mi padre.
M Owen: Is he your uncle? = ¿Es tu tío?
F Lily: No, Owen. It's our dog! = No, Owen. ¡Es nuestro perro!
g What is in the photo? = ¿Qué hay en la foto? | Lily's family | Owen's friends | A new school
q Who are twins? = ¿Quiénes son gemelos? | Sam and Max | Lily and Owen | Betty and Max | 6
q What colour are the grandfather's eyes? = ¿De qué color son los ojos del abuelo? | Blue | Black | Green | 8
q Who is the "man" with the long beard? = ¿Quién es el «hombre» de la barba larga? | The dog | Lily's father | Lily's uncle | 12
h My ___ eyes are green. (mother) | mother's | Los ojos de mi madre son verdes. | En inglés va primero la persona con **'s** y después la cosa: *my mother**'s** eyes*. | Escribe **mother** (madre) para decir «de mi madre»
h This is my sister. ___ hair is curly. | Her | Esta es mi hermana. Su pelo es rizado. | El pelo es de ella: **her**. Si fuera de él, sería *his*. | Escribe «su» (de ella)
o Our grandfather's beard is white | La barba de nuestro abuelo es blanca. | > Primero de quién es (*our grandfather's*) y después la cosa (*beard*).
t Sus ojos (de él) son azules. | His eyes are blue | Los ojos son de él: **his**. Si fueran de ella, *her*.
y What are your mother's eyes and hair like? = ¿Cómo son los ojos y el pelo de tu madre? | My mother's eyes are green, and her hair is short. = Mi madre tiene los ojos verdes y el pelo corto.
@ a1-4 | Un piso muy tranquilo | La casa
w balcony = balcón, terraza = bálconi = There is a small balcony. = Hay un balcón pequeño.
w shower = ducha = sháua = There is a shower in the bathroom. = Hay una ducha en el baño.
w sofa = sofá = sóufa = There are two sofas. = Hay dos sofás.
w shelf = estante, balda = shelf = There is a book on the shelf. = Hay un libro en el estante.
w cupboard = armario de cocina = cábod = The plates are in the cupboard. = Los platos están en el armario.
w mirror = espejo = míra = There is a big mirror here. = Aquí hay un espejo grande.
w lamp = lámpara = lamp = Is there a lamp in the bedroom? = ¿Hay una lámpara en el dormitorio?
w garage = garaje = gáraash = There isn't a garage. = No hay garaje.
w heating = calefacción = jíitin = Is there heating in the house? = ¿Hay calefacción en la casa?
w mouse = ratón = máus = There is a mouse in the kitchen! = ¡Hay un ratón en la cocina!
w building = edificio = bílding = It's an old building. = Es un edificio viejo.
w roof = tejado = ruuf = There is a cat on the roof. = Hay un gato en el tejado.
M Martin: Hello! This is the flat. = ¡Hola! Este es el piso.
F Paula: It's small. Is there a bathroom? = Es pequeño. ¿Hay baño?
M Martin: Yes, there is. There's a shower and a mirror. = Sí. Hay una ducha y un espejo.
F Paula: Are there two bedrooms? = ¿Hay dos dormitorios?
M Martin: No, there aren't. There's one, but there's a big sofa. = No. Hay uno, pero hay un sofá grande.
F Paula: And is there a balcony? = ¿Y hay balcón?
M Martin: No, there isn't. But the roof is beautiful. = No. Pero el tejado es precioso.
F Paula: Is there a garage? = ¿Hay garaje?
M Martin: No, there isn't. But it's a very quiet building. = No. Pero es un edificio muy tranquilo.
F Paula: Quiet? There's a mouse on that shelf! = ¿Tranquilo? ¡Hay un ratón en ese estante!
M Martin: Oh, that's Percy. He's very quiet too. = Ah, ese es Percy. También es muy tranquilo.
F Paula: Goodbye, Martin. Goodbye, Percy. = Adiós, Martin. Adiós, Percy.
g What is the problem with the flat? = ¿Qué problema tiene el piso? | There is a mouse | There isn't a sofa | There isn't a bathroom
q How many bedrooms are there? = ¿Cuántos dormitorios hay? | One | Two | Three | 5
q Is there a balcony? = ¿Hay balcón? | No, there isn't | Yes, there is | Yes, there are | 7
q Who is Percy? = ¿Quién es Percy? | The mouse | The neighbour | Martin's brother | 11
h There ___ two lamps in the bedroom. | are | Hay dos lámparas en el dormitorio. | Son dos, así que «hay» se dice **there are**. | Escribe is o are
h Is ___ a mirror in the bathroom? | there | ¿Hay un espejo en el baño? | Para preguntar «¿hay?» se da la vuelta: **is there**. | Escribe la palabra que falta para decir «¿hay?»
o There is a cat on the roof | Hay un gato en el tejado. | On the roof there is a cat | > «Hay» con una sola cosa es **there is**.
t No hay garaje. | There isn't a garage / There is not a garage / There's not a garage / There's no garage / There is no garage | «No hay» con una cosa es **there isn't a**. En español no decimos «un», pero en inglés el **a** hace falta.
y What is there in your living room? = ¿Qué hay en tu salón? | There's a big sofa, and there are two lamps. = Hay un sofá grande y hay dos lámparas.
@ a1-4b | La nevera vacía | Comida
w pasta = pasta = pásta = There's some pasta. = Hay algo de pasta.
w lemon = limón = lémon = There are some lemons. = Hay limones.
w garlic = ajo = gáalik = There isn't any garlic. = No hay ajo.
w oil = aceite = óil = There's some oil in the bottle. = Hay aceite en la botella.
w soup = sopa = suup = There's some hot soup. = Hay sopa caliente.
w ham = jamón = jam = Is there any ham? = ¿Hay jamón?
w yoghurt = yogur = yógat = There's a yoghurt in the fridge. = Hay un yogur en la nevera.
w carrot = zanahoria = cárot = There are some carrots. = Hay zanahorias.
w honey = miel = jáni = There isn't any honey. = No hay miel.
w biscuit = galleta = bískit = Are there any biscuits? = ¿Hay galletas?
w hungry = con hambre = jángri = I'm hungry. = Tengo hambre.
w thirsty = con sed = zérsti = I'm thirsty. = Tengo sed.
M Luis: I'm hungry. Is there any food? = Tengo hambre. ¿Hay algo de comida?
F Amy: Is there any ham in the fridge? = ¿Hay jamón en la nevera?
M Luis: No, there isn't. There's a lemon and a yoghurt. = No. Hay un limón y un yogur.
F Amy: Are there any eggs? = ¿Hay huevos?
M Luis: No, there aren't any eggs. = No, no hay huevos.
F Amy: And in the cupboard? = ¿Y en el armario?
M Luis: There's some pasta, some oil and some garlic. = Hay pasta, aceite y ajo.
F Amy: Perfect! Pasta with garlic. = ¡Perfecto! Pasta con ajo.
M Luis: Oh no. There isn't any water! = Ay, no. ¡No hay agua!
F Amy: No water? Why not? = ¿No hay agua? ¿Por qué?
M Luis: Because the water bill is here, under the biscuits. = Porque la factura del agua está aquí, debajo de las galletas.
F Amy: Are there any biscuits? Dinner is ready! = ¿Hay galletas? ¡Pues la cena está lista!
g What is Luis and Amy's problem? = ¿Qué problema tienen Luis y Amy? | They are hungry | They are late | They are cold
q What is in the fridge? = ¿Qué hay en la nevera? | A lemon and a yoghurt | Some ham | Some eggs | 3
q Is there any pasta? = ¿Hay pasta? | Yes, there is | No, there isn't | No, there aren't | 7
q Where is the water bill? = ¿Dónde está la factura del agua? | Under the biscuits | In the fridge | In the bottle | 11
h There isn't ___ garlic. | any | No hay ajo. | En las frases con *not* va **any**. | Escribe some o any
h There are ___ carrots in the bag. | some | Hay zanahorias en la bolsa. | En las frases que afirman va **some**. | Escribe some o any
o Are there any biscuits | ¿Hay galletas? | > En las preguntas va **any**. Las galletas son varias: **are there**.
t Hay miel. | There is some honey / There's some honey / There is honey / There's honey | La miel no se cuenta: **there is** + **some**.
y What food is there in your fridge? What isn't there? = ¿Qué comida hay en tu nevera? ¿Qué no hay? | There's some cheese, and there are some tomatoes. There isn't any milk. = Hay queso y hay tomates. No hay leche.
@ a1-4c | ¿Dónde está el gato? | Objetos de casa
w door = puerta = dóor = The cat is next to the door. = El gato está al lado de la puerta.
w desk = escritorio = desk = The books are on the desk. = Los libros están en el escritorio.
w computer = ordenador = compiúta = The computer is on the table. = El ordenador está en la mesa.
w clock = reloj de pared = clok = There's a clock on the wall. = Hay un reloj en la pared.
w drawer = cajón = dróo = The keys are in the drawer. = Las llaves están en el cajón.
w pocket = bolsillo = pókit = My phone is in my pocket. = Tengo el móvil en el bolsillo.
w basket = cesta = báaskit = The apples are in the basket. = Las manzanas están en la cesta.
w curtain = cortina = kérten = The curtains are green. = Las cortinas son verdes.
w picture = cuadro, dibujo = píkcha = The picture is on the wall. = El cuadro está en la pared.
w behind = detrás de = bijáind = The bag is behind the chair. = El bolso está detrás de la silla.
w between = entre = bituín = I'm between Ana and Luis. = Estoy entre Ana y Luis.
w in front of = delante de = in front ov = The car is in front of the house. = El coche está delante de la casa.
F Olga: Tom! Where's the cat? = ¡Tom! ¿Dónde está el gato?
M Tom: I'm not sure. Is he on the sofa? = No estoy seguro. ¿Está en el sofá?
F Olga: No, he isn't. And he isn't under the bed. = No. Y no está debajo de la cama.
M Tom: Is he behind the curtain? = ¿Está detrás de la cortina?
F Olga: No. Your shoes are behind the curtain. = No. Detrás de la cortina están tus zapatos.
M Tom: And in the basket next to the door? = ¿Y en la cesta que está al lado de la puerta?
F Olga: No. There's only a towel in the basket. = No. En la cesta solo hay una toalla.
M Tom: Is he between the desk and the wall? = ¿Está entre el escritorio y la pared?
F Olga: No, he isn't. Oh, Tom, where is he? = No. Ay, Tom, ¿dónde está?
M Tom: Olga, what's that on your head? Is it a new hat? = Olga, ¿qué llevas en la cabeza? ¿Es un sombrero nuevo?
F Olga: A hat? No, it's the cat! = ¿Un sombrero? ¡No, es el gato!
g What is Olga's problem? = ¿Qué problema tiene Olga? | The cat isn't there | The hat is old | The sofa is dirty
q What is behind the curtain? = ¿Qué hay detrás de la cortina? | Tom's shoes | A picture | A towel | 5
q Where is the basket? = ¿Dónde está la cesta? | Next to the door | Under the bed | On the desk | 6
q Where is the cat? = ¿Dónde está el gato? | On Olga's head | On the sofa | In the basket | 11
h The clock is ___ the wall. | on | El reloj está en la pared. | Toca la pared por fuera: **on**. | Escribe in, on o under
h The keys are ___ the drawer. | in | Las llaves están dentro del cajón. | Están dentro: **in**. | Escribe in, on o under
o The desk is next to the window | El escritorio está al lado de la ventana. | > «Al lado de» es **next to**. No olvides el *to*.
t El móvil está debajo de la silla. | The phone is under the chair / The phone's under the chair / The mobile is under the chair | «Debajo de» es **under**, sin *of*.
y Where is your phone now? And your keys? = ¿Dónde está ahora tu móvil? ¿Y tus llaves? | My phone is on the table, and my keys are in my bag. = Mi móvil está en la mesa y mis llaves están en el bolso.
@ a1-5 | La siesta del panadero | Rutinas
w start = empezar = stáat = I start work at nine. = Empiezo a trabajar a las nueve.
w finish = terminar = fínish = She finishes at five. = Ella termina a las cinco.
w open = abrir = óupen = The shop opens at ten. = La tienda abre a las diez.
w close = cerrar = clóus = My father closes the door. = Mi padre cierra la puerta.
w afternoon = tarde (de doce a seis) = aaftanúun = I work in the afternoon. = Trabajo por la tarde.
w evening = tarde-noche (desde las seis) = íivnin = We eat in the evening. = Comemos al final de la tarde.
w radio = radio = réidiou = The radio is in the kitchen. = La radio está en la cocina.
w listen = escuchar = lísen = I listen to music. = Escucho música.
w nap = siesta = nap = I have a nap after lunch. = Me echo la siesta después de comer.
w together = juntos = tuguéda = We eat together. = Comemos juntos.
w alone = solo = alóun = She lives alone. = Vive sola.
w baker = panadero, panadera = béika = A baker gets up early. = Un panadero se levanta temprano.
F Kim: Your job is hard, Pedro. You get up at three! = Tu trabajo es duro, Pedro. ¡Te levantas a las tres!
M Pedro: Yes. I'm a baker. I start work at four. = Sí. Soy panadero. Empiezo a trabajar a las cuatro.
F Kim: At four! And the shop? = ¡A las cuatro! ¿Y la tienda?
M Pedro: My wife opens the shop at seven. = Mi mujer abre la tienda a las siete.
F Kim: Are you alone in the morning? = ¿Estás solo por la mañana?
M Pedro: Yes, but I listen to the radio, and I sing. = Sí, pero escucho la radio y canto.
F Kim: And in the afternoon? = ¿Y por la tarde?
M Pedro: I finish at twelve. Then I have a nap. = Termino a las doce. Luego me echo la siesta.
F Kim: A long nap? = ¿Una siesta larga?
M Pedro: Very long. My wife closes the shop at eight, and we have dinner together. = Muy larga. Mi mujer cierra la tienda a las ocho y cenamos juntos.
F Kim: That's a nice evening! = ¡Qué final del día más agradable!
M Pedro: For my wife, yes. I sleep on the sofa! = Para mi mujer, sí. ¡Yo me duermo en el sofá!
g What is Pedro's job? = ¿En qué trabaja Pedro? | He is a baker | He is a singer | He is a teacher
q Who opens the shop? = ¿Quién abre la tienda? | His wife | Pedro | Kim | 4
q When does Pedro finish? = ¿A qué hora termina Pedro? | At twelve | At four | At eight | 8
q What does Pedro do on the sofa? = ¿Qué hace Pedro en el sofá? | He sleeps | He sings | He eats | 12
h My sister ___ in a hospital. (work) | works | Mi hermana trabaja en un hospital. | Con *he, she, it* el verbo lleva **-s**: *works*. | Escribe **work** (trabajar) en presente
h The shop ___ at eight. (close) | closes | La tienda cierra a las ocho. | La tienda es una cosa (*it*): el verbo lleva **-s**. | Escribe **close** (cerrar) en presente
o We listen to the radio together | Escuchamos la radio juntos. | > *Listen* necesita **to** antes de lo que escuchas. Con *we*, el verbo va sin **-s**.
t Empiezo a las nueve. | I start at nine / I start at nine o'clock / I start work at nine / I begin at nine | Con *I* el verbo va tal cual: **start**. En inglés el «yo» no se puede quitar.
y What do you do in the morning? = ¿Qué haces por la mañana? | I get up at seven, and I start work at nine. = Me levanto a las siete y empiezo a trabajar a las nueve.
@ a1-5b | El vecino nuevo | Música e idiomas
w know = saber, conocer = nóu = I don't know. = No lo sé.
w speak = hablar (un idioma) = spíik = Do you speak English? = ¿Hablas inglés?
w language = idioma = lángüich = She speaks three languages. = Habla tres idiomas.
w guitar = guitarra = guitáa = Does he play the guitar? = ¿Toca la guitarra?
w piano = piano = piánou = Do you play the piano? = ¿Tocas el piano?
w drums = batería = drams = My brother plays the drums. = Mi hermano toca la batería.
w play = tocar, jugar = pléi = They don't play here. = No juegan aquí.
w study = estudiar = stádi = I study at night. = Estudio por la noche.
w need = necesitar = níid = I need a coffee. = Necesito un café.
w understand = entender = andastánd = I don't understand. = No entiendo.
w think = pensar, creer = zink = I think it's good. = Creo que es bueno.
w band = grupo de música = band = Does the band play today? = ¿El grupo toca hoy?
F Vera: Hello! Do you live here? = ¡Hola! ¿Vives aquí?
M Igor: Yes, I do. I live in flat five. And you? = Sí. Vivo en el piso cinco. ¿Y tú?
F Vera: In flat four. We're neighbours! = En el cuatro. ¡Somos vecinos!
M Igor: Do you study? = ¿Estudias?
F Vera: No, I don't. I'm a teacher. I speak three languages. = No. Soy profesora. Hablo tres idiomas.
M Igor: I don't speak three languages, but I play music. = Yo no hablo tres idiomas, pero toco música.
F Vera: That's nice. Do you play the piano? = Qué bien. ¿Tocas el piano?
M Igor: No, I don't. = No.
F Vera: Do you play the guitar? = ¿Tocas la guitarra?
M Igor: No. My wife plays the guitar. I play the drums. = No. Mi mujer toca la guitarra. Yo toco la batería.
F Vera: The drums? Does your band play here? = ¿La batería? ¿Tu grupo toca aquí?
M Igor: Yes, every night. Do you need anything? = Sí, todas las noches. ¿Necesitas algo?
F Vera: Yes. I need a new flat! = Sí. ¡Necesito un piso nuevo!
g Who are Vera and Igor? = ¿Quiénes son Vera e Igor? | Neighbours | Teachers | Brother and sister
q What is Vera's job? = ¿En qué trabaja Vera? | She is a teacher | She is a student | She plays the drums | 5
q Does Igor play the guitar? = ¿Igor toca la guitarra? | No, he doesn't | Yes, he does | No, he isn't | 10
q When does the band play? = ¿Cuándo toca el grupo? | Every night | On Sundays | In the morning | 12
h She ___ speak English. | doesn't / does not | Ella no habla inglés. | Con *she*, para negar va **doesn't**, y el verbo pierde la *-s*. | Escribe don't o doesn't
h ___ you understand this? | Do | ¿Entiendes esto? | Con *you* la pregunta empieza por **do**. | Escribe Do o Does
o Does he play the piano | ¿Él toca el piano? | > Con *he* se empieza por **does**, y entonces *play* va sin **-s**.
t No necesito un coche. | I don't need a car / I do not need a car | Para negar con *I*: **don't** + verbo.
y Do you play any music? What languages do you speak? = ¿Tocas algún instrumento? ¿Qué idiomas hablas? | I don't play the piano, but I speak Spanish and a little English. = No toco el piano, pero hablo español y un poco de inglés.
@ a1-6 | Una vida muy sana | Comida y deporte
w salad = ensalada = sálad = I always eat salad. = Siempre como ensalada.
w fruit = fruta = fruut = She eats fruit every day. = Come fruta todos los días.
w chips = patatas fritas = chips = We never eat chips. = Nunca comemos patatas fritas.
w chocolate = chocolate = chóclit = I sometimes eat chocolate. = A veces como chocolate.
w tea = té = tíi = He usually drinks tea. = Normalmente bebe té.
w beer = cerveza = bía = I don't drink beer. = No bebo cerveza.
w sport = deporte = sport = Do you do any sport? = ¿Haces algún deporte?
w football = fútbol = fútbol = They always play football on Sundays. = Siempre juegan al fútbol los domingos.
w hour = hora (sesenta minutos) = áua = I sleep eight hours. = Duermo ocho horas.
w minute = minuto = mínit = I walk for ten minutes. = Camino diez minutos.
w once = una vez = uáns = I swim once a week. = Nado una vez por semana.
w twice = dos veces = tuáis = She runs twice a week. = Corre dos veces por semana.
F Laura: Good morning, Ken. Do you do any sport? = Buenos días, Ken. ¿Haces deporte?
M Ken: Yes, doctor. I watch football twice a week. = Sí, doctora. Veo el fútbol dos veces por semana.
F Laura: And how often do you walk? = ¿Y cada cuánto caminas?
M Ken: Every day. I walk from the sofa to the fridge. = Todos los días. Camino del sofá a la nevera.
F Laura: I see. Do you eat fruit? = Ya veo. ¿Comes fruta?
M Ken: Sometimes. I eat chocolate with orange. = A veces. Como chocolate con naranja.
F Laura: And salad? = ¿Y ensalada?
M Ken: Never. I usually have chips. = Nunca. Normalmente como patatas fritas.
F Laura: How many hours do you sleep? = ¿Cuántas horas duermes?
M Ken: I always sleep ten hours. = Siempre duermo diez horas.
F Laura: Are you often tired? = ¿Estás cansado a menudo?
M Ken: Yes, doctor. My life is very hard! = Sí, doctora. ¡Mi vida es muy dura!
g What are they talking about? = ¿De qué hablan? | Ken's life | Ken's family | Ken's job
q How often does Ken watch football? = ¿Cada cuánto ve Ken el fútbol? | Twice a week | Every day | Once a week | 2
q Does he eat salad? = ¿Come ensalada? | No, never | Yes, always | Yes, sometimes | 8
q How many hours does Ken sleep? = ¿Cuántas horas duerme Ken? | Ten | Eight | Two | 10
h I ___ drink beer. I don't like it. | never | Nunca bebo cerveza. No me gusta. | «Nunca» es **never**. Va delante del verbo y sin *don't*. | Escribe «nunca»
h We play football ___ a week. | twice | Jugamos al fútbol dos veces por semana. | «Dos veces» es una sola palabra: **twice**. | Escribe «dos veces» en una palabra
o She always drinks tea in the morning | Siempre bebe té por la mañana. | In the morning she always drinks tea | > *Always* va delante del verbo: *she **always** drinks*.
t Como fruta todos los días. | I eat fruit every day / I have fruit every day / Every day I eat fruit | *Every day* va al final. La persona (*I*) no se puede quitar.
y How often do you do sport? = ¿Cada cuánto haces deporte? | I usually walk for an hour, and I swim once a week. = Normalmente camino una hora, y nado una vez por semana.
@ a1-6b | La fiesta sorpresa | Fechas y estaciones
w spring = primavera = sprin = It often rains in spring. = En primavera llueve a menudo.
w summer = verano = sáma = We swim in summer. = Nadamos en verano.
w autumn = otoño = óotom = School starts in autumn. = El colegio empieza en otoño.
w winter = invierno = uínta = It's cold in winter. = En invierno hace frío.
w month = mes = manz = She works two Sundays a month. = Trabaja dos domingos al mes.
w year = año = yía = There are twelve months in a year. = Un año tiene doce meses.
w birthday = cumpleaños = bérzdei = My birthday is in May. = Mi cumpleaños es en mayo.
w Christmas = Navidad = krísmas = We eat together at Christmas. = En Navidad comemos juntos.
w party = fiesta = páati = The party is on Friday. = La fiesta es el viernes.
w present = regalo = présent = This present is for you. = Este regalo es para ti.
w surprise = sorpresa = sapráis = It's a surprise! = ¡Es una sorpresa!
w cinema = cine = sínema = We go to the cinema on Sundays. = Vamos al cine los domingos.
M Bruno: When is Rachel's birthday? = ¿Cuándo es el cumpleaños de Rachel?
F Nina: It's in July. It's on Saturday! = Es en julio. ¡Es el sábado!
M Bruno: This Saturday? Is there a party? = ¿Este sábado? ¿Hay fiesta?
F Nina: Yes, a surprise party. At my house, at eight in the evening. = Sí, una fiesta sorpresa. En mi casa, a las ocho de la tarde.
M Bruno: But Rachel works on Saturdays. = Pero Rachel trabaja los sábados.
F Nina: Yes, but she finishes at seven. = Sí, pero termina a las siete.
M Bruno: Does she like parties? = ¿Le gustan las fiestas?
F Nina: In summer, yes. In winter she only sleeps. = En verano, sí. En invierno solo duerme.
M Bruno: And the present? = ¿Y el regalo?
F Nina: It's a book. She loves books. = Es un libro. Le encantan los libros.
M Bruno: Nina, who's behind you? = Nina, ¿quién está detrás de ti?
F Nina: Behind me? Oh no. Hello, Rachel! = ¿Detrás de mí? Ay, no. ¡Hola, Rachel!
g What are they talking about? = ¿De qué hablan? | A surprise party | A summer holiday | A Christmas present
q When is Rachel's birthday? = ¿Cuándo es el cumpleaños de Rachel? | In July | In May | In winter | 2
q What time does Rachel finish work? = ¿A qué hora sale Rachel de trabajar? | At seven | At eight | At six | 6
q Who is behind Nina? = ¿Quién está detrás de Nina? | Rachel | Bruno | Her mother | 12
h My birthday is ___ May. | in | Mi cumpleaños es en mayo. | Con los meses va **in**. | Escribe at, on o in
h The party is ___ Friday. | on | La fiesta es el viernes. | Con los días va **on**. En inglés no se pone *the*: *on Friday*. | Escribe at, on o in
o It is very cold in winter | En invierno hace mucho frío. | In winter it is very cold | > Con las estaciones va **in**. «Hace frío» se dice *it is cold*.
t La fiesta es a las ocho. | The party is at eight / The party's at eight / The party is at eight o'clock | Con las horas va **at**: *at eight*. No se dice *at the eight*.
y When is your birthday? What do you do on that day? = ¿Cuándo es tu cumpleaños? ¿Qué haces ese día? | My birthday is in autumn. I have dinner with my family. = Mi cumpleaños es en otoño. Ceno con mi familia.
@ a1-6c | El último tren | Trenes y horas
w train = tren = tréin = The train is late. = El tren va con retraso.
w timetable = horario = táimteibol = The timetable is on the wall. = El horario está en la pared.
w half = media, mitad = jáaf = It's half past two. = Son las dos y media.
w quarter = cuarto = kuóota = It's quarter past six. = Son las seis y cuarto.
w midday = mediodía = middéi = We eat at midday. = Comemos a mediodía.
w midnight = medianoche = mídnait = The film finishes at midnight. = La película termina a medianoche.
w hundred = cien = jándred = The coat is a hundred pounds. = El abrigo cuesta cien libras.
w number = número = námba = What's your phone number? = ¿Cuál es tu número de teléfono?
w first = primero = ferst = It's the first of May. = Es el uno de mayo.
w second = segundo = sécond = It's the second street on the left. = Es la segunda calle a la izquierda.
w next = próximo, siguiente = nekst = The next bus is at six. = El próximo autobús es a las seis.
w last = último = láast = The last bus is at eleven. = El último autobús es a las once.
F Gina: Excuse me. What time is the next train to Oxford? = Perdone. ¿A qué hora sale el próximo tren a Oxford?
M Otis: At quarter past ten. = A las diez y cuarto.
F Gina: And what time is it now? = ¿Y qué hora es ahora?
M Otis: It's half past ten. = Son las diez y media.
F Gina: Oh no! And the second train? = ¡Ay, no! ¿Y el segundo tren?
M Otis: It's at midday. = Sale a mediodía.
F Gina: Good. How much is the ticket? = Vale. ¿Cuánto cuesta el billete?
M Otis: It's a hundred and five pounds. = Cuesta ciento cinco libras.
F Gina: A hundred and five? That's very expensive! = ¿Ciento cinco? ¡Es carísimo!
M Otis: The last train is cheap. It's only nine pounds. = El último tren es barato. Solo cuesta nueve libras.
F Gina: Perfect! When is it? = ¡Perfecto! ¿Cuándo sale?
M Otis: At midnight. = A medianoche.
g Where are they? = ¿Dónde están? | At a train station | At an airport | In a shop
q What time is it now? = ¿Qué hora es ahora? | Half past ten | Quarter past ten | Midday | 4
q When is the second train? = ¿Cuándo sale el segundo tren? | At midday | At midnight | At nine | 6
q How much is the last train? = ¿Cuánto cuesta el último tren? | Nine pounds | A hundred pounds | Ten pounds | 10
h It's ___ past six. | half | Son las seis y media. | «Y media» es **half past**, y va delante de la hora. | Escribe la palabra que falta para decir «y media»
h It's the ___ of June. (1) | first / 1st | Es el uno de junio. | En las fechas se dice «primero, segundo…»: **first**. | Escribe con letras el número de la fecha (1)
o The last train is at midnight | El último tren es a medianoche. | > Con *midnight* y *midday* va **at**, sin *the*.
t Son las tres y cuarto. | It is quarter past three / It's quarter past three / It's a quarter past three / It is a quarter past three | Primero los minutos y luego la hora: *quarter **past** three*. Y siempre **it is**, no *they are*.
y What time do you get up? What time do you go to bed? = ¿A qué hora te levantas? ¿A qué hora te acuestas? | I get up at half past seven, and I go to bed at midnight. = Me levanto a las siete y media y me acuesto a medianoche.
@ a1-7 | La prueba del circo | Habilidades
w circus = circo = sérkes = There's a circus in the park. = Hay un circo en el parque.
w clown = payaso = cláun = The clown can sing. = El payaso sabe cantar.
w trick = truco = trik = I can do a trick. = Sé hacer un truco.
w magic = magia = máchik = Can you do magic? = ¿Sabes hacer magia?
w strong = fuerte = strong = She is very strong. = Es muy fuerte.
w lion = león = láion = Lions can run and swim. = Los leones saben correr y nadar.
w elephant = elefante = élefant = Elephants can swim. = Los elefantes saben nadar.
w fly = volar = flái = Birds can fly. = Los pájaros pueden volar.
w drive = conducir = dráiv = Can you drive? = ¿Sabes conducir?
w motorbike = moto = móutabaik = He can ride a motorbike. = Sabe montar en moto.
w juggle = hacer malabares = chágol = I can't juggle. = No sé hacer malabares.
w hand = mano = jand = My hands are cold. = Tengo las manos frías.
F Dora: Welcome to the circus! What can you do? = ¡Bienvenido al circo! ¿Qué sabes hacer?
M Eddie: I can do many things. = Sé hacer muchas cosas.
F Dora: Can you juggle? = ¿Sabes hacer malabares?
M Eddie: No, I can't. = No.
F Dora: Can you ride a motorbike? = ¿Sabes montar en moto?
M Eddie: No, but I can drive a car. = No, pero sé conducir un coche.
F Dora: Can you do a magic trick? = ¿Sabes hacer un truco de magia?
M Eddie: No, I can't. I'm not very good with my hands. = No. No soy muy hábil con las manos.
F Dora: Are you strong? = ¿Eres fuerte?
M Eddie: No. But I can talk to lions. = No. Pero sé hablar con los leones.
F Dora: Good! Our lion is behind you. = ¡Bien! Tienes a nuestro león detrás.
M Eddie: Behind me? Where's the door? = ¿Detrás? ¿Dónde está la puerta?
g What does Eddie want? = ¿Qué quiere Eddie? | A job in the circus | A new car | A pet
q What can Eddie drive? = ¿Qué sabe conducir Eddie? | A car | A bus | A train | 6
q Can Eddie juggle? = ¿Eddie sabe hacer malabares? | No, he can't | Yes, he can | No, he isn't | 4
q Where is the lion? = ¿Dónde está el león? | Behind Eddie | In the car | In the park | 11
h An elephant ___ fly. | can't / cannot / can not | Un elefante no puede volar. | «No puede» es **can't**, igual con todas las personas. | Escribe can o can't
h She can ___ a motorbike. (ride) | ride | Sabe montar en moto. | Detrás de *can* el verbo va tal cual: ni **to** ni **-s**. | Escribe **ride** (montar) en la forma que va detrás de *can*
o Can you do this trick | ¿Sabes hacer este truco? | > En las preguntas, **can** va el primero.
t No sé conducir. | I can't drive / I cannot drive / I can not drive / I don't know how to drive | «Saber hacer algo» es **can**. Para negar, **can't**.
y What can you do? What can't you do? = ¿Qué sabes hacer? ¿Qué no sabes hacer? | I can swim and drive, but I can't juggle. = Sé nadar y conducir, pero no sé hacer malabares.
@ a1-7b | Perdido en la ciudad | Indicaciones
w turn = girar = térn = Turn left here. = Gira aquí a la izquierda.
w straight on = todo recto = stréit on = Go straight on. = Sigue todo recto.
w traffic lights = semáforo = tráfik laits = Stop at the traffic lights. = Párate en el semáforo.
w square = plaza = skuéa = Cross the square. = Cruza la plaza.
w post office = oficina de correos = póust ófis = Turn right at the post office. = Gira a la derecha en correos.
w bank = banco (de dinero) = bank = The bank opens at nine. = El banco abre a las nueve.
w museum = museo = miusíam = The museum is next to the park. = El museo está al lado del parque.
w follow = seguir = fólou = Follow me, please. = Sígueme, por favor.
w wait = esperar = uéit = Wait here. = Espera aquí.
w stop = parar = stop = Don't stop here. = No pares aquí.
w careful = cuidadoso = kéaful = Be careful! = ¡Ten cuidado!
w lost = perdido = lost = I'm lost. = Me he perdido.
M Raj: Excuse me. I'm lost. Where's the museum? = Perdone. Me he perdido. ¿Dónde está el museo?
F Ivy: The museum? It's easy. Go straight on. = ¿El museo? Es fácil. Siga todo recto.
M Raj: Straight on. OK. = Todo recto. Vale.
F Ivy: Turn left at the traffic lights. = Gire a la izquierda en el semáforo.
M Raj: Left at the traffic lights. = A la izquierda en el semáforo.
F Ivy: Don't turn right! There's a river there. = ¡No gire a la derecha! Ahí hay un río.
M Raj: Thank you. And then? = Gracias. ¿Y luego?
F Ivy: Cross the square and stop in front of the bank. = Cruce la plaza y párese delante del banco.
M Raj: Is the museum next to the bank? = ¿El museo está al lado del banco?
F Ivy: No. Wait there for the bus. The museum is in London! = No. Espere ahí el autobús. ¡El museo está en Londres!
g What does Raj want? = ¿Qué quiere Raj? | The museum | The post office | A coffee
q Where does Raj turn left? = ¿Dónde gira Raj a la izquierda? | At the traffic lights | At the river | At the museum | 4
q What is on the right? = ¿Qué hay a la derecha? | A river | A bank | A park | 6
q Where is the museum? = ¿Dónde está el museo? | In London | In the square | Next to the bank | 10
h ___ turn right. There's a river! | Don't / Do not | No gires a la derecha. ¡Hay un río! | Para decir «no hagas algo»: **don't** + verbo. | Escribe la palabra que falta para decir «no gires»
h ___ careful! There's a dog. | Be | ¡Ten cuidado! Hay un perro. | «Ten cuidado» es *be careful*, con **be**. | Escribe la palabra que falta para decir «ten cuidado»
o Wait for me at the bank | Espérame en el banco. | > *Wait* necesita **for** antes de la persona: *wait **for** me*.
t Gira a la izquierda. | Turn left | Para dar una orden, el verbo va el primero y sin persona. Tampoco lleva *the*: *turn left*.
y Is there a shop near your house? How do I get there? = ¿Hay una tienda cerca de tu casa? ¿Cómo voy? | Go straight on and turn right at the bank. The shop is next to the park. = Sigue todo recto y gira a la derecha en el banco. La tienda está al lado del parque.
@ a1-8 | Videollamada desde la playa | La playa
w beach = playa = bíich = They're walking on the beach. = Están paseando por la playa.
w sand = arena = sand = The dog is running on the sand. = El perro está corriendo por la arena.
w wave = ola = uéiv = Look at that wave! = ¡Mira esa ola!
w boat = barco = bóut = A boat is coming. = Viene un barco.
w sandwich = sándwich, bocadillo = sánduich = I'm eating a sandwich. = Me estoy comiendo un bocadillo.
w ice cream = helado = áis criim = She's buying an ice cream. = Está comprando un helado.
w sunglasses = gafas de sol = sánglaasis = I'm wearing sunglasses. = Llevo puestas gafas de sol.
w swimsuit = bañador = suímsuut = He's wearing a blue swimsuit. = Lleva un bañador azul.
w smile = sonreír = smáil = The baby is smiling. = El bebé está sonriendo.
w laugh = reírse = láaf = Why are you laughing? = ¿Por qué te ríes?
w hold = sujetar, tener en la mano = jóuld = She's holding a bag. = Tiene un bolso en la mano.
w talk = hablar, charlar = tok = They are talking. = Están hablando.
F Elsa: Hi, Victor! Where are you? = ¡Hola, Victor! ¿Dónde estás?
M Victor: I'm on the beach. It's hot and sunny! = Estoy en la playa. ¡Hace calor y sol!
F Elsa: How nice! What are you doing? = ¡Qué bien! ¿Qué estás haciendo?
M Victor: I'm sitting on the sand, and I'm eating an ice cream. = Estoy sentado en la arena, comiendo un helado.
F Elsa: And the children? Are they swimming? = ¿Y los niños? ¿Están nadando?
M Victor: No, they aren't. They're playing in the sand. = No. Están jugando en la arena.
F Elsa: And what is Marta doing? = ¿Y qué está haciendo Marta?
M Victor: She's looking at the boats. = Está mirando los barcos.
F Elsa: Victor, there's a fridge behind you. Are you in your kitchen? = Victor, tienes una nevera detrás. ¿Estás en tu cocina?
M Victor: Yes, I am. But I'm wearing my swimsuit and my sunglasses! = Sí. ¡Pero llevo el bañador y las gafas de sol!
g Where is Victor really? = ¿Dónde está Victor en realidad? | In his kitchen | On the beach | On a boat
q What is Victor eating? = ¿Qué está comiendo Victor? | An ice cream | A sandwich | Some fruit | 4
q Are the children swimming? = ¿Los niños están nadando? | No, they aren't | Yes, they are | No, they don't | 6
q What is Marta looking at? = ¿Qué está mirando Marta? | The boats | The waves | The children | 8
h Look! The baby is ___. (smile) | smiling | ¡Mira! El bebé está sonriendo. | Pasa ahora: *is* + **-ing**. *Smile* pierde la **e**. | Escribe **smile** (sonreír) en la forma que va detrás de *is*
h What ___ you doing? | are | ¿Qué estás haciendo? | Con *you* va **are**, y en la pregunta se pone delante. | Escribe am, is o are
o She is holding an ice cream | Tiene un helado en la mano. | > Lo hace ahora mismo: **is** + *holding*.
t Están hablando. | They are talking / They're talking / They are speaking / They're speaking | Con *they* va **are**, y el verbo con **-ing**.
y What are you doing now? What are you wearing? = ¿Qué estás haciendo ahora? ¿Qué llevas puesto? | I'm sitting in my kitchen, and I'm wearing a black T-shirt. = Estoy sentado en la cocina y llevo una camiseta negra.
@ a1-8b | El detective | Un caso misterioso
w detective = detective = ditéktiv = The detective is working. = El detective está trabajando.
w bench = banco (de sentarse) = bench = She's sitting on a bench. = Está sentada en un banco.
w stand = estar de pie = stand = He's standing near the door. = Está de pie cerca de la puerta.
w sit = sentarse = sit = We usually sit here. = Normalmente nos sentamos aquí.
w letter = carta = léta = I'm writing a letter. = Estoy escribiendo una carta.
w postman = cartero = póustman = The postman comes at ten. = El cartero viene a las diez.
w secret = secreto = síicret = It's a secret. = Es un secreto.
w newspaper = periódico = niúspeipa = He reads the newspaper every day. = Lee el periódico todos los días.
w bus stop = parada de autobús = bas stop = She's waiting at the bus stop. = Está esperando en la parada.
w police officer = policía = polís ófisa = A police officer is coming. = Viene un policía.
w thief = ladrón, ladrona = ziif = The thief is running. = El ladrón está corriendo.
w moment = momento = móument = I'm busy at the moment. = Ahora mismo estoy ocupado.
F Sue: Frank, what is the man doing now? = Frank, ¿qué está haciendo ahora el hombre?
M Frank: He's sitting on a bench. He's reading a newspaper. = Está sentado en un banco. Está leyendo un periódico.
F Sue: Does he usually read the newspaper? = ¿Suele leer el periódico?
M Frank: No, he doesn't. He usually walks his dog. = No. Normalmente pasea al perro.
F Sue: That's strange. And now? = Qué raro. ¿Y ahora?
M Frank: He's standing next to a woman. They're talking. = Está de pie al lado de una mujer. Están hablando.
F Sue: Is he giving her a letter? = ¿Le está dando una carta?
M Frank: Yes, he is. And she's laughing. = Sí. Y ella se está riendo.
F Sue: Who is she? Does she live near there? = ¿Quién es? ¿Vive cerca de ahí?
M Frank: Wait a moment. I know that woman. = Espera un momento. Yo conozco a esa mujer.
F Sue: Is she a thief? = ¿Es una ladrona?
M Frank: No. She's my wife, and he's our postman! = No. ¡Es mi mujer, y él es nuestro cartero!
g What is Frank doing? = ¿Qué está haciendo Frank? | He's watching a man | He's reading a newspaper | He's walking his dog
q What does the man usually do? = ¿Qué suele hacer el hombre? | He walks his dog | He reads the newspaper | He writes letters | 4
q What is the man giving the woman? = ¿Qué le está dando el hombre a la mujer? | A letter | A newspaper | A present | 7
q Who is the woman? = ¿Quién es la mujer? | Frank's wife | A thief | A police officer | 12
h He usually ___ at this bus stop. (wait) | waits | Normalmente espera en esta parada. | *Usually* habla de una costumbre: presente simple, y con *he* lleva **-s**. | Escribe **wait** (esperar) en el presente que pide *usually*
h Look! The thief is ___. (run) | running | ¡Mira! El ladrón está corriendo. | Pasa ahora (*Look!*): *is* + **-ing**. *Run* dobla la **n**. | Escribe **run** (correr) en la forma que va detrás de *is*
o I am not working at the moment | Ahora mismo no estoy trabajando. | At the moment I am not working | > *At the moment* es «ahora mismo»: va con **am** + **-ing**.
t Leo el periódico todos los días. | I read the newspaper every day / I read the paper every day / Every day I read the newspaper | Es una costumbre (*every day*): presente simple, sin *-ing*.
y What do you usually do at this time? What are you doing today? = ¿Qué sueles hacer a esta hora? ¿Y qué estás haciendo hoy? | I usually work at this time, but today I'm studying English. = A esta hora normalmente trabajo, pero hoy estoy estudiando inglés.
@ a1-9 | El castillo encantado | Turismo
w tourist = turista = túarist = Where are the tourists from? = ¿De dónde son los turistas?
w castle = castillo = káasol = How old is the castle? = ¿Cuántos años tiene el castillo?
w guide = guía = gáid = Who is our guide? = ¿Quién es nuestro guía?
w ghost = fantasma = góust = Where does the ghost live? = ¿Dónde vive el fantasma?
w king = rey = kin = What does the king eat? = ¿Qué come el rey?
w queen = reina = kuíin = What is the queen's name? = ¿Cómo se llama la reina?
w tower = torre = táua = How tall is the tower? = ¿Cuánto mide la torre?
w toilet = baño, servicio = tóilet = Where is the toilet, please? = ¿Dónde está el baño, por favor?
w closed = cerrado = clóusd = Why is the shop closed? = ¿Por qué está cerrada la tienda?
w souvenir = recuerdo (de un viaje) = suuvenía = Where can I buy a souvenir? = ¿Dónde puedo comprar un recuerdo?
w postcard = postal = póustcaad = How much is this postcard? = ¿Cuánto cuesta esta postal?
w cost = costar = cost = How much does it cost? = ¿Cuánto cuesta?
F Wendy: Welcome to the castle! I'm your guide. = ¡Bienvenido al castillo! Soy tu guía.
M Pablo: Hello! How old is the castle? = ¡Hola! ¿Cuántos años tiene el castillo?
F Wendy: It's six hundred years old. = Tiene seiscientos años.
M Pablo: And who lives here now? = ¿Y quién vive aquí ahora?
F Wendy: Only King Rupert. = Solo el rey Rupert.
M Pablo: A king! Where does he sleep? = ¡Un rey! ¿Dónde duerme?
F Wendy: He lives in the tower, but he doesn't sleep. = Vive en la torre, pero no duerme.
M Pablo: Why not? = ¿Por qué no?
F Wendy: Because he's a ghost. = Porque es un fantasma.
M Pablo: A ghost? When does he come here? = ¿Un fantasma? ¿Cuándo viene aquí?
F Wendy: At midnight. What time is it now? = A medianoche. ¿Qué hora es ahora?
M Pablo: It's midnight! How much does a taxi cost? = ¡Es medianoche! ¿Cuánto cuesta un taxi?
g Where are they? = ¿Dónde están? | In a castle | In a hotel | In a shop
q How old is the castle? = ¿Cuántos años tiene el castillo? | Six hundred years | Sixty years | A hundred years | 3
q Who is King Rupert? = ¿Quién es el rey Rupert? | A ghost | A guide | A tourist | 9
q When does the king come? = ¿Cuándo viene el rey? | At midnight | At midday | At six | 11
h ___ is the toilet? | Where | ¿Dónde está el baño? | «Dónde» es **where**. | Escribe «dónde»
h ___ does the castle open? | When | ¿Cuándo abre el castillo? | «Cuándo» es **when**. Detrás va *does*, y el verbo sin **-s**. | Escribe «cuándo»
o How much does the postcard cost | ¿Cuánto cuesta la postal? | > *Does* + la cosa + *cost*. El verbo va sin **-s** porque ya está en *does*.
t ¿Por qué está cerrada la tienda? | Why is the shop closed / Why's the shop closed / Why is the store closed | Con *to be* no hace falta *do*: **why** + **is** + la cosa.
y You are a tourist in London. What questions do you ask? = Eres turista en Londres. ¿Qué preguntas haces? | Where is the castle? How much does a ticket cost? = ¿Dónde está el castillo? ¿Cuánto cuesta una entrada?
@ a1-10 | El mensaje de amor | Mensajes
w message = mensaje = mésich = There's a message for him. = Hay un mensaje para él.
w call = llamar (por teléfono) = kool = Call me tomorrow. = Llámame mañana.
w give = dar = guiv = Give her the key. = Dale la llave a ella.
w tell = decir, contar = tel = Tell me your name. = Dime tu nombre.
w ask = preguntar, pedir = áask = Ask him. = Pregúntale a él.
w answer = contestar = áansa = He doesn't answer me. = No me contesta.
w show = enseñar, mostrar = shóu = Show them the photo. = Enséñales la foto.
w help = ayudar = jelp = Can you help us? = ¿Puedes ayudarnos?
w love = querer, amar = lav = My children love me. = Mis hijos me quieren.
w heart = corazón = jáat = Your heart is good. = Tienes buen corazón.
w kiss = beso = kis = Give me a kiss. = Dame un beso.
w hug = abrazo = jag = She gives him a hug. = Ella le da un abrazo.
F Tina: Gary, there's a message on your phone. = Gary, tienes un mensaje en el móvil.
M Gary: Is it from Monica? Show me! = ¿Es de Monica? ¡Enséñamelo!
F Tina: Monica? Do you love her? = ¿Monica? ¿La quieres?
M Gary: Yes, but don't tell her. Give me the phone! = Sí, pero no se lo digas. ¡Dame el móvil!
F Tina: Why don't you call her? = ¿Por qué no la llamas?
M Gary: I call her every day, but she never answers me. = La llamo todos los días, pero nunca me contesta.
F Tina: Listen to the message. It says "I love you", and there's a heart. = Escucha el mensaje. Dice «te quiero» y hay un corazón.
M Gary: A heart! She loves me! = ¡Un corazón! ¡Me quiere!
F Tina: It also says "Call me, Gary. It's Mum." = También dice: «Llámame, Gary. Soy mamá».
M Gary: Oh. It's from my mother. = Ah. Es de mi madre.
F Tina: Call her, Gary. She always answers you! = Llámala, Gary. ¡Ella siempre te contesta!
g Who is the message from? = ¿De quién es el mensaje? | Gary's mother | Monica | Tina
q How often does Gary call Monica? = ¿Cada cuánto llama Gary a Monica? | Every day | Once a week | Twice a day | 6
q Does Monica answer him? = ¿Monica le contesta? | No, never | Yes, always | Yes, sometimes | 6
q What is in the message? = ¿Qué hay en el mensaje? | A heart | A photo | A song | 7
h This is Ana. Do you know ___? | her | Esta es Ana. ¿La conoces? | Ana es «ella». Detrás del verbo, *she* se convierte en **her**. | Escribe «la» (a Ana)
h My parents are old. I help ___. | them | Mis padres son mayores. Los ayudo. | «Los» (a ellos) es **them**, y va detrás del verbo. | Escribe «los» (a mis padres)
o Can you show me the photo | ¿Puedes enseñarme la foto? | > *Me* va detrás del verbo: *show **me***.
t Te quiero. | I love you | El orden es quién, verbo y a quién. En inglés el «te» va detrás: *I love **you***.
y Who do you call every week? Why? = ¿A quién llamas todas las semanas? ¿Por qué? | I call my mother on Sundays. She lives alone, and I love her. = Llamo a mi madre los domingos. Vive sola y la quiero.
@ a1-10b | La primera cita | Aficiones
w travel = viajar = trável = I love travelling. = Me encanta viajar.
w shopping = ir de compras = shópin = She hates shopping. = Odia ir de compras.
w camping = acampar = kámpin = Do you like camping? = ¿Te gusta acampar?
w chess = ajedrez = ches = They like playing chess. = Les gusta jugar al ajedrez.
w video game = videojuego = vídiou guéim = He likes playing video games. = Le gusta jugar a videojuegos.
w comic = cómic = cómik = I like reading comics. = Me gusta leer cómics.
w animal = animal = ánimol = We love animals. = Nos encantan los animales.
w snake = serpiente = snéik = I don't like snakes. = No me gustan las serpientes.
w spider = araña = spáida = My sister hates spiders. = Mi hermana odia las arañas.
w hate = odiar = jéit = I hate getting up early. = Odio levantarme temprano.
w favourite = favorito = féivrit = Blue is my favourite colour. = El azul es mi color favorito.
w boring = aburrido = bórin = This film is boring. = Esta película es aburrida.
M Dylan: Zara, do you like travelling? = Zara, ¿te gusta viajar?
F Zara: Yes, I love travelling! And you? = ¡Sí, me encanta viajar! ¿Y a ti?
M Dylan: No, I don't. I like staying at home. = A mí no. Me gusta quedarme en casa.
F Zara: Oh. Do you like camping? = Ah. ¿Te gusta acampar?
M Dylan: No, I hate camping. I don't like spiders. = No, odio acampar. No me gustan las arañas.
F Zara: Do you like shopping? = ¿Te gusta ir de compras?
M Dylan: No, it's boring. I like playing chess. = No, es aburrido. Me gusta jugar al ajedrez.
F Zara: I hate chess. = Yo odio el ajedrez.
M Dylan: Oh. Do you like animals? = Ah. ¿Te gustan los animales?
F Zara: Yes, I love animals! I have a pet. = ¡Sí, me encantan los animales! Tengo una mascota.
M Dylan: Me too! Is it a cat? = ¡Yo también! ¿Es un gato?
F Zara: No, it's a snake. She's here, in my bag. = No, es una serpiente. Está aquí, en mi bolso.
g Do Dylan and Zara like the same things? = ¿A Dylan y a Zara les gustan las mismas cosas? | No, they are very different | Yes, they love camping | Yes, they love chess
q What does Dylan like playing? = ¿A qué le gusta jugar a Dylan? | Chess | Football | Video games | 7
q Why does Dylan hate camping? = ¿Por qué odia Dylan acampar? | He doesn't like spiders | He doesn't like snakes | It's expensive | 5
q What is in Zara's bag? = ¿Qué hay en el bolso de Zara? | A snake | A cat | A spider | 12
h She loves ___ comics. (read) | reading / to read | Le encanta leer cómics. | Detrás de *like, love* y *hate* el verbo suele llevar **-ing**. | Escribe **read** (leer) en la forma que va detrás de *love*
h I ___ like getting up early. | don't / do not | No me gusta levantarme temprano. | «No me gusta» es **I don't like**. | Escribe la palabra que falta para decir «no me gusta»
o We like playing video games | Nos gusta jugar a videojuegos. | > En inglés la persona va delante: **we** *like*. No se empieza por «nos».
t Odio las arañas. | I hate spiders | Hablas de todas las arañas en general, así que no se pone *the*.
y What do you like doing at the weekend? What do you hate doing? = ¿Qué te gusta hacer el fin de semana? ¿Qué odias hacer? | I love reading comics, but I hate cooking. = Me encanta leer cómics, pero odio cocinar.
`;
