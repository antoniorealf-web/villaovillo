"use strict";
/* =========================================================
   PAQUETE: LA GACETA DE VILLAOVILLO (tablón)
   ========================================================= */
/* Noticias del pueblo, chistes, adivinanzas y datos curiosos para el tablón.
   Sale una edición nueva cada lunes y cada jueves (la 0 es la del lunes 16/11/2026).
   Cada edición: 2 noticias, 1 dato curioso, 1 chiste, 1 adivinanza y 1 cartel del día.
   La solución de la adivinanza se puede ver a partir del día siguiente a la edición.
   Para ampliar: añade elementos al final de cada lista (no cambies el orden de los que ya hay).
   El modo alcalde dice hasta qué día hay carteles nuevos; después se repiten desde el principio. */
(()=>{
const BASE='2026-11-16';

const NOTICIAS=[
 ['🐑','¡Récord de lana!','Rosa ha tejido una bufanda tan larga que da tres vueltas a la fuente de la plaza. Ahora busca a alguien con el cuello muy, muy largo.'],
 ['🦔','Se busca bellota dorada','Tomás ha perdido una bellota dorada cerca del puente. Si la encuentras, habrá recompensa: un abrazo sin pinchos.'],
 ['🐔','Coco madruga','Coco dice que madrugar es su superpoder. «Kikirikí… digo, ¡buenos días!», se le escapó ayer al abrir la tienda.'],
 ['🐻','El secreto de Bruno','Bruno ha contado por fin el secreto de su pan: «Medir bien, contar bien y esperar sin abrir el horno».'],
 ['🦦','El pez Chispa','Lía ha vuelto a ver al pez que salta haciendo piruetas. Dice que esta vez dio tres vueltas seguidas en el aire.'],
 ['🐰','Nube y los bucles','Nube ha saltado cien veces sin parar. «Es fácil», explica: «salto y repito, salto y repito».'],
 ['🤖','Hilo se equivoca','Hilo quiso tejer una bufanda de rayas y le salió de lunares. «Tenía un fallo en el programa», reconoce. ¿Le ayudas a revisarlo?'],
 ['🦉','Sabina recomienda','Leer un ratito antes de dormir ayuda a recordar lo aprendido. ¡Palabra de lechuza!'],
 ['🎨','Concurso de telas','El ayuntamiento busca la tela más bonita del pueblo. Cuelga tus diseños en el tendedero del taller.'],
 ['🎵','Música en la plaza','Tomás tocará la flauta junto a la fuente al caer la tarde. Se aceptan aplausos y bailes.'],
 ['🐞','Visitante en el tablón','Una mariquita se ha paseado por este tablón. Ha contado siete puntos en su espalda… y ninguno en la de Tomás.'],
 ['🧺','Pícnic junto al río','Lía organiza un pícnic en la orilla. Cada vecino llevará una cosa. Bruno, por supuesto, llevará pan.'],
 ['🌙','Ruidos en la noche','Anoche se oyó un «uh, uh» en la biblioteca. Sabina asegura que no era un fantasma: estaba leyendo en voz alta.'],
 ['🧦','Calcetín perdido','Ha aparecido un calcetín de rayas en la fuente. Si es tuyo, pásate por el ayuntamiento. Huele un poco a pez.'],
 ['🐑','Rosa no se duerme','Rosa no conseguía dormirse y se puso a contar ovejas. Al llegar a una se dio cuenta de que era ella misma.'],
 ['🐔','Coco pone orden','Coco ha ordenado su tienda por colores: rojo, naranja, amarillo, verde y azul. «Como el arcoíris», dice orgullosa.'],
 ['🐻','Bruno reparte','Bruno tenía 12 magdalenas para 4 vecinos. A cada uno le dio 3 y no sobró ninguna. «Repartir bien también es cocinar», dice.'],
 ['🦦','Récord de piedras','Lía hizo rebotar una piedra en el río seis veces. Nube dice que ella lo hizo siete, pero nadie la vio.'],
 ['🤖','Hilo aprende chistes','Hilo ha memorizado cien chistes, pero se ríe antes de contarlos. Estamos trabajando en ello.'],
 ['🦔','Tomás en el huerto','Tomás ha plantado zanahorias en fila: una, dos, tres… hasta veinte. Dice que crecerán antes de que acabe de contarlas.'],
 ['📮','Cartas en el buzón','El buzón del alcalde está lleno de cartas bonitas. ¿Has mirado si hay alguna para ti?'],
 ['🐰','Las gafas de Nube','Nube buscó sus gafas por todo el pueblo. Al final las encontró: las llevaba puestas en la cabeza.'],
 ['🌳','Árbol nuevo','Ha brotado un árbol nuevo junto al camino. Dicen que cada encargo del telar hace crecer el pueblo un poquito.'],
 ['🦉','Libros en orden','Sabina ha ordenado los libros por orden alfabético. La A está arriba del todo y la Z, junto a la puerta.'],
 ['🐑','Un jersey para Hilo','Rosa ha tejido un jersey a Hilo para que no se oxide con el frío. Le queda un poco grande, pero dice que le encanta.'],
 ['🎈','Globo a la deriva','Un globo rojo voló por encima del pueblo. Coco cree que iba hacia el mar. Lía dice que hacia el bosque. ¿Quién tendrá razón?'],
 ['🐻','Panes con forma','Bruno ha probado a hacer panes con forma de estrella. Deberían tener cinco puntas; el de ayer salió con seis, «pero también vale».'],
 ['🦔','¿Dónde está Tomás?','Tomás ha juntado un montón de hojas secas para dormir calentito. Ahora el problema es encontrar a Tomás dentro del montón.'],
 ['🤖','Hilo hace la cama','Hilo ha escrito un programa para hacer la cama: estirar, doblar, repetir. Funciona… pero también ha doblado a Nube.'],
 ['🐰','Carrera de sacos','El sábado hay carrera de sacos en el camino del río. Nube es la favorita, aunque los demás dicen que saltar tanto es trampa.'],
 ['🦦','La presa de Lía','Lía está construyendo una presa con ramitas. Necesita 30 y lleva 18. Dice que le faltan 12. ¿Lo ha contado bien?'],
 ['🐔','Coco canta','Coco se ha apuntado a clases de canto. Su profesor dice que tiene mucho ritmo… de corral.'],
 ['🥶','Vuelve el cole','Se acabaron las fiestas. Coco ha guardado los adornos en doce cajas y ha escrito una lista de lo que hay en cada una. «La Coco del año que viene me lo agradecerá».'],
 ['🐻','El roscón que no se acaba','A Bruno le sobró masa de roscón y ha hecho panecillos. En uno ha escondido un haba. De momento, nadie confiesa.'],
 ['🐾','Bendición de animales','El domingo es San Antón, el día de los animales. Tomás irá muy peinado. Lleva desde el lunes intentándolo.'],
 ['🦉','Silencio, se lee','Sabina ha puesto un reloj de arena en la biblioteca. Mientras cae la arena, nadie habla. Hilo aguantó tres segundos.'],
 ['🐑','Lana al peso','Rosa pesó dos ovillos: uno de 50 gramos y otro de 75. Quiere hacer una bufanda de 125. «¡Justo!», dijo, y se puso a tejer.'],
 ['🦦','Hielo en la orilla','Esta mañana había una lámina de hielo junto al río. Lía la tocó con la pata y se deshizo. Fin de la investigación.'],
 ['🤖','Hilo y el pronóstico','Hilo dijo que ayer llovería «con total seguridad». Hizo sol. Hoy ha dicho «puede que llueva». Va aprendiendo.'],
 ['🐰','Nube cuenta pasos','Nube ha contado los pasos de su casa a la plaza: 84. A la vuelta le salieron 79. Sospecha que la plaza se ha movido.'],
 ['🐿️','La libreta de Bellota','Bellota ha llenado una libreta entera de preguntas. La última es: «¿Dónde compro otra libreta?».'],
 ['🦊','Una postal equivocada','Roque recibió una postal suya que se envió a sí mismo hace tres meses. «Qué detalle», dijo emocionado.'],
 ['🐔','Coco sueña con rebajas','Coco soñó que un gorro de 20 botones costaba solo 15. ¿Cuánto se ahorraba? Se despertó justo cuando iba a pagar.'],
 ['🦫','Rufo mide dos veces','Rufo ha medido una tabla dos veces y le ha salido distinto. Ahora la mide una tercera, para desempatar.'],
 ['🦔','La marmota y Tomás','El 2 de febrero, en algunos países, miran si una marmota sale de su casa para saber si llega la primavera. Tomás también se asomó. Volvió a la cama enseguida.'],
 ['🐻','Pan de siete cereales','Bruno anuncia pan de siete cereales. Rosa ha contado seis. Bruno está revisando la receta.'],
 ['🎭','Se acerca el carnaval','El pueblo prepara los disfraces. Nube irá de tortuga y dice que piensa ir despacísimo. Nadie se lo cree.'],
 ['🐑','Taller de caretas','Rosa enseña a hacer caretas con cartulina y lana. Hilo ha hecho una de robot. Le queda perfecta.'],
 ['🎉','¡Carnaval, carnaval!','Mañana hay desfile. Coco irá de pirata, Bruno de abeja y Lía de cocinera. Se ruega no pedirle comida a Lía.'],
 ['🦉','Un fantasma con gafas','Han visto un fantasma en la biblioteca. Llevaba gafas y devolvió dos libros a tiempo. Sabina no dice nada.'],
 ['🧹','Después del desfile','Ha aparecido confeti en la fuente, en el telar y dentro de Hilo. Hace «chis, chis» al andar.'],
 ['🐰','Premio al disfraz más lento','Nube ganó el premio a la mejor tortuga. Fue a recogerlo dando saltos y casi se lo quitan.'],
 ['🦦','El río crece','Ha llovido mucho y el río baja más alto. Lía ha marcado el nivel con tres piedras. Hoy el agua ya tapa dos.'],
 ['🤖','Un botón perdido','Hilo encontró un botón y preguntó de quién era a todo el pueblo. Era suyo. Le faltaba en la espalda.'],
 ['🐔','Coco ordena, segunda parte','Ahora Coco ha ordenado su tienda por tamaños. Tardó una tarde. Bruno movió una caja y hay que empezar otra vez.'],
 ['🌳','Yemas en los árboles','Algunos árboles tienen bultitos en las ramas. Son yemas: ahí dentro se están preparando las flores.'],
 ['🐻','Bruno pide silencio','Hay un bizcocho en el horno y, si alguien da un portazo, se baja. Toda la plaza camina de puntillas.'],
 ['🦊','Roque se pierde','Roque se ha perdido yendo a comprar el pan. Llevaba un mapa, pero era de otro país.'],
 ['🦔','Limpieza de púas','Tomás ha encontrado entre sus púas dos hojas, un lápiz y la lista de la compra de Coco.'],
 ['🏮','Luces de fiesta','En Castellón llega la Magdalena, con sus gaiatas: monumentos hechos de luz. Hilo ha pedido que le presten una bombilla.'],
 ['🌼','La primera flor','Ha salido la primera margarita junto al puente. Todos los vecinos han ido a saludarla. Se la ve un poco agobiada.'],
 ['🐑','Rosa cambia de lana','Rosa guarda la lana gorda y saca la fina. Eso, en Villaovillo, es la señal de que llega el buen tiempo.'],
 ['🦦','Récord superado','Lía hizo rebotar una piedra siete veces. Esta vez había testigos: Tomás, Rufo y un pato muy sorprendido.'],
 ['🐰','Nube aprende a esperar','Nube ha plantado una semilla y la mira cada diez minutos. Le hemos explicado que así no crece más deprisa.'],
 ['🎆','Huele a fiesta','En Valencia preparan las Fallas, con figuras altísimas de cartón y madera. Rufo ha pedido probar la madera. Le han dicho que no.'],
 ['🤖','Hilo y el eco','Hilo descubrió el eco y estuvo una hora diciéndole «hola». Dice que es el vecino más educado del pueblo.'],
 ['🥧','El día del número pi','El domingo es 14 del 3, el día del número pi: 3,14. Bruno lo celebra con una tarta redonda, claro.'],
 ['🦉','Libro perdido y encontrado','Ha vuelto a la biblioteca un libro que se prestó hace dos años. Lo traía Roque. Venía con arena de tres playas.'],
 ['🔥','Noche de San José','El viernes es San José y en Valencia arden las Fallas. Hilo ha pedido verlo desde lejos: es de los que se calientan.'],
 ['🦫','Dientes nuevos','Rufo ha estrenado sierra. Bueno, no: se ha limpiado los dientes. Pero corta igual de bien.'],
 ['🌸','Ya es primavera','El día y la noche duran casi lo mismo esta semana. Coco lo ha comprobado madrugando. Los demás nos fiamos.'],
 ['🐝','Visitas en el jardín','Han vuelto las abejas. Rosa les ha puesto un cartel de bienvenida. No saben leer, pero han dado dos vueltas a su alrededor.'],
 ['🧳','Vacaciones de Pascua','Roque ha preparado la maleta en cinco minutos y ha tardado una hora en cerrarla. Llevaba tres sombreros.'],
 ['🐻','Monas de Pascua','Bruno hornea monas con un huevo encima. Ha hecho 24 en 4 bandejas. ¿Cuántas caben en cada una?'],
 ['🥚','Huevos escondidos','Alguien escondió diez huevos de colores por el pueblo. Han aparecido los diez: el último lo llevaba Tomás pinchado en la espalda.'],
 ['🐔','Coco se ofende','Coco pide que dejen de felicitarla por los huevos de Pascua. «Son de chocolate», repite. «De cho-co-la-te».'],
 ['🐞','La mariquita ha vuelto','La mariquita del tablón está otra vez aquí. Sigue teniendo siete puntos. Tomás, ninguno. Va perdiendo.'],
 ['🦦','Remojón de primavera','Lía asegura que el agua ya está buena. Bruno metió un dedo y sigue tiritando.'],
 ['🃏','Día de las bromas','El 1 de abril es el día de las bromas en muchos países. Hilo ha dicho que se jubila. Nos lo hemos creído todos… un ratito.'],
 ['🌙','Una hora misteriosa','El reloj del ayuntamiento cambió de hora y Nube llegó tarde a todas partes. Dice que esta vez no es culpa suya.'],
];
const DATOS=[
 ['🐙','Los pulpos tienen tres corazones y la sangre azul.'],
 ['🐝','Las abejas bailan para contarse dónde hay flores. Es su forma de mandar mensajes.'],
 ['🦦','Las nutrias marinas se dan la mano al dormir para que la corriente no las separe.'],
 ['🦔','Un erizo tiene unas seis mil púas. ¡Imagina peinarlas!'],
 ['🐑','Las ovejas reconocen las caras de otras ovejas y las recuerdan durante años.'],
 ['🐔','Las gallinas son parientes de los dinosaurios: todas las aves lo son.'],
 ['🐻‍❄️','Debajo de su pelo blanco, el oso polar tiene la piel negra.'],
 ['🦉','Las lechuzas no pueden mover los ojos, así que giran muchísimo la cabeza para mirar a los lados.'],
 ['🐰','Los conejos ven casi todo lo que hay a su alrededor sin girar la cabeza.'],
 ['🌙','La Luna se aleja de la Tierra unos cuatro centímetros cada año.'],
 ['🐋','El corazón de la ballena azul es tan grande como un coche pequeño.'],
 ['⚡','Un rayo está más caliente que la superficie del Sol.'],
 ['⭐','Las estrellas de mar no tienen cerebro, ¡y aun así saben moverse!'],
 ['🦴','Al nacer tenemos unos 300 huesos. De mayores tenemos 206, porque algunos se unen.'],
 ['🦋','Las mariposas notan el sabor de las cosas con las patas.'],
 ['🪐','En Venus un día dura más que un año: gira sobre sí mismo muy despacio.'],
 ['🧶','Un jersey puede llevar más de cincuenta mil puntos. ¡Menos mal que existen los bucles!'],
 ['🐌','Los caracoles tienen miles de dientes diminutos en la lengua.'],
 ['🦒','Una jirafa tiene los mismos huesos en el cuello que tú: siete. Los suyos son larguísimos.'],
 ['❄️','Casi todos los copos de nieve tienen seis puntas o seis lados.'],
 ['🐧','Los pingüinos emperador se juntan en grupo y se turnan para estar en el centro, donde hace menos frío.'],
 ['🦘','Un canguro recién nacido es más pequeño que tu dedo pulgar. Crece dentro de la bolsa de su madre.'],
 ['🐘','La trompa de un elefante no tiene ni un hueso: es todo músculo. Con ella levanta un tronco o coge un cacahuete.'],
 ['🧊','El agua caliente y la fría pesan distinto: la caliente pesa un pelín menos y sube.'],
 ['🦇','Los murciélagos se orientan con gritos tan agudos que nosotros casi nunca los oímos.'],
 ['🍯','La miel bien guardada dura muchísimos años. Se ha encontrado miel en tumbas del antiguo Egipto.'],
 ['🐢','Algunas tortugas gigantes viven más de cien años.'],
 ['🎭','En Venecia, hace siglos, la gente llevaba máscaras durante semanas en carnaval.'],
 ['🐜','Una hormiga puede levantar varias veces su propio peso.'],
 ['🌍','La Tierra viaja alrededor del Sol a unos 30 kilómetros por segundo. ¡Y no nos mareamos!'],
 ['🦈','Los tiburones ya existían antes que los dinosaurios.'],
 ['🍓','Las pepitas de fuera de la fresa son sus verdaderos frutos. Lo rojo es otra parte de la planta.'],
 ['🌳','Los árboles guardan su edad en el tronco: hacen un anillo nuevo cada año.'],
 ['🐬','Los delfines duermen con medio cerebro cada vez, para no olvidarse de subir a respirar.'],
 ['👃','Las huellas del hocico de un perro son únicas, como tus huellas dactilares.'],
 ['🌈','Desde un avión, a veces el arcoíris se ve como un círculo entero.'],
 ['🔢','El número pi no se acaba nunca, y sus cifras no se repiten siguiendo ningún patrón.'],
 ['🌕','En la Luna no hay viento, así que las huellas de los astronautas siguen allí.'],
 ['🌷','Algunas flores se abren por la mañana y se cierran por la noche, como si durmieran.'],
 ['🐄','Las vacas tienen amigas favoritas y están más tranquilas cuando están juntas.'],
];
const CHISTES=[
 ['¿Qué le dice un pez a otro pez?','¡Nada!'],
 ['¿Qué le dice el 0 al 8?','¡Qué cinturón tan bonito!'],
 ['¿Por qué está triste el libro de mates?','Porque tiene muchos problemas.'],
 ['¿Qué hace una abeja en el gimnasio?','¡Zum-ba!'],
 ['¿Qué le dice una iguana a su hermana gemela?','Somos iguanitas.'],
 ['¿Cuál es el animal que es dos veces animal?','El gato, porque es gato y araña.'],
 ['¿Qué le dice una impresora a otra?','¿Esa hoja es tuya o es impresión mía?'],
 ['¿Cómo se dice pañuelo en japonés?','Saka-moko.'],
 ['¿Qué le dice un semáforo a otro?','No me mires, que me estoy cambiando.'],
 ['¿Por qué las focas miran siempre hacia arriba?','¡Porque ahí están los focos!'],
 ['Mamá, mamá, en el cole me llaman despistado.','Niño, tú no vives aquí.'],
 ['¿Qué le dice una uva verde a una morada?','¡Respira, respira!'],
 ['¿Qué le dice el 1 al 10?','Para ser como yo, tienes que ser sincero.'],
 ['¿Por qué Hilo el robot nunca tiene miedo?','Porque tiene nervios de acero.'],
 ['¿Qué le dijo la Luna al Sol?','Tan grande y no te dejan salir de noche.'],
 ['¿Qué le dice una pared a otra pared?','Nos vemos en la esquina.'],
 ['¿Cuál es el colmo de un jardinero?','Que su hija se llame Rosa y lo deje plantado.'],
 ['¿Qué hace una vaca cuando sale el sol?','Sombra.'],
 ['¿Qué le dice una taza a otra?','¿Qué taza-ciendo?'],
 ['¿Cuál es el café más peligroso?','El ex-preso.'],
 ['¿Por qué el ordenador fue al médico?','Porque tenía un virus.'],
 ['¿Qué hace un perro con un taladro?','Taladrando.'],
 ['¿Cómo se despiden los químicos?','Ácido un placer.'],
 ['¿Qué le dice un jaguar a otro jaguar?','Jaguar you?'],
 ['¿Cuál es el colmo de un electricista?','Que no le sigan la corriente.'],
 ['¿Cuál es el colmo de Aladino?','Tener mal genio.'],
 ['¿Qué le dice un techo a otro?','Techo de menos.'],
 ['¿Por qué los pájaros vuelan hacia el sur en invierno?','Porque andando tardarían muchísimo.'],
 ['¿Qué le dice un gusano a otro gusano?','Voy a dar una vuelta a la manzana.'],
 ['¿Cuál es el último animal que subió al arca de Noé?','El del-fín.'],
 ['Camarero, ¿el pescado viene solo?','No, señora, se lo traigo yo.'],
 ['¿Qué le dice un pollito a otro pollito cuando hace frío?','Pío, pío… ¡qué frío!'],
 ['¿Cuál es el animal más antiguo?','La cebra, porque está en blanco y negro.'],
 ['¿Qué hace un pez fuera del agua?','Nada de nada.'],
 ['¿Por qué la escoba está contenta?','Porque ba-rriendo.'],
 ['¿Cómo se llama el primo vegetariano de Bruce Lee?','Broco Lee.'],
 ['¿Qué le dice un huevo a una sartén?','Me tienes frito.'],
 ['¿Qué le dice una oruga a otra?','Me voy, que hoy estreno alas.'],
 ['¿Por qué Hilo no juega al escondite?','Porque siempre pita: bip, bip.'],
 ['¿Cuál es la planta que siempre va contigo?','La planta del pie.'],
];
const ADIVINANZAS=[
 ['Blanco por dentro, verde por fuera. Si quieres que te lo diga, espera.','La pera.'],
 ['Oro parece, plata no es. ¿Qué es?','El plátano.'],
 ['Tiene dientes y no come, tiene cabeza y no es hombre.','El ajo.'],
 ['Cuanto más le quitas, más grande es.','El agujero.'],
 ['Rosa teje un punto rojo, uno azul, uno rojo, uno azul… ¿De qué color es el punto número 10?','Azul: los puntos pares son azules.'],
 ['Tengo hojas y no soy árbol, tengo lomo y no soy caballo.','El libro.'],
 ['Vuela sin alas, silba sin boca, empuja sin manos y no se ve ni se toca.','El viento.'],
 ['Redondo, redondo, sin tapa ni fondo.','El anillo.'],
 ['¿Qué pesa más, un kilo de lana o un kilo de piedras?','Pesan lo mismo: un kilo.'],
 ['Tiene ojos y no ve, tiene agua y no la bebe, tiene barba y no es hombre.','El coco.'],
 ['Sube llena y baja vacía, y si no se da prisa, la sopa se enfría.','La cuchara.'],
 ['Coco y sus dos hermanas tienen dos patas cada una. ¿Cuántas patas hay entre las tres?','Seis patas: 2 + 2 + 2.'],
 ['Doce señoritas en un corredor, todas tienen medias y zapatos no.','Las horas del reloj.'],
 ['Agua pasa por mi casa, cate de mi corazón.','El aguacate.'],
 ['Te lo digo y te lo repito, y si no lo adivinas, no vales un pito.','El té.'],
 ['Tengo agujas y no sé coser, tengo números y no sé leer.','El reloj.'],
 ['Si Bruno hornea 3 bandejas con 4 bollos cada una y se come uno, ¿cuántos quedan?','Once: 3 × 4 = 12, y 12 − 1 = 11.'],
 ['Soy blanca, caigo del cielo y si me coges, te mojo el pelo.','La nieve.'],
 ['Soy redonda como un queso y nadie me puede dar un beso.','La luna.'],
 ['Rosa tiene 5 ovillos. Regala 2 y compra 4. ¿Cuántos tiene ahora?','Siete: 5 − 2 = 3, y 3 + 4 = 7.'],
 ['Todos me pisan a mí, pero yo no piso a nadie; todos preguntan por mí, yo no pregunto por nadie.','El camino.'],
 ['Tengo cuello y no tengo cabeza, tengo brazos y no tengo manos.','La camisa.'],
 ['Sigue la serie: 2, 4, 8, 16… ¿Qué número viene ahora?','El 32: cada número es el doble del anterior.'],
 ['Va contigo a todas partes, imita lo que haces y desaparece a oscuras.','Tu sombra.'],
 ['Me pongo delante de tu cara y puedo ser quien yo quiera.','La careta.'],
 ['Nube va delante de Lía. Lía va delante de Tomás. ¿Quién va el último?','Tomás.'],
 ['Siempre quietas, siempre inquietas; durmiendo de día, de noche despiertas.','Las estrellas.'],
 ['Si me nombras, desaparezco. ¿Quién soy?','El silencio.'],
 ['Tomás tiene el doble de años que Nube. Nube tiene 6. ¿Cuántos tiene Tomás?','Doce: 6 × 2.'],
 ['Entra seco y sale mojado, y te deja el cuerpo secado.','La toalla.'],
 ['Tengo ciudades sin casas, ríos sin agua y montañas sin piedras.','El mapa.'],
 ['En una caja hay 3 botones rojos y 3 azules. Sin mirar, ¿cuántos hay que sacar para tener dos iguales seguro?','Tres: con dos podrían salir uno de cada color; el tercero ya repite.'],
 ['Una casita blanca sin puertas ni ventanas, y dentro una bola amarilla.','El huevo.'],
 ['Me rompen cuando me dicen, y a veces cuesta guardarme.','El secreto.'],
 ['Si hoy fuera jueves, ¿qué día sería dentro de 10 días?','Domingo: a los 7 días vuelve a ser jueves, y 3 días más es domingo.'],
 ['Lleva años en el mar y aún no sabe nadar.','La arena.'],
 ['¿Qué mes tiene 28 días?','Todos. Febrero tiene 28 y los demás, alguno más.'],
 ['Doy la vuelta al mundo sin moverme de mi esquina.','El sello de una carta.'],
 ['Bruno corta una tarta en 8 trozos. Se comen la mitad y luego 1 más. ¿Cuántos quedan?','Tres: quedan 4, y 4 − 1 = 3.'],
 ['De día abro mis ventanas de colores y de noche las cierro.','La flor.'],
];

const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const wd=n=>new Date(n*864e5).getUTCDay();
function edicion(t){ // última edición (lunes o jueves) hasta el día t
  let d=dayNum(t); while(wd(d)!==1&&wd(d)!==4) d--;
  const w=Math.floor((d-dayNum(BASE))/7);
  return {idx:w*2+(wd(d)===4?1:0), dia:d};
}
const at=(arr,i)=>arr[((i%arr.length)+arr.length)%arr.length];
const capacidad=()=>Math.min(Math.floor(NOTICIAS.length/2),DATOS.length,CHISTES.length,ADIVINANZAS.length);
const fecha=n=>{ const x=new Date(n*864e5); return x.getUTCDate()+'/'+(x.getUTCMonth()+1); };

function delDia(t){
  const d=new Date(now()), mes=d.getMonth(), dia=d.getDay(), n=dayNum(t);
  const pr=Math.round(Math.min(1,bridgeTotal()/BRIDGE_GOAL)*100);
  let trees=0; try{ trees=progressStats(P()||{}).trees||0; }catch(e){}
  const op=[
    ['🌦️','El tiempo',mes>=11||mes<=1?'Hace frío: Rosa recomienda bufanda doble y chocolate caliente.':mes<=4?'Llega la primavera: las flores del pueblo están a punto de abrirse.':mes<=8?'¡Calor! Lía avisa de que el río está perfecto para chapotear.':'Otoño en Villaovillo: las hojas cubren los caminos de colores.'],
    ['🌉','Obras del puente',pr>=100?'¡El puente ya está terminado! Lía da las gracias a las vecinas que pusieron botones.':`El puente de Lía va por el ${pr} %. Cada botón cuenta.`],
    ['🌳','El pueblo crece',`Ya hay ${trees} árboles en Villaovillo. Cada encargo terminado hace brotar uno nuevo.`],
    ['🗓️','Hoy es '+DIAS[dia],dia===0||dia===6?'¡Fin de semana! Buen día para regar el jardín y decorar la casa.':'Día de cole. Después de los deberes, el telar te espera.'],
  ];
  return at(op,n);
}

paquete({
  id:'gaceta', nombre:'La Gaceta de Villaovillo', emoji:'📰', cuando:'siempre',
  info(){ const cap=capacidad(), e=edicion(today()); const fin=dayNum(BASE)+Math.floor((cap-1)/2)*7+((cap-1)%2?6:2); // último día de la última edición distinta
    return `Edición ${e.idx+1} de ${cap}. Carteles nuevos hasta el ${fecha(fin)}; después se repiten`; },
  enchufes:{
    tablon(){
      const t=today(), E=edicion(t), i=E.idx, cards=[];
      const firma=`La Gaceta · ${DIAS[wd(E.dia)]} ${fecha(E.dia)}`;
      [at(NOTICIAS,2*i),at(NOTICIAS,2*i+1)].forEach(([e,ti,tx],k)=>cards.push({key:'gn'+i+k,tipo:'noticia',estilo:k?'cuadros':'kraft',emoji:e,titulo:ti,texto:tx,firma,prio:20-k}));
      const [de,dt]=at(DATOS,i); cards.push({key:'gd'+i,tipo:'dato',estilo:'cuadros',color:'#eef7ff',emoji:de,titulo:'¿Sabías que…?',texto:dt,firma,prio:15});
      const [cp,cr]=at(CHISTES,i); cards.push({key:'gc'+i,tipo:'chiste',estilo:'tarjeta',emoji:'😂',titulo:'El chiste de Hilo',texto:cp,firma:'Hilo el robot, que se ríe solo',prio:25,leer:cp+' … '+cr,
        extra(x){ x.innerHTML=`<div class="bpunch">— ${esc(cr)}</div>`; }});
      const [ap,ar]=at(ADIVINANZAS,i), hay=dayNum(t)>E.dia;
      cards.push({key:'ga'+i,tipo:'adivinanza',estilo:'pergamino',emoji:'❓',titulo:'Adivina, adivinanza',texto:ap,firma:'Sabina la lechuza',prio:30,sello:hay?'¡Solución!':'',leer:ap,
        extra(x){
          if(!hay){ x.innerHTML='<div class="bsol cerrada">🔒 La solución saldrá mañana en este tablón. ¡Piénsalo bien!</div>'; return; }
          const b=el('button','btn primary','🔍 Ver la solución'); b.onclick=ev=>{ ev.stopPropagation(); x.innerHTML=`<div class="bsol">💡 ${esc(ar)}</div>`; speakNow(ar); };
          x.append(el('div','bsolq','¿Ya lo has pensado? La solución ya está aquí:'),b);
        }});
      const [ye,yt,yx]=delDia(t); cards.push({key:'gy'+t,tipo:'del-dia',estilo:'posit',color:'#dff5d8',emoji:ye,titulo:yt,texto:yx,firma:'Tablón del pueblo',prio:12});
      return cards;
    }
  }
});
})();
