const NOVELA=`
@ c1|A1|The Key|La llave|Hasta ahora: Nora Vidal tiene 41 años y es electricista en Valencia. Acaba de llegar a Saltby, un pueblo de la costa inglesa, porque ha heredado un cine.
g key = llave
g rain = lluvia
g closed = cerrado
g step = escalón
g tickets = entradas
g sell = vender
g tin = lata
p
s Nora is in Saltby, in England. | Nora está en Saltby, en Inglaterra.
s It is cold and there is a lot of rain. | Hace frío y llueve mucho.
s She has a bag and a key. | Lleva una bolsa y una llave.
s The key is old and very big. | La llave es vieja y muy grande.
p
s In front of her there is a cinema. | Delante de ella hay un cine.
s The name is The Lantern. | Se llama The Lantern.
s It is closed and very dark. | Está cerrado y muy oscuro.
s This is her great-uncle Ted's cinema. | Es el cine de su tío abuelo Ted.
s Now it is hers. | Ahora es de ella.
p
d f Rose Good morning! Are you Nora? | ¡Buenos días! ¿Eres Nora?
d f Nora Yes, I am. And you are? | Sí, soy yo. ¿Y tú eres?
d f Rose I am Rose. I sell the tickets here. | Soy Rose. Aquí las entradas las vendo yo.
d f Nora I am here for one week. I want to sell the cinema. | He venido una semana. Quiero vender el cine.
p
s Rose is quiet for a moment. | Rose se queda callada un momento.
s Then she looks down at the door. | Luego mira hacia el pie de la puerta.
s There is a round tin on the step. | En el escalón hay una lata redonda.
s On the tin there is one word: NORA. | En la lata hay una sola palabra: NORA.
q What is the weather like? | It is cold and wet. | It is warm and sunny. | It is hot and dry. | 2 | La frase dice que hace frío y que llueve.
q Who is Rose? | She sells the cinema tickets. | She sells houses in Saltby. | She cleans the hotel rooms. | 12 | Ella misma dice que vende las entradas allí.
q Why is Nora in Saltby? | to sell the cinema | to visit her friend | to learn to cook | 13 | Dice que ha venido una semana para venderlo.
q How long is her visit? | one week | one month | one year | 13 | Dice «for one week».
q What is on the step? | a tin with her name | a bag with money | a box with a cat | 17 | La lata está en el escalón y lleva escrito su nombre.
e What do you think is in the tin? | ¿Qué crees que hay en la lata?
@ c2|A1|The Tin|La lata|Hasta ahora: Nora ha heredado el cine The Lantern y quiere venderlo. En la puerta hay una lata con su nombre.
g opens = abre
g film = película
g note = nota
g light = luz
g kitchen = cocina
g writing = letra
g dead = muerto
p
s Nora and Rose go to the café. | Nora y Rose van a la cafetería.
s The café is next to the cinema. | La cafetería está al lado del cine.
s Rose makes tea in the small kitchen. | Rose prepara té en la pequeña cocina.
s Nora opens the tin very slowly. | Nora abre la lata muy despacio.
p
s Inside, there is a piece of film. | Dentro hay un trozo de película.
s There is also a small note. | También hay una notita.
s Nora can read English, but slowly. | Nora sabe leer en inglés, pero despacio.
s Her grandmother's family is from here. | La familia de su abuela es de aquí.
p
d f Nora The note says “Look at the light”. What is this? | La nota dice «Mira la luz». ¿Qué es esto?
d f Rose Can I see it, please? | ¿Me dejas verlo, por favor?
s Rose takes the note in her hand. | Rose coge la nota con la mano.
p
s Her face is white now. | Se ha puesto blanca.
s Suddenly, her cup falls. | De pronto se le cae la taza.
s It is on the floor in three pieces. | Está en el suelo, en tres trozos.
p
d f Nora Are you all right, Rose? | ¿Estás bien, Rose?
d f Rose This is Ted's writing. | Esta es la letra de Ted.
d f Nora But Ted is dead. | Pero Ted está muerto.
d f Rose Yes. It is three months now. | Sí. Ya va para tres meses.
q Where is the café? | next to the cinema | behind the station | near the hospital | 2 | La frase dice que está al lado del cine.
q What is in the tin? | some film and a note | some money and a key | some photos and a ring | 6 | Dentro hay un trozo de película y, además, una nota.
q What does the note say? | Look at the light. | Close the cinema. | Go home to Spain. | 9 | Nora lee la nota en voz alta.
q How does Rose feel when she sees the note? | very surprised | very bored | very hungry | 12 | Se le pone la cara blanca: es una señal de sorpresa.
q Who writes like this? | Ted | Rose | Nora's mother | 16 | Rose reconoce la letra de Ted.
e Who do you think leaves the tin at the door? | ¿Quién crees que deja la lata en la puerta?
@ c3|A1|Inside The Lantern|Dentro del cine|Hasta ahora: en la puerta del cine había una lata con un trozo de película y una nota escrita con la letra de Ted, que murió hace tres meses.
g seat = butaca
g dust = polvo
g screen = pantalla
g box = caja
g wires = cables
g job = trabajo
g door = puerta
p
s Nora opens the big cinema door. | Nora abre la gran puerta del cine.
s Inside, there are ninety red seats. | Dentro hay noventa butacas rojas.
s There is dust on every seat. | Hay polvo en todas las butacas.
s The screen is big and grey. | La pantalla es grande y gris.
s There is no light at all. | No hay nada de luz.
p
d f Rose Be careful! The floor is not safe. | ¡Cuidado! El suelo no es seguro.
d f Nora Where is the fuse box? | ¿Dónde está el cuadro de la luz?
d f Rose It is behind the ticket office. | Está detrás de la taquilla.
p
s Nora is an electrician. | Nora es electricista.
s This is her job every day. | Este es su trabajo de todos los días.
s The wires are very old. | Los cables son muy viejos.
s Some wires are dangerous. | Algunos son peligrosos.
s She works with a torch for an hour. | Trabaja una hora alumbrándose con una linterna.
p
s Then there is light in the cinema. | Entonces se hace la luz en el cine.
s Rose laughs and claps her hands. | Rose se ríe y aplaude.
s But a man is at the door. | Pero hay un hombre en la puerta.
d m Mr Holt Lovely lights. What a pity! | Qué luces tan bonitas. ¡Qué lástima!
q How many seats are there? | ninety | nineteen | nine | 2 | La segunda frase dice noventa.
q Where is the fuse box? | behind the ticket office | under the big screen | next to the front door | 8 | Lo dice Rose.
q What is Nora's job? | She is an electrician. | She is a teacher. | She is a painter. | 9 | Nora es electricista.
q What are the wires like? | old and dangerous | new and clean | short and blue | 11 | Son muy viejos, y algunos peligrosos.
q How does Rose feel about the lights? | She is very happy. | She is very angry. | She is very tired. | 15 | Se ríe y aplaude, así que está contenta.
e Why does the man say «What a pity»? | ¿Por qué dice el hombre «qué lástima»?
@ c4|A1|The Man with the Smile|El hombre de la sonrisa|Hasta ahora: Nora ha devuelto la luz al cine. En la puerta ha aparecido un desconocido que dice que es una lástima.
g car park = aparcamiento
g money = dinero
g paper = papel
g sign = firmar
g Friday = viernes
g think = pensar
g walls = paredes
p
s The man has a smart coat. | El hombre lleva un abrigo elegante.
s His name is Mr Holt. | Es el señor Holt.
s He is fifty-five and he smiles a lot. | Tiene cincuenta y cinco años y sonríe mucho.
p
d m Mr Holt Saltby needs a car park. | Saltby necesita un aparcamiento.
d f Nora A car park? Here? | ¿Un aparcamiento? ¿Aquí?
d m Mr Holt Yes. No walls, no seats, only cars. | Sí. Sin paredes ni butacas, solo coches.
p
s He has a piece of paper in his hand. | Lleva un papel en la mano.
s There is a big number on it. | Tiene escrita una cifra muy alta.
s It is a lot of money. | Es mucho dinero.
s Nora can buy a new van with it. | Con eso Nora puede comprarse una furgoneta nueva.
p
d m Mr Holt You can sign on Friday. | Puede firmar el viernes.
d f Nora I need to think about it. | Me lo pensaré.
s Mr Holt looks at the red seats. | El señor Holt mira las butacas rojas.
s He does not smile now. | Ya no sonríe.
s Then he goes out into the rain. | Luego sale a la calle, bajo la lluvia.
p
d f Rose Please do not sell it. | Por favor, no lo vendas.
d f Nora Why not? It is only an old building. | ¿Por qué no? Solo es un edificio viejo.
d f Rose Because there are more tins. I know it. | Porque hay más latas. Lo sé.
q What does Mr Holt want to make? | a car park | a supermarket | a small hotel | 4 | Dice que Saltby necesita un aparcamiento.
q What is on the paper? | a big number | a small map | an old photo | 8 | El papel lleva una cifra muy alta.
q When can Nora sign? | on Friday | on Monday | on Sunday | 11 | Holt dice el viernes.
q What does Nora answer to Mr Holt? | She needs to think. | She wants to sign now. | She hates the money. | 12 | Ni acepta ni rechaza: dice que puede pensarlo.
q Why does Rose not want Nora to sell? | She thinks more tins will come. | She wants to buy a new van. | She likes Mr Holt's car park. | 18 | Rose dice que hay más latas.
e Is it a good idea to sell the cinema? Why? | ¿Es buena idea vender el cine? ¿Por qué?
@ c5|A1|Leo and the Window|Leo y la ventana|Hasta ahora: el señor Holt ofrece mucho dinero por el cine para hacer un aparcamiento. Rose le pide a Nora que no venda.
g nephew = sobrino
g holiday = vacaciones
g window = ventana
g girl = niña
g raincoat = chubasquero
g torch = linterna
g yellow = amarillo
p
s On Wednesday, Leo comes to Saltby. | El miércoles llega Leo a Saltby.
s He is Nora's nephew, and he is sixteen. | Es sobrino de Nora y tiene dieciséis años.
s He has two weeks' holiday. | Tiene dos semanas de vacaciones.
d m Leo There is no wifi here! | ¡Aquí no hay wifi!
d f Nora No, but there is fish and chips. | No, pero hay pescado con patatas.
p
s After lunch, Leo finds the tin. | Después de comer, Leo encuentra la lata.
s He takes the film to the window. | Se lleva la película a la ventana.
s The pictures are very, very small. | Las imágenes son diminutas.
s He uses his phone to make them big. | Las amplía con el móvil.
p
d m Leo Look! There is a girl here. | ¡Mira! Aquí hay una niña.
s The girl is about five years old. | La niña tiene unos cinco años.
s She has a yellow raincoat and short hair. | Lleva un chubasquero amarillo y el pelo corto.
s In her hand, there is a torch. | Tiene una linterna en la mano.
s She stands in the cinema, near the screen. | Está en el cine, cerca de la pantalla.
p
d m Leo Who is she? | ¿Quién es?
d f Nora I do not know. Ted has no children. | No lo sé. Ted no tiene hijos.
d m Leo Then why is this film for you? | Entonces, ¿por qué es para ti esta película?
q Who is Leo? | Nora's nephew | Rose's grandson | Nora's young brother | 2 | Es su sobrino.
q What does Leo not like? | There is no internet. | There is no hot food. | There is no television. | 4 | Se queja de que no hay wifi.
q How does Leo see the small pictures well? | He uses his phone. | He uses old glasses. | He uses the screen. | 9 | Las amplía con el móvil.
q What colour is the raincoat? | yellow | green | red | 12 | Es un chubasquero amarillo.
q What does Leo's last question show? | He thinks the film is about Nora. | He wants to go home to Spain. | He does not like old films. | 17 | Pregunta por qué la película es para ella: sospecha que tiene relación con Nora.
e Who is the girl in the yellow raincoat? | ¿Quién es la niña del chubasquero amarillo?
@ c6|A1|Friday|Viernes|Hasta ahora: ha llegado Leo, el sobrino de Nora. En el trozo de película han descubierto a una niña con un chubasquero amarillo dentro del cine.
g harbour = puerto
g boat = barco
g fisherman = pescador
g month = mes
g pen = bolígrafo
g today = hoy
g new = nuevo
p
s On Thursday, Nora walks to the harbour. | El jueves, Nora va andando al puerto.
s There are small boats and noisy birds. | Hay barcas y pájaros escandalosos.
s A fisherman sits in a blue boat. | Un pescador está sentado en una barca azul.
s He is Frank, and he is fifty. | Es Frank y tiene cincuenta años.
s He does not like to talk. | No le gusta hablar.
p
d f Nora Are you a friend of Ted? | ¿Eres amigo de Ted?
d m Frank Yes. | Sí.
d f Nora Can you tell me something about him? | ¿Puede contarme algo de él?
d m Frank Patient man. You be patient too. | Un hombre con paciencia. Ten paciencia tú también.
p
s On Friday, Mr Holt comes with a pen. | El viernes, el señor Holt aparece con un bolígrafo.
s The paper is on the ticket desk. | El papel está en el mostrador de la taquilla.
s Nora looks at the paper for a long time. | Nora se queda mirando el papel un buen rato.
s Then she looks at the piece of film. | Después mira el trozo de película.
d f Nora Not today, Mr Holt. | Hoy no, señor Holt.
p
s Leo goes home, and Nora stays. | Leo vuelve a casa y Nora se queda.
s One week is now three weeks. | Una semana se ha convertido en tres.
s Then it is a month. | Luego es un mes.
s On the first of May, she opens the door. | El primero de mayo, abre la puerta.
s There is a new tin on the step. | Hay una lata nueva en el escalón.
q Where does Nora meet Frank? | at the harbour | at the station | at the school | 1 | Va al puerto y allí está el pescador.
q What kind of man is Frank? | He is very quiet. | He is very funny. | He is very young. | 5 | No le gusta hablar.
q What does Frank ask Nora to be? | patient | careful | happy | 9 | Le dice «You be patient too».
q What does Nora do on Friday? | She does not sign. | She signs the paper. | She breaks the pen. | 14 | Dice «hoy no»: no firma.
q When does the new tin arrive? | on the first of May | on the last day of April | on the next Friday | 18 | Aparece el primero de mayo.
e What can the new note say? | ¿Qué puede decir la nota nueva?
@ c7|A2|Wake It Up|Despiértalo|Hasta ahora: Nora no ha firmado la venta del cine. El primero de mayo aparece una segunda lata en el escalón.
g projector = proyector
g boss = jefe
g repair = reparar
g stairs = escaleras
g cheaper = más barato
g wake it up = despiértalo
g holiday = vacaciones
p
s Nora took the second tin inside and opened it on the ticket desk. | Nora metió la segunda lata y la abrió en el mostrador de la taquilla.
s There was another piece of film, a little longer than the first one. | Había otro trozo de película, un poco más largo que el primero.
s The note was shorter: The projector is sleeping. Wake it up. | La nota era más corta: «El proyector está dormido. Despiértalo».
p
s The projector lived in a tiny room at the top of the stairs. | El proyector vivía en un cuartito en lo alto de las escaleras.
s It was black, heavy and older than Nora. | Era negro, pesado y más viejo que Nora.
s She looked at it for a long time and then she smiled. | Lo observó un buen rato y después sonrió.
d f Nora I can repair motors and lamps. I can repair you too. | Sé arreglar motores y lámparas. También puedo arreglarte a ti.
p
s That evening, she phoned her boss in Valencia. | Esa tarde llamó a su jefe, en Valencia.
d m Paco Where are you? You said one week! | ¿Dónde estás? ¡Dijiste una semana!
d f Nora I know. I am going to take my summer holiday now. | Ya lo sé. Me voy a coger ahora las vacaciones de verano.
d m Paco In May? In England? Are you ill? | ¿En mayo? ¿En Inglaterra? ¿Estás mala?
p
s Nora did not have a good answer. | Nora no tenía una buena respuesta.
s The hotel was expensive, so she moved into the room behind the cinema. | El hotel era caro, así que se instaló en el cuarto de detrás del cine.
s It was cheaper, but it was also colder. | Salía más barato, pero también hacía más frío.
p
s At midnight, she heard steps in the street. | A medianoche oyó pasos en la calle.
s She ran to the window and saw a woman with a camera. | Corrió a la ventana y vio a una mujer con una cámara.
s The woman was taking photos of the door. | La mujer estaba fotografiando la puerta.
q What did the second note ask Nora to do? | to wake up the projector | to paint the front door | to clean the old seats | 3 | La nota dice que el proyector duerme y que lo despierte.
q Where was the projector? | in a small room upstairs | under the big screen | behind the ticket desk | 4 | Estaba en un cuartito en lo alto de las escaleras.
q What did Nora mean when she spoke to the projector? | She was sure she could fix it. | She was afraid of breaking it. | She wanted to sell it quickly. | 7 | Le dice que si arregla motores, también puede arreglarlo a él.
q Why did she leave the hotel? | It cost too much money. | It was too far from the sea. | It was too noisy at night. | 13 | El hotel era caro.
q Who did she see at midnight? | a woman with a camera | a man with a dog | a boy with a bicycle | 16 | Vio a una mujer con una cámara.
e Is Nora going to go back to Valencia soon? What do you think? | ¿Crees que Nora volverá pronto a Valencia?
@ c8|A2|The Girl from the Newspaper|La chica del periódico|Hasta ahora: la segunda nota pedía despertar el proyector. Nora ha alargado su estancia y, a medianoche, ha visto a una mujer fotografiando la puerta.
g newspaper = periódico
g story = historia, noticia
g biscuits = galletas
g drawer = cajón
g mystery = misterio
g furious = furioso
g back = parte de atrás
p
s Nora opened the door in her pyjamas. | Nora abrió la puerta en pijama.
d f Priya Sorry! I am Priya, from the Saltby Gazette. | ¡Perdón! Soy Priya, de la Saltby Gazette.
s Her newspaper was very small. | Su periódico era muy pequeño.
d f Nora It is midnight. | Son las doce de la noche.
d f Priya News never sleeps. Well, in Saltby it usually does. | Las noticias nunca duermen. Bueno, en Saltby casi siempre sí.
p
s Priya was twenty-nine and she talked very fast. | Priya tenía veintinueve años y hablaba rapidísimo.
s Last week, her biggest story was about a lost tortoise. | La semana anterior, su mayor noticia había sido una tortuga perdida.
s A dead man who sent notes was much more interesting. | Un muerto que mandaba notas era mucho más interesante.
d f Nora Who told you about the tins? | ¿Quién te ha hablado de las latas?
d f Priya This is a small town. The baker told me. | Esto es un pueblo. Me lo contó el panadero.
p
s They drank tea and ate all the biscuits. | Tomaron té y se comieron todas las galletas.
s Priya studied the two notes very carefully. | Priya examinó las dos notas con mucha atención.
s Then she turned them over. | Luego les dio la vuelta.
s On the back, there were some pink numbers. | Por detrás había unos números rosas.
d f Priya These are old cinema tickets. Where did Ted keep them? | Son entradas de cine antiguas. ¿Dónde las guardaba Ted?
p
s Nora did not know, but she knew who knew. | Nora no lo sabía, pero sabía quién sí.
s The next morning, the Gazette had a new headline: THE MYSTERY OF THE MIDNIGHT TINS. | A la mañana siguiente, la Gazette traía un nuevo titular: «El misterio de las latas de medianoche».
s Rose read it and was furious. | Rose lo leyó y se puso furiosa.
s Then she opened her ticket drawer and found that a whole roll was missing. | Luego abrió el cajón de la taquilla y vio que faltaba un rollo entero.
q Where does Priya work? | at a local newspaper | at a small bakery | at the town museum | 2 | Se presenta como periodista de la Gazette.
q What was Priya's biggest story before this one? | a missing tortoise | a broken boat | a stolen painting | 7 | Era sobre una tortuga perdida.
q Why was Priya so interested in the tins? | It was a more exciting story than usual. | She had written the notes herself. | She wanted to buy the old cinema. | 8 | Un muerto que manda notas da mucho más juego que sus noticias habituales.
q What were the notes written on? | old cinema tickets | pages from a school book | paper from the bakery | 15 | Priya dice que son entradas antiguas.
q What did Rose discover? | Some tickets had disappeared. | Some money had gone. | Some tea was on the floor. | 19 | Faltaba un rollo entero de entradas.
e Who do you think took the roll of tickets? | ¿Quién crees que se llevó el rollo de entradas?
@ c9|A2|Rose Remembers|Rose hace memoria|Hasta ahora: Priya, la periodista local, ha descubierto que las notas están escritas en entradas antiguas. Falta un rollo en el cajón de la taquilla de Rose.
g job = trabajo
g shy = tímido
g umbrella = paraguas
g roll = rollo
g secret = secreto
g remember = recordar
g hospital = hospital
p
s Rose sat down in seat number one and took off her shoes. | Rose se sentó en la butaca número uno y se quitó los zapatos.
s She was seventy-two, and she started at the cinema when she was thirty. | Tenía setenta y dos años y había empezado en el cine a los treinta.
d f Rose Ted gave me the job because I could count. | Ted me dio el puesto porque sabía contar.
d f Nora Was that all? | ¿Solo por eso?
d f Rose And because I laughed at his terrible jokes. | Y porque me reía de sus chistes malísimos.
p
s Ted was taller than the door, so he always hit his head. | Ted era más alto que la puerta, así que siempre se daba en la cabeza.
s He was kinder than most people, but he was very shy. | Era más amable que la mayoría, pero muy tímido.
s He could talk about films for hours. | Podía pasarse horas hablando de películas.
s About himself, he said almost nothing. | De sí mismo no contaba casi nada.
p
d f Rose Every night he walked me home with a big black umbrella. | Todas las noches me acompañaba a casa con un paraguas negro enorme.
d f Nora Every night? For forty-two years? | ¿Todas las noches? ¿Durante cuarenta y dos años?
d f Rose Only when it rained. But this is England. | Solo cuando llovía. Pero esto es Inglaterra.
p
s Nora asked about the roll of tickets. | Nora le preguntó por el rollo de entradas.
s Rose thought for a moment and put her shoes on again. | Rose se quedó pensando y volvió a ponerse los zapatos.
d f Rose Ted took it to the hospital in November. I remember now. | Ted se lo llevó al hospital en noviembre. Ahora me acuerdo.
d f Nora So he wrote the notes there. But who has the tins? | Entonces escribió las notas allí. Pero ¿quién tiene las latas?
p
d f Rose Someone he trusted. Someone who can keep a secret. | Alguien de confianza. Alguien que sabe guardar un secreto.
d f Nora And who is that? | ¿Y quién es?
s Rose opened her mouth, looked at the door and closed it again. | Rose abrió la boca, miró hacia la puerta y la volvió a cerrar.
q Why did Ted give Rose the job? | She was good with numbers. | She was good with machines. | She was good at cooking. | 3 | Dice que porque sabía contar.
q What was Ted like? | kind but very shy | rich but rather rude | loud and very proud | 7 | Era amable y muy tímido.
q What did Rose mean by “this is England”? | It rained very often. | English people walk a lot. | Umbrellas were expensive. | 12 | Si la acompañaba cuando llovía y aquello es Inglaterra, era casi a diario.
q Where did Ted take the roll of tickets? | to the hospital | to the harbour | to the newspaper | 15 | Se lo llevó al hospital en noviembre.
q What did Rose do at the end? | She decided not to say a name. | She shouted the name at Nora. | She went to sleep in her seat. | 19 | Abre la boca y la vuelve a cerrar: prefiere callar.
e Why do you think Rose does not say the name? | ¿Por qué crees que Rose no dice el nombre?
@ c10|A2|Lights, Please|Luces, por favor|Hasta ahora: Ted escribió las notas en el hospital. Quien deja las latas es alguien de confianza, pero Rose no quiere decir quién es.
g lamp = lámpara
g machine = máquina
g cables = cables
g smoke = humo
g screwdriver = destornillador
g better = mejor
g quiet = callado
p
s Nora worked on the projector for three weeks. | Nora estuvo tres semanas trabajando en el proyector.
s She changed two cables, cleaned every wheel and bought a new lamp. | Cambió dos cables, limpió todas las ruedas y compró una lámpara nueva.
s The first time, there was a lot of smoke. | La primera vez salió una humareda.
s The second time, the machine ate her scarf. | La segunda, la máquina se le tragó la bufanda.
p
s The third time was better. | La tercera fue mejor.
s One Saturday in May, Priya and Rose sat in the front row. | Un sábado de mayo, Priya y Rose se sentaron en la primera fila.
s Leo watched from Spain on Nora's phone. | Leo lo vio desde España por el móvil de Nora.
d m Leo Is it going to explode? | ¿Va a explotar?
d f Nora Probably not. Lights off, please. | Seguramente no. Apagad las luces, por favor.
p
s A white square appeared on the screen. | En la pantalla apareció un cuadrado blanco.
s Then they saw the little girl in the yellow raincoat. | Luego vieron a la niña del chubasquero amarillo.
s She walked along the seats and pointed up at the projector. | Iba caminando junto a las butacas y señalaba hacia el proyector.
s In the second piece, she sat on the floor with a screwdriver. | En el segundo trozo estaba sentada en el suelo con un destornillador.
s She was trying to open a lamp. | Intentaba desmontar una lámpara.
p
d m Leo Aunt Nora, she holds it like you! | Tía Nora, ¡lo coge igual que tú!
s Nora laughed, but then she stopped. | Nora se rio, pero enseguida se le cortó la risa.
s The girl held the screwdriver in her left hand. | La niña sujetaba el destornillador con la mano izquierda.
s Nora was left-handed too. | Nora también era zurda.
s Rose was very quiet, and she did not look surprised at all. | Rose estaba muy callada y no parecía nada sorprendida.
q What happened the first time Nora tried the projector? | A lot of smoke came out. | The screen fell down. | The lamp turned green. | 3 | La primera vez hubo mucho humo.
q How did Leo watch the film? | on a phone, from Spain | from the front row | from the projector room | 7 | La vio desde España por el móvil.
q What was the girl doing in the second piece? | trying to open a lamp | eating an ice cream | dancing by the screen | 14 | Intentaba abrir una lámpara.
q Why did Nora stop laughing? | She began to think the girl was her. | She saw that the projector was hot. | She was angry with her nephew. | 18 | La niña es zurda como ella y empieza a sospechar.
q What does Rose's reaction suggest? | She already knew something. | She did not like the film. | She could not see the screen. | 19 | No parece sorprendida, así que sabe algo.
e Is the girl Nora? Why? | ¿La niña es Nora? ¿Por qué?
@ c11|A2|A Phone Call|Una llamada|Hasta ahora: Nora ha reparado el proyector. La niña de la película es zurda como ella, y Rose no parece sorprendida.
g summer = verano
g fight = pelea
g promise = promesa
g remember = recordar
g argued = discutía
g cried = lloraste, lloré
p
s The third tin arrived on the first of June. | La tercera lata llegó el primero de junio.
s The note said: She asked me where the light goes. | La nota decía: «Me preguntó adónde va la luz».
s Nora read it three times, and then she phoned her mother. | Nora la leyó tres veces y después llamó a su madre.
p
d f Nora Mum, have I ever been to England? | Mamá, ¿yo he estado alguna vez en Inglaterra?
s Her mother did not answer for a long moment. | Su madre tardó mucho en contestar.
d f Carmen Yes, you have. In the summer of 1990. | Sí. En el verano de 1990.
d f Nora Why did you never tell me? | ¿Por qué no me lo habías contado?
d f Carmen Because it was not a happy summer for me. | Porque para mí no fue un verano feliz.
p
s Carmen explained that Nora's grandmother was going to sell a house in Saltby. | Carmen le explicó que la abuela de Nora iba a vender una casa en Saltby.
s The family argued about money every day. | La familia discutía por dinero a todas horas.
s There was a fight at almost every dinner. | Casi todas las cenas acababan en pelea.
s Ted was the only calm person there. | Ted era la única persona tranquila.
s He took little Nora to the cinema, far from the shouting. | Se llevaba a la pequeña Nora al cine, lejos de los gritos.
p
d f Carmen You followed him everywhere. You broke his favourite lamp. | Lo seguías a todas partes. Le rompiste su lámpara favorita.
d f Nora Was he angry? | ¿Se enfadó?
d f Carmen No. He showed you how to repair it. | No. Te enseñó a arreglarla.
p
s Nora sat very still on the stairs. | Nora se quedó inmóvil en la escalera.
s Until that day, she believed that her first teacher was her father. | Hasta ese día creía que su primer maestro había sido su padre.
d f Carmen When we left, you cried in the taxi. | Cuando nos fuimos, lloraste en el taxi.
d f Carmen Don't you remember anything? | ¿No te acuerdas de nada?
d f Carmen You shouted that you were going to come back. You made him a promise. | Gritabas que ibas a volver. Le hiciste una promesa.
q What did the third note say? | A girl asked about the light. | A girl broke the window. | A girl wanted a new coat. | 2 | Habla de que ella preguntó adónde va la luz.
q Why did Carmen never talk about that summer? | It was a bad time for her. | She did not remember it at all. | Ted asked her to be silent. | 8 | Dice que no fue un verano feliz para ella.
q Why did Ted take Nora to the cinema? | to keep her away from the arguments | to teach her to speak English | to sell her tickets to people | 13 | Se la llevaba lejos de los gritos.
q What did Ted do after Nora broke the lamp? | He taught her to mend it. | He sent her back home. | He bought a cheaper one. | 16 | Le enseñó a arreglarla.
q What had little Nora promised? | to return one day | to write every week | to be good at school | 21 | Gritó que iba a volver.
e Do you remember a promise from your childhood? | ¿Recuerdas alguna promesa de tu infancia?
@ c12|A2|Buckets|Cubos|Hasta ahora: Nora ha sabido por su madre que pasó un verano en Saltby a los cinco años, que Ted le enseñó a arreglar una lámpara y que le prometió volver.
g roof = tejado
g buckets = cubos
g price = precio
g offer = oferta
g worse = peor
g bank = banco
g camera = cámara
p
s In June, it rained for nine days without a break. | En junio llovió nueve días seguidos.
s The roof of The Lantern was worse than Nora thought. | El tejado de The Lantern estaba peor de lo que Nora creía.
s There were buckets between the seats, on the stairs and next to her bed. | Había cubos entre las butacas, en las escaleras y junto a su cama.
s At night they made a strange kind of music. | De noche componían una música muy rara.
p
s A man from the city looked at the roof and wrote down a price. | Un hombre de la ciudad miró el tejado y le apuntó un precio.
s The number was bigger than all her money in the bank. | La cifra era mayor que todo lo que tenía en el banco.
s Mr Holt arrived an hour later, with a dry coat and a new offer. | El señor Holt llegó una hora después, con el abrigo seco y una nueva oferta.
d m Mr Holt I can pay ten thousand pounds more. | Puedo pagar diez mil libras más.
p
d f Nora Why do you want it so much? | ¿Por qué tiene tanto interés?
d m Mr Holt Cars, Miss Vidal. I love cars. | Los coches, señorita Vidal. Me encantan los coches.
s But he said it to the screen, not to her. | Pero eso se lo dijo a la pantalla, no a ella.
p
s That evening, Leo arrived again with a very big bag. | Esa tarde volvió Leo, con una bolsa enorme.
s School had finished, and he had the whole summer. | Había terminado el instituto y tenía todo el verano por delante.
s He looked at the buckets, then at his aunt. | Miró los cubos y luego a su tía.
d m Leo Are you going to sell? | ¿Vas a vender?
d f Nora I do not know. I want to know who brings the tins first. | No lo sé. Antes quiero saber quién trae las latas.
p
s Leo smiled and opened his bag. | Leo sonrió y abrió la bolsa.
d m Leo Then we are going to put a camera on the door. | Entonces vamos a poner una cámara en la puerta.
q What was the problem with the building? | Water was coming through the roof. | Mice were eating the red seats. | The front door did not close. | 3 | Los cubos estaban para recoger el agua que entraba.
q How high was the price for the roof? | more than Nora had saved | less than Nora expected | the same as Holt's offer | 6 | Superaba todo su dinero en el banco.
q What did Mr Holt offer? | to pay more money | to repair the roof | to wait until winter | 8 | Ofrece diez mil libras más.
q What does the writer suggest about Mr Holt? | He is hiding his real reason. | He cannot see very well. | He is bored by Nora. | 11 | Dice que le gustan los coches mirando a la pantalla: hay algo más.
q What is Leo's plan? | to film the person at the door | to sleep outside every night | to ask the baker for help | 18 | Quiere poner una cámara en la puerta.
e Who is the camera going to see? | ¿A quién crees que va a grabar la cámara?
@ c13|B1|Operation Seagull|Operación Gaviota|Hasta ahora: el tejado está fatal y Holt ha subido su oferta. Leo ha vuelto para el verano y quiere poner una cámara en la puerta.
g battery = batería
g plan = plan
g footage = grabación
g seagull = gaviota
g shadow = sombra
g recognised = reconocieron
g sneezed = estornudó
p
s Leo had a plan, which he called Operation Seagull. | Leo tenía un plan, que había bautizado como Operación Gaviota.
s He hid an old phone inside a flower pot, opposite the front door. | Escondió un móvil viejo en una maceta, enfrente de la puerta principal.
d f Nora Have you ever done this before? | ¿Has hecho esto alguna vez?
d m Leo No, but I have watched a lot of videos about it. | No, pero he visto muchísimos vídeos sobre el tema.
p
s On the last night of June, they waited in the dark, while Priya was eating crisps as quietly as she could. | La última noche de junio esperaron a oscuras, mientras Priya comía patatas fritas haciendo el menor ruido posible.
s She had bet five pounds on Rose. | Había apostado cinco libras a que era Rose.
s Leo's money was on Mr Holt, because villains always return to the scene. | Leo había apostado por el señor Holt, porque los malos siempre vuelven al lugar del crimen.
s Nora, who did not want to say it, was almost sure that it was Frank. | Nora, que no quería decirlo, estaba casi segura de que era Frank.
p
s By three o'clock, all of them were asleep. | A las tres ya estaban todos dormidos.
s When Nora woke up, the sun was shining and the fourth tin was already on the step. | Cuando Nora se despertó, brillaba el sol y la cuarta lata ya estaba en el escalón.
d m Leo Don't touch anything! If the battery hasn't died, we've got him. | ¡No toquéis nada! Si no se ha agotado la batería, lo tenemos.
p
s The battery had lasted until five past five. | La batería había aguantado hasta las cinco y cinco.
s They watched the footage on Priya's laptop. | Vieron la grabación en el portátil de Priya.
s For hours, nothing happened except a cat and two drunk students who were singing. | Durante horas no pasó nada, salvo un gato y dos estudiantes borrachos que iban cantando.
s Then, at four fifty-two, a shadow appeared. | Entonces, a las cuatro y cincuenta y dos, apareció una sombra.
p
s It was a large man who was wearing a very smart coat. | Era un hombre corpulento que llevaba un abrigo muy elegante.
s He put the tin down carefully, as if it was made of glass. | Dejó la lata en el suelo con cuidado, como si fuera de cristal.
s Then he sneezed, looked straight at the flower pot and walked away. | Luego estornudó, miró directamente a la maceta y se marchó.
s There was no need to make the picture bigger, because everybody recognised him. | No hizo falta ampliar la imagen, porque todos lo reconocieron.
d f Priya If I write this, nobody will believe me. | Como publique esto, no me va a creer nadie.
q Where did Leo hide the phone? | in a flower pot | under the front step | behind the ticket desk | 2 | Lo escondió en una maceta frente a la puerta.
q Who did Nora secretly suspect? | the fisherman | the ticket seller | the car park man | 8 | Estaba casi segura de que era Frank.
q Why did they miss the moment at the door? | They had all fallen asleep. | They had gone to the harbour. | They had locked themselves in. | 9 | A las tres ya dormían todos.
q How did the man treat the tin? | as something very fragile | as something he hated | as a piece of rubbish | 17 | La deja como si fuera de cristal: con muchísimo cuidado.
q Why will nobody believe Priya? | Bringing tins is the last thing that man would do. | The video is too dark to see anything. | Priya often invents stories for her paper. | 20 | Es quien quiere derribar el cine, y sin embargo trae las latas.
e Why do you think this man brought the tin? | ¿Por qué crees que este hombre ha traído la lata?
@ c14|B1|I Was Only Passing|Yo solo pasaba por aquí|Hasta ahora: la cámara ha grabado a quien dejó la cuarta lata. Es el señor Holt, el hombre que quiere derribar el cine.
g passing = de paso (I was only passing: solo pasaba por allí)
g lying = mintiendo
g port = puerto
g storm = tormenta
g deny = negar
g poster = cartel
g trust = confiar en
p
s Nora found Mr Holt at the café, where he was having breakfast behind a newspaper. | Nora encontró al señor Holt en la cafetería, donde estaba desayunando detrás de un periódico.
s She put the flower pot on his table. | Le plantó la maceta en la mesa.
d f Nora Have you got something to tell me? | ¿Tiene algo que contarme?
p
d m Mr Holt I was only passing. The tin was there, and I moved it. | Yo solo pasaba por allí. La lata estaba allí y la cambié de sitio.
d f Nora At eight minutes to five in the morning? | ¿A las cinco menos ocho de la mañana?
d m Mr Holt I am a busy man. | Soy un hombre muy ocupado.
p
s He was lying, and he was not even good at it. | Estaba mintiendo, y ni siquiera se le daba bien.
s His ears, which were usually pink, had turned bright red. | Las orejas, normalmente rosadas, se le habían puesto como tomates.
s However, he did not deny that he knew who the tin was from. | Sin embargo, no negó que supiera de quién era la lata.
d m Mr Holt You shouldn't trust cameras, Miss Vidal. | No debería fiarse de las cámaras, señorita Vidal.
p
s Priya had been asking questions all morning. | Priya llevaba toda la mañana haciendo preguntas.
s She discovered that Frank had been away for four days, because a storm had kept his boat in another port. | Descubrió que Frank había estado cuatro días fuera, porque una tormenta había retenido su barco en otro puerto.
d f Priya So either we have two delivery men, or one of them needed help. | O sea, que tenemos dos repartidores, o uno de ellos ha necesitado ayuda.
s Nora thought about it while she paid for his breakfast by mistake. | Nora le dio vueltas mientras pagaba por error el desayuno de él.
p
s Nora opened the fourth tin when she got back. | Nora abrió la cuarta lata al volver.
s The film showed two thin boys who were running through the rain. | En la película salían dos chavales flacuchos corriendo bajo la lluvia.
s The note said: Some of my best customers never used the front door. | La nota decía: «Algunos de mis mejores clientes no entraron nunca por la puerta principal».
p
s Through the window, she could see Mr Holt, who was standing alone on the pavement. | Por la ventana vio al señor Holt, solo en la acera.
s He was looking at an old poster beside the door. | Miraba un cartel antiguo junto a la puerta.
s If he had noticed her, he would probably have left. | Si hubiera reparado en ella, seguramente se habría ido.
s She had never seen anyone who wanted a car park look so sad. | Nunca había visto a nadie que quisiera un aparcamiento con una cara tan triste.
q What excuse did Mr Holt give? | He had just moved a tin he found. | He had come to buy a ticket early. | He had wanted to repair the door. | 4 | Dice que la lata ya estaba y solo la cambió de sitio.
q How did Nora know that he was not telling the truth? | His ears changed colour. | His hands began to shake. | His newspaper fell down. | 8 | Se le pusieron las orejas muy rojas.
q Where had Frank been? | away on his boat | in the hospital | at home in bed | 12 | Una tormenta lo retuvo en otro puerto.
q What did the fourth film show? | two boys in the rain | two men on a boat | a girl with a torch | 16 | Se veían dos chicos flacos corriendo bajo la lluvia.
q What does the last sentence suggest? | The cinema matters to Holt personally. | Holt is worried about his business. | Nora wants Holt to leave the town. | 21 | Su tristeza no encaja con alguien que solo quiere aparcar coches.
e Who do you think the two boys are? | ¿Quiénes crees que son los dos niños?
@ c15|B1|The Back Door|La puerta de atrás|Hasta ahora: Holt asegura que solo pasaba por allí. La cuarta película muestra a dos niños, y la nota dice que algunos clientes nunca usaban la puerta principal.
g alley = callejón
g bins = cubos de basura
g lock = cerradura
g scratched = había grabado
g initials = iniciales
g notebook = cuaderno
g owe = deber (dinero o un favor)
p
s The back door of The Lantern was in a narrow alley that smelled of fish and chips. | La puerta trasera de The Lantern daba a un callejón estrecho que olía a pescado frito.
s Nora had not opened it since she arrived, because there were three bins in front of it. | Nora no la había abierto desde que llegó, porque había tres cubos de basura delante.
s While she was moving the last one, she noticed something in the wood. | Mientras apartaba el último, se fijó en algo que había en la madera.
p
s Someone had scratched letters near the lock: F.P. and A.H., 1984. | Alguien había grabado unas letras junto a la cerradura: F.P. y A.H., 1984.
s They were small initials, which many years of paint had almost hidden. | Eran unas iniciales pequeñas, que años y años de pintura casi habían tapado.
d m Leo Frank Pearce. What is Mr Holt's first name? | Frank Pearce. ¿Cómo se llama de nombre el señor Holt?
d f Nora Alan. It is written on every offer that he has sent me. | Alan. Lo pone en todas las ofertas que me ha mandado.
p
s Rose, who had come out with two cups of tea, did not pretend any more. | Rose, que había salido con dos tazas de té, ya no disimuló más.
d f Rose One was eight and one was thirteen. They came in free every Saturday. | Uno tenía ocho años y el otro trece. Se colaban todos los sábados.
d f Nora Did Ted know? | ¿Ted lo sabía?
d f Rose Of course he knew. He left the door open for them. | Claro que lo sabía. Les dejaba la puerta abierta.
p
s She explained that Ted used to write their names in a notebook. | Contó que Ted apuntaba sus nombres en un cuaderno.
s Next to each visit, he wrote the price of a ticket and then crossed it out. | Junto a cada visita anotaba el precio de la entrada y luego lo tachaba.
d f Rose He said that nobody should owe money for their first hundred films. | Decía que nadie debería deber dinero por sus primeras cien películas.
p
d f Nora Then why does Alan want to knock the place down? | Entonces, ¿por qué quiere Alan echarlo abajo?
d f Rose If I knew that, I would tell you. Something happened between them. | Si lo supiera, te lo diría. Algo pasó entre los dos.
d m Leo And Frank? | ¿Y Frank?
d f Rose Frank has never broken a promise in his life. | Frank no ha roto una promesa en su vida.
p
s Nora took her jacket and walked down to the harbour. | Nora cogió la chaqueta y bajó al puerto.
s If Frank was at home, he would have to explain a few things. | Si Frank estaba en casa, iba a tener que explicar unas cuantas cosas.
s This time, she was not going to accept one word as an answer. | Esta vez no iba a conformarse con una sola palabra.
q Why had Nora not opened the back door before? | Some bins were blocking it. | She had lost the right key. | Rose had told her not to. | 2 | Había tres cubos de basura delante.
q What had someone written on the door? | two sets of initials and a year | the price of an old ticket | the title of a famous film | 4 | Están grabadas dos iniciales y 1984.
q Why did Ted cross out the prices? | He did not want the boys to pay. | The boys had already paid him. | The prices had changed that year. | 14 | Pensaba que nadie debía nada por sus primeras películas: se las regalaba.
q What does Rose say about Frank? | He always keeps his word. | He never liked the cinema. | He often forgets things. | 18 | Nunca ha roto una promesa.
q What did Nora intend to do at the harbour? | to make Frank tell her more | to ask Frank for some money | to sail with Frank on his boat | 21 | No piensa conformarse con un monosílabo.
e What do you think happened between Ted and Alan? | ¿Qué crees que pasó entre Ted y Alan?
@ c16|B1|What Frank Promised|Lo que prometió Frank|Hasta ahora: en la puerta trasera hay dos iniciales. Frank y Alan Holt se colaban de niños en el cine, y Ted se lo permitía.
g net = red (de pesca)
g cupboard = armario
g sealed = precintadas
g on condition that = con la condición de que
g trust = confiar
g deliver = entregar
g rules = normas
p
s Frank was mending a net when Nora sat down beside him. | Frank estaba remendando una red cuando Nora se sentó a su lado.
s She waited, because she had learnt that silence worked better than questions. | Esperó, porque había aprendido que con él el silencio funcionaba mejor que las preguntas.
s After ten minutes, which felt like an hour, he began to talk. | A los diez minutos, que se le hicieron una hora, Frank empezó a hablar.
s The only sounds were the water and the birds that were fighting over a fish head. | Solo se oían el agua y los pájaros que se peleaban por una cabeza de pescado.
p
d m Frank I have never talked so much as I am going to now. | No he hablado en mi vida tanto como voy a hablar ahora.
d m Frank Ted gave me seven tins before he died. They are sealed and numbered. | Ted me dio siete latas antes de morir. Están precintadas y numeradas.
d f Nora Where are they? | ¿Dónde están?
d m Frank In a cupboard in my mother's house. You will get one a month. | En un armario en casa de mi madre. Te llegará una al mes.
p
s Frank explained that there were rules. | Frank le explicó que había normas.
s He could only deliver them on condition that Nora did not see him. | Solo podía entregarlas con la condición de que Nora no lo viera.
s If she sold the cinema, he would have to throw the others into the sea. | Si ella vendía el cine, tendría que tirar las demás al mar.
p
d f Nora That is blackmail! | ¡Eso es chantaje!
d m Frank No. He said that the story belonged to the place. | No. Decía que la historia era del sitio.
d m Frank He also said that you would understand, if you stayed long enough. | También dijo que lo entenderías si te quedabas el tiempo suficiente.
p
s Nora asked him about the end of June, when the storm had caught his boat. | Nora le preguntó por finales de junio, cuando la tormenta pilló su barco.
s Frank looked a little ashamed. | Frank puso cara de cierta vergüenza.
d m Frank I rang Alan. He was the only one I could trust. | Llamé a Alan. Era el único en quien podía confiar.
d f Nora Trust? He wants to destroy it! | ¿Confiar? ¡Si quiere destruirlo!
d m Frank He wants a lot of things. He has not been happy since 2009. | Quiere muchas cosas. No es feliz desde 2009.
p
s Then Frank picked up his net again, and Nora understood that the interview was over. | Luego Frank volvió a coger la red y Nora entendió que la entrevista había terminado.
s As she was leaving, he spoke without looking up. | Cuando ya se iba, él habló sin levantar la vista.
d m Frank If you want to know about 2009, ask him. But take cake. | Si quieres saber lo de 2009, pregúntale a él. Pero llévale bizcocho.
q How many tins did Ted give Frank? | seven | four | twelve | 6 | Le dio siete.
q What happens to the tins if Nora sells? | They will be thrown into the sea. | They will go to the newspaper. | They will be given to Mr Holt. | 11 | Frank tendría que tirarlas al mar.
q What did Ted mean about the story? | It should stay with the cinema. | It was too long for one person. | It was only about the sea. | 13 | Decir que pertenece al lugar significa que va unida al cine.
q Why did Frank phone Alan Holt? | He needed someone reliable. | He wanted to sell his boat. | He had forgotten the address. | 17 | Era el único en quien podía confiar.
q What is the point of taking cake? | It may help Holt to open up. | Holt has not had any breakfast. | It is a way to pay Holt back. | 22 | Es un consejo para ablandarlo y que se anime a contar.
e Is Ted's rule fair or is it blackmail? Why? | ¿La norma de Ted es justa o es un chantaje? ¿Por qué?
@ c17|B1|Everyone Brings Something|Todo el mundo trae algo|Hasta ahora: Ted dejó siete latas a Frank, que deberá tirar las que queden si Nora vende. A finales de junio le ayudó Alan Holt, que no es feliz desde 2009.
g raise = recaudar
g volunteers = voluntarios
g paint = pintura; pintar
g donated = donado
g inspector = inspector
g unless = a menos que
g complaint = queja, denuncia
p
s If Nora wanted the other tins, she needed a roof, and if she wanted a roof, she needed money. | Si quería las demás latas, necesitaba un tejado, y si quería un tejado, necesitaba dinero.
s It was Rose who had the idea of a film night. | La idea de organizar una noche de cine fue de Rose.
d f Rose We will sell ninety tickets and raise enough for half the roof. | Vendemos noventa entradas y sacamos para la mitad del tejado.
d f Nora And the other half? | ¿Y la otra mitad?
d f Rose We will sell cake. | Vendiendo bizcochos.
p
s Priya wrote a long article, which more people read than the one about the tortoise. | Priya escribió un artículo largo que tuvo más lectores que el de la tortuga.
s She had even persuaded a radio station to talk about it. | Hasta había convencido a una emisora de radio para que hablara del tema.
s After that, volunteers appeared every morning. | A partir de entonces aparecían voluntarios todas las mañanas.
s The baker had donated bread, a painter had offered paint and a retired dentist had cleaned every seat with a toothbrush. | El panadero había donado pan, un pintor había ofrecido pintura y un dentista jubilado había limpiado butaca por butaca con un cepillo de dientes.
p
s Leo, who was supposed to be on holiday, was painting the toilets and complaining loudly. | Leo, que en teoría estaba de vacaciones, pintaba los baños quejándose a voz en grito.
d m Leo If my mother saw me, she would not believe it. | Si mi madre me viera, no se lo creería.
s Nora realised that she had not thought about Valencia for three days. | Nora se dio cuenta de que llevaba tres días sin pensar en Valencia.
p
s She was laughing with Rose when a woman with a black folder walked in. | Estaba riéndose con Rose cuando entró una mujer con una carpeta negra.
d f Inspector I am from the council. We have received a complaint. | Vengo del ayuntamiento. Hemos recibido una denuncia.
s The inspector showed them an official letter which had no name on it. | La inspectora les enseñó una carta oficial que no llevaba ningún nombre.
d f Nora What kind of complaint? | ¿Qué clase de denuncia?
d f Inspector About the electricity. Nobody may enter unless the whole building passes a test. | Sobre la instalación eléctrica. No puede entrar nadie a menos que todo el edificio pase una revisión.
p
s The film night was only ten weeks away. | Faltaban solo diez semanas para la noche de cine.
s Rose had already sold seventy tickets. | Rose ya había vendido setenta entradas.
s There was only one person in town who would have written that complaint, or so Nora thought. | En el pueblo solo había una persona capaz de haber puesto esa denuncia, o eso creía Nora.
q What was Rose's idea? | to organise a film night | to rent the rooms upstairs | to sell the old projector | 2 | Propone una noche de cine para recaudar dinero.
q What had the dentist done? | cleaned all the seats | painted the front wall | donated some money | 9 | Había limpiado cada butaca con un cepillo de dientes.
q What does it show that Nora forgot about Valencia? | She is beginning to feel at home. | She has lost her memory a little. | She is angry with her old boss. | 12 | No pensar en su ciudad indica que se está sintiendo en casa.
q What must happen before people can go in? | The building must pass a test. | The roof must be finished. | Nora must pay the council. | 17 | La inspectora exige que todo el edificio pase la revisión eléctrica.
q Who does Nora probably blame? | Mr Holt | the inspector | the baker | 20 | La única persona que se le ocurre es quien quiere que el cine cierre.
e Do you think Mr Holt wrote the complaint? | ¿Crees que la denuncia la puso el señor Holt?
@ c18|B1|Monday|El lunes|Hasta ahora: el pueblo ayuda a preparar una noche de cine para pagar el tejado, pero una denuncia obliga a pasar una revisión eléctrica antes de que entre nadie.
g wired = cableado
g ladder = escalera de mano
g patient = paciente
g run away = huir
g flight = vuelo
g decide = decidir
g unless = a menos que
p
s For two weeks, Nora rewired The Lantern from the cellar to the roof. | Durante dos semanas, Nora cambió toda la instalación de The Lantern, desde el sótano hasta el tejado.
s She had wired hundreds of flats, but she had never worked so happily. | Había cableado cientos de pisos, pero nunca había trabajado tan a gusto.
s She was standing on a ladder, with a cable in her mouth, when her boss called. | Estaba subida a una escalera de mano, con un cable en la boca, cuando la llamó su jefe.
p
d m Paco I have been very patient, but I have got a big job in September. | He tenido mucha paciencia, pero en septiembre me entra una obra grande.
d f Nora I need a little more time. | Necesito un poco más de tiempo.
d m Paco The deadline is Monday. I can't change it unless the client does. | El plazo acaba el lunes. No puedo cambiarlo a menos que lo cambie el cliente.
d m Paco If you are not here on Monday, I will have to give your place to someone else. | Si el lunes no estás aquí, tendré que darle tu puesto a otro.
s She had worked for him for sixteen years. | Llevaba dieciséis años trabajando para él.
p
s The fifth tin had arrived that morning, but she had not had time to open it. | La quinta lata había llegado esa mañana, pero no había tenido tiempo de abrirla.
s Now she sat on the floor and broke the seal. | Se sentó en el suelo y rompió el precinto.
s The film showed a tall man who was trying to open an enormous umbrella indoors. | En la película, un hombre altísimo intentaba abrir un paraguas enorme dentro de una sala.
s It was the first time that Nora had seen Ted's face. | Era la primera vez que Nora le veía la cara a Ted.
s He was laughing, and he had her grandmother's eyes. | Se estaba riendo, y tenía los ojos de su abuela.
p
s The note said: If you are still here, you have not run away. Good. Neither have I. | La nota decía: «Si sigues aquí, es que no has huido. Bien. Yo tampoco».
d f Nora You have, Ted. You are dead. | Sí que te has ido, Ted. Estás muerto.
s Her voice sounded strange in the empty room. | Su voz sonó rara en la sala vacía.
s She was angry with him for asking so much without asking anything. | Le daba rabia que le pidiera tanto sin pedirle nada.
s She did not want Ted to decide for her. | No quería que Ted decidiera por ella.
p
s That night, while everyone was sleeping, she bought a flight to Valencia. | Esa noche, mientras todos dormían, compró un vuelo a Valencia.
s It left on Sunday morning, and she only bought a single ticket. | Salía el domingo por la mañana, y sacó solo la ida.
q What did her boss say would happen? | She could lose her job. | She would get less money. | He would come to England. | 7 | Si no está el lunes, dará su puesto a otra persona.
q What could Nora see in the fifth film? | Ted with a huge umbrella | Rose selling some tickets | the two boys at the door | 11 | Se ve a un hombre alto peleándose con un paraguas.
q What did Nora notice about Ted? | His eyes were like her grandmother's. | His voice was like her father's. | His hands were like her own. | 13 | Tenía los ojos de su abuela.
q Why was Nora angry with Ted? | He was pushing her without saying what he wanted. | He had not left her any money at all. | He had forgotten about her promise. | 17 | La empuja a decidir sin pedirle nada claramente.
q What kind of ticket did she buy? | one way only | there and back | for two people | 20 | Compra solo el billete de ida.
e What would you do in Nora's place? | ¿Qué harías tú en el lugar de Nora?
@ c19|B2|Departures|Salidas|Hasta ahora: el jefe de Nora le ha dado un ultimátum. Tras ver por primera vez la cara de Ted en la quinta lata, ha comprado un vuelo de ida a Valencia.
g leaving behind = dejando atrás
g turned up = apareció
g set off = ponerse en camino
g postcards = postales
g throw them away = tirarlas
g given up = perdido (la esperanza)
g settling down = asentarse
p
s Nora set off before dawn, leaving behind a short message and the keys on the ticket desk. | Nora se puso en camino antes de amanecer y dejó un mensaje breve y las llaves en el mostrador.
s She told herself that she was not running away, since a person cannot run away from a place that is not her home. | Se dijo que aquello no era huir, porque nadie puede huir de un sitio que no es su casa.
s Frank, who was coming back from a night at sea, saw her waiting for the first bus. | Frank, que volvía de pasar la noche en el mar, la vio esperando el primer autobús.
s He did not ask where she was going, and somehow that was worse. | No le preguntó adónde iba y, sin saber por qué, eso fue peor.
p
s Valencia was thirty-five degrees and smelled of oranges and traffic. | En Valencia hacía treinta y cinco grados y olía a naranjas y a tráfico.
s Her flat had been closed for months, and every plant had been left to die except one. | El piso llevaba meses cerrado y todas las plantas se habían muerto menos una.
s On Monday she was welcomed back at work as if nothing had happened. | El lunes la recibieron en el trabajo como si no hubiera pasado nada.
s By Wednesday she had changed fourteen sockets and had not spoken to anyone for longer than a minute. | El miércoles ya había cambiado catorce enchufes y no había hablado más de un minuto con nadie.
p
s That evening, her mother turned up with a shoe box. | Esa tarde apareció su madre con una caja de zapatos.
s Carmen admitted that she should have given it to Nora years before. | Carmen reconoció que debería habérsela dado hacía años.
s Inside were thirty-six postcards of the English coast, one for every birthday after that summer. | Dentro había treinta y seis postales de la costa inglesa, una por cada cumpleaños desde aquel verano.
d f Carmen At first I was angry with the family, so I hid them. | Al principio estaba enfadada con la familia y las escondí.
p
d f Carmen Later I was ashamed of having hidden them. | Después me daba vergüenza haberlas escondido.
d f Nora But you didn't throw them away. | Pero no las tiraste.
d f Carmen No. I couldn't. | No. No fui capaz.
p
s Every card asked the same question in the same careful writing: Is she still curious? | Todas hacían la misma pregunta con la misma letra cuidadosa: «¿Sigue siendo curiosa?».
s The last one had been posted in December, and the handwriting was shaky. | La última la había echado al correo en diciembre y la letra temblaba.
s It said that he had not given up hope, and that there was no hurry. | Decía que no había perdido la esperanza y que no corría prisa.
p
s Nora read them all twice, sitting on the kitchen floor beside the one surviving plant, which she had just watered. | Nora las leyó todas dos veces, sentada en el suelo de la cocina junto a la única planta superviviente, que acababa de regar.
s If somebody had asked her in March whether she was curious, she would have laughed. | Si en marzo alguien le hubiera preguntado si era curiosa, se habría reído.
s She had a good job, a paid flat and a quiet life, and she had thought that this was what settling down meant. | Tenía un buen trabajo, el piso pagado y una vida tranquila, y había creído que eso era asentarse.
p
s Her phone buzzed just before midnight. | El móvil le vibró poco antes de medianoche.
s It was a message from Rose, who had never sent one in her life. | Era un mensaje de Rose, que no había enviado uno en su vida.
s It said: THE INSPECTOR IS COMING ON FRIDAY AND LEO HAS TOUCHED SOMETHING. | Decía: «LA INSPECTORA VIENE EL VIERNES Y LEO HA TOCADO ALGO».
q How did Nora justify leaving Saltby? | It was not her home, so it was not an escape. | Her boss had agreed to pay for her return. | Frank had advised her to think somewhere else. | 2 | Se convence de que no se puede huir de un lugar que no es tu casa.
q Why had Carmen hidden the postcards at first? | She was angry with the family. | She thought Nora could not read. | She wanted to sell them later. | 12 | Lo explica ella: estaba enfadada con la familia.
q What question appeared on every postcard? | whether Nora was still curious | whether Nora was still angry | whether Nora had a good job | 16 | Todas preguntaban si seguía siendo curiosa.
q What does the thought about March show about Nora? | She has realised that she has changed. | She still finds the question funny. | She wishes she had never travelled. | 20 | Antes se habría reído; ahora la pregunta le importa.
q What made Rose's message unusual? | Rose had never sent a message before. | It was written entirely in Spanish. | It arrived early in the morning. | 23 | Rose no había mandado un mensaje en su vida.
e Why do you think her mother kept the postcards all those years? | ¿Por qué crees que su madre guardó las postales tantos años?
@ c20|B2|Lemon Cake|Bizcocho de limón|Hasta ahora: en Valencia, Nora ha leído treinta y seis postales que Ted le envió. Un mensaje urgente de Rose la reclama en Saltby.
g turned me down = me rechazó
g fell out = se pelearon
g looked after = cuidó
g lend = prestar
g charity = caridad
g slice = porción, trozo
g stand = seguir en pie
p
s Nora was back on Thursday, and nobody pretended to be surprised. | El jueves Nora estaba de vuelta, y nadie fingió sorprenderse.
s Paco had been told the truth, and he had called her mad before wishing her luck. | A Paco le había contado la verdad, y él la llamó loca antes de desearle suerte.
s Leo's disaster turned out to be one blown fuse, which was replaced in five minutes. | El desastre de Leo resultó ser un fusible fundido que se cambió en cinco minutos.
s The inspector was not due until the following morning. | A la inspectora no la esperaban hasta la mañana siguiente.
p
s There was one more job to do, and it required a lemon cake. | Quedaba una tarea pendiente, y requería un bizcocho de limón.
s She found Alan Holt sitting in his car behind the cinema, eating a sandwich on his own. | Encontró a Alan Holt metido en su coche detrás del cine, comiéndose un bocadillo a solas.
s Without waiting to be invited, she opened the door and got in. | Sin esperar a que la invitara, abrió la puerta y se montó.
d f Nora Frank told me to ask you about 2009. | Frank me ha dicho que le pregunte por 2009.
s He said that Frank talked too much, which was probably the first time anyone had accused him of that. | Él contestó que Frank hablaba demasiado, probablemente la primera vez que alguien acusaba a Frank de semejante cosa.
p
s Then he ate a slice of cake, and another, and the story came out. | Luego se comió un trozo de bizcocho, y otro, y fue saliendo la historia.
s While he was talking, he kept his eyes on the back door of the cinema. | Mientras hablaba, no apartaba la vista de la puerta trasera del cine.
s He explained that his father had been a violent man, and that the cinema had been the only warm place he knew. | Explicó que su padre había sido un hombre violento y que el cine era el único lugar cálido que conocía.
s Ted had looked after him without ever asking a single question. | Ted había cuidado de él sin hacerle jamás una sola pregunta.
s Years later, when Alan had made his money, he heard that The Lantern was about to close. | Años después, cuando Alan ya había hecho dinero, se enteró de que The Lantern estaba a punto de cerrar.
p
d m Mr Holt I offered to lend him whatever he needed. He turned me down. | Me ofrecí a prestarle lo que necesitara. Me dijo que no.
d m Mr Holt He said he didn't take charity from children. I was thirty-eight. | Dijo que él no aceptaba caridad de los niños. Yo tenía treinta y ocho años.
d f Nora So you fell out. | Así que acabaron peleados.
d m Mr Holt I shouted. I never went through that door again while he was alive. | Yo grité. No volví a cruzar esa puerta mientras él vivió.
p
s He had watched the place getting darker and damper every winter. | Invierno tras invierno había visto cómo el local se volvía más oscuro y más húmedo.
s If it had to die, he said, he wanted it to be quick, and he wanted to be the one who did it. | Si tenía que morir, dijo, quería que fuera rápido y encargarse él.
d f Nora And the complaint to the council? | ¿Y la denuncia al ayuntamiento?
d m Mr Holt Ninety people under those old wires? Someone had to say something. | ¿Noventa personas debajo de esos cables viejos? Alguien tenía que decir algo.
p
s Nora, who had seen the old wires herself, could not argue with that. | Nora, que había visto aquellos cables, no pudo llevarle la contraria.
s Before she got out, however, he reminded her that his offer would only stand until the end of October. | Antes de que se bajara, sin embargo, él le recordó que su oferta solo seguía en pie hasta finales de octubre.
q Where did Nora find Alan Holt? | in his car behind the cinema | at his desk in his office | on a bench by the harbour | 6 | Estaba en el coche, detrás del cine.
q Why did the cinema matter so much to him as a child? | It was where he felt safe from his father. | It was where his mother used to work. | It was the first business he ever bought. | 12 | Su padre era violento y el cine era su único sitio cálido.
q Why did Ted's answer hurt Alan? | It treated him as if he were still a little boy. | It suggested that his money was not clean. | It was given in front of the whole town. | 16 | Tenía treinta y ocho años y Ted lo llamó niño al rechazarlo.
q Why had he complained to the council? | He was worried about people's safety. | He wanted to ruin the film night. | He was hoping to get a discount. | 22 | Noventa personas bajo cables viejos era un peligro real.
q What limit did Holt set? | The offer ends after October. | The roof must be done by August. | Nora must answer the same day. | 24 | Su oferta solo vale hasta finales de octubre.
e Was Ted right to turn down Alan's help? Why? | ¿Hizo bien Ted en rechazar la ayuda de Alan? ¿Por qué?
@ c21|B2|The Night of the Great Storm|La noche de la gran tormenta|Hasta ahora: Alan Holt ha contado que Ted lo protegió de niño y que se pelearon cuando Ted rechazó su dinero. Su oferta caduca a finales de octubre.
g passed = aprobado
g certificate = certificado
g went out = se fue (la luz)
g candle = vela
g blown down = derribados por el viento
g put off = aplazar
g bring it up = sacar el tema
p
s The building was inspected on Friday morning. | El viernes por la mañana se inspeccionó el edificio.
s Every socket was tested, every switch was tried and the fuse box was photographed from three sides. | Se probaron todos los enchufes y todos los interruptores, y el cuadro de luces fue fotografiado desde tres ángulos.
s At the end, the inspector asked who had done the work. | Al final, la inspectora preguntó quién había hecho la instalación.
s When she was told that it had been Nora, she checked the fuse box again, just for the pleasure of it. | Cuando le dijeron que había sido Nora, volvió a mirar el cuadro, solo por gusto.
p
d f Inspector I've been doing this for twenty years. It's beautiful. | Llevo veinte años en esto. Es una preciosidad.
s The certificate was signed, and Rose had it framed before lunch. | El certificado quedó firmado, y Rose lo mandó enmarcar antes de comer.
s The building had passed. | El edificio había aprobado.
p
s The sixth tin appeared on the first of September. | La sexta lata apareció el primero de septiembre.
s For once, the note was not addressed to Nora alone: Ask Rose about the night the lights went out. | Por una vez, la nota no iba solo para Nora: «Pregúntale a Rose por la noche en que se fue la luz».
s The film showed nothing but a candle burning on the ticket desk. | En la película no se veía más que una vela encendida en el mostrador de la taquilla.
p
s Rose was silent for so long that Nora was about to put the tin away. | Rose guardó silencio tanto rato que Nora estuvo a punto de retirar la lata.
s When she finally spoke, she said that it had happened in October 1987. | Cuando por fin habló, dijo que había ocurrido en octubre de 1987.
s Trees had been blown down all over the south of England, and the whole town had been cut off. | El viento había derribado árboles en todo el sur de Inglaterra y el pueblo entero quedó incomunicado.
d f Rose We couldn't go home, so we stayed here and ate all the chocolate. | No podíamos irnos a casa, así que nos quedamos aquí y nos comimos todo el chocolate.
d f Rose He talked until it was light. He had never talked like that. | Él estuvo hablando hasta que se hizo de día. Nunca había hablado así.
p
s Towards morning, Ted had taken her hand and said that there was something he wanted to tell her. | Ya de madrugada, Ted le cogió la mano y le dijo que quería contarle una cosa.
s At that very moment the power came back, every lamp came on and an alarm started ringing. | Justo en ese instante volvió la corriente, se encendieron todas las lámparas y empezó a sonar una alarma.
s He let go of her hand, turned red and said that it could wait until later. | Él le soltó la mano, se puso colorado y dijo que podía esperar a más tarde.
p
d f Nora And did you never bring it up? | ¿Y nunca volviste a sacar el tema?
d f Rose I was waiting for him to do it. Then I got married, then he had the flu, then I was a widow. | Esperaba que lo hiciera él. Después me casé, luego él cogió la gripe, luego me quedé viuda.
d f Rose Something so small can be put off for a very long time, you know. | Una cosa así de pequeña se puede ir aplazando muchísimo tiempo, ¿sabes?
p
s She dried her eyes quickly and asked whether the cakes had been ordered. | Se secó los ojos deprisa y preguntó si estaban encargados los bizcochos.
s Nora, who was holding the sixth note, noticed something that she had missed. | Nora, que tenía la sexta nota en la mano, se fijó en algo que se le había escapado.
s In one corner, in tiny letters, Ted had written: One to go. | En una esquina, con letra diminuta, Ted había escrito: «Queda una».
q What did the inspector think of Nora's work? | It was excellent. | It was too slow. | It was rather risky. | 5 | Dice que en veinte años le parece precioso: un gran elogio.
q Why did Rose and Ted spend the night in the cinema? | The storm made it impossible to get home. | They had too many tickets to count. | Ted had lost the key to the front door. | 14 | No podían volver a casa por la tormenta.
q What stopped Ted from saying what he wanted to say? | The electricity suddenly returned. | Rose's husband walked in. | The candle set the desk on fire. | 17 | Volvió la corriente, se encendió todo y sonó una alarma.
q What does Rose's question about the cakes show? | She wants to change the subject. | She is very hungry again. | She has forgotten the whole story. | 22 | Se seca los ojos y pasa a otra cosa para no seguir hablando de algo que le duele.
q What did the tiny words mean? | There was one more tin. | Only one seat was free. | Ted had one week left. | 24 | «One to go» indica que falta una lata.
e What was Ted going to say to Rose? | ¿Qué crees que iba a decirle Ted a Rose?
@ c22|B2|A Full House|Lleno total|Hasta ahora: el cine ha pasado la inspección. Rose ha contado que una noche de 1987 Ted estuvo a punto de decirle algo y no lo hizo. Queda una lata.
g queue = cola
g sold out = agotadas las entradas
g turned away = no se les dejaba entrar
g let in = dejar pasar
g burst into = romper en (aplausos)
g take up = ocupar
p
s The film night was held on the last Saturday of September. | La noche de cine se celebró el último sábado de septiembre.
s By seven o'clock the queue reached the harbour, and people were being turned away. | A las siete la cola llegaba hasta el puerto y ya había gente que se quedaba fuera.
s Rose sat behind her window in a green silk blouse, saying “sold out” with enormous pleasure. | Rose, detrás de su ventanilla con una blusa de seda verde, anunciaba con enorme placer que no quedaban entradas.
s The smell of popcorn had not filled the foyer like this for many years. | Hacía muchos años que el olor a palomitas no llenaba así el vestíbulo.
p
s Nora had spliced the six pieces together, so that they could be shown before the main film. | Nora había empalmado los seis trozos para proyectarlos antes de la película principal.
s She had warned everyone that they were short, silent and not very good. | Había avisado a todos de que eran cortos, mudos y no muy buenos.
s Nobody cared. | A nadie le importó.
s When the girl in the yellow raincoat appeared, all the heads turned to look for Nora. | Cuando salió la niña del chubasquero amarillo, todas las cabezas se giraron buscando a Nora.
s When the two thin boys ran across the screen, someone at the back laughed, and then stopped. | Cuando los dos niños flacos cruzaron la pantalla, alguien al fondo se rio y después se calló.
p
s It was Alan Holt, who had not bought a ticket. | Era Alan Holt, que no había comprado entrada.
s He had been let in through the back door by Frank. | Frank lo había colado por la puerta de atrás.
s There was no seat left, but the baker's children moved up, and the man who wanted a car park sat down on the floor. | No quedaba sitio, pero los niños del panadero se apretaron, y el hombre que quería un aparcamiento se sentó en el suelo.
s He tried to take up as little space as possible. | Procuró ocupar el menor sitio posible.
p
s Halfway through the main film, the sound died. | A mitad de la película se fue el sonido.
s Priya said later that the audience would have asked for their money back anywhere else. | Priya comentó después que en cualquier otro sitio el público habría pedido que le devolvieran el dinero.
s Instead, they made up the dialogue themselves until Nora had fixed the problem. | En vez de eso, se inventaron los diálogos hasta que Nora arregló la avería.
s The retired dentist turned out to be a remarkably convincing pirate. | El dentista jubilado resultó ser un pirata de lo más convincente.
s Even Frank was seen to smile, although he later denied it. | Hasta a Frank se le vio sonreír, aunque después lo negó.
p
s At the end, the whole room burst into applause. | Al terminar, la sala entera rompió a aplaudir.
d m Leo Aunt Nora, they're clapping for you. | Tía Nora, te aplauden a ti.
d f Nora Don't be silly. They're clapping for the pirate. | No digas tonterías. Aplauden al pirata.
p
s The money was counted three times, and it was enough for the whole roof. | Contaron el dinero tres veces y daba para el tejado entero.
s Nora went to bed happier than she had been for years. | Nora se acostó más feliz de lo que había estado en años.
s A few days later, on the first of October, she got up early and opened the front door. | Unos días más tarde, el primero de octubre, madrugó y abrió la puerta principal.
s The step was empty. | El escalón estaba vacío.
q What happened before the film night began? | So many people came that some could not get in. | So few people came that it was nearly cancelled. | The roof started leaking over the ticket window. | 2 | La cola llegaba al puerto y hubo gente que se quedó fuera.
q Who let Alan Holt in? | Frank | Rose | Leo | 11 | Frank lo coló por detrás.
q Why is it significant that Holt sat on the floor? | He was accepting a humble place to be there. | He was protesting against the high prices. | He had hurt his back on the way inside. | 12 | El hombre que quería derribarlo acepta sentarse en el suelo para estar allí.
q What did the audience do when the sound failed? | They invented the words themselves. | They asked for their money back. | They sang songs in the dark. | 16 | Se inventaron los diálogos.
q What was wrong on the first of October? | No tin had been left. | The money had gone. | The door was broken. | 25 | El escalón estaba vacío: no había lata.
e Why hasn't the last tin arrived? | ¿Por qué no habrá llegado la última lata?
@ c23|B2|The Last Rule|La última norma|Hasta ahora: la noche de cine ha sido un éxito y hay dinero para el tejado. Pero el primero de octubre no ha aparecido la séptima lata.
g hand it over = entregarla
g made up your mind = te hubieras decidido
g look into = investigar
g weighing things up = sopesando las cosas
g trap = trampa
g in case = por si
p
s Priya offered to look into the matter, and Leo suggested putting the flower pot back. | Priya se ofreció a investigar el asunto y Leo propuso volver a poner la maceta.
s Neither was necessary, because Nora knew exactly where to go. | No hizo falta ninguna de las dos cosas, porque Nora sabía exactamente adónde ir.
s Frank was scrubbing the bottom of his boat, which had been pulled up on the beach. | Frank estaba rascando el casco de su barca, que habían subido a la playa.
s He did not stop working when her shadow fell across the wood. | No dejó de trabajar cuando la sombra de ella cayó sobre la madera.
p
d m Frank I was told not to hand it over until you'd made up your mind. | Me dijo que no la entregara hasta que te hubieras decidido.
d f Nora I've been here six months. Isn't that an answer? | Llevo seis meses aquí. ¿No es esa una respuesta?
d m Frank It's a long visit. | Es una visita larga.
p
s He was right, and she knew it. | Tenía razón, y ella lo sabía.
s Nothing had been signed, but nothing had been refused either. | No había firmado nada, pero tampoco había rechazado nada.
s She had been waiting for the last tin to tell her what to do, in case there was money hidden somewhere, or a reason to leave. | Había estado esperando que la última lata le dijera qué hacer, por si hubiera dinero escondido en algún sitio o un motivo para irse.
s Ted had evidently seen that coming. | Era evidente que Ted lo había visto venir.
p
s She spent the afternoon walking along the cliffs, weighing things up like a good electrician. | Pasó la tarde caminando por los acantilados, sopesándolo todo como buena electricista.
s On one side there was a salary, the sun and her mother's Sunday lunch. | En un lado estaban el sueldo, el sol y la comida de los domingos en casa de su madre.
s On the other there was a damp building that would never make anyone rich. | En el otro, un edificio con humedades que jamás haría rico a nadie.
s If she sold it, she would be able to buy the van, the holidays and possibly a new kitchen. | Si lo vendía, podría permitirse la furgoneta, los viajes y puede que una cocina nueva.
p
s She tried very hard to want the kitchen. | Intentó con todas sus fuerzas desear la cocina.
s What she kept seeing instead was Rose saying “sold out”. | Lo que le venía una y otra vez era Rose anunciando que no quedaban entradas.
p
d f Nora Is it a trap, Frank? Once I decide, is there another surprise? | ¿Es una trampa, Frank? Cuando decida, ¿habrá otra sorpresa?
d m Frank He said there'd be no prize for staying and no punishment for going. | Dijo que no habría premio por quedarte ni castigo por irte.
d m Frank He just didn't want the last one to do your thinking for you. | Solo que no quería que la última decidiera por ti.
d m Frank He said a choice that's been bought isn't really a choice. | Dijo que una decisión comprada no es una decisión de verdad.
p
s Frank went back to his scrubbing, leaving her to watch the tide come in. | Frank siguió rascando y la dejó mirando cómo subía la marea.
s By the time the water had reached her shoes, she had taken out her phone. | Cuando el agua le llegó a los zapatos, ya había sacado el móvil.
d f Nora Mr Holt? Can you come to the cinema at seven? Bring your papers. | ¿Señor Holt? ¿Puede venir al cine a las siete? Traiga sus papeles.
q Why had Frank not delivered the seventh tin? | Nora had not yet made a clear decision. | Somebody had stolen it from his house. | He had left it on his boat by mistake. | 5 | Ted le pidió que esperase a que ella se decidiera.
q What had Nora secretly hoped the last tin would do? | make the choice for her | pay for her new kitchen | explain how to repair the roof | 10 | Esperaba que la lata le dijera qué hacer.
q What kept coming into her mind on the cliffs? | Rose announcing that tickets had gone | her mother cooking on a Sunday | the number on Holt's first offer | 17 | La imagen de Rose con el cartel de completo pesa más que la cocina.
q What did Ted promise about her choice? | Neither answer would be rewarded or punished. | Staying would bring her a large prize. | Leaving would upset nobody in the town. | 19 | No hay premio por quedarse ni castigo por irse.
q What does Nora ask Holt to do? | to meet her with his documents | to lend her some money | to take Frank's boat out | 24 | Lo cita a las siete con sus papeles.
e Is Nora going to sell? What makes you think so? | ¿Va a vender Nora? ¿Por qué lo crees?
@ c24|B2|Seven O'Clock|A las siete|Hasta ahora: Frank solo entregará la última lata cuando Nora se decida. Ella ha citado a Holt a las siete y le ha pedido que lleve los papeles.
g filled in = rellenado
g refuse = rechazar, negarse
g back out = echarse atrás
g tore = rompió (papel)
g relief = alivio
g reel = bobina
p
s Holt arrived exactly on time, with the contract in a leather case. | Holt llegó puntualísimo, con el contrato en una cartera de piel.
s He had brought his best pen, which was made of silver and had never been used. | Había traído su mejor pluma, que era de plata y estaba sin estrenar.
s Everything had been filled in, apart from her signature. | Estaba todo cumplimentado, salvo la firma de ella.
s Rose, who claimed to be counting coins, had not moved a finger for five minutes. | Rose, que decía estar contando monedas, llevaba cinco minutos sin mover un dedo.
s Leo was pretending to sweep the same square metre of floor. | Leo fingía barrer el mismo metro cuadrado de suelo.
p
d f Nora I'm not going to sell it, Alan. | No voy a vender, Alan.
s He asked whether she had understood how much money she was refusing. | Él le preguntó si era consciente de cuánto dinero estaba rechazando.
s She replied that she had, and that it had kept her awake for most of September. | Ella respondió que sí, y que le había quitado el sueño casi todo septiembre.
s He then pointed out that the boiler was older than he was. | Entonces él señaló que la caldera era más vieja que él.
p
d m Mr Holt You'll lose money every winter. You can still back out. | Va a perder dinero todos los inviernos. Aún está a tiempo de echarse atrás.
d f Nora I know. I'm going to do electrical work during the day to pay for it. | Lo sé. De día haré trabajos de electricista para pagarlo.
p
s He looked at her for a long while, and then he looked at the screen. | La miró largo rato y después miró la pantalla.
s Very slowly, he tore the contract in two, and then in two again. | Muy despacio, partió el contrato en dos, y luego otra vez en dos.
d m Mr Holt Good. | Bien.
d f Nora Good? You've been trying to buy it for six months! | ¿Bien? ¡Lleva seis meses intentando comprarlo!
p
s He admitted that he had never been so frightened of getting what he wanted. | Confesó que nunca había tenido tanto miedo de conseguir lo que quería.
s His relief was so obvious that Rose gave up pretending and made him a cup of tea. | El alivio se le notaba tanto que Rose dejó de disimular y le preparó un té.
d m Mr Holt I kept hoping someone would refuse. I couldn't say no myself. | No dejaba de esperar que alguien se negara. Yo no era capaz de decir que no.
p
s Frank was found waiting in the alley, as though he had been there all along. | Encontraron a Frank esperando en el callejón, como si llevara allí todo el tiempo.
s This time there was no small round tin in his hands. | Esta vez no traía una latita redonda.
s He was carrying a metal box as wide as a car wheel, which had to be put down on two seats. | Cargaba con una caja metálica del ancho de una rueda de coche, que hubo que apoyar entre dos butacas.
p
s Inside lay a full reel of film with a strip of tape across it. | Dentro había una bobina de película completa con una tira de cinta encima.
s Nora read the words aloud: For Rose. And for the electrician. | Nora leyó en voz alta: «Para Rose. Y para la electricista».
s Rose stared at the box, picked up her handbag and said that she was going home. | Rose se quedó mirando la caja, cogió el bolso y dijo que se iba a casa.
q What was missing from the contract? | Nora's signature | the price of the building | Holt's home address | 3 | Todo estaba relleno salvo su firma.
q How was Nora going to pay the costs? | by working as an electrician | by borrowing from her mother | by selling the old projector | 11 | Trabajará de electricista durante el día.
q Why did Holt tear up the contract? | He had hoped all along that she would refuse. | He was furious that she had wasted his time. | He had found a mistake in the figures. | 16 | Su reacción y su confesión muestran que temía que ella aceptara.
q What was different about the last delivery? | It was a whole reel in a large box. | It was brought by the baker. | It had no message of any kind. | 21 | Esta vez es una caja enorme con una bobina entera.
q Who was the reel meant for? | Rose and Nora | Frank and Alan | Priya and Leo | 23 | La cinta dice para Rose y para la electricista.
e Why does Rose want to go home? | ¿Por qué querrá Rose irse a casa?
@ c25|C1|Not Tonight|Esta noche no|Hasta ahora: Nora ha decidido no vender y Holt, aliviado, ha roto el contrato. Frank ha traído una bobina entera para Rose y para Nora, pero Rose quiere irse a casa.
g seldom = rara vez
g dreaded = temía
g reluctant = reacio
g bear = soportar
g conceded = admitió
g threshold = umbral
g insisting = insistiendo
p
s Seldom had Nora seen anyone button a coat so badly. | Pocas veces había visto Nora a nadie abotonarse un abrigo tan mal.
s Rose got to the last button, discovered that there was no hole left for it, and pretended that this was precisely what she had intended. | Rose llegó al último botón, comprobó que no le quedaba ojal y fingió que era justo lo que pretendía.
s Not until she had reached the threshold did anyone dare to speak. | Hasta que no estuvo en el umbral nadie se atrevió a abrir la boca.
s The others stayed exactly where they were, as though a single movement might send her out into the street. | Los demás se quedaron clavados, como si un solo movimiento pudiera empujarla a la calle.
p
d f Nora We can watch it tomorrow, or next week, or never. It has your name on it. | Podemos verla mañana, la semana que viene o nunca. Lleva tu nombre.
d f Rose You watch it. You're young, you can bear things. | Vedla vosotros. Sois jóvenes y aguantáis lo que os echen.
d f Nora I'm forty-one, and I cried last week because of a toaster. | Tengo cuarenta y un años y la semana pasada lloré por culpa de una tostadora.
p
s Rose's mouth twitched, but her hand remained firmly on the door. | A Rose le tembló la comisura de los labios, pero no apartó la mano de la puerta.
s What she dreaded, she eventually conceded, was not that the film might say too little, but that it might say anything at all. | Lo que temía, acabó admitiendo, no era que la película dijera poco, sino que dijera algo, fuera lo que fuese.
s For the best part of forty years she had carried an unfinished sentence around with her, and she had grown used to its weight. | Llevaba casi cuarenta años cargando con una frase a medias y se había acostumbrado a su peso.
s She had furnished it, so to speak, with endings of her own. | Por así decirlo, la había amueblado con finales de su propia cosecha.
s In some of them Ted wished to marry her; in others, which she preferred on bad days, he merely wanted to discuss her wages. | En algunos, Ted quería casarse con ella; en otros, que ella prefería los días malos, solo quería hablarle del sueldo.
p
d f Rose Once I've heard it, that's it. There won't be anything left to wonder about. | Cuando la haya oído, se acabó. Ya no quedará nada que imaginar.
s Nobody had a reply to that, least of all Nora, who was beginning to suspect that no honest one existed. | Nadie supo qué contestar, y menos Nora, que empezaba a sospechar que no existía una respuesta sincera.
p
s It was Alan who broke the silence, still holding the pieces of his contract. | Fue Alan quien rompió el silencio, con los pedazos del contrato todavía en la mano.
s He said, without looking at anybody, that he had spent seventeen years refusing to hear something he could have heard any afternoon. | Dijo, sin mirar a nadie, que se había pasado diecisiete años negándose a escuchar algo que podría haber oído cualquier tarde.
s Only when the man was dead had he understood that not knowing was no shelter at all. | Solo cuando Ted murió comprendió que no saber no protege de nada.
s Frank, who had never been known to interrupt, simply nodded and held out his friend's cup. | Frank, que no tenía fama de interrumpir a nadie, asintió sin más y le acercó la taza a su amigo.
p
s Rose stood where she was for what Priya, arriving breathless with her notebook, would later describe as an eternity and Leo as about a minute. | Rose se quedó donde estaba durante lo que Priya, que llegó sin aliento con su libreta, describiría luego como una eternidad, y Leo como un minuto o así.
s Then she closed the door, from the inside. | Luego cerró la puerta, desde dentro.
d f Rose No newspaper. | Nada de periódico.
d f Priya Not a word. I'm here as a person. | Ni una línea. Vengo como persona.
d f Rose Well, sit down like one. | Pues siéntate como las personas.
p
s Reluctant to the last, and insisting that she could not possibly stay long, Rose marched to the front row and settled into seat number one. | Reacia hasta el final, e insistiendo en que no podía quedarse mucho, Rose fue hasta la primera fila y se acomodó en la butaca número uno.
s She did not take off her coat. | No se quitó el abrigo.
s Upstairs, her fingers not entirely steady, Nora threaded the film, checked it twice and reached for the switch. | Arriba, con los dedos no del todo firmes, Nora enhebró la película, la revisó dos veces y buscó el interruptor.
q What was Rose really afraid of? | losing the endings she had imagined | discovering that Ted owed her money | crying in front of a newspaper reporter | 13 | Teme que, al saber la verdad, ya no quede nada que imaginar.
q What did Alan say he had learnt too late? | Avoiding the truth does not protect you. | Money cannot repair an old building. | Friends should not lend each other money. | 17 | Entendió que no saber no sirve de refugio.
q How did Rose show that she had changed her mind? | by shutting the door while staying indoors | by taking off her coat and her shoes | by asking Priya to write everything down | 20 | Cierra la puerta, pero desde dentro.
q Why does the narrator mention two versions of the pause? | to contrast Priya's dramatic style with Leo's plain one | to prove that nobody in the room had a watch | to suggest that Priya and Leo had fallen out | 19 | La periodista lo vivió como una eternidad y el chico como un minuto: el humor está en el contraste.
q What might the fact that she kept her coat on suggest? | She still wanted to be able to leave. | The cinema had no roof at all. | She was expecting to meet someone outside. | 25 | Conservar el abrigo sugiere que aún no se entrega del todo.
e Would you prefer to know a truth or keep imagining it? | ¿Preferirías saber una verdad o seguir imaginándola?
@ c26|C1|Where the Light Goes|Adónde va la luz|Hasta ahora: Rose, que temía perder los finales que había imaginado, ha aceptado quedarse. Nora está a punto de proyectar la última bobina de Ted.
g flickering = parpadeantes
g frail = frágil, delicado
g blanket = manta
g cleared his throat = carraspeó
g deliberately = a propósito
g owe = deber
g trace = rastro
p
s Scarcely had the beam reached the screen when it became clear that this reel was unlike the others. | Apenas había alcanzado el haz la pantalla cuando quedó claro que aquella bobina no era como las demás.
s It had sound. | Tenía sonido.
s After a few seconds of flickering numbers there came a cough, a muttered complaint about a button and, finally, a very long, very thin old man in a hospital dressing gown. | Tras unos segundos de números parpadeantes se oyó una tos, un refunfuño sobre un botón y apareció por fin un anciano larguísimo y flaquísimo con una bata de hospital.
s Gaunt though he was, he filled the screen from top to bottom. | Aun consumido como estaba, llenaba la pantalla de arriba abajo.
p
s He was sitting on this very stage, a blanket across his knees, and frail as he looked, there was not the slightest trace of self-pity in him. | Estaba sentado en aquel mismo escenario, con una manta sobre las rodillas y, por frágil que pareciera, no había en él el menor rastro de autocompasión.
d m Ted Is it on? Frank, is that red thing meant to be on? | ¿Está grabando? Frank, ¿esa cosa roja tiene que estar encendida?
s Ted cleared his throat, consulted a ticket on which he had evidently made notes, and then deliberately put it away. | Ted carraspeó, consultó una entrada en la que saltaba a la vista que había tomado apuntes y, a propósito, se la guardó.
p
d m Ted Hello, Nora. I'm assuming you're still left-handed, and that you haven't stopped taking things apart. | Hola, Nora. Doy por hecho que sigues siendo zurda y que no has dejado de destripar cacharros.
d m Ted You won't remember me. There's no reason why you should. | Tú no te acordarás de mí. No tienes por qué.
p
s That summer, he said, had been a miserable one for the grown-ups, and he had borrowed her chiefly so that she would not have to listen to them. | Aquel verano, contó, fue espantoso para los mayores, y él la tomaba prestada sobre todo para que no tuviera que oírlos.
s Little did he imagine that a child of five would turn out to be such exacting company. | Poco podía imaginar que una niña de cinco años resultaría una compañía tan exigente.
s She wanted to know why the seats folded, why the beam had dust in it and, above all, where the light went when the film was over. | Quería saber por qué se plegaban las butacas, por qué había polvo en el haz y, sobre todo, adónde iba la luz cuando acababa la película.
p
d m Ted I could have said something about electricity. You'd have liked that, probably. | Podría haberte dicho algo sobre la electricidad. Seguramente te habría gustado.
d m Ted What I told you was that it goes home inside the people, and stays on for a while. | Lo que te dije fue que se va a casa dentro de la gente y se queda encendida un rato.
s Upon hearing this, according to Ted, the child had considered the matter at length and announced that it would need checking. | Al oírlo, según Ted, la niña lo meditó largamente y sentenció que eso habría que revisarlo.
s She would come back, she said, and repair any that had gone out. | Volvería, dijo, y arreglaría las que se hubieran apagado.
p
s Nora, alone in the projection room, rested her forehead against the cool glass of the little window. | Sola en la cabina, Nora apoyó la frente en el cristal fresco de la ventanilla.
s All her working life people had thanked her for bringing the light back, and not once had she wondered why the words pleased her so much. | Llevaba toda su vida laboral oyendo que le daban las gracias por devolver la luz, y ni una sola vez se había preguntado por qué le gustaba tanto oírlo.
p
d m Ted You owe me nothing. A promise made at five isn't a debt. | No me debes nada. Una promesa hecha a los cinco años no es una deuda.
d m Ted But I thought you might like to know that you made it. | Pero pensé que quizá te gustaría saber que la hiciste.
s On the screen he paused, adjusted the blanket and turned his head a few degrees, towards the first seat in the front row. | En la pantalla hizo una pausa, se colocó la manta y giró un poco la cabeza hacia la primera butaca de la primera fila.
d m Ted Now then, Rose. I expect you've still got your coat on. | Y ahora, Rose. Me imagino que sigues con el abrigo puesto.
q How was this reel different from the earlier ones? | It could be heard as well as seen. | It had been filmed in a garden. | It showed Nora as a grown woman. | 2 | Esta tiene sonido.
q Why had Ted taken little Nora to the cinema? | to protect her from the adults' quarrels | to help him clean between the seats | to teach her to use the projector | 10 | La tomaba prestada para que no tuviera que oír a los mayores.
q What explanation about the light did he give her? | People carry it away with them. | It returns to the fuse box. | It is stored inside the projector. | 14 | Le dijo que se va a casa dentro de la gente.
q What did Ted want Nora to understand about her promise? | It was not an obligation, only something worth knowing. | It was the only reason he had left her the building. | It had to be kept before she returned to Spain. | 19 | Aclara que una promesa de niña no es una deuda.
q Why is Ted's remark about the coat so striking? | It shows how well he knew Rose. | It proves that the film is live. | It reveals that the room is cold. | 22 | Acierta un gesto de Rose antes de que ocurra: la conocía a fondo.
e What would you say to yourself at five years old? | ¿Qué le dirías a tu yo de cinco años?
@ c27|C1|Now Then, Rose|Y ahora, Rose|Hasta ahora: en la última bobina, Ted le ha contado a Nora la promesa que hizo de niña y le ha aclarado que no le debe nada. Ahora se dirige a Rose.
g courage = valor
g cowardice = cobardía
g stammer = tartamudear
g glimpses = imágenes fugaces
g unaware = sin darse cuenta
g regret = lamentar
g aisle = pasillo
p
d m Ted I've had since 1987 to get this right, and I still haven't got a decent opening. | He tenido desde 1987 para que me saliera bien y aún no tengo un comienzo decente.
s He, who could talk for hours about other people's love stories, began to stammer. | Él, que podía pasarse horas hablando de amores ajenos, empezó a tartamudear.
s He broke off, looked down at his enormous hands and seemed for a moment to be on the point of switching the camera off. | Se interrumpió, se miró las enormes manos y por un momento pareció a punto de apagar la cámara.
s Had Frank not said something inaudible from behind it, he might well have done so. | De no haber dicho Frank algo inaudible desde detrás, bien podría haberlo hecho.
p
s Instead of continuing, he nodded to someone, and the old man gave way to a ticket window. | En vez de seguir, hizo una señal a alguien, y el anciano dejó paso a una ventanilla de taquilla.
s Behind it, a woman in her thirties with a great deal of dark hair was licking her thumb to count banknotes. | Detrás, una mujer de treinta y tantos con una melena oscura abundantísima se chupaba el pulgar para contar billetes.
s There followed the same woman wrestling with a mop, asleep over the accounts, blowing out candles on a cake, scolding a pigeon. | Venía luego la misma mujer peleándose con una fregona, dormida sobre las cuentas, soplando las velas de una tarta, regañando a una paloma.
s Year after year she appeared, her hair turning from black to iron grey to white, and never, in a single one of those glimpses, was she aware of being watched. | Aparecía año tras año, con el pelo pasando del negro al gris hierro y al blanco, y en ni una sola de aquellas imágenes se daba cuenta de que la miraban.
s It was the work of a man who had the patience to film her and lacked the courage to speak, of a woman caught entirely unaware. | Era obra de un hombre con paciencia para filmarla y sin valor para hablar, y de una mujer a la que sorprendió siempre desprevenida.
p
s Over these pictures came his voice, halting at first and then remarkably clear. | Sobre las imágenes llegó su voz, titubeante al principio y luego de una claridad asombrosa.
d m Ted What I meant to say, before that wretched alarm, was that I loved you. | Lo que iba a decirte, antes de aquella maldita alarma, era que te quería.
d m Ted I've gone on doing it, on most days, and on the others I was only annoyed with you. | He seguido queriéndote casi todos los días, y los demás solo estaba enfadado contigo.
p
s He did not ask to be forgiven for his silence, nor did he try to make it sound noble. | No pidió que le perdonara su silencio ni intentó pintarlo como algo noble.
s Instead, he set out his excuses one by one, like a man emptying his pockets. | En lugar de eso, fue sacando sus excusas una a una, como quien se vacía los bolsillos.
s When she married, he had told himself that he was being decent; when she was widowed, that it was too soon; later, that it was obviously too late. | Cuando ella se casó, se dijo que estaba siendo correcto; cuando enviudó, que era pronto; después, que evidentemente ya era tarde.
d m Ted That wasn't tact, Rosie. It was plain cowardice with good manners. | Aquello no era delicadeza, Rosie. Era cobardía pura y dura con buenos modales.
p
d m Ted I don't regret the umbrella. I had five thousand walks to your door, or near enough. | Del paraguas no me arrepiento. Di unos cinco mil paseos hasta tu puerta, más o menos.
d m Ted I only regret that you had to wonder what they were. | Lo único que siento es que tuvieras que preguntarte qué eran.
p
s The last picture held for a long time: Rose, white-haired, laughing with her eyes shut behind the glass. | La última imagen se quedó mucho rato: Rose, con el pelo blanco, riéndose con los ojos cerrados detrás del cristal.
s Then the screen turned white, and the only sound in the auditorium was the loose end of film slapping round and round. | Luego la pantalla quedó en blanco, y en la sala solo se oía el cabo suelto de la película dando vueltas y golpeando.
p
s Nora switched off the projector motor and waited for someone below to move. | Nora paró el motor del proyector y esperó a que alguien se moviera allí abajo.
s Rose was the first to do so. | La primera en hacerlo fue Rose.
s She rose stiffly, fastened the one button that still had a hole, walked up the aisle without a glance at any of them and went out into the night. | Se levantó entumecida, se abrochó el único botón que aún tenía ojal, subió por el pasillo sin mirar a nadie y salió a la noche.
q What did Ted show before making his confession in words? | years of pictures of Rose taken without her knowing | a long list of all the films they had watched | scenes of the great storm and the fallen trees | 8 | Muestra años de imágenes de ella sin que se diera cuenta.
q How did Ted judge his own long silence? | He called it cowardice. | He called it a sacrifice. | He blamed it on bad luck. | 16 | Lo llama cobardía con buenos modales.
q What did he mean about the umbrella? | Walking her home had been precious to him. | He was sorry he had lost it in a storm. | He had bought it too late to be useful. | 17 | No se arrepiente de aquellos paseos: fueron miles de momentos con ella.
q What was Ted's only regret about those walks? | Rose never knew what they meant. | Rose lived too near the cinema. | It did not rain often enough. | 18 | Siente que ella tuviera que preguntarse qué significaban.
q What did Rose do when the film ended? | She left without looking at anyone. | She asked to see it once again. | She thanked Nora and sat still. | 23 | Sube el pasillo sin mirar a nadie y sale.
e How do you think Rose is feeling now? | ¿Cómo crees que se siente Rose ahora?
@ c28|C1|The Bench|El banco|Hasta ahora: en la película, Ted ha confesado a Rose que la quiso durante casi cuarenta años y que calló por cobardía. Ella ha salido del cine sin mirar a nadie.
g bench = banco (para sentarse)
g tide = marea
g grudge = rencor
g furious = furioso
g blame = culpar
g bitterness = amargura
g meanwhile = mientras tanto
p
s Leo was for running after her at once, and had got as far as the door when Frank caught him by the hood. | Leo era partidario de salir corriendo tras ella y ya estaba en la puerta cuando Frank lo agarró de la capucha.
s Give it ten minutes, the fisherman advised, and then send one person, not a delegation. | El pescador aconsejó esperar diez minutos y mandar después a una sola persona, no a una comisión.
p
s Nora found her on the bench opposite the lifeboat station, where the lamps of the promenade ran out and the sea could be heard but hardly seen. | Nora la encontró en el banco frente a la caseta del bote salvavidas, donde se acababan las farolas del paseo y el mar se oía pero apenas se veía.
s So still was she sitting that a gull had settled at the other end, evidently under the impression that it had the place to itself. | Tan quieta estaba que una gaviota se había posado en la otra punta, convencida al parecer de que tenía el banco para ella sola.
d f Rose The stupid, stupid man. | Qué hombre más tonto, pero qué tonto.
p
s Nora sat down between woman and bird, and for some time made no attempt to defend him. | Nora se sentó entre la mujer y el ave, y durante un buen rato no hizo nada por defenderlo.
s The gull, meanwhile, showed no intention of leaving. | La gaviota, mientras tanto, no tenía ninguna intención de irse.
s Rose was not merely upset; she was furious, with the clean, energetic fury of someone who has been given exactly what she wanted at the one moment when nothing can be done with it. | Rose no estaba solo disgustada: estaba furiosa, con la furia limpia y enérgica de quien recibe justo lo que quería cuando ya no puede hacer nada con ello.
s Five thousand walks, she said, and at the end of every one of them a perfectly good kettle. | Cinco mil paseos, dijo, y al final de cada uno una tetera en perfecto estado.
p
d f Nora Did you never think of saying it yourself? | ¿Nunca pensaste en decirlo tú?
s It was a risky question, and the silence that followed suggested that it might have been the wrong one. | Era una pregunta arriesgada, y el silencio que vino después indicaba que quizá no había sido acertada.
d f Rose Every time it rained. | Cada vez que llovía.
p
s So there it was: she could hardly blame him for a cowardice which she had shared, umbrella for umbrella, the whole way. | Ahí estaba: difícilmente podía reprocharle una cobardía que ella había compartido, paraguas a paraguas, durante todo el camino.
s What she had called patience had been, at least in part, the fear of hearing that he only meant to discuss her wages. | Lo que ella llamaba paciencia había sido, al menos en parte, miedo a oír que solo quería hablarle del sueldo.
p
s And yet, as the tide crept in, the anger seemed to drain out of her, leaving something that was not quite bitterness and not quite joy. | Y sin embargo, mientras subía la marea, el enfado pareció ir abandonándola y dejó algo que no era del todo amargura ni del todo alegría.
s Had he spoken that night in 1987, she remarked, they might have been blissfully happy, or he might have driven her mad within a year. | De haber hablado él aquella noche de 1987, comentó, quizá habrían sido inmensamente felices, o quizá él la habría sacado de quicio en menos de un año.
s What she had actually had was a friend who turned up, every single time, for four decades. | Lo que había tenido en realidad era un amigo que acudió, sin faltar una sola vez, durante cuatro décadas.
s It was not nothing; on reflection, it was an enormous amount. | No era poca cosa; pensándolo bien, era muchísimo.
p
d f Rose I'll not bear him a grudge. I haven't the time, at my age. | No le voy a guardar rencor. A mi edad no tengo tiempo para eso.
d f Rose But I shall want to see it again, and you'll run it for me on Sunday. | Pero querré verla otra vez, y tú me la pondrás el domingo.
p
s She stood up, scattering the gull, and linked her arm through Nora's. | Se levantó, espantando a la gaviota, y se cogió del brazo de Nora.
s They had almost reached the cinema when Leo came pounding along the pavement, waving his phone and barely able to breathe. | Ya casi habían llegado al cine cuando apareció Leo a la carrera por la acera, agitando el móvil y sin apenas resuello.
s Alan had gone to rewind the film, he gasped, and had discovered that it was not finished: there was another minute on it. | Alan había ido a rebobinar la película, dijo jadeando, y había descubierto que no estaba acabada: quedaba otro minuto.
q Why did Frank stop Leo? | He thought Rose needed a short time alone. | He wanted to be the one to follow her. | He was afraid the boy would get lost. | 2 | Aconseja dejar pasar diez minutos e ir una sola persona.
q Why was Rose furious? | She had got the answer too late to act on it. | Nora had shown the film to a newspaper. | Ted had filmed her doing the accounts. | 8 | Recibe lo que quería cuando ya no puede hacer nada con ello.
q What did Rose admit about herself? | She had been just as afraid to speak. | She had never really liked the walks. | She had once told him how she felt. | 13 | Compartió su cobardía durante todo el camino.
q What conclusion does she reach about their years together? | Their friendship was worth a great deal. | Their lives had been completely wasted. | Their marriage would surely have failed. | 18 | Piensa que no fue poco, sino muchísimo.
q What did Leo come to tell them? | The reel still had something left to show. | The projector had caught fire upstairs. | Priya had already published the story. | 23 | Quedaba un minuto de película.
e What could be in the last minute of the film? | ¿Qué puede haber en el último minuto de la película?
@ c29|C1|The Last Minute|El último minuto|Hasta ahora: Rose ha decidido no guardar rencor a Ted, porque su amistad valió muchísimo. Leo avisa de que a la bobina aún le queda un minuto.
g leftover = sobrante
g bequeathed = había legado
g conscience = conciencia
g grumbled = refunfuñó
g yard = solar, patio
g trustees = miembros del patronato
g blew his nose = se sonó la nariz
p
s Beyond a stretch of blank frames lay what Ted evidently regarded as a leftover, not to be confused with anything important. | Tras un tramo de fotogramas en blanco había algo que Ted consideraba a todas luces un sobrante, que nadie fuese a confundir con nada importante.
s He was eating a biscuit. | Se estaba comiendo una galleta.
d m Ted Still running? Good. This bit's for the lads from the back door. | ¿Sigue grabando? Bien. Este trozo es para los chavales de la puerta de atrás.
p
s Frank, being behind the camera that day, had heard it before, and fixed his eyes on the ceiling. | Frank, que aquel día estaba detrás de la cámara, ya lo había oído, y clavó la vista en el techo.
s Alan had not. | Alan no.
d m Ted Alan, you offered me money and I called you a child, because I couldn't bear you to see me needing it. | Alan, me ofreciste dinero y te llamé niño porque no soportaba que me vieras necesitándolo.
d m Ted It was pride. I'd have written, only I'm better at not writing. | Fue orgullo. Te habría escrito, pero se me da mejor no escribir.
p
s No sooner had the old man reached for another biscuit than Alan Holt blew his nose with a noise like a ship leaving harbour. | No bien había alargado el anciano la mano hacia otra galleta cuando Alan Holt se sonó la nariz con el estruendo de un barco zarpando.
s He grumbled that it was typical, absolutely typical, and went on grumbling for as long as it took him to regain control of his face. | Refunfuñó que era muy propio de él, propio a más no poder, y siguió refunfuñando lo que tardó en recomponer la cara.
p
d m Ted As for the building, Nora, sell it if you want. I mean that. | En cuanto al edificio, Nora, véndelo si quieres. Lo digo en serio.
d m Ted A cinema that somebody keeps out of guilt is just a car park with better chairs. | Un cine que se mantiene por remordimiento no es más que un aparcamiento con butacas mejores.
s With that he brushed the crumbs from his dressing gown, raised one long arm towards the lens and vanished. | Dicho esto, se sacudió las migas de la bata, alargó un brazo interminable hacia el objetivo y desapareció.
p
s Nowhere in the reel, or in any of the six before it, was there a condition, a clause or so much as a hint of reproach. | Ni en aquella bobina ni en las seis anteriores había una condición, una cláusula o el más leve asomo de reproche.
s Ted had bequeathed her a building and, with remarkable restraint, had left her conscience alone. | Ted le había legado un edificio y, con una contención admirable, había dejado en paz su conciencia.
s Nora had signed nothing and promised nothing new; she had chosen before she knew that she was free to, and finding that she had been free all along only made the choice feel more her own. | Nora no había firmado nada ni prometido nada nuevo: eligió antes de saber que era libre, y descubrir que siempre lo había sido hizo que la decisión fuera todavía más suya.
p
s Not that freedom would pay for a boiler. | Claro que la libertad no iba a pagar ninguna caldera.
s It was Alan who, having recovered sufficiently to be practical, observed that the old coal yard behind the station would take sixty cars and was, frankly, a far better site. | Fue Alan quien, ya lo bastante repuesto para ser práctico, observó que en el antiguo solar del carbón, detrás de la estación, cabían sesenta coches y que, francamente, era un sitio mucho mejor.
s He had known this since the spring. | Lo sabía desde la primavera.
p
s By midnight they had sketched out, on the back of the torn contract, a plan under which The Lantern would belong to Nora and be run by a small group of trustees. | A medianoche habían esbozado, en el reverso del contrato roto, un plan según el cual The Lantern sería de Nora y lo gestionaría un pequeño patronato.
s Rose was to have charge of the tickets, Frank of nothing that involved speaking, and Alan of the boiler, strictly as a customer settling an account of some hundred unpaid films. | Rose se encargaría de las entradas, Frank de cualquier cosa que no implicara hablar, y Alan de la caldera, estrictamente como cliente que salda una cuenta de unas cien películas sin pagar.
d f Nora No charity. | Nada de caridad.
d m Mr Holt Certainly not. I've been a child, and I didn't care for it. | Por supuesto que no. Ya he sido niño y no me hizo gracia.
p
s Priya, who had kept her word and written nothing, asked very humbly whether she might now be a journalist again. | Priya, que había cumplido su palabra y no había escrito nada, preguntó con toda humildad si podía volver a ser periodista.
s Rose considered it at length and said that she might, provided that the headline did not contain the word tortoise. | Rose lo meditó largamente y dijo que sí, con tal de que en el titular no apareciera la palabra «tortuga».
s About tins nobody said a word. There were, after all, none left to come. | De latas nadie dijo una palabra. Al fin y al cabo, ya no quedaba ninguna por llegar.
q How had Ted explained his refusal of Alan's money? | It had been a matter of pride. | It had been a simple misunderstanding. | It had been advice from his lawyer. | 7 | Reconoce que fue orgullo.
q What did Ted say about selling the building? | Nora should feel free to do so. | Nora must never even consider it. | Nora should ask the two men first. | 10 | Le dice que lo venda si quiere, y que lo dice en serio.
q What is meant by a car park with better chairs? | A place kept only from guilt has no real life. | A cinema earns less money than a car park. | The seats are worth more than the building. | 11 | Un cine sostenido por culpa sería algo muerto, por cómodo que parezca.
q Why did the choice now feel even more hers? | Nobody had ever been forcing her to make it. | Ted had told her exactly what to decide. | Alan had offered to pay her a salary. | 15 | Eligió sin saber que era libre, y resultó que siempre lo había sido.
q On what condition could Priya write the article? | that the headline avoided one animal | that she left Rose's name out completely | that Nora was allowed to correct it first | 24 | Puede hacerlo si el titular no dice «tortuga».
e Write a headline for Priya's article and explain it. | Escribe un titular para el artículo de Priya y explícalo.
@ c30|C1|The Eighth Tin|La octava lata|Hasta ahora: Ted pidió perdón a Alan y dejó claro que Nora podía vender si quería. Entre todos han planeado cómo salvar el cine, y Holt hará su aparcamiento en otro sitio.
g drizzle = llovizna
g apprentice = aprendiz
g sorely = enormemente
g swearing = jurando
g tugged = tiraba
g went out = se apagaba
g at large = suelto, sin descubrir
p
s Not for a moment did anyone imagine that the winter would be easy, and the winter did nothing to disappoint them. | Ni por un momento imaginó nadie que el invierno fuera a ser fácil, y el invierno no los defraudó.
s The old boiler expired in November, before Alan could replace it. | La vieja caldera expiró en noviembre, antes de que Alan pudiera cambiarla.
s One wet Tuesday the audience consisted of a single deaf gentleman and his spaniel, and Nora spent her days rewiring other people's bathrooms in order to keep her own screen lit. | Un martes lluvioso el público se redujo a un señor sordo y su perro, y Nora se pasaba el día cambiando la instalación de baños ajenos para mantener encendida su pantalla.
p
s Yet rarely had she slept so soundly. | Sin embargo, pocas veces había dormido tan a pierna suelta.
s She missed Valencia sorely and without apology, particularly at around four o'clock, when the light drained from the Saltby sky as though somebody had pulled a plug. | Echaba muchísimo de menos Valencia, sin ningún disimulo, sobre todo a eso de las cuatro, cuando la luz se escurría del cielo de Saltby como si alguien hubiera quitado un tapón.
s Her mother was coming for Christmas, armed with a paella pan and serious doubts about British rice. | Su madre venía por Navidad, armada con una paellera y serias dudas sobre el arroz británico.
s Leo, who had gone home in September swearing that he would never paint another toilet, had already booked his flight for Easter. | Leo, que se marchó en septiembre jurando que no volvería a pintar un váter, ya tenía el vuelo para Semana Santa.
p
s On the last evening of November the house was respectably full, and after the film a small girl in the third row refused to leave her seat. | La última tarde de noviembre la sala presentaba una entrada más que digna, y al acabar la película una niña de la tercera fila se negó a levantarse.
s Her father tugged at her sleeve and apologised, explaining that she was at the age when everything has to be investigated. | Su padre le tiraba de la manga y pedía disculpas, explicando que estaba en la edad en que todo hay que investigarlo.
d f Lily Where does the light go when it's finished? | ¿Adónde va la luz cuando se acaba?
p
s Behind the ticket window, Rose stopped counting. | Detrás de la ventanilla, Rose dejó de contar.
s Nora could have mentioned electricity, and very nearly did. | Nora podría haber hablado de electricidad, y a punto estuvo.
s Instead she crouched down, handed the child the big torch from her tool bag and told her that it went home inside people, though now and then one of them went out and had to be seen to. | En lugar de eso se agachó, le dio a la niña la linterna grande de su bolsa de herramientas y le dijo que se iba a casa dentro de la gente, aunque de vez en cuando a alguien se le apagaba y había que mirárselo.
d f Lily I can do that. | Eso puedo hacerlo yo.
d f Nora Good. We could use an apprentice. | Estupendo. Nos vendría bien una aprendiza.
p
s Next morning, being the first of the month, she opened the front door out of pure habit, expecting nothing but drizzle and the milk. | A la mañana siguiente, que era primero de mes, abrió la puerta por pura costumbre, sin esperar más que llovizna y la leche.
s There on the step sat a round tin. | En el escalón había una lata redonda.
s It contained a few seconds of new film, showing Nora herself, asleep at the ticket desk with her mouth open, and a note written on a pink ticket: Somebody has to carry on. | Contenía unos segundos de película nueva en los que salía la propia Nora, dormida en el mostrador de la taquilla con la boca abierta, y una nota escrita en una entrada rosa: «Alguien tiene que seguir».
p
s Frank swore on his boat that it was none of his doing. | Frank juró por su barco que él no había sido.
s Alan, telephoned before breakfast, was too indignant to be lying, and his ears, when inspected later, proved to be a normal colour. | Alan, al que llamaron antes de desayunar, estaba demasiado indignado para mentir, y sus orejas, inspeccionadas más tarde, tenían un color normal.
s Priya offered five pounds on the dentist. | Priya apostó cinco libras por el dentista.
p
s Only Rose expressed no opinion whatever. | Rose fue la única que no opinó absolutamente nada.
s She polished her window, remarked that some people should really try to sleep with their mouths shut, and hummed as she slid a small new camera a little further under the counter. | Limpió su ventanilla, comentó que había gente que debería intentar dormir con la boca cerrada y se puso a tararear mientras empujaba una camarita nueva un poco más al fondo del mostrador.
s Nora saw it, decided that a mystery still at large was worth more than one solved, and went to put the kettle on. | Nora la vio, decidió que un misterio suelto valía más que uno resuelto y se fue a poner agua para el té.
q Why was Nora working in other people's houses? | to earn enough to keep the cinema going | to learn how to install a new boiler | to find an apprentice for the winter | 3 | Trabaja fuera para pagar su pantalla.
q How does the narrator describe her feelings about Valencia? | She misses it and is not ashamed to admit it. | She has forgotten it almost completely. | She is sorry that she ever lived there. | 5 | Lo echa mucho de menos y no lo disimula.
q What is special about Nora's answer to the girl? | She passes on what Ted once told her. | She explains how a light bulb works. | She sends the child to ask Rose instead. | 13 | Repite, a su manera, la respuesta que Ted le dio a ella.
q What did the new tin show? | Nora sleeping at the ticket desk | the little girl holding a torch | Frank leaving a box on the step | 18 | Sale Nora dormida con la boca abierta.
q Who most probably left the eighth tin? | the woman who sells the tickets | the fisherman with the blue boat | the man who used to want a car park | 23 | Rose no opina, tararea y esconde una cámara pequeña.
e What happens at The Lantern one year later? | ¿Qué pasa en The Lantern un año después?
`;
const NOVEX="lantern=farol|electrician=electricista|clap=aplaudir|raincoat=impermeable|harbour=puerto|fisherman=pescador|projector=proyector|gazette=gaceta, periódico|tortoise=tortuga|seagull=gaviota|gull=gaviota|mend=arreglar, reparar|blackmail=chantaje|rewire=cambiar los cables|cellar=sótano, bodega|handwriting=letra (de una persona)|shaky=tembloroso|damper=más húmedo|inspect=inspeccionar, revisar|blouse=blusa|foyer=vestíbulo|splice=empalmar, unir|tear=romper, rasgar|tore=rompió, rasgó|aloud=en voz alta|handbag=bolso|dread=temer|dreaded=temido|furnish=amueblar|furnished=amueblado|ending=final|interrupt=interrumpir|breathless=sin aliento|flicker=parpadear|flickering=parpadeo; que parpadea|mutter=murmurar|gaunt=demacrado|frail=frágil, delicado|upon=sobre, en|stammer=tartamudear|inaudible=que no se oye|wrestle=pelear, forcejear|scold=regañar|pigeon=paloma|wretched=maldito; desgraciado|cowardice=cobardía|auditorium=sala, patio de butacas|fasten=abrochar|lifeboat=bote salvavidas|promenade=paseo marítimo|bitterness=amargura|remark=comentar|blissfully=felizmente|grudge=rencor|scatter=dispersar, espantar|rewind=rebobinar|gasp=decir sin aliento|grumble=refunfuñar|crumb=miga|vanish=desaparecer|reproach=reproche|bequeath=dejar en herencia|restraint=contención, prudencia|humbly=humildemente|expire=caducar|expired=caducado|spaniel=perro spaniel|respectably=decentemente|tug=tirar de algo|crouch=agacharse|indignant=indignado|hum=tararear; zumbar|break off=callarse, interrumpirse|blow down=derribar (el viento)|blow out=apagar soplando|cross out=tachar|cut off=cortar; dejar incomunicado|come out=salir|go through=pasar por, cruzar|hold out=tender, ofrecer|keep out=no dejar entrar|knock down=derribar|look down=mirar hacia abajo|look up=levantar la vista; buscar (en una lista)|look into=investigar|move up=hacer sitio, correrse|pull up=subir, sacar (tirando)|put away=guardar|put down=dejar (en un sitio), soltar|put back=devolver a su sitio|run out=acabarse, agotarse|sell out=agotarse (las entradas)|send out=enviar, mandar fuera|set out=exponer; ponerse en camino|sketch out=esbozar|stay on=quedarse más tiempo|take out=sacar|turn away=no dejar entrar; apartarse|turn out=resultar (ser)|turn over=dar la vuelta|walk away=marcharse|write down=apuntar|point up=señalar hacia arriba|be over=haber terminado|be back=estar de vuelta|be away=estar fuera|either… or…=o… o…|neither… nor…=ni… ni…|both… and…=tanto… como…|as… as…=tan… como…|not only… but…=no solo… sino…";
