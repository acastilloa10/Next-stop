// Exámenes de nivel. {buena/mala/mala|nota} elegir · [respuesta~otra|nota] escribir · [respuesta<RAÍZ|nota] formar palabra
// %cl elegir en un texto · %op escribir en un texto · %kw frase equivalente · %re lectura · %li escucha · %wr redacción
const EXAMS={};
for(const [l,min,src] of [["A1",35,`
%cl Un correo de Ana
Hi Tom! My name {is/are/am|*My name* es una cosa: *is*.} Ana and I'm from Valencia. I {live/lives/living|Con *I*, el verbo va sin *s*.} in a small flat with my sister. She {works/work/working|Con *she*, el verbo lleva *s*.} in a hospital. We {have/has/are|Con *we*: *have*.} two cats. At the moment I {am drinking/drink/drinks|*At the moment*: presente continuo.} a coffee and my sister {is sleeping/sleeps/sleep|Está pasando ahora: *is sleeping*.}. What do you do {on/in/at|Los días van con *on*.} Saturdays? I usually go to the {cinema/cinemas/cinema's|Un solo sitio: singular.}.
%op Mi barrio
I like my street. There [are|*Are* porque son varias tiendas.] four shops and there is [a|Una sola cosa cualquiera: *a*.] park near my house. My brother and I play football there [in|Las partes del día van con *in*: *in the afternoon*.] the afternoon. He [can|«Sabe jugar»: *can*.~] play very well, but I can't. I [don't~do not|*I* en negativa: *don't*.] like football very much, but I love [my|«Mi hermano»: *my*.] brother! What [do|Pregunta en presente con *you*: *do*.] you like? Write to [me|Detrás de *to*: *me*, no *I*.] soon.
%re Un cartel
City Swimming Pool. Open Monday to Friday, 7 a.m. to 9 p.m. Saturday, 9 a.m. to 2 p.m. Closed on Sunday. Adults: £4. Children under 12: £2. Children under 8 must swim with an adult. You can't eat or drink near the pool, but there is a café next to the door. Please have a shower before you swim. Swimming lessons for children: Tuesday and Thursday at 5 p.m.
When can you NOT swim here? | On Sunday / On Saturday morning / On Monday evening
How much does a ten-year-old child pay? | £2 / £4 / Nothing
Where can you have a coffee? | In the café / Near the pool / In the shower
What must you do before you swim? | Have a shower / Eat something / Have a lesson
When are the children's lessons? | Twice a week / Every day / Once a week
%li En una cafetería
A: Good morning. Can I help you?
B: Yes, please. I'd like a tea and a cheese sandwich.
A: I'm sorry, there isn't any cheese. We have chicken or egg.
B: Egg, please. How much is it?
A: The tea is two pounds and the sandwich is three pounds fifty.
B: Here you are. Is there a table near the window?
A: No, sorry. But there is one next to the door.
B: That's fine. Thank you.
What does the man want to drink? | Tea / Coffee / Water
What is in his sandwich? | Egg / Cheese / Chicken
How much does he pay? | £5.50 / £3.50 / £2.50
Where is the free table? | Next to the door / Near the window / In the garden
%wr Escribe a un amigo nuevo (30 a 40 palabras)
Preséntate: cómo te llamas, dónde vives, qué haces y qué te gusta hacer.
= Hi! My name is Pablo and I'm from Seville. I live with my parents and my dog. I'm a student. I like playing the guitar and I love swimming. At the weekend I usually see my friends. What do you like doing?
`],["A2",45,`
%cl Un fin de semana distinto
Last weekend I {went/go/have gone|*Last weekend* dice cuándo: pasado simple.} to the mountains with my cousins. We {were walking/walked/are walking|Acción larga en marcha: pasado continuo.} near a river when it {started/was starting/starts|La acción corta que interrumpe: pasado simple.} to snow. It was the {coldest/colder/most cold|El más frío de todos: *the coldest*.} day of the year! We didn't have {any/some/a|En negativa: *any*.} gloves, so we ran to a small café. The hot chocolate there was {better/gooder/more good|*Good* es irregular: *better*.} than at home. Next time we {are going to take/taking/took|Un plan para el futuro: *going to*.} warm clothes. You {should/must to/have|Es un consejo: *should*.} visit that place!
%op Un mensaje
Hi Sara, How [was|«¿Qué tal fue?», pasado de *to be* con una cosa: *was*.] your holiday? I [haven't~have not|Detrás está *seen* y la frase es negativa con *I*: *haven't*.] seen you for two weeks! Have you [ever~already|«Alguna vez» en una pregunta: *ever*. También vale *already*, «ya».] been to the new Italian restaurant? I went there two days [ago|«Hace dos días»: *two days ago*.]. It isn't as expensive [as|«Tan… como»: *as … as*.] the old one and the food is great. I'm going [to|*Going to* + verbo.] go again on Friday. Do you want [to|*Want* pide *to*.] come? You don't [have~need|«No hace falta»: *don't have to* o *don't need to*.] to bring any money. It's my birthday!
%kw Di lo mismo de otra forma
Tom is taller than Leo. | SHORTER | Leo is ___ Tom. | shorter than | Le damos la vuelta a la comparación: *shorter than*.
It is necessary to buy a ticket. | HAVE | You ___ buy a ticket. | have to | «Tener que»: *have to*.
I arrived in Madrid in 2020. | WHEN | «___ in Madrid?» «In 2020.» | When did you arrive | Pregunta en pasado: *did* + verbo normal.
My advice is to see a doctor. | SHOULD | You ___ a doctor. | should see | Consejo: *should* + verbo.
%re Un anuncio de trabajo
Do you love animals? Happy Paws is looking for two people to work in our dog hotel this summer. You will walk the dogs twice a day, give them food and play with them in the garden. You don't need experience, but you must be over 18 and you should be happy to work outside, even when it rains! The work is from 8 a.m. to 1 p.m., Monday to Saturday. We pay £9 an hour and lunch is free. Last year's helpers said it was the best summer of their lives. Interested? Don't phone us. Send an email to Karen before 15 May and tell her why you like dogs.
What will the new workers do? | Look after dogs / Sell dogs / Clean hotel rooms
Who can't do this job? | A 17-year-old / Someone without experience / Someone from another city
When do they finish work? | At lunchtime / In the evening / At 8 a.m.
What did last year's helpers think? | They loved it. / It was hard. / The pay was bad.
How can you ask for the job? | By email / By phone / By visiting the hotel
%li Planes para el sábado
A: Hi Mark. Are you doing anything on Saturday?
B: I'm going to help my brother in the morning. He's moving house.
A: And in the afternoon? I've got two tickets for the football match.
B: I'd love to, but what time does it start?
A: At half past four. We could meet at the station at four.
B: Four is a bit early. How about quarter past?
A: OK. Take a coat, it will be colder than last week.
B: Great. And I'll buy the drinks because you bought them last time.
What is Mark doing on Saturday morning? | Helping his brother / Watching football / Working at the station
What time does the match start? | 4.30 / 4.00 / 4.15
Where will they meet? | At the station / At the stadium / At Mark's house
What will the weather be like? | Colder than last week / Warmer than last week / The same as last week
Who will pay for the drinks? | Mark / The woman / Mark's brother
%wr Cuenta tus últimas vacaciones (60 a 70 palabras)
Di adónde fuiste, con quién, qué hiciste y qué fue lo que más te gustó.
= Last summer I went to Galicia with two friends. We stayed in a small house near the beach for a week. The weather wasn't very good, but we had a great time. We visited Santiago and ate a lot of fish. One day, while we were swimming, we saw some dolphins! That was the best moment. I'm going to go back next year because I loved the people.
`],["B1",60,`
%cl Vivir sin coche
I {used to drive/use to drive/am used to drive|«Antes conducía»: *used to* + verbo.} to work every day, but two years ago I {sold/have sold/had sold|*Two years ago* dice cuándo: pasado simple.} my car. Since then I {have cycled/cycled/cycle|*Since then* llega hasta hoy: presente perfecto.} everywhere, and I feel much {healthier/more healthy than/healthiest|Comparativo de *healthy*: *healthier*.}. At first my friends asked me {if/that/what|Pregunta indirecta de sí o no: *if*.} I was crazy. But if you {live/will live/would live|Detrás de *if*, presente: nunca *will*.} in a small city, you don't really need a car. My bike, {which/that/who|Entre comas y para una cosa: *which*.} cost only a hundred euros, {was made/made/has made|La bici recibe la acción: pasiva.} in my own town. If I {had/have/would have|Situación imaginaria: *if* + pasado simple.} children, maybe I would buy a car again. For now, I'm used to {getting/get/got|«Estar acostumbrado a»: *be used to* + *-ing*.} wet!
%op Un viaje en tren
I have been learning English [for|*Three years* es una cantidad de tiempo: *for*.] three years, so last month I decided [to|*Decide* pide *to*.] visit Scotland. On the train I met a man [who~that|Persona: *who* o *that*.] had worked in Spain. He told me that he [had|Estilo indirecto: *has got* pasa a *had got*.] got a house near Málaga. He said, «If I [were~was|«Yo que tú»: *if I were you*.] you, I would go to the islands.» I was a bit tired, but I took his advice. The boat trip was organised [by|En la pasiva, quien lo hace va con *by*.] a local family. I had never seen anything [so~as~more~that|«Tan bonito»: *so beautiful*. También vale *more beautiful*, «más bonito».] beautiful. I'm looking [for|«Buscar»: *look for*.] another cheap ticket right now!
%kw Di lo mismo de otra forma
I started working here in 2018. | SINCE | I ___ 2018. | have worked here since~have been working here since~'ve worked here since~'ve been working here since | Empezó antes y sigue: presente perfecto + *since*.
They built this bridge in 1890. | WAS | This bridge ___ in 1890. | was built | Pasiva en pasado: *was* + tercera forma.
«Where do you live?» he asked me. | WHERE | He asked me ___. | where I lived | Ya no es pregunta: orden normal y un paso atrás.
Perhaps she is at home. | MIGHT | She ___ at home. | might be | «Puede que»: *might* + verbo.
I don't have time, so I can't help you. | HAD | If I ___, I would help you. | had time~had the time~had more time~had some time | Imaginario: *if* + pasado simple.
You can't go in without a ticket. | UNLESS | You can't go in ___ a ticket. | unless you have~unless you've got~unless you buy~unless you get | *Unless* es «a menos que».
%re El hombre que limpiaba la playa
Every morning before work, Luis Ferrer walks along the same beach with two bags: one for plastic and one for everything else. He began four years ago, after he found a young turtle that couldn't move because of an old fishing net. «I freed it, but I couldn't stop thinking about the net,» he says. At first people thought he was employed by the council, and some even complained to him about the showers. These days, up to thirty neighbours join him on the first Sunday of each month. Luis doesn't believe that cleaning beaches will save the oceans. «The real solution is to use less plastic,» he says, «but when people pick it up with their own hands, they start buying differently.» Last year a company offered to pay him to appear in an advertisement. He refused, although he admits that the money would have been useful, because the company sells water in plastic bottles.
Why did Luis start cleaning the beach? | Because he found an animal in trouble. / Because the council asked him. / Because his neighbours complained.
What did some people think at first? | That it was his job. / That he was looking for something. / That he worked at a hotel.
What happens once a month? | A group of neighbours helps him. / He takes a day off. / The council pays him.
What does Luis think about cleaning beaches? | It changes the way people think. / It is enough to save the sea. / It is a waste of time.
Why did he say no to the company? | Because of what it sells. / Because the pay was low. / Because he had no time.
%li Una entrevista en la radio
A: Today we're talking to Julia, who left her job in a bank to open a bakery. Julia, was it a sudden decision?
B: Not at all. I'd been thinking about it for about three years, but I was afraid of losing my salary.
A: So what finally made you do it?
B: My grandmother died, and I found her old recipe book. I started baking at weekends, and my neighbours loved it.
A: What's the hardest part of the job?
B: People think it's getting up at four in the morning, but I got used to that quickly. It's the paperwork that I hate.
A: And would you ever go back to the bank?
B: Never. I earn less, but I sleep better. Next month we're opening a second shop, near the university.
How long did Julia think about changing jobs? | About three years / A few weeks / Four years
What was she worried about? | Money / Her neighbours / Getting up early
What helped her decide? | A family recipe book / A course / A friend at the bank
What does she like least? | The paperwork / The early mornings / The customers
What is happening next month? | She is opening another shop. / She is going back to the bank. / She is studying at university.
%wr Escribe un artículo (unas 100 palabras)
«¿Es mejor vivir en una ciudad grande o en un pueblo?» Da tu opinión, dos razones y un ejemplo tuyo.
= I used to live in Madrid, but last year I moved to a small village, and I don't regret it. Of course, big cities have more jobs, shops and cinemas. If you are young and you love going out, you will probably be happier there. However, life in a village is cheaper and much quieter. I know all my neighbours, and we help each other when there is a problem. For example, when I was ill, a woman who lives next door brought me soup every day. That would never have happened in my old building! In my opinion, a village is the better place to live, as long as you have a good internet connection.
`],["B2",75,`
%cl El valor del aburrimiento
When was the last time you were really bored? For most of us, it is hard to remember. As soon as we have a free moment, we {reach/arrive/catch/get|*Reach for* es «echar mano de».} for our phones. Yet researchers {claim/tell/speak/demand|*Claim that* es «afirmar que». *Tell* pide a quién.} that boredom plays an important {role/paper/game/place|«Desempeñar un papel»: *play a role*. *Paper* es un falso amigo.} in creativity. In one experiment, people who had {been given/given/been giving/gave|Lo recibieron ellos: pasiva, *had been given*.} a dull task later came up {with/to/for/by|*Come up with* es «ocurrirse».} more original ideas than those who hadn't. {Despite/Although/However/Whereas|Detrás viene un nombre: *despite*.} these results, few parents let their children {do/to do/doing/done|*Let* + verbo sin *to*.} nothing. If I had had a tablet as a child, I would probably never {have written/write/had written/wrote|Tercer condicional: *would have* + tercera forma.} my first story. Perhaps we should stop {trying/to try/try/tried|«Dejar de»: *stop* + *-ing*.} to fill every minute. After all, an empty hour is not {necessarily/highly/eventually/hardly|«No necesariamente».} a wasted one.
%op Aprender a cocinar tarde
I didn't learn to cook until I was forty. By the time my children left home, I [had|Pasado del pasado: *had* + tercera forma.] only ever made pasta. I wish I had started earlier, because it has turned [out|*Turn out* es «resultar».] to be a great pleasure. In spite [of|*In spite of*, siempre con *of*.] my fears, the first course was fun. We [were|«Nos dijeron»: pasiva, *we were told*.] told to forget recipes and trust our noses, [which|«Lo cual»: coma + *which*.] seemed strange at first. The teacher even made us [do|*Make* + persona + verbo sin *to*, y «fregar los platos» es *do the washing-up*.] the washing-up. If it hadn't been [for|*If it hadn't been for* es «de no haber sido por».] her, I would have given [up|*Give up* es «rendirse».] in the first week.
%wf Forma la palabra que encaja
The [popularity<POPULAR|Hace falta un nombre: *popularity*.] of electric bikes has grown [rapidly<RAPID|Acompaña a un verbo: adverbio en *-ly*.] in recent years. They are quiet, clean and surprisingly [comfortable<COMFORT|Describe algo: adjetivo en *-able*.]. However, many cities are still [unprepared<PREPARE|Sentido negativo: *un-* + *prepared*.] for them. There is often [disagreement<AGREE|Sentido negativo y nombre: *dis-* + *-ment*.] about where they should be used, although most complaints are [understandable<UNDERSTAND|Adjetivo de *understand*, en *-able*.]. The [solution<SOLVE|El nombre de *solve* es *solution*.] is not to ban them, but to improve road [safety<SAFE|El nombre de *safe* es *safety*.] for everyone.
%kw Di lo mismo de otra forma
I regret not studying more. | WISH | I ___ more. | wish I had studied~wish I'd studied | Lamentar el pasado: *wish* + *had* + tercera forma.
It wasn't necessary for you to wait, but you did. | NEEDN'T | You ___. | needn't have waited | Lo hizo sin necesidad: *needn't have*.
A mechanic repaired my car yesterday. | HAD | I ___ yesterday. | had my car repaired | Te lo hicieron: *have* + cosa + tercera forma.
People say that he is very rich. | SAID | He ___ very rich. | is said to be | «Se dice que»: *is said to*.
I'm sure she didn't take it. | CAN'T | She ___ it. | can't have taken | Imposible en el pasado: *can't have*.
Although it was cold, they went swimming. | DESPITE | They went swimming ___. | despite the cold~despite the fact that it was cold~despite it being cold~despite the cold weather | *Despite* + nombre o *-ing*.
%re La trampa de lo cómodo
Ten years ago, Marta Ibarra had what most people would call a perfect life: a permanent contract, a flat with a view and a boss who left her alone. It was, she says now, «like living inside a warm bath». The trouble with warm baths is that they cool so gradually that you hardly notice. She realised something was wrong only when a colleague retired after thirty-five years and, asked what he was proudest of, answered that he had never once been late. Marta handed in her notice within a month. She is careful not to present this as a story of courage. She had savings, no children and parents who could take her in. «Telling people to follow their dreams is easy when you have a safety net,» she points out. What annoys her most are the online gurus who leave out that detail. Her small furniture workshop took four years to make a profit, and there were winters when she would gladly have gone back to the office. So was it worth it? She hesitates. «I'm more tired and I have less money. But when somebody asks me what I'm proud of, I don't have to think about the clock.»
What does the image of the warm bath suggest? | That comfort can stop you noticing a problem. / That her job was unpleasant. / That she was often ill.
What made Marta decide to leave? | A colleague's answer / An argument with her boss / A better offer
What does she say about her decision? | She was lucky to be able to take the risk. / It proves she is braver than others. / She made it after years of planning.
Why does she criticise online gurus? | They hide an important part of the story. / They earn too much money. / They have never had a business.
How did she feel during the first four years? | She was sometimes tempted to give up. / She never doubted. / She missed her colleagues.
What is her attitude at the end? | She accepts the disadvantages and is satisfied. / She regrets leaving. / She plans to return to an office.
%li Una conversación entre compañeros
A: So, how did the presentation go? You looked terrified this morning.
B: Better than I expected, to be honest. The projector broke down after five minutes, so I had to do it without slides.
A: That must have been a nightmare!
B: Actually, it helped. People looked at me instead of at the screen, and they asked far more questions.
A: And what did the clients think of the price?
B: They said it was reasonable, but they'd rather start in March than in January. They haven't got enough staff yet.
A: You should have called me. I could have checked the dates with the team.
B: I know. I was going to, but my battery had died. Anyway, they're going to confirm by Thursday.
A: Well, if they sign, dinner's on me.
What went wrong during the presentation? | The equipment failed. / She arrived late. / Nobody came.
What was the result of the problem? | The audience was more involved. / The clients left early. / She forgot what to say.
What do the clients want to change? | The starting date / The price / The team
Why didn't she call her colleague? | Her phone had no battery. / She forgot. / She didn't want to bother him.
What will happen by Thursday? | The clients will give an answer. / The project will start. / They will have dinner.
%wr Escribe una redacción (140 a 190 palabras)
«El teletrabajo es mejor para todos.» ¿Estás de acuerdo? Habla de las personas, de las empresas y de una idea tuya.
= Working from home has become normal for millions of people, but is it really better for everyone?
On the one hand, employees save time and money because they do not have to travel. Parents, in particular, find it easier to look after their children. What is more, companies can pay less rent and hire people who live far away.
On the other hand, not everybody has a quiet place to work. Young workers who share a flat may end up working in their bedroom, which can affect their health. Furthermore, new employees learn a lot by listening to their colleagues, and this is much harder through a screen.
In my view, the most important thing is choice. If my company had forced me to stay at home, I would have felt isolated. However, working from home two days a week allows me to concentrate on difficult tasks.
In conclusion, although remote work has clear advantages, it is not the best option for everyone. Companies should let people decide, provided that the work gets done.
`],["C1",90,`
%cl El arte de cambiar de opinión
Changing one's mind has a bad reputation. Politicians who do so are accused {of/for/with/about|*Accuse someone of*.} weakness, and the rest of us go to great {lengths/efforts/distances/extents|*Go to great lengths* es «hacer lo imposible».} to avoid admitting we were wrong. {Rarely/Not/Hardly any/Few|Hay inversión detrás (*do we stop*): *rarely*.} do we stop to ask why. Part of the answer {lies/lays/stands/sits|*The answer lies in*. *Lay* es otro verbo.} in the fact that opinions are social: they show which group we belong {to/in/at/with|*Belong to*.}. {Were/Was/Should/Had|Condicional sin *if*: *were we to*.} we to change them freely, we might find ourselves alone. Yet there is something {deeply/gravely/heavily/strongly|Con sentimientos: *deeply satisfying*.} satisfying about discovering that the facts point elsewhere. {Having/To have/Being/Have|Acción anterior: *having* + tercera forma.} spent years defending a theory, one scientist publicly thanked the student who had proved him wrong. He could, of course, have {turned/given/made/taken|*Turn a blind eye* es «hacer la vista gorda».} a blind eye. It is precisely this attitude {that/what/who/where|*It is … that*: oración que destaca una parte.} makes knowledge move forward.
%op Una lengua que se apaga
Every two weeks, or [so|*Or so they say* es «o eso dicen».] the experts tell us, a language disappears. Not only [does|*Not only* + orden de pregunta: *does*.] a culture lose its voice, but we also lose a way of seeing the world. [What|«Lo que»: *what*.] makes these losses so sad is that they usually go unnoticed. Had it not been [for|*Had it not been for* es «de no haber sido por».] a few stubborn teachers, Cornish would be completely forgotten today. It is essential that every child [be~should be|Detrás de *it is essential that*, el verbo sin cambiar: *be*.] given the chance to hear the language of their grandparents. No sooner had the first school opened [than|*No sooner … than*.] parents began to ask for more places. Far [from|*Far from* + *-ing* es «lejos de».] being a museum piece, the language now has its own songs and jokes. There is, [however~though~nevertheless~nonetheless~admittedly|«Sin embargo», entre comas: *however*.], still a long way to go.
%wf Forma la palabra que encaja
Sleep was once seen as a waste of time, an [inconvenience<CONVENIENT|Nombre con sentido negativo: *in-* + *-ence*.] to be reduced. Recent research has [undoubtedly~doubtless<DOUBT|Adverbio que significa «sin duda».] changed that view. [Insufficient<SUFFICIENT|Sentido negativo: *in-*.] sleep affects memory, mood and even our [ability<ABLE|El nombre de *able* es *ability*.] to make moral decisions. Even so, a [considerable<CONSIDER|«Considerable»: adjetivo en *-able*.] number of managers still boast of sleeping five hours. Such behaviour is not merely [unwise<WISE|Sentido negativo: *un-*.]; it sets a dangerous example. The [effectiveness<EFFECT|Nombre a partir de *effective*: *-ness*.] of a team depends on rest, and [encouragingly<COURAGE|Adverbio: «es alentador que».], some firms are beginning to notice.
%kw Di lo mismo de otra forma
I had only just arrived when the phone rang. | SOONER | No ___ the phone rang. | sooner had I arrived than | Inversión: *no sooner had I … than*.
He didn't study, and that's why he has no job now. | WOULD | If he had studied, he ___ now. | would have a job~would have got a job | Condicional mixto: pasado que cambia el ahora.
You must not open this door for any reason. | CIRCUMSTANCES | Under ___ open this door. | no circumstances must you~no circumstances should you~no circumstances are you to~no circumstances may you~no circumstances can you | Negativo delante: orden de pregunta.
Could you send me the details, please? | GRATEFUL | I would ___ me the details. | be grateful if you could send~be grateful if you would send | Fórmula formal para pedir.
I need a rest more than anything. | WHAT | ___ a rest. | What I need is~What I need most is~What I most need is~What I really need is~What I need more than anything is | Para destacar: *what I need is*.
The company is probably going to close. | LIKELY | The company ___. | is likely to close | *Be likely to* + verbo.
%re Contra la eficiencia
There is a café near my office where the owner still grinds the coffee by hand. It takes her, I once calculated, four minutes to produce what a machine could manage in thirty seconds, and at busy times the queue stretches out of the door. By every measure I was taught at business school, the place ought to have closed years ago. It is, instead, the only one in the street that has survived two recessions. I used to explain this away as nostalgia. I am no longer so sure. Efficiency, after all, is only ever efficiency at something, and we are rarely asked to say what. A hospital that treats more patients per hour is a triumph on paper; whether those patients feel they have been cared for is a question the spreadsheet politely declines to answer. None of this is an argument for incompetence. I have no wish to be operated on by a surgeon who values slowness for its own sake. But what is lost when we remove every pause is not merely comfort. It is in the queue, not at the counter, that I have come to know my neighbours. The owner, when I finally asked her about the grinder, looked at me with something close to pity. «The machine is in the cupboard,» she said. «I bought it in 2009. Nobody talked to each other.»
Why does the writer mention business school? | To show that the café contradicts what he learned there. / To prove that he is an expert on coffee. / To recommend studying business.
What does he suggest about efficiency? | We seldom question what it is for. / It should always be the main goal. / It cannot be measured at all.
What is the point of the hospital example? | Numbers may hide what really matters. / Hospitals should treat fewer people. / Doctors are badly paid.
Why does he mention the surgeon? | To make clear that he is not defending bad work. / To complain about a bad experience. / To compare surgeons with café owners.
What does he value about the queue? | The contact with other people / The quality of the coffee / The chance to rest
What do we learn from the owner's answer? | She works by hand on purpose. / She can't afford a machine. / She doesn't know how to use the machine.
%li Un debate sobre los museos
A: Dr Hale, you've argued that museums should stop charging visitors altogether. Isn't that a bit naive?
B: I'd have said so myself ten years ago. But where entrance has been made free, visitor numbers have gone up by more than half.
A: Critics would say that it's simply the same people going more often.
B: And they'd be partly right. Free entry on its own doesn't bring in new audiences. What does make a difference is opening in the evening.
A: Because people are at work during the day.
B: Exactly. We tend to blame lack of interest when the real barrier is the timetable.
A: And who's going to pay for all this?
B: Well, I'm not convinced by private sponsors. They're generous until the exhibition becomes uncomfortable. I'd much rather see a small tax on hotel stays.
A: Which the hotels, I imagine, are not exactly thrilled about.
B: Not thrilled, no. But they've come round to the idea, since museums are what fill their rooms.
What does Dr Hale admit? | That she used to think differently. / That her figures may be wrong. / That she has never charged visitors.
What does she say about free entry? | It is not enough to attract new people. / It has reduced visitor numbers. / It only works in big cities.
According to her, what really stops people from going? | The opening hours / The price / A lack of interest
What is her concern about private sponsors? | They may withdraw if the content is controversial. / They give too little money. / They want to own the museums.
How do hotels feel about the tax now? | They have gradually accepted it. / They are enthusiastic. / They are strongly against it.
%wr Escribe un ensayo formal (220 a 260 palabras)
«Las redes sociales han hecho más daño que bien a la vida pública.» Valora la afirmación, reconoce el argumento contrario y concluye.
= It has become almost a cliché to blame social media for everything that is wrong with public life. While there is some truth in this view, I would argue that the real picture is rather more complex.
Those who support the claim tend to point to the speed at which false information spreads. Seldom do corrections reach as many people as the original lie. Moreover, platforms are designed to reward anger, since anger keeps us looking at the screen. The result is a debate in which being loud matters more than being right.
Nevertheless, it would be unfair to overlook the benefits. Were it not for social media, many injustices would never have come to light. People who had no access to newspapers or television can now make themselves heard, and campaigns that once took years can be organised within days.
What is needed, in my opinion, is not less technology but better rules. Companies should be obliged to explain how their systems choose what we see. It is equally important that schools teach young people how to check a source before sharing it. Having learned to do so, users would be far more difficult to manipulate.
In conclusion, social media have undoubtedly damaged the tone of public debate, but they have also opened it to people who used to be ignored. To say that they have done more harm than good is to forget who had no voice before they existed.
`]]){
  const X={l,min,parts:[]}; let n=0;
  const T={cl:["Elige la palabra","Lee el texto y elige la opción correcta para cada hueco."],op:["Completa el texto","Escribe una sola palabra en cada hueco."],wf:["Forma la palabra","Transforma la palabra en mayúsculas para que encaje en el hueco."],kw:["Frases equivalentes","Completa la segunda frase para que signifique lo mismo. Usa la palabra en mayúsculas sin cambiarla. Basta con pocas palabras: de dos a seis."],re:["Lectura","Lee el texto y contesta."],li:["Escucha","Escucha la conversación dos veces como mucho y contesta."],wr:["Redacción","Escribe tu texto en inglés."]};
  for(const c of src.split(/^%/m).slice(1)){ const L=c.trim().split("\n"), k=L[0].slice(0,2), P={k,t:T[k][0],d:T[k][1],h:L[0].slice(3),items:[]}, b=L.slice(1), i=X.parts.length, add=e=>P.items.push({key:`X${l}:${i}:${P.items.length}`,l,mute:true,...e});
    if(k==="cl"||k==="op"||k==="wf"){ const g=[], raw=b.join(" ").replace(/\{([^}]*)\}|\[([^\]]*)\]/g,(m,a,z)=>{g.push(a||z);return `\u0001${g.length-1}\u0002`});
      const num=s=>s.replace(/\u0001(\d+)\u0002/g,(m,j)=>`(${n+ +j+1}) ____`); P.text=[num(raw)];
      const S=raw.match(/[^.!?]*[^.!?]+[.!?»]*\s*/g)||[raw];
      g.forEach((x,j)=>{ const s=(S.find(y=>y.includes(`\u0001${j}\u0002`))||raw).trim(), [ans,note,more]=x.split("|").flatMap(y=>[y]).concat("","").slice(0,3), q=s.replace(/\u0001(\d+)\u0002/g,(m,y)=>+y===j?"___":"…"), nt=note.split("~"), alt=nt.slice(1).filter(Boolean), no=nt[0].replace(/\*/g,"");
        if(k==="cl"){const o=ans.split("/");add({k:"c",q,o,a:o[0],n:no})} else {const [a,root]=ans.split("<");add({k:"g",q:q+(root?` (${root})`:""),a:[[...a.split("~"),...alt]],n:no})} }); n+=g.length }
    else if(k==="kw") b.forEach(r=>{const [s,w,q,a,no]=split(r,"|");n++;add({k:"g",pre:s,q:`${q} (${w})`,a:[split(a,"~")],n:no.replace(/\*/g,"")})});
    else if(k==="wr"){ const j=b.findIndex(x=>x.startsWith("= ")); P.task=b.slice(0,j).join(" "); P.model=[b[j].slice(2),...b.slice(j+1)] }
    else { const Q=b.filter(x=>/\? \| /.test(x)||/ \| .+ \/ /.test(x)), B=b.filter(x=>!Q.includes(x)); if(k==="re")P.text=B; else P.lines=B.map(x=>({text:x.slice(3),v:(x[0]==="B")===/^A/.test(l)?1:0,w:x[0]})); Q.forEach(r=>{const [q,o]=split(r,"|"),O=o.split(" / ");n++;add({k:"c",q,o:O,a:O[0],n:""})}) }
    X.parts.push(P) }
  X.n=n; EXAMS[l]=X; }
