const TEMAS=`
@ viajes | Viajes y transporte
w A2 | taxi = taxi = táksi = We took a taxi to the hotel. = Cogimos un taxi hasta el hotel.
w A2 | underground = metro = ándagraund = I go to work by underground. = Voy al trabajo en metro.
w A2 | trip = viaje corto, excursión = trip = We are going to plan a trip. = Vamos a planear un viaje.
w A2 | bus = autobús = bas = The bus to town is late. = El autobús al centro llega tarde.
w A2 | backpack = mochila = bákpak = My backpack is very heavy today. = Mi mochila pesa mucho hoy.
w A2 | hostel = albergue = jóstel = We can sleep in a hostel. = Podemos dormir en un albergue.
w A2 | tram = tranvía = tram = The tram stops near my house. = El tranvía para cerca de mi casa.
w A2 | on foot = a pie = on fut = You can get there on foot. = Puedes llegar allí a pie.
w B1 | destination = destino = destinéishon = We reached our destination before dark. = Llegamos a nuestro destino antes de anochecer.
w B1 | accommodation = alojamiento = acomodéishon = The price includes flights and accommodation. = El precio incluye vuelos y alojamiento.
w B1 | fare = precio del billete = féa = The bus fare has gone up again. = El billete de autobús ha vuelto a subir.
w B1 | set off = ponerse en camino = set of = We should set off before eight. = Deberíamos salir antes de las ocho.
w B1 | sightseeing = turismo, visitar monumentos = sáitsiing = We spent the day sightseeing in York. = Pasamos el día haciendo turismo en York.
w B1 | rush hour = hora punta = rash áua = Avoid the roads during rush hour. = Evita las carreteras en hora punta.
w B1 | aisle seat = asiento de pasillo = áil síit = Could I have an aisle seat, please? = ¿Me da un asiento de pasillo, por favor?
w B1 | travel agency = agencia de viajes = trável éiyensi = I booked it through a travel agency. = Lo reservé en una agencia de viajes.
w B2 | itinerary = itinerario = aitínerari = Our itinerary includes three days in Edinburgh. = Nuestro itinerario incluye tres días en Edimburgo.
w B2 | stopover = escala = stópouva = We had a long stopover in Dubai. = Tuvimos una escala larga en Dubái.
w B2 | jet lag = desfase horario = yet lag = I still have jet lag from Tokyo. = Todavía tengo desfase horario de Tokio.
w B2 | commute = trayecto diario al trabajo = comiút = My commute takes nearly an hour. = Mi trayecto al trabajo dura casi una hora.
w B2 | overbooked = con sobreventa de plazas = ouvabúkt = The flight was overbooked, so we waited. = El vuelo tenía sobreventa, así que esperamos.
w B2 | travel insurance = seguro de viaje = trável inshórans = Never go abroad without travel insurance. = Nunca salgas al extranjero sin seguro de viaje.
w B2 | roam = vagar, recorrer sin rumbo = róum = We love to roam around old towns. = Nos encanta recorrer sin rumbo los cascos antiguos.
w B2 | drop off = dejar a alguien en un sitio = drop of = Can you drop off Mum at the station? = ¿Puedes dejar a mamá en la estación?

@ casa | La casa
w A2 | carpet = moqueta, alfombra = cápit = The carpet in my room is blue. = La moqueta de mi cuarto es azul.
w A2 | blanket = manta = blánkit = I need another blanket, it is cold. = Necesito otra manta, hace frío.
w A2 | sheet = sábana = shíit = I changed the sheets on Saturday. = Cambié las sábanas el sábado.
w A2 | kettle = hervidor de agua = kétel = Can you put the kettle on? = ¿Puedes poner el hervidor?
w A2 | toaster = tostadora = tóusta = The toaster in our kitchen is new. = La tostadora de nuestra cocina es nueva.
w A2 | bin = cubo de la basura = bin = Put the paper in the bin. = Tira el papel al cubo.
w A2 | tap = grifo = tap = Please turn off the tap. = Cierra el grifo, por favor.
w A2 | armchair = sillón = ámchea = My dad sleeps in his armchair. = Mi padre duerme en su sillón.
w B1 | make the bed = hacer la cama = méik de bed = I always make the bed before work. = Siempre hago la cama antes de trabajar.
w B1 | dishwasher = lavavajillas = díshuosha = Could you empty the dishwasher? = ¿Podrías vaciar el lavavajillas?
w B1 | landlord = casero = lándlod = Our landlord is going to fix it. = Nuestro casero va a arreglarlo.
w B1 | tenant = inquilino = ténant = The new tenant moves in on Friday. = El nuevo inquilino entra el viernes.
w B1 | attic = desván = átik = We keep old boxes in the attic. = Guardamos cajas viejas en el desván.
w B1 | doorbell = timbre = dóobel = The doorbell rang while I was cooking. = Sonó el timbre mientras cocinaba.
w B1 | plug = enchufe (clavija) = plag = This plug does not fit the socket. = Esta clavija no entra en el enchufe.
w B1 | wardrobe = armario ropero = uódroub = My wardrobe is full of old clothes. = Mi armario está lleno de ropa vieja.
w B2 | leak = gotera, fuga = líik = There is a leak under the sink. = Hay una fuga debajo del fregadero.
w B2 | damp = humedad = damp = The damp has ruined the bedroom wall. = La humedad ha estropeado la pared del dormitorio.
w B2 | refurbish = reformar = rifébish = They plan to refurbish the whole flat. = Piensan reformar todo el piso.
w B2 | draughty = con corrientes de aire = dráfti = Old houses can be very draughty. = Las casas viejas pueden tener muchas corrientes.
w B2 | clutter = trastos, desorden = cláta = I need to clear all this clutter. = Tengo que quitar todos estos trastos.
w B2 | fuse = fusible = fiús = A fuse blew and the lights went out. = Saltó un fusible y se fue la luz.
w B2 | plumbing = fontanería = pláming = The plumbing in this house is ancient. = La fontanería de esta casa es antiquísima.
w B2 | spare room = habitación de invitados = spéa rum = You can stay in our spare room. = Puedes quedarte en nuestra habitación de invitados.

@ comida | Comida y cocina
w A2 | pepper = pimienta, pimiento = pépa = Can you pass the pepper, please? = ¿Me pasas la pimienta, por favor?
w A2 | pear = pera = péa = I ate a pear after lunch. = Me comí una pera después de comer.
w A2 | strawberry = fresa = stróobri = This strawberry is very sweet. = Esta fresa está muy dulce.
w A2 | grape = uva = gréip = We bought some grapes at the market. = Compramos uvas en el mercado.
w A2 | mushroom = champiñón, seta = máshrum = I don't like mushrooms on pizza. = No me gustan los champiñones en la pizza.
w A2 | sausage = salchicha = sósich = He has a sausage for breakfast. = Desayuna una salchicha.
w A2 | pizza = pizza = píitsa = We are going to order a pizza. = Vamos a pedir una pizza.
w A2 | jam = mermelada = yam = I like jam on my toast. = Me gusta la mermelada en la tostada.
w B1 | frying pan = sartén = fráiing pan = Heat some oil in the frying pan. = Calienta un poco de aceite en la sartén.
w B1 | saucepan = cazo, cacerola = sóospan = Fill the saucepan with cold water. = Llena el cazo de agua fría.
w B1 | boil = hervir = bóil = Boil the eggs for six minutes. = Hierve los huevos seis minutos.
w B1 | fry = freír = frái = Fry the onion until it is golden. = Fríe la cebolla hasta que esté dorada.
w B1 | roast = asar al horno = róust = We usually roast a chicken on Sundays. = Los domingos solemos asar un pollo.
w B1 | chop = picar, trocear = chop = Chop the garlic into small pieces. = Pica el ajo en trocitos.
w B1 | ingredient = ingrediente = ingríidient = Fresh basil is the key ingredient here. = La albahaca fresca es aquí el ingrediente clave.
w B1 | peel = pelar = píil = Could you peel the potatoes for me? = ¿Me puedes pelar las patatas?
w B2 | simmer = cocer a fuego lento = síma = Let the sauce simmer for twenty minutes. = Deja la salsa a fuego lento veinte minutos.
w B2 | stir = remover = ste = Stir the soup so it doesn't stick. = Remueve la sopa para que no se pegue.
w B2 | whisk = batir con varillas = uísk = Whisk the eggs with a pinch of salt. = Bate los huevos con una pizca de sal.
w B2 | leftovers = sobras = léftouvas = We had the leftovers for supper. = Cenamos las sobras.
w B2 | seasoning = condimento, aliño = síisoning = The stew needs a bit more seasoning. = Al guiso le falta un poco de condimento.
w B2 | drain = escurrir = dréin = Drain the pasta and add the sauce. = Escurre la pasta y añade la salsa.
w B2 | knead = amasar = níid = Knead the dough until it feels smooth. = Amasa hasta que la masa esté suave.
w B2 | sprinkle = espolvorear = sprínkel = Sprinkle some cheese on top. = Espolvorea un poco de queso por encima.

@ trabajo | Trabajo y oficina
w A2 | company = empresa = cámpani = She works for a big company. = Trabaja en una empresa grande.
w A2 | email = correo electrónico = íimeil = I am going to send an email. = Voy a mandar un correo.
w A2 | factory = fábrica = fáktori = My uncle worked in a factory. = Mi tío trabajaba en una fábrica.
w A2 | worker = trabajador = uéka = He is a very good worker. = Es muy buen trabajador.
w A2 | printer = impresora = prínta = The printer in the office is broken. = La impresora de la oficina está rota.
w A2 | lunch break = pausa para comer = lanch bréik = My lunch break starts at one. = Mi pausa para comer empieza a la una.
w A2 | day off = día libre = déi of = Friday is my day off. = El viernes es mi día libre.
w A2 | secretary = secretario, secretaria = sékretri = The secretary can help you. = La secretaria puede ayudarte.
w B1 | employee = empleado = implóii = Every employee gets a month of holiday. = Cada empleado tiene un mes de vacaciones.
w B1 | employer = empresario, jefe que contrata = implóia = My employer offers free language classes. = Mi empresa ofrece clases de idiomas gratis.
w B1 | CV = currículum = síi víi = I have just updated my CV. = Acabo de actualizar mi currículum.
w B1 | career = carrera profesional = caría = She wants a career in marketing. = Quiere hacer carrera en márquetin.
w B1 | experience = experiencia = ikspíriens = Do you have any experience with children? = ¿Tienes experiencia con niños?
w B1 | contract = contrato = cóntrakt = Read the contract before you sign it. = Lee el contrato antes de firmarlo.
w B1 | retire = jubilarse = ritáia = My father will retire next year. = Mi padre se jubilará el año que viene.
w B1 | work from home = trabajar desde casa = uék from jóum = I work from home twice a week. = Teletrabajo dos veces por semana.
w B2 | redundant = despedido por recorte = ridándant = He was made redundant last spring. = Lo despidieron por un recorte la primavera pasada.
w B2 | maternity leave = baja por maternidad = matéeniti líiv = She is on maternity leave until June. = Está de baja por maternidad hasta junio.
w B2 | appraisal = evaluación del desempeño = apréisal = My annual appraisal went really well. = Mi evaluación anual fue muy bien.
w B2 | delegate = delegar = déligueit = A good manager knows how to delegate. = Un buen jefe sabe delegar.
w B2 | headhunt = fichar de otra empresa = jédjant = A rival firm tried to headhunt her. = Una empresa rival intentó ficharla.
w B2 | take on = contratar, asumir = téik on = We can't take on any more work. = No podemos asumir más trabajo.
w B2 | hand over = traspasar, entregar = jand óuva = I need to hand over my tasks. = Tengo que traspasar mis tareas.
w B2 | multitask = hacer varias cosas a la vez = maltitásk = It is hard to multitask on calls. = Cuesta hacer varias cosas durante las llamadas.

@ salud | Salud y médico
w A2 | ill = enfermo = il = My son is ill today. = Mi hijo está enfermo hoy.
w A2 | temperature = fiebre, temperatura = témpricha = The baby has a temperature. = El bebé tiene fiebre.
w A2 | sore throat = dolor de garganta = soo zróut = I have a sore throat today. = Hoy me duele la garganta.
w A2 | toothache = dolor de muelas = túzeik = I had toothache last night. = Anoche me dolieron las muelas.
w A2 | plaster = tirita = plásta = Can I have a plaster, please? = ¿Me das una tirita, por favor?
w A2 | ambulance = ambulancia = ámbiulans = We called an ambulance at once. = Llamamos a una ambulancia enseguida.
w A2 | get better = mejorar, recuperarse = guet béta = I hope you get better soon. = Espero que te mejores pronto.
w A2 | cut = corte = cat = I have a cut on my finger. = Tengo un corte en el dedo.
w B1 | prescription = receta médica = priskrípshon = You need a prescription for these tablets. = Necesitas receta para estas pastillas.
w B1 | injury = lesión = ínyeri = His knee injury is still painful. = La lesión de rodilla aún le duele.
w B1 | bandage = venda = bándich = The nurse put a bandage on it. = La enfermera le puso una venda.
w B1 | allergy = alergia = álayi = I have an allergy to nuts. = Tengo alergia a los frutos secos.
w B1 | patient = paciente = péishent = The doctor is with another patient. = El médico está con otro paciente.
w B1 | sneeze = estornudar = sníis = Cats always make me sneeze. = Los gatos siempre me hacen estornudar.
w B1 | treatment = tratamiento = tríitment = The treatment lasts about three weeks. = El tratamiento dura unas tres semanas.
w B1 | surgery = consulta médica, cirugía = séyeri = The surgery opens at half past eight. = La consulta abre a las ocho y media.
w B2 | diagnosis = diagnóstico = daiagnóusis = We are still waiting for a diagnosis. = Seguimos esperando un diagnóstico.
w B2 | symptom = síntoma = símptom = Tiredness can be a symptom of anaemia. = El cansancio puede ser síntoma de anemia.
w B2 | side effect = efecto secundario = sáid ifékt = Sleepiness is a common side effect. = La somnolencia es un efecto secundario habitual.
w B2 | painkiller = analgésico = péinkila = I took a painkiller for my back. = Me tomé un analgésico para la espalda.
w B2 | sprain = hacerse un esguince = spréin = It is easy to sprain an ankle. = Es fácil hacerse un esguince de tobillo.
w B2 | swollen = hinchado = suóulen = My ankle is swollen and sore. = Tengo el tobillo hinchado y dolorido.
w B2 | rash = sarpullido = rash = The soap gave me a rash. = El jabón me dio un sarpullido.
w B2 | vaccine = vacuna = váksiin = The flu vaccine is free for them. = La vacuna de la gripe les sale gratis.

@ cuerpo | El cuerpo
w A2 | head = cabeza = jed = My head hurts a lot. = Me duele mucho la cabeza.
w A2 | arm = brazo = aam = He broke his arm last week. = Se rompió el brazo la semana pasada.
w A2 | leg = pierna = leg = My left leg is very tired. = Tengo la pierna izquierda muy cansada.
w A2 | foot = pie = fut = I hurt my foot on the stairs. = Me hice daño en el pie en la escalera.
w A2 | finger = dedo de la mano = fínga = She has a ring on her finger. = Lleva un anillo en el dedo.
w A2 | mouth = boca = máuz = Open your mouth, please. = Abre la boca, por favor.
w A2 | nose = nariz = nóus = The dog has a wet nose. = El perro tiene la nariz húmeda.
w A2 | ear = oreja, oído = ía = My ear hurts when I swim. = Me duele el oído cuando nado.
w B1 | neck = cuello = nek = I have got a stiff neck. = Tengo el cuello agarrotado.
w B1 | chest = pecho = chest = He felt a sharp pain in his chest. = Notó un dolor fuerte en el pecho.
w B1 | thumb = pulgar = zam = I burnt my thumb on the iron. = Me quemé el pulgar con la plancha.
w B1 | toe = dedo del pie = tóu = I stubbed my toe on the bed. = Me di con la cama en el dedo del pie.
w B1 | elbow = codo = élbou = Don't put your elbow on the table. = No pongas el codo en la mesa.
w B1 | wrist = muñeca = rist = She wears a watch on her left wrist. = Lleva reloj en la muñeca izquierda.
w B1 | ankle = tobillo = ánkel = I twisted my ankle while running. = Me torcí el tobillo corriendo.
w B1 | skin = piel = skin = This cream is good for dry skin. = Esta crema va bien para la piel seca.
w B2 | forehead = frente = fóred = He touched her forehead to check for fever. = Le tocó la frente para ver si tenía fiebre.
w B2 | eyebrow = ceja = áibrau = She raised an eyebrow at my excuse. = Levantó una ceja ante mi excusa.
w B2 | eyelash = pestaña = áilash = I've got an eyelash in my eye. = Se me ha metido una pestaña en el ojo.
w B2 | jaw = mandíbula = yoo = My jaw aches after the dentist. = Me duele la mandíbula después del dentista.
w B2 | hip = cadera = jip = My grandmother had a new hip fitted. = A mi abuela le pusieron una cadera nueva.
w B2 | thigh = muslo = zái = I pulled a muscle in my thigh. = Me dio un tirón en el muslo.
w B2 | calf = pantorrilla = caaf = I woke up with cramp in my calf. = Me desperté con un calambre en la pantorrilla.
w B2 | spine = columna vertebral = spáin = Good posture protects your spine. = Una buena postura protege la columna.

@ dinero | Dinero y banco
w A2 | coin = moneda = cóin = I found a coin in my pocket. = Encontré una moneda en el bolsillo.
w A2 | banknote = billete (de dinero) = bánknout = This is a new banknote. = Este es un billete nuevo.
w A2 | pound = libra = páund = The coffee costs one pound. = El café cuesta una libra.
w A2 | euro = euro = iúrou = I only have one euro. = Solo tengo un euro.
w A2 | credit card = tarjeta de crédito = krédit caad = Can I pay by credit card? = ¿Puedo pagar con tarjeta de crédito?
w A2 | rich = rico = rich = His uncle is very rich. = Su tío es muy rico.
w A2 | poor = pobre = poo = The family was very poor. = La familia era muy pobre.
w A2 | cash machine = cajero automático = cash mashíin = Is there a cash machine near here? = ¿Hay un cajero cerca de aquí?
w B1 | bank account = cuenta bancaria = bank acáunt = I want to open a bank account. = Quiero abrir una cuenta bancaria.
w B1 | savings = ahorros = séivings = We spent all our savings on the car. = Gastamos todos los ahorros en el coche.
w B1 | tax = impuesto = taks = The price includes tax. = El precio incluye impuestos.
w B1 | currency = moneda de un país = cárensi = What currency do they use in Japan? = ¿Qué moneda usan en Japón?
w B1 | withdraw = sacar dinero = uizdróo = You can withdraw money without any fees. = Puedes sacar dinero sin comisiones.
w B1 | pay back = devolver dinero = péi bak = I will pay back the money on Friday. = Te devolveré el dinero el viernes.
w B1 | income = ingresos = ínkam = Their monthly income is quite low. = Sus ingresos mensuales son bastante bajos.
w B1 | transfer = transferencia = tránsfe = I made a transfer this morning. = Hice una transferencia esta mañana.
w B2 | mortgage = hipoteca = móoguich = It took them ages to get a mortgage. = Tardaron muchísimo en conseguir una hipoteca.
w B2 | interest rate = tipo de interés = íntrest réit = The interest rate has risen again. = El tipo de interés ha vuelto a subir.
w B2 | overdraft = descubierto = óuvadraft = I try not to use my overdraft. = Intento no tirar del descubierto.
w B2 | instalment = plazo, cuota = instólment = You can pay in twelve monthly instalments. = Puedes pagar en doce cuotas mensuales.
w B2 | broke = sin un duro = bróuk = I'm completely broke until payday. = Estoy sin un duro hasta cobrar.
w B2 | make ends meet = llegar a fin de mes = méik ends míit = Many families struggle to make ends meet. = A muchas familias les cuesta llegar a fin de mes.
w B2 | expenses = gastos = ikspénsis = The firm will cover your travel expenses. = La empresa cubrirá tus gastos de viaje.
w B2 | direct debit = domiciliación bancaria = dairékt débit = I pay the gas by direct debit. = Tengo el gas domiciliado.

@ compras | Compras y ropa
w A2 | jumper = jersey = yámpa = I wear a jumper in winter. = En invierno llevo jersey.
w A2 | pyjamas = pijama = payámas = My pyjamas are under the pillow. = Mi pijama está debajo de la almohada.
w A2 | cap = gorra = cap = He is wearing a red cap. = Lleva una gorra roja.
w A2 | shorts = pantalones cortos = shoots = I bought some shorts for the summer. = Compré unos pantalones cortos para el verano.
w A2 | sandals = sandalias = sándals = She wears sandals on the beach. = Lleva sandalias en la playa.
w A2 | trainers = zapatillas de deporte = tréinas = These trainers are very comfortable. = Estas zapatillas son muy cómodas.
w A2 | swimming trunks = bañador de hombre = suíming tranks = I can't find my swimming trunks. = No encuentro mi bañador.
w A2 | shop assistant = dependiente = shop asístant = The shop assistant was very nice. = El dependiente fue muy amable.
w B1 | changing room = probador = chéinying rum = The changing room is at the back. = El probador está al fondo.
w B1 | fit = quedar bien de talla = fit = These jeans don't fit me any more. = Estos vaqueros ya no me quedan bien.
w B1 | till = caja para pagar = til = Please pay at the till over there. = Pague en aquella caja, por favor.
w B1 | label = etiqueta = léibel = The label says to wash it by hand. = La etiqueta dice que se lave a mano.
w B1 | cotton = algodón = cóton = I prefer cotton shirts in summer. = En verano prefiero camisas de algodón.
w B1 | leather = cuero = léda = He gave me a leather wallet. = Me regaló una cartera de cuero.
w B1 | wool = lana = wul = This scarf is made of soft wool. = Esta bufanda es de lana suave.
w B1 | sleeve = manga = slíiv = The left sleeve is too long. = La manga izquierda es demasiado larga.
w B2 | window shopping = mirar escaparates = uíndou shóping = We went window shopping after lunch. = Después de comer fuimos a mirar escaparates.
w B2 | second-hand = de segunda mano = sékand jand = I bought this coat second-hand. = Compré este abrigo de segunda mano.
w B2 | out of stock = agotado en tienda = áut ov stok = Your size is out of stock. = Su talla está agotada.
w B2 | high street = calle comercial principal = jái stríit = Many high street shops have closed. = Muchas tiendas de la calle principal han cerrado.
w B2 | checkout = zona de cajas, pago = chékaut = There was a long queue at the checkout. = Había mucha cola en las cajas.
w B2 | fabric = tela, tejido = fábrik = This fabric creases very easily. = Esta tela se arruga con mucha facilidad.
w B2 | tailor = sastre = téila = A tailor can shorten those trousers. = Un sastre puede acortar esos pantalones.
w B2 | loose-fitting = holgado = lúus fíting = Wear loose-fitting clothes for the class. = Lleva ropa holgada a clase.

@ familia | Familia y relaciones
w A2 | parents = padres = péarents = My parents live in Seville. = Mis padres viven en Sevilla.
w A2 | grandson = nieto = gránsan = Her grandson is three years old. = Su nieto tiene tres años.
w A2 | granddaughter = nieta = grándoota = My granddaughter can already read. = Mi nieta ya sabe leer.
w A2 | boyfriend = novio = bóifrend = Her boyfriend is from Wales. = Su novio es de Gales.
w A2 | girlfriend = novia = guélfrend = I met my girlfriend at work. = Conocí a mi novia en el trabajo.
w A2 | nephew = sobrino = néfiu = My nephew likes football. = A mi sobrino le gusta el fútbol.
w A2 | niece = sobrina = níis = I am going to visit my niece. = Voy a visitar a mi sobrina.
w A2 | grandchildren = nietos = gránchildren = They have five grandchildren. = Tienen cinco nietos.
w B1 | relative = pariente = rélativ = I have a relative who lives in Canada. = Tengo un pariente que vive en Canadá.
w B1 | in-laws = suegros, familia política = ín loos = We are having dinner with my in-laws. = Vamos a cenar con mis suegros.
w B1 | stepmother = madrastra = stépmada = He gets on well with his stepmother. = Se lleva bien con su madrastra.
w B1 | only child = hijo único = óunli cháild = I grew up as an only child. = Me crié como hijo único.
w B1 | bring up = criar, educar = bring ap = It isn't easy to bring up three kids. = No es fácil criar a tres hijos.
w B1 | grow up = crecer, hacerse mayor = gróu ap = Where did you grow up? = ¿Dónde te criaste?
w B1 | get married = casarse = guet márid = They are going to get married in May. = Se van a casar en mayo.
w B1 | divorced = divorciado = divóost = My brother has been divorced for years. = Mi hermano lleva años divorciado.
w B2 | sibling = hermano o hermana = síbling = Do you have any siblings? = ¿Tienes hermanos?
w B2 | upbringing = crianza, educación en casa = ápbringuing = She had a very strict upbringing. = Recibió una educación muy estricta.
w B2 | look up to = admirar a alguien = luk ap tu = I have always looked up to him. = Siempre lo he admirado.
w B2 | drift apart = distanciarse = drift apáat = We began to drift apart after university. = Empezamos a distanciarnos después de la universidad.
w B2 | settle down = sentar la cabeza = sétel dáun = He isn't ready to settle down yet. = Todavía no está listo para sentar la cabeza.
w B2 | godparents = padrinos = gódpearents = Her godparents never forget her birthday. = Sus padrinos nunca olvidan su cumpleaños.
w B2 | close-knit = muy unido = clóus nit = We come from a close-knit family. = Venimos de una familia muy unida.
w B2 | get along = llevarse bien = guet alóng = The two cousins get along really well. = Los dos primos se llevan muy bien.

@ caracter | Carácter
w A2 | friendly = simpático, amable = fréndli = Our new neighbour is very friendly. = Nuestro nuevo vecino es muy simpático.
w A2 | funny = gracioso = fáni = My uncle is really funny. = Mi tío es muy gracioso.
w A2 | clever = listo = cléva = She is a very clever girl. = Es una chica muy lista.
w A2 | polite = educado = poláit = The waiter was very polite. = El camarero fue muy educado.
w A2 | serious = serio = síirias = My boss is a serious man. = Mi jefe es un hombre serio.
w A2 | honest = sincero, honrado = ónist = I think he is an honest person. = Creo que es una persona honrada.
w A2 | sporty = deportista = spóoti = My sister is very sporty. = Mi hermana es muy deportista.
w A2 | calm = tranquilo, sereno = caam = My mother is always calm. = Mi madre siempre está tranquila.
w B1 | talkative = hablador = tóokativ = He gets very talkative after dinner. = Se pone muy hablador después de cenar.
w B1 | ambitious = ambicioso = ambíshas = She is ambitious and wants to lead. = Es ambiciosa y quiere dirigir.
w B1 | sensible = sensato = sénsibel = It would be sensible to wait. = Lo sensato sería esperar.
w B1 | sensitive = sensible = sénsitiv = He is very sensitive to criticism. = Es muy sensible a las críticas.
w B1 | moody = de humor cambiante = múudi = Teenagers can be rather moody. = Los adolescentes pueden ser algo cambiantes.
w B1 | bossy = mandón = bósi = My older sister is a bit bossy. = Mi hermana mayor es un poco mandona.
w B1 | impatient = impaciente = impéishent = I get impatient when I have to queue. = Me impaciento cuando tengo que hacer cola.
w B1 | mean = tacaño, mezquino = míin = Don't be so mean to your brother. = No seas tan mezquino con tu hermano.
w B2 | easy-going = de trato fácil = íisi góuing = My flatmate is really easy-going. = Mi compañero de piso es muy fácil de tratar.
w B2 | open-minded = de mente abierta = óupen máindid = Travelling has made me more open-minded. = Viajar me ha hecho más abierto de mente.
w B2 | narrow-minded = de mente cerrada = nárou máindid = Some people are very narrow-minded. = Hay gente muy cerrada de mente.
w B2 | down-to-earth = sencillo, con los pies en el suelo = dáun tu ez = Despite her success, she is down-to-earth. = A pesar de su éxito, es muy sencilla.
w B2 | outgoing = extrovertido = autgóuing = You need to be outgoing in sales. = En ventas hay que ser extrovertido.
w B2 | arrogant = arrogante = árogant = He came across as rather arrogant. = Dio la impresión de ser bastante arrogante.
w B2 | stingy = rácano = stínyi = Don't be stingy with the chocolate. = No seas rácano con el chocolate.
w B2 | self-centred = egocéntrico = self séntad = She can be a bit self-centred. = A veces es un poco egocéntrica.

@ emociones | Emociones
w A2 | sad = triste = sad = I feel sad today. = Hoy me siento triste.
w A2 | angry = enfadado = ángri = My boss was angry with me. = Mi jefe estaba enfadado conmigo.
w A2 | excited = ilusionado, emocionado = iksáitid = The children are excited about Christmas. = Los niños están ilusionados con la Navidad.
w A2 | surprised = sorprendido = sapráist = I was surprised to see him. = Me sorprendió verlo.
w A2 | scared = asustado = skéad = My dog is scared of fireworks. = A mi perro le asustan los petardos.
w A2 | glad = contento, alegre = glad = I am glad you can come. = Me alegro de que puedas venir.
w A2 | in love = enamorado = in lav = They are very much in love. = Están muy enamorados.
w A2 | cry = llorar = crái = The baby started to cry. = El bebé empezó a llorar.
w B1 | anxious = ansioso, inquieto = ánkshas = I always feel anxious before exams. = Siempre me pongo ansioso antes de los exámenes.
w B1 | frightened = atemorizado = fráitend = She was too frightened to move. = Estaba demasiado asustada para moverse.
w B1 | delighted = encantado = diláitid = We were delighted with the news. = Nos encantó la noticia.
w B1 | relieved = aliviado = rilíivd = I was relieved to hear your voice. = Sentí alivio al oír tu voz.
w B1 | lonely = que se siente solo = lóunli = He felt lonely in the new city. = Se sentía solo en la ciudad nueva.
w B1 | miserable = muy desanimado = mísarabel = This weather makes me feel miserable. = Este tiempo me deja muy desanimado.
w B1 | cheer up = animarse, animar = chía ap = Come on, cheer up, it is Friday. = Venga, anímate, que es viernes.
w B1 | calm down = calmarse = caam dáun = Take a deep breath and calm down. = Respira hondo y cálmate.
w B2 | frustrated = frustrado = frastréitid = I get frustrated when the internet fails. = Me frustro cuando falla internet.
w B2 | ashamed = avergonzado = ashéimd = He was ashamed of what he said. = Se avergonzaba de lo que dijo.
w B2 | grateful = agradecido = gréitful = I'm really grateful for your help. = Te agradezco mucho tu ayuda.
w B2 | hopeful = esperanzado = jóupful = We are hopeful that things will change. = Tenemos esperanza de que las cosas cambien.
w B2 | thrilled = entusiasmado = zrild = She was thrilled to get the job. = Le entusiasmó conseguir el trabajo.
w B2 | devastated = destrozado, hundido = dévasteitid = They were devastated when the dog died. = Se quedaron destrozados cuando murió el perro.
w B2 | fed up = harto = fed ap = I'm fed up with this traffic. = Estoy harto de este tráfico.
w B2 | homesick = con nostalgia de casa = jóumsik = I felt homesick during my first month. = Eché de menos mi casa el primer mes.

@ tecnologia | Móvil e internet
w A2 | laptop = ordenador portátil = láptop = I work on my laptop at home. = En casa trabajo con el portátil.
w A2 | internet = internet = ínternet = The internet is very slow today. = Hoy internet va muy lento.
w A2 | mobile = móvil = móubail = My mobile is in my bag. = Mi móvil está en el bolso.
w A2 | app = aplicación = ap = This app is very easy. = Esta aplicación es muy fácil.
w A2 | selfie = autofoto = sélfi = We took a selfie by the sea. = Nos hicimos una autofoto junto al mar.
w A2 | click = hacer clic = klik = You have to click here. = Tienes que hacer clic aquí.
w A2 | Wi-Fi = red inalámbrica = uái fái = Is there free Wi-Fi here? = ¿Hay wifi gratis aquí?
w A2 | text message = mensaje de texto = tekst mésich = She sent me a text message. = Me mandó un mensaje de texto.
w B1 | log in = iniciar sesión = log in = I can't log in to my account. = No puedo entrar en mi cuenta.
w B1 | social media = redes sociales = sóushal míidia = I spend too much time on social media. = Paso demasiado tiempo en las redes sociales.
w B1 | attachment = archivo adjunto = atáchment = You forgot to include the attachment. = Se te ha olvidado el adjunto.
w B1 | headphones = auriculares = jédfouns = I always wear headphones on the train. = En el tren siempre llevo auriculares.
w B1 | switch off = apagar = suích of = Please switch off your phones now. = Apaguen los teléfonos ahora, por favor.
w B1 | scroll = desplazar la pantalla = skróul = Scroll down to see the prices. = Baja por la pantalla para ver los precios.
w B1 | online = en línea, por internet = ónlain = I bought the tickets online. = Compré las entradas por internet.
w B1 | username = nombre de usuario = iúsaneim = Type your username in the first box. = Escribe tu usuario en la primera casilla.
w B2 | back up = hacer copia de seguridad = bak ap = Remember to back up your photos. = Acuérdate de hacer copia de tus fotos.
w B2 | crash = colgarse, bloquearse = crash = The program tends to crash without warning. = El programa suele colgarse sin avisar.
w B2 | glitch = fallo técnico = glich = A small glitch delayed the payment. = Un pequeño fallo retrasó el pago.
w B2 | subscribe = suscribirse = sabskráib = You can subscribe for free. = Puedes suscribirte gratis.
w B2 | notification = aviso, notificación = noutifikéishon = I turned off every notification at night. = Quité todas las notificaciones por la noche.
w B2 | settings = ajustes = sétings = You can change it in the settings. = Puedes cambiarlo en los ajustes.
w B2 | malware = programa malicioso = málwea = The file contained some nasty malware. = El archivo tenía un programa malicioso muy dañino.
w B2 | phishing = estafa por correo falso = físhing = That email looks like a phishing attempt. = Ese correo parece un intento de estafa.

@ estudios | Estudios
w A2 | exam = examen = igzám = I have an exam on Monday. = Tengo un examen el lunes.
w A2 | lesson = lección, clase = léson = My English lesson starts at six. = Mi clase de inglés empieza a las seis.
w A2 | notebook = cuaderno = nóutbuk = Write the words in your notebook. = Escribe las palabras en tu cuaderno.
w A2 | dictionary = diccionario = díkshonri = Can I use a dictionary? = ¿Puedo usar un diccionario?
w A2 | pen = bolígrafo = pen = Can you lend me a pen? = ¿Me prestas un bolígrafo?
w A2 | rubber = goma de borrar = rába = I need a rubber for this. = Necesito una goma para esto.
w A2 | classroom = aula = clásrum = The classroom is on the second floor. = El aula está en la segunda planta.
w A2 | question = pregunta = cuéschon = I have a question for the teacher. = Tengo una pregunta para el profesor.
w B1 | grade = nota = gréid = She got a high grade in science. = Sacó buena nota en ciencias.
w B1 | assignment = trabajo que te mandan = asáinment = I have to finish this assignment tonight. = Tengo que acabar este trabajo esta noche.
w B1 | take notes = tomar apuntes = téik nóuts = I always take notes during class. = Siempre tomo apuntes en clase.
w B1 | drop out = dejar los estudios = drop áut = He decided to drop out of university. = Decidió dejar la universidad.
w B1 | primary school = colegio de primaria = práimari skuul = My daughter has just started primary school. = Mi hija acaba de empezar primaria.
w B1 | secondary school = instituto de secundaria = sékandri skuul = I learnt French at secondary school. = Aprendí francés en el instituto.
w B1 | fee = cuota, matrícula = fíi = The course fee includes the books. = La matrícula incluye los libros.
w B1 | certificate = certificado, título = setífikat = You will receive a certificate at the end. = Recibirás un certificado al final.
w B2 | dissertation = tesina = disatéishon = My dissertation is about renewable energy. = Mi tesina trata de energías renovables.
w B2 | curriculum = plan de estudios = caríkiulam = Coding is now part of the curriculum. = La programación ya está en el plan de estudios.
w B2 | tuition = enseñanza, clases de pago = tiuíshon = He needs extra tuition in maths. = Necesita clases particulares de matemáticas.
w B2 | plagiarism = plagio = pléiyarisem = Universities take plagiarism very seriously. = Las universidades se toman muy en serio el plagio.
w B2 | cram = empollar a última hora = cram = I had to cram the night before. = Tuve que empollar la noche anterior.
w B2 | undergraduate = estudiante de grado = andagrádiuat = She is an undergraduate at Leeds. = Estudia un grado en Leeds.
w B2 | feedback = comentarios sobre tu trabajo = fíidbak = The tutor gave me useful feedback. = El tutor me hizo comentarios útiles.
w B2 | distance learning = educación a distancia = dístans lérning = Distance learning suits people with jobs. = La educación a distancia va bien si trabajas.

@ ocio | Tiempo libre
w A2 | festival = festival, fiesta = féstival = We went to a music festival. = Fuimos a un festival de música.
w A2 | theatre = teatro = zíata = We are going to the theatre tonight. = Esta noche vamos al teatro.
w A2 | picnic = merienda en el campo = píknik = We had a picnic in the park. = Hicimos un pícnic en el parque.
w A2 | cartoon = dibujos animados = catúun = My son is watching a cartoon. = Mi hijo está viendo dibujos.
w A2 | magazine = revista = magasíin = She reads a magazine on the bus. = Lee una revista en el autobús.
w A2 | puzzle = rompecabezas = pásel = I like doing a puzzle at night. = Me gusta hacer un puzle por la noche.
w A2 | go out = salir = góu áut = I can't go out tonight. = Esta noche no puedo salir.
w A2 | barbecue = barbacoa = báabikiu = We are going to have a barbecue. = Vamos a hacer una barbacoa.
w B1 | exhibition = exposición = eksibíshon = There is a new exhibition at the museum. = Hay una exposición nueva en el museo.
w B1 | gallery = galería de arte = gálari = The gallery is free on Sundays. = La galería es gratis los domingos.
w B1 | performance = actuación = pafóomans = The evening performance starts at seven. = La función de tarde empieza a las siete.
w B1 | audience = público = óodiens = The audience clapped for several minutes. = El público aplaudió varios minutos.
w B1 | hang out = pasar el rato = jang áut = I like to hang out with friends. = Me gusta pasar el rato con amigos.
w B1 | gardening = jardinería = gáadning = Gardening helps me forget about work. = La jardinería me ayuda a olvidar el trabajo.
w B1 | novel = novela = nóvel = I'm reading a long novel this month. = Este mes estoy leyendo una novela larga.
w B1 | take it easy = tomárselo con calma = téik it íisi = On Sundays I just take it easy. = Los domingos me lo tomo con calma.
w B2 | binge-watch = ver capítulos sin parar = bínch uoch = We tend to binge-watch series in winter. = En invierno solemos devorar series.
w B2 | unwind = desconectar, relajarse = anuáind = A hot bath helps me unwind. = Un baño caliente me ayuda a desconectar.
w B2 | pastime = pasatiempo = pástaim = Fishing is a popular pastime here. = La pesca es un pasatiempo popular aquí.
w B2 | venue = local, recinto de un evento = véniu = The venue holds about five hundred people. = El recinto tiene capacidad para quinientas personas.
w B2 | box office = taquilla = boks ófis = Collect your seats at the box office. = Recoge tus entradas en la taquilla.
w B2 | sold out = entradas agotadas = sóuld áut = The concert sold out in minutes. = El concierto agotó las entradas en minutos.
w B2 | spare time = tiempo libre = spéa táim = I paint in my spare time. = Pinto en mi tiempo libre.
w B2 | DIY = bricolaje = díi ai uái = He spends every weekend doing DIY. = Se pasa los fines de semana haciendo bricolaje.

@ deporte | Deporte
w A2 | tennis = tenis = ténis = We play tennis on Saturdays. = Jugamos al tenis los sábados.
w A2 | basketball = baloncesto = báaskitbol = My daughter plays basketball at school. = Mi hija juega al baloncesto en el colegio.
w A2 | swimming pool = piscina = suíming puul = The swimming pool opens at nine. = La piscina abre a las nueve.
w A2 | stadium = estadio = stéidiam = The stadium is very big. = El estadio es muy grande.
w A2 | ski = esquiar = skíi = I can't ski very well. = No sé esquiar muy bien.
w A2 | skate = patinar = skéit = Children skate in the square. = Los niños patinan en la plaza.
w A2 | surf = hacer surf = sef = He is going to surf tomorrow. = Mañana va a hacer surf.
w A2 | racket = raqueta = rákit = I need a new tennis racket. = Necesito una raqueta de tenis nueva.
w B1 | referee = árbitro = referíi = The referee showed him a red card. = El árbitro le sacó tarjeta roja.
w B1 | championship = campeonato = chámpionship = Our club won the championship last year. = Nuestro club ganó el campeonato el año pasado.
w B1 | pitch = campo de juego = pich = The pitch was too wet to play on. = El campo estaba demasiado mojado para jugar.
w B1 | beat = vencer a un rival = bíit = We finally beat them at home. = Por fin les ganamos en casa.
w B1 | warm up = calentar antes de ejercicio = uóom ap = Always warm up before you run. = Calienta siempre antes de correr.
w B1 | competition = competición, concurso = competíshon = She entered a dance competition. = Se apuntó a un concurso de baile.
w B1 | athlete = atleta, deportista = áz-liit = Every athlete needs plenty of sleep. = Todo atleta necesita dormir mucho.
w B1 | supporter = aficionado, seguidor = sapóota = Thousands of supporters filled the streets. = Miles de aficionados llenaron las calles.
w B2 | opponent = adversario = apóunent = Never underestimate your opponent. = Nunca subestimes a tu adversario.
w B2 | tournament = torneo = túonament = The tournament was called off because of rain. = El torneo se suspendió por la lluvia.
w B2 | stamina = resistencia física = stámina = Swimming is great for building stamina. = Nadar es estupendo para ganar resistencia.
w B2 | knock out = eliminar = nok áut = One bad match could knock out the favourites. = Un mal partido puede eliminar a los favoritos.
w B2 | equaliser = gol del empate = íicualaisa = He scored the equaliser in the final minute. = Marcó el empate en el último minuto.
w B2 | sprint = esprintar = sprint = I had to sprint to catch the bus. = Tuve que esprintar para coger el autobús.
w B2 | relegation = descenso de categoría = religuéishon = The club is fighting against relegation. = El club lucha contra el descenso.
w B2 | set a record = batir o marcar un récord = set a rékod = She hopes to set a record this season. = Espera marcar un récord esta temporada.

@ naturaleza | Naturaleza y animales
w A2 | sheep = oveja = shíip = There are many sheep in Wales. = En Gales hay muchas ovejas.
w A2 | pig = cerdo = pig = The farmer has a big pig. = El granjero tiene un cerdo grande.
w A2 | duck = pato = dak = We saw a duck on the lake. = Vimos un pato en el lago.
w A2 | grass = hierba, césped = graas = The grass is wet this morning. = La hierba está mojada esta mañana.
w A2 | lake = lago = léik = You can swim in the lake. = Puedes nadar en el lago.
w A2 | island = isla = áiland = We are going to visit the island. = Vamos a visitar la isla.
w A2 | monkey = mono = mánki = The monkey took my banana. = El mono me quitó el plátano.
w A2 | bee = abeja = bíi = There is a bee on your shirt. = Tienes una abeja en la camisa.
w B1 | hill = colina = jil = Their house is on top of a hill. = Su casa está en lo alto de una colina.
w B1 | valley = valle = váli = The village lies in a green valley. = El pueblo está en un valle verde.
w B1 | coast = costa = cóust = We drove along the coast all day. = Recorrimos la costa en coche todo el día.
w B1 | waterfall = cascada = uóotafool = The path leads to a small waterfall. = El sendero lleva a una pequeña cascada.
w B1 | insect = insecto = ínsekt = I was bitten by some kind of insect. = Me picó algún insecto.
w B1 | branch = rama = braanch = A branch fell on the car. = Cayó una rama sobre el coche.
w B1 | feather = pluma de ave = féda = I found a long white feather. = Encontré una pluma blanca y larga.
w B1 | desert = desierto = désat = Very little grows in the desert. = En el desierto crece muy poco.
w B2 | habitat = hábitat = jábitat = The frogs are losing their natural habitat. = Las ranas están perdiendo su hábitat natural.
w B2 | species = especie = spíishiis = This species is only found in Scotland. = Esta especie solo se encuentra en Escocia.
w B2 | extinct = extinguido = ikstínkt = Many birds have become extinct. = Muchas aves se han extinguido.
w B2 | hedge = seto = jech = The cat is hiding behind the hedge. = El gato se esconde detrás del seto.
w B2 | cliff = acantilado = clif = Don't walk too close to the cliff. = No andes muy cerca del acantilado.
w B2 | stream = arroyo = stríim = A narrow stream runs through the garden. = Un arroyo estrecho cruza el jardín.
w B2 | predator = depredador = prédata = The owl is a silent predator. = El búho es un depredador silencioso.
w B2 | breed = raza de animal = bríid = What breed is your dog? = ¿De qué raza es tu perro?

@ clima | El tiempo y el clima
w A2 | sunny = soleado = sáni = It is sunny in London today. = Hoy hace sol en Londres.
w A2 | cloudy = nublado = cláudi = It was cloudy all morning. = Estuvo nublado toda la mañana.
w A2 | rainy = lluvioso = réini = I don't like rainy days. = No me gustan los días lluviosos.
w A2 | windy = ventoso = uíndi = It is very windy on the beach. = Hace mucho viento en la playa.
w A2 | sky = cielo = skái = The sky is clear tonight. = El cielo está despejado esta noche.
w A2 | snowy = nevado = snóui = We had a snowy winter. = Tuvimos un invierno con mucha nieve.
w A2 | dry = seco = drái = The summer is hot and dry. = El verano es caluroso y seco.
w A2 | wet = mojado = uét = My shoes are wet. = Mis zapatos están mojados.
w B1 | fog = niebla = fog = The fog was so thick we stopped. = La niebla era tan espesa que paramos.
w B1 | thunder = trueno = zánda = The dog is afraid of thunder. = Al perro le dan miedo los truenos.
w B1 | lightning = relámpago, rayo = láitning = The tree was struck by lightning. = Al árbol le cayó un rayo.
w B1 | forecast = pronóstico = fóocaast = The forecast says it will rain later. = El pronóstico dice que lloverá luego.
w B1 | freezing = helador = fríising = It's freezing, so take your coat. = Hace un frío helador, llévate el abrigo.
w B1 | heatwave = ola de calor = jíitueiv = The heatwave lasted for ten days. = La ola de calor duró diez días.
w B1 | rainbow = arcoíris = réinbou = We saw a rainbow over the fields. = Vimos un arcoíris sobre los campos.
w B1 | pour = llover a cántaros, verter = poo = Take an umbrella, it may pour. = Coge paraguas, puede llover a cántaros.
w B2 | drizzle = llovizna = drísel = A light drizzle began at noon. = A mediodía empezó una ligera llovizna.
w B2 | breeze = brisa = bríis = There was a pleasant breeze by the river. = Corría una brisa agradable junto al río.
w B2 | gust = ráfaga = gast = A sudden gust blew my hat off. = Una ráfaga repentina me voló el sombrero.
w B2 | humid = húmedo (aire) = jiúmid = August is usually very humid there. = Allí agosto suele ser muy húmedo.
w B2 | overcast = encapotado = óuvacaast = The sky stayed overcast all weekend. = El cielo siguió encapotado todo el fin de semana.
w B2 | muggy = bochornoso = mági = It was too muggy to sleep. = Hacía demasiado bochorno para dormir.
w B2 | frost = escarcha = frost = There was frost on the windows. = Había escarcha en las ventanas.
w B2 | hail = granizo = jéil = The hail damaged several parked cars. = El granizo dañó varios coches aparcados.

@ ciudad | La ciudad
w A2 | town = ciudad pequeña = táun = I live in a small town. = Vivo en una ciudad pequeña.
w A2 | café = cafetería = cáfei = There is a café on the corner. = Hay una cafetería en la esquina.
w A2 | hotel = hotel = joutél = Our hotel is near the river. = Nuestro hotel está cerca del río.
w A2 | cathedral = catedral = cazíidral = We visited the cathedral on Sunday. = El domingo visitamos la catedral.
w A2 | shopping centre = centro comercial = shóping sénta = The shopping centre opens at ten. = El centro comercial abre a las diez.
w A2 | fire station = parque de bomberos = fáia stéishon = The fire station is next door. = El parque de bomberos está al lado.
w A2 | zoo = zoológico = suu = We are going to the zoo. = Vamos a ir al zoo.
w A2 | statue = estatua = státchuu = I can see the statue from here. = Veo la estatua desde aquí.
w B1 | town hall = ayuntamiento = táun jool = The town hall is in the main square. = El ayuntamiento está en la plaza mayor.
w B1 | crossroads = cruce de calles = crósrouds = Turn left when you reach the crossroads. = Gira a la izquierda al llegar al cruce.
w B1 | roundabout = rotonda = ráundabaut = Take the second exit at the roundabout. = En la rotonda, toma la segunda salida.
w B1 | pedestrian = peatón = pedéstrian = This street is for pedestrians only. = Esta calle es solo para peatones.
w B1 | zebra crossing = paso de cebra = sébra crósing = Cross the road at the zebra crossing. = Cruza por el paso de cebra.
w B1 | avenue = avenida = áveniu = The hotel is on a wide avenue. = El hotel está en una avenida ancha.
w B1 | outskirts = afueras = áutskets = They live on the outskirts of Leeds. = Viven en las afueras de Leeds.
w B1 | fountain = fuente = fáuntin = Let's meet by the fountain at six. = Quedamos junto a la fuente a las seis.
w B2 | landmark = lugar emblemático = lándmaak = The clock tower is a famous landmark. = La torre del reloj es un símbolo famoso.
w B2 | skyline = silueta de la ciudad = skáilain = New towers have changed the skyline. = Las torres nuevas han cambiado la silueta urbana.
w B2 | cycle lane = carril bici = sáikel léin = The council is building another cycle lane. = El ayuntamiento está haciendo otro carril bici.
w B2 | congestion = congestión de tráfico = conyéschon = Congestion is worse on Friday afternoons. = El atasco empeora los viernes por la tarde.
w B2 | high-rise = edificio muy alto = jái ráis = She lives in a high-rise near the docks. = Vive en una torre cerca de los muelles.
w B2 | run-down = deteriorado = ran dáun = The area used to be quite run-down. = La zona antes estaba bastante deteriorada.
w B2 | amenities = servicios del barrio = améenitis = The new estate has very few amenities. = La urbanización nueva tiene muy pocos servicios.
w B2 | urban = urbano = éeban = Urban life can be quite stressful. = La vida urbana puede ser bastante estresante.

@ noticias | Noticias y sociedad
w A2 | news = noticias = niús = I watch the news every evening. = Veo las noticias cada tarde.
w A2 | article = artículo = áatikel = I read an article about bees. = Leí un artículo sobre las abejas.
w A2 | police = policía = políis = The police are looking for him. = La policía lo está buscando.
w A2 | president = presidente = président = The president is going to speak today. = El presidente va a hablar hoy.
w A2 | war = guerra = uóo = My grandfather was in the war. = Mi abuelo estuvo en la guerra.
w A2 | peace = paz = píis = Everybody in the country wants peace. = Todo el país quiere la paz.
w A2 | world = mundo = uéeld = It is the biggest in the world. = Es el más grande del mundo.
w A2 | people = gente = píipol = Many people live in this area. = Mucha gente vive en esta zona.
w B1 | election = elecciones = ilékshon = The election will be held in June. = Las elecciones serán en junio.
w B1 | vote = votar = vóut = You can vote when you turn eighteen. = Puedes votar al cumplir dieciocho.
w B1 | strike = huelga = stráik = The bus drivers are on strike. = Los conductores de autobús están en huelga.
w B1 | protest = protesta = próutest = Thousands joined the protest on Saturday. = Miles de personas se unieron a la protesta el sábado.
w B1 | report = informe, reportaje = ripóot = The report was published this morning. = El informe se publicó esta mañana.
w B1 | society = sociedad = sosáieti = Technology has changed our society. = La tecnología ha cambiado nuestra sociedad.
w B1 | charity = organización benéfica = chárity = She works for a children's charity. = Trabaja en una organización benéfica infantil.
w B1 | victim = víctima = víktim = The victim was taken to hospital. = Trasladaron a la víctima al hospital.
w B2 | policy = política, medida = pólisi = The new housing policy has divided opinion. = La nueva política de vivienda ha dividido opiniones.
w B2 | campaign = campaña = campéin = They launched a campaign against plastic bags. = Lanzaron una campaña contra las bolsas de plástico.
w B2 | inflation = inflación = infléishon = Inflation has pushed up food prices. = La inflación ha encarecido los alimentos.
w B2 | unemployment = desempleo = animplóiment = Unemployment fell slightly last quarter. = El paro bajó un poco el último trimestre.
w B2 | scandal = escándalo = skándal = The scandal forced him to step down. = El escándalo le obligó a dimitir.
w B2 | poll = encuesta, sondeo = póul = The latest poll shows a close race. = El último sondeo muestra mucha igualdad.
w B2 | ban = prohibir = ban = They want to ban cars from the centre. = Quieren prohibir los coches en el centro.
w B2 | witness = testigo = uítnes = A witness saw the van drive away. = Un testigo vio alejarse la furgoneta.

@ coche | El coche
w A2 | van = furgoneta = van = My brother drives a white van. = Mi hermano conduce una furgoneta blanca.
w A2 | lorry = camión = lóri = There is a lorry in front of us. = Hay un camión delante de nosotros.
w A2 | petrol = gasolina = pétrol = We need to buy petrol. = Tenemos que echar gasolina.
w A2 | wheel = rueda = uíil = The car has a broken wheel. = El coche tiene una rueda rota.
w A2 | driving licence = carné de conducir = dráiving láisens = Can I see your driving licence? = ¿Me enseña su carné de conducir?
w A2 | car park = aparcamiento = caa paak = The car park is full today. = El aparcamiento está lleno hoy.
w A2 | petrol station = gasolinera = pétrol stéishon = We stopped at a petrol station. = Paramos en una gasolinera.
w A2 | mechanic = mecánico = mekánik = The mechanic can fix it today. = El mecánico puede arreglarlo hoy.
w B1 | tyre = neumático = táia = You should check the tyre pressure. = Deberías mirar la presión de los neumáticos.
w B1 | boot = maletero = buut = Put the shopping in the boot. = Mete la compra en el maletero.
w B1 | bonnet = capó = bónit = He opened the bonnet to look. = Abrió el capó para mirar.
w B1 | windscreen = parabrisas = uíndskriin = A stone cracked the windscreen. = Una piedra rajó el parabrisas.
w B1 | seat belt = cinturón de seguridad = síit belt = Fasten your seat belt, please. = Abróchate el cinturón, por favor.
w B1 | steering wheel = volante = stíiring uíil = Keep both hands on the steering wheel. = Mantén las dos manos en el volante.
w B1 | speed limit = límite de velocidad = spíid límit = The speed limit here is thirty. = Aquí el límite de velocidad es treinta.
w B1 | overtake = adelantar = ouvatéik = It's not safe to overtake on this bend. = No es seguro adelantar en esta curva.
w B2 | clutch = embrague = clach = The clutch needs to be replaced. = Hay que cambiar el embrague.
w B2 | gearbox = caja de cambios = guíaboks = A new gearbox would cost a fortune. = Una caja de cambios nueva costaría un dineral.
w B2 | dashboard = salpicadero = dáshbood = A warning light came on the dashboard. = Se encendió un aviso en el salpicadero.
w B2 | indicator = intermitente = índikeita = You forgot to use your indicator. = Se te ha olvidado poner el intermitente.
w B2 | exhaust = tubo de escape = igzóost = Black smoke was coming from the exhaust. = Salía humo negro del tubo de escape.
w B2 | pull over = parar a un lado = pul óuva = The officer told me to pull over. = El agente me mandó parar a un lado.
w B2 | puncture = pinchazo = pánkcha = We got a puncture on the motorway. = Pinchamos en la autopista.
w B2 | tailback = caravana, retención = téilbak = There is a five-mile tailback ahead. = Hay una retención de cinco millas más adelante.
`;
