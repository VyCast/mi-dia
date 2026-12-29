// BIBLIOTECA. Cantidades por persona, en crudo.
// f = fases (m menstrual, f folicular, o ovulatoria, l lútea)
// g = p plato habitual · t para llevar, se hace la noche anterior · z desayuno de oficina · e desayuno de casa · q rápida · c hidratos · x ligera · n magnesio y fibra · b se cocina el jueves · h caliente
const M=[
// desayunos
['d1','des','Tostada sin gluten con aceite de oliva, tomate y jamón','mfol','q c',5,'Pan sin gluten:70g|Aceite de oliva:10ml|Tomate:1ud|Jamón serrano:40g|Kiwi:1ud','Tuesta el pan, riégalo con el aceite, ralla el tomate encima y añade el jamón. De postre, el kiwi.'],
['d2','des','Yogur sin lactosa con nueces, avena y fruta','fol','q n x',4,'Yogur sin lactosa:250g|Nueces:20g|Avena sin gluten:35g|Fruta de temporada:1ud','Mezcla todo en un bol. Puedes dejarlo hecho la noche anterior.'],
['d3','des','Huevos revueltos con tostada y tomate','mfo','q h c',8,'Huevos:2ud|Pan sin gluten:60g|Tomate:1ud','Cuaja los huevos a fuego suave y sírvelos con la tostada y el tomate.'],
['d4','des','Gachas de avena con plátano y almendras','mfol','q h n c e',8,'Avena sin gluten:50g|Leche sin lactosa:250ml|Plátano:1ud|Almendras:20g','Cuece la avena en la leche 5 minutos, removiendo. Añade el plátano y las almendras.'],
['d5','des','Tostada sin gluten con aceite de oliva y atún','mfol','q c',5,'Pan sin gluten:70g|Aceite de oliva:10ml|Atún en conserva:60g|Tomate:1ud|Naranja:1ud','Riega el pan tostado con el aceite, ralla el tomate y añade el atún escurrido. Acompaña con la naranja.'],
['d6','des','Tortitas de plátano y huevo','ol','q h',10,'Huevos:2ud|Plátano:1ud|Avena sin gluten:25g|Yogur sin lactosa:125g','Tritura huevo, plátano y avena. Haz tortitas pequeñas y sirve con el yogur.'],
['d7','des','Descafeinado con leche y tostadas sin gluten con queso','mfol','q z',5,'Café descafeinado:1ud|Leche sin lactosa:150ml|Pan sin gluten:70g|Queso curado:40g','Tuesta el pan, pon el queso y acompaña con el descafeinado.'],
['d8','des','Huevos fritos con fruta','mfol','q e',8,'Huevos:2ud|Aceite de oliva:10ml|Fruta de temporada:1ud','Fríe los huevos en poco aceite. Si quieres, añade una tostada sin gluten.'],
// comidas
['c1','com','Lentejas estofadas con arroz','ml','b h c n p',45,'Lentejas:70g|Arroz:30g|Zanahoria:1ud|Pimiento:0.5ud|Cebolla:0.5ud|Naranja:1ud','Sofríe la verdura, añade las lentejas y cubre de agua. Cuece 35 minutos. Haz el arroz aparte, en el momento. Para la oficina, llévalas sin arroz. La naranja ayuda a aprovechar el hierro.'],
['c2','com','Potaje de garbanzos con espinacas y huevo','mfl','b h n',25,'Garbanzos cocidos:200g|Espinacas:120g|Huevos:1ud|Cebolla:0.5ud|Tomate triturado:80g','Sofríe la cebolla con el tomate, añade garbanzos, espinacas y un vaso de agua. 15 minutos a fuego suave y termina con el huevo duro.'],
['c3','com','Pechuga de pollo con patata, boniato y judías verdes','mfol','c t p',30,'Pechuga de pollo:160g|Patata:120g|Boniato:100g|Judías verdes:200g','Cuece la patata, el boniato y las judías 20 minutos. Haz el filete a la plancha y aliña con aceite de oliva.'],
['c4','com','Merluza al horno con patata y cebolla','mfol','c x h',35,'Merluza:180g|Patata:200g|Cebolla:0.5ud|Tomate:1ud','Hornea la patata en rodajas finas con la cebolla 20 minutos a 200 °C. Pon encima el pescado y el tomate, y 12 minutos más.'],
['c5','com','Arroz con pollo y verduras','fo','c h',35,'Arroz:70g|Contramuslo de pollo:150g|Pimiento:0.5ud|Guisantes:60g|Tomate triturado:60g','Dora el pollo, añade la verdura y el tomate. Suma el arroz y el doble de agua. 18 minutos.'],
['c6','com','Estofado de ternera con zanahoria y patata','ml','b h c',70,'Ternera para guisar:150g|Zanahoria:1ud|Patata:180g|Cebolla:0.5ud|Guisantes:50g','Dora la carne, añade la verdura y cubre de agua. Cuece 50 minutos, suma la patata y 20 minutos más.'],
['c7','com','Ensalada de garbanzos con atún y huevo','fol','q x',10,'Garbanzos cocidos:180g|Atún en conserva:60g|Huevos:1ud|Tomate:1ud|Pepino:0.5ud','Enjuaga los garbanzos y mezcla todo con aceite y limón.'],
['c8','com','Pollo guisado con verduras y boniato','mfl','b h c n',45,'Contramuslo de pollo:170g|Boniato:180g|Calabacín:0.5ud|Zanahoria:1ud|Cebolla:0.5ud','Dora el pollo, añade la verdura en trozos y medio vaso de agua. Tapa y cuece 30 minutos.'],
['c11','com','Salteado rápido de pavo, verduras y arroz','fo','q c',18,'Pechuga de pavo fresca:150g|Arroz:60g|Calabacín:0.5ud|Pimiento:0.5ud','Cuece el arroz. Saltea el pavo en tiras 4 minutos y la verdura 5 más.'],
['c12','com','Merluza con brotes tiernos y tomates','mfol','q x t p',12,'Merluza:180g|Brotes tiernos:80g|Tomate:2ud|Aceite de oliva:10ml','Haz el filete a la plancha, 4 minutos por lado. Sírvelo con los brotes y el tomate aliñados. Para la oficina, aliña al momento.'],
['c13','com','Huevos revueltos con champiñones','mfl','q p n',15,'Huevos:2ud|Champiñones:200g|Patata:150g|Aceite de oliva:10ml','Cuece la patata en trocitos. Saltea los champiñones hasta que pierdan el agua, añade los huevos y cuaja a fuego suave.'],
['c14','com','Pasta sin gluten con bacon','fo','q c p',15,'Pasta sin gluten:80g|Bacon:50g|Champiñones:100g|Tomate triturado:100g','Cuece la pasta. Dora el bacon sin aceite, añade champiñones y tomate, y mezcla.'],
// cenas
['n1','cen','Yogur sin lactosa con muesli sin gluten','mfol','q x n',2,'Yogur sin lactosa:250g|Muesli sin gluten:40g','Mezcla y listo. Elige un muesli sin gluten y sin trazas de cacahuete.'],
['n2','cen','Leche templada con avena y canela','ml','q h n',5,'Leche sin lactosa:250ml|Avena sin gluten:40g|Canela:1g','Calienta la leche con la avena 4 minutos, removiendo, y espolvorea la canela.'],
['n3','cen','Huevo cocido con jamón serrano y tomate','mfol','q x',10,'Huevos:1ud|Jamón serrano:40g|Tomate:1ud','Cuece el huevo 10 minutos. Sírvelo con el jamón y el tomate aliñado.'],
['n4','cen','Yogur sin lactosa con avena y fruta','fol','q x n',3,'Yogur sin lactosa:250g|Avena sin gluten:35g|Fruta de temporada:1ud','Trocea la fruta y mezcla todo.'],
['n5','cen','Queso curado con manzana y nueces','fol','q',3,'Queso curado:40g|Manzana:1ud|Nueces:15g','Corta el queso y la manzana en láminas y añade las nueces.'],
['n6','cen','Leche con muesli sin gluten y plátano','ml','q n',2,'Leche sin lactosa:250ml|Muesli sin gluten:40g|Plátano:0.5ud','Fría o templada, como te apetezca.'],
['n7','cen','Huevo cocido con queso y tomate','mfo','q x',10,'Huevos:1ud|Queso curado:30g|Tomate:1ud','Cuece el huevo 10 minutos y sírvelo con el queso y el tomate.'],
['n8','cen','Jamón serrano con queso y fruta','fo','q',3,'Jamón serrano:40g|Queso curado:30g|Fruta de temporada:1ud','Plato frío, sin cocinar.'],
['n9','cen','Yogur con avena y un huevo cocido','mfol','q x n',10,'Yogur sin lactosa:200g|Avena sin gluten:30g|Huevos:1ud','Deja huevos cocidos en la nevera y lo tienes en 2 minutos.'],
// dulces y tentempiés
['s1','sna','Yogur sin lactosa con cacao y plátano','fol','q',3,'Yogur sin lactosa:150g|Cacao puro:5g|Plátano:0.5ud','Mezcla el cacao con el yogur y añade el plátano.'],
['s2','sna','Manzana caliente con canela y nueces','ml','q h n',5,'Manzana:1ud|Canela:1g|Nueces:15g','Corta la manzana, espolvorea canela y 3 minutos al microondas.'],
['s3','sna','Galletas de avena y plátano','mfol','n',20,'Avena sin gluten:40g|Plátano:0.5ud|Almendras:10g|Cacao puro:5g','Aplasta el plátano, mezcla, forma galletas y hornea 15 minutos a 180 °C. Haz de sobra y congela.'],
['s4','sna','Chocolate negro con fruta','ml','q n',1,'Chocolate negro 85%:20g|Fruta de temporada:1ud','Elige chocolate sin trazas de cacahuete, gluten ni leche. Siéntate y disfrútalo.'],
['s5','sna','Fruta con un puñado de almendras','mfol','q x n',1,'Fruta de temporada:1ud|Almendras:20g','Perfecto para llevar a la oficina.']
].map(a=>({id:a[0],type:a[1],name:a[2],f:a[3],g:a[4].split(' '),min:a[5],ing:a[6].split('|').map(x=>{const[n,q]=x.split(':'),m=q.match(/([\d.]+)(\w+)/);return{n,q:+m[1],u:m[2]}}),how:a[7]}));
const MIRA_ETIQUETA=/Pan |Avena|Pechuga de pavo cocida|Chocolate|Almendras|Nueces|Cacao|Fideos|Lentejas|Canela|Pavo picado|Muesli|Jamón|Queso|Bacon|Pasta/;
// EJERCICIOS. r repeticiones (l = por lado) o t tiempo · z zona que exige: c cuello y hombros, r rodillas · a zona que trabaja
const X={
resp:{n:'Respiración tumbada',t:'1 minuto',h:'Boca arriba, piernas dobladas. Inspira en 4 y suelta el aire en 6.'},
marcha:{n:'Marcha en el sitio',t:'1 minuto',h:'Camina sin moverte del sitio, con los brazos sueltos.'},
gato:{n:'Gato y vaca, suave',t:'8 veces',h:'A cuatro patas, redondea y extiende la espalda despacio. El cuello acompaña, sin forzar.'},
hombros:{n:'Círculos de hombros',t:'10 hacia atrás',h:'Pequeños y lentos. Termina dejando caer los hombros.'},
cadera:{n:'Balanceo de cadera',t:'10 veces',h:'De pie, manos en la cadera. Lleva la cadera atrás con la espalda larga.'},
silla:{n:'Sentarse y levantarse de la silla',r:10,a:'Piernas',z:'r',h:'Baja en 3 segundos y sube empujando el suelo. Si te sobra, sujeta una mancuerna al pecho.'},
zancada:{n:'Zancada atrás con apoyo',r:8,l:1,a:'Piernas',z:'r',h:'Una mano en la silla. Paso atrás corto y controlado.'},
talon:{n:'Elevación de talones',r:12,a:'Piernas',h:'De pie, con apoyo. Sube en 1 segundo y baja en 3.'},
puente:{n:'Puente de glúteos',r:12,a:'Glúteos',h:'Tumbada, cabeza apoyada. Sube la cadera, aguanta 2 segundos y baja despacio.'},
almeja:{n:'Almeja tumbada de lado',r:12,l:1,a:'Glúteos',h:'Cabeza sobre un cojín. Abre la rodilla sin mover la cadera.'},
rumano:{n:'Peso muerto con mancuernas',r:10,a:'Glúteos y espalda',z:'c',h:'Mancuernas cerca de las piernas, cadera atrás y espalda larga. Hombros sueltos.'},
remo:{n:'Remo con mancuerna y apoyo',r:10,l:1,a:'Espalda',z:'c',h:'Una mano en la silla, mirada al suelo. Lleva el codo hacia la cadera.'},
perro:{n:'Brazo y pierna contrarios',r:8,l:1,a:'Espalda y abdomen',z:'c',h:'A cuatro patas, mirada al suelo. Alarga sin levantar la cabeza.'},
pared:{n:'Flexiones en la pared',r:10,a:'Pecho y brazos',z:'c',h:'Cuerpo recto y cuello largo. Acerca el pecho a la pared y vuelve.'},
suelo:{n:'Press de pecho en el suelo',r:10,a:'Pecho y brazos',z:'c',h:'Tumbada, cabeza apoyada. Sube las mancuernas y baja hasta tocar el suelo con los codos.'},
biceps:{n:'Curl de bíceps',r:10,a:'Brazos',z:'c',h:'Codos pegados al cuerpo y hombros quietos.'},
bicho:{n:'Bicho muerto',r:8,l:1,a:'Abdomen',h:'Tumbada, cabeza siempre apoyada. Baja brazo y pierna contrarios sin que la espalda se arquee.'},
desliz:{n:'Deslizar talones',r:10,l:1,a:'Abdomen',h:'Tumbada, piernas dobladas y ombligo hacia dentro. Estira una pierna deslizando el talón y vuelve.'},
marchat:{n:'Marcha tumbada',r:10,l:1,a:'Abdomen',h:'Tumbada, cabeza apoyada. Levanta una rodilla y luego la otra, sin mover la cadera.'},
toque:{n:'Toques de talón tumbada',r:10,l:1,a:'Abdomen',h:'Tumbada, piernas en el aire dobladas a 90 grados. Baja un talón hasta rozar el suelo. La cabeza no se levanta.'},
pasos:{n:'Pasos laterales',t:'1 minuto',a:'Corazón',h:'Dos pasos a cada lado, con ritmo. Pon una canción que te guste.'},
rodillas:{n:'Marcha con rodillas arriba',t:'1 minuto',a:'Corazón',z:'r',h:'Sube las rodillas hasta donde estés cómoda, sin saltar.'},
bici5:{n:'Bici, ritmo suave',t:'5 minutos',h:'Hombros sueltos y manillar alto para no cargar el cuello.'},
bici:{n:'Bici, ritmo cómodo',t:'20 minutos',h:'Debes poder hablar mientras pedaleas.'},
baile:{n:'Baila lo que te apetezca',t:'5 o 6 canciones',h:'Mueve cadera y pies. Deja el cuello suelto, sin giros bruscos.'},
caminar:{n:'Camina a buen ritmo',t:'30 minutos',h:'Más alegre que con tu perro: que puedas hablar, pero no cantar.'},
nadar:{n:'Nada a tu ritmo',t:'20 minutos',h:'A espalda descansa el cuello. Si nadas a braza, mete la cara en el agua en vez de llevar la cabeza levantada.'},
pecho:{n:'Estirar el pecho en la puerta',t:'30 segundos por lado',h:'Antebrazo en el marco y gira el cuerpo despacio.'},
isquio:{n:'Estirar la parte de atrás del muslo',t:'30 segundos por lado',h:'Tumbada, con una toalla en el pie y la cabeza apoyada.'},
gluteo:{n:'Estirar el glúteo',t:'30 segundos por lado',h:'Tumbada, tobillo sobre la rodilla contraria.'},
nino:{n:'Postura del niño',t:'1 minuto',h:'Frente apoyada en un cojín y brazos relajados junto al cuerpo.'},
zbaja:{n:'Zancada baja',t:'5 respiraciones por lado',z:'r',h:'Rodilla de atrás sobre la esterilla y manos en el muslo.'},
guerrero:{n:'Guerrero II',t:'5 respiraciones por lado',z:'r',h:'Piernas abiertas, rodilla delantera doblada y manos en la cadera. Mirada al frente.'},
triangulo:{n:'Triángulo',t:'5 respiraciones por lado',h:'Mano en la espinilla o en una silla, la otra en la cadera. Mira al suelo, no al techo.'},
arbol:{n:'Árbol',t:'5 respiraciones por lado',h:'Pie en el tobillo o la pantorrilla, nunca en la rodilla. Una mano en la pared si hace falta.'},
ypuente:{n:'Puente',t:'5 respiraciones, 2 veces',h:'Cabeza y hombros apoyados. No gires el cuello mientras estás arriba.'},
torsion:{n:'Torsión tumbada',t:'1 minuto por lado',h:'Rodillas hacia un lado, hombros en el suelo y mirada al techo.'},
mariposa:{n:'Mariposa tumbada',t:'1 minuto',h:'Plantas de los pies juntas y un cojín bajo cada rodilla.'},
pared2:{n:'Piernas en la pared',t:'2 minutos',h:'Tumbada, piernas apoyadas arriba. Muy buena después de la oficina.'},
final:{n:'Descanso final',t:'2 minutos',h:'Tumbada, cojín fino bajo la cabeza y otro bajo las rodillas. No hagas nada.'}
};
// Rutinas de cuerpo entero. Los días 1 y 2 son de fuerza; entre ellos va siempre el 3, más suave para los músculos.
const R={
c1:{n:'Cuerpo entero, rutina 1',w:['marcha','cadera','hombros','gato'],m:['silla','pared','bicho','remo','puente','pasos','desliz'],e:['isquio','pecho','nino','torsion']},
c2:{n:'Cuerpo entero, rutina 2',w:['marcha','cadera','hombros','gato'],m:['zancada','suelo','marchat','rumano','biceps','rodillas','toque'],e:['gluteo','isquio','pecho','nino']},
c3:{n:'Corazón, abdomen y equilibrio',w:['marcha','cadera','gato'],m:['pasos','bicho','almeja','rodillas','toque','perro','talon'],e:['triangulo','arbol','gluteo','torsion']}
};
const ORDEN=['c1','c3','c2','c3'],RESERVA=['puente','almeja','talon','desliz','marchat','bicho'];
const SUAVE=['resp','gato',['silla',8],['puente',10],['desliz',8],'nino','torsion'];
const W={
rutina:{s:'Cuerpo entero'},
yoga:{s:'Yoga',n:'Yoga para cuello y espalda',t:20,l:['resp','gato','nino','zbaja','guerrero','triangulo','arbol','ypuente','torsion','mariposa','pared2','final']},
baile:{s:'Bailar',n:'Bailar en casa',t:25,l:['cadera','hombros','baile','gluteo','pecho']},
caminar:{s:'Caminar',n:'Caminar a buen ritmo',t:30,l:['caminar']},
bici:{s:'Bici',n:'Bici al aire libre',t:30,l:['cadera','bici5','bici','isquio']},
piscina:{s:'Piscina',n:'Piscina',t:20,l:['nadar']}
};
const ST=[['cervical','Cuello cargado'],['articular','Molestias en rodillas'],['hinchazon','Hinchazón'],['insomnio','Dormí mal'],['sofocos','Sofocos'],['ansiedad','Nervios'],['dulce','Ganas de dulce']];
// FRASES. [cita, autor, obra]. Todas son citas reales.
// Séneca, Marco Aurelio, Epicteto, Epicuro, Aristóteles, Lao Tse, Montaigne, Pascal y Thoreau: traducción propia.
const Q=[
['He empezado a ser amigo de mí mismo.','Séneca','Cartas a Lucilio'],
['No es pobre quien tiene poco, sino quien desea más.','Séneca','Cartas a Lucilio'],
['Sufrimos más a menudo por lo que imaginamos que por lo que ocurre.','Séneca','Cartas a Lucilio'],
['Quien está en todas partes no está en ninguna.','Séneca','Cartas a Lucilio'],
['No es que tengamos poco tiempo, es que perdemos mucho.','Séneca','Sobre la brevedad de la vida'],
['La belleza, como la felicidad, es frecuente.','Jorge Luis Borges','Prólogo de Los conjurados'],
['Muy poco hace falta para vivir feliz.','Marco Aurelio','Meditaciones'],
['El alma se tiñe del color de sus pensamientos.','Marco Aurelio','Meditaciones'],
['En ningún lugar encuentra una persona un retiro más tranquilo que en su propia alma.','Marco Aurelio','Meditaciones'],
['Haz pocas cosas, si quieres vivir con tranquilidad.','Demócrito','citado por Marco Aurelio'],
['Amar es fundamentalmente dar, no recibir.','Erich Fromm','El arte de amar'],
['Nada grande se hace de repente, ni siquiera un racimo de uvas.','Epicteto','Disertaciones'],
['No nos perturban las cosas, sino lo que pensamos de ellas.','Epicteto','Manual'],
['Despacito y buena letra: el hacer las cosas bien importa más que el hacerlas.','Antonio Machado','Proverbios y cantares'],
['Caminante, no hay camino, se hace camino al andar.','Antonio Machado','Campos de Castilla'],
['La esperanza le pertenece a la vida, es la vida misma defendiéndose.','Julio Cortázar','Rayuela'],
['Una golondrina no hace verano, ni tampoco un solo día.','Aristóteles','Ética a Nicómaco'],
['Nada es suficiente para quien lo suficiente es poco.','Epicuro','Sentencias vaticanas'],
['Quien sabe que tiene bastante es rico.','Lao Tse','Tao Te Ching'],
['Un viaje de mil leguas empieza con un paso.','Lao Tse','Tao Te Ching'],
['Muchos de esos presuntos desgraciados son en realidad felices, pero no se dan cuenta.','Mario Benedetti','La tregua'],
['Lo más grande del mundo es saber ser de una misma.','Montaigne','Ensayos'],
['Una persona es rica según la cantidad de cosas de las que puede prescindir.','Henry David Thoreau','Walden'],
['Nuestra vida se pierde en los detalles. Simplifica, simplifica.','Henry David Thoreau','Walden'],
['No vivir aprisa. El saber repartir las cosas es saberlas gozar.','Baltasar Gracián','Oráculo manual'],
['Cada uno es artífice de su ventura.','Miguel de Cervantes','Don Quijote de la Mancha'],
['Toda la desdicha viene de no saber estar en reposo en una habitación.','Pascal','Pensamientos'],
['Nada te turbe, nada te espante, todo se pasa.','Santa Teresa de Jesús',''],
['Todo lo puedo en Cristo que me fortalece.','Filipenses 4:13',''],
['Basta al día su afán.','Mateo 6:34','']
];
const QN=[['Apagar el móvil es al menos el 50% del camino espiritual.','Pablo d’Ors','entrevista en El Debate, 2021'],['Bien haya el que inventó el sueño, capa que cubre todos los humanos pensamientos.','Miguel de Cervantes','Don Quijote de la Mancha'],['En paz me acostaré, y asimismo dormiré.','Salmo 4:8','']];
