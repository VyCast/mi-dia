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
// EJERCICIOS. a = zona: c exige algo a cuello/hombros, r exige rodilla/articulaciones
const X={
resp:['Respiración tumbada','1 min','Boca arriba, piernas dobladas. Inspira en 4 y suelta el aire en 6.',''],
gato:['Gato y vaca, suave','8 veces','A cuatro patas, redondea y extiende la espalda despacio. El cuello acompaña, sin forzar.',''],
libro:['Libro abierto','6 por lado','De lado, con cojín bajo la cabeza. Abre el brazo hacia atrás y deja que gire el pecho.',''],
hombros:['Círculos de hombros','10 atrás','Pequeños y lentos. Termina dejando caer los hombros.',''],
cadera:['Balanceo de cadera','10 veces','De pie, manos en la cadera. Lleva la cadera atrás con la espalda larga.',''],
silla:['Sentarse y levantarse de la silla',10,'Baja en 3 segundos y sube empujando el suelo.','r'],
goblet:['Sentadilla con mancuerna al pecho',10,'Una mancuerna de hasta 5 kg pegada al pecho. Baja en 3 segundos.','cr'],
rumano:['Peso muerto con mancuernas',10,'Mancuernas cerca de las piernas, cadera atrás y espalda larga. Hombros sueltos, sin encogerlos.','c'],
puente:['Puente de glúteos',12,'Cabeza apoyada. Mancuerna sobre la cadera si te resulta cómodo. Sube, aguanta 2 segundos y baja despacio.',''],
puente1:['Puente a una pierna',8,'Igual que el puente, con una pierna cada vez. 8 por lado.',''],
zancada:['Zancada atrás con apoyo',8,'Una mano en la silla. Paso atrás corto y controlado. 8 por lado.','r'],
almeja:['Almeja tumbada de lado',12,'Cabeza sobre un cojín. Abre la rodilla sin mover la cadera. 12 por lado.',''],
talon:['Elevación de talones',12,'De pie, con apoyo. Sube en 1 segundo y baja en 3.',''],
remo:['Remo con mancuerna y apoyo',10,'Una mano en la silla, espalda larga y mirada al suelo. Lleva el codo hacia la cadera. 10 por lado.','c'],
suelo:['Press de pecho en el suelo',10,'Tumbada, cabeza apoyada. Sube las mancuernas y baja hasta tocar el suelo con los codos.','c'],
biceps:['Curl de bíceps',10,'Codos pegados al cuerpo y hombros quietos.','c'],
bicho:['Bicho muerto',8,'Tumbada, con la cabeza siempre apoyada. Baja brazo y pierna contrarios. 8 por lado.',''],
perro:['Brazo y pierna contrarios',8,'A cuatro patas, mirada al suelo. Alarga sin levantar la cabeza. 8 por lado.','c'],
bici5:['Bici, ritmo suave','5 min','Hombros sueltos y manillar alto para no cargar el cuello.',''],
bici:['Bici, ritmo cómodo','','Debes poder hablar mientras pedaleas.',''],
baile:['Baila lo que te apetezca','','Pon tus canciones favoritas. Mueve cadera y pies, y deja el cuello suelto, sin giros bruscos.',''],
caminar:['Camina a buen ritmo','','Que puedas hablar, pero no cantar. Brazos sueltos y mirada al frente.',''],
nadar:['Nada a tu ritmo','','A espalda descansa el cuello. Si nadas a braza, mete la cara en el agua en vez de llevar la cabeza levantada.',''],
pecho:['Estirar el pecho en la puerta','30 s por lado','Antebrazo en el marco y gira el cuerpo despacio.',''],
isquio:['Estirar la parte de atrás del muslo','30 s por lado','Tumbada, con una toalla en el pie y la cabeza apoyada.',''],
gluteo:['Estirar el glúteo','30 s por lado','Tumbada, tobillo sobre la rodilla contraria.',''],
nino:['Postura del niño','1 min','Frente apoyada en un cojín y brazos relajados junto al cuerpo.',''],
zbaja:['Zancada baja','5 respiraciones por lado','Rodilla de atrás sobre la esterilla y manos en el muslo. Nota cómo se abre la cadera.','r'],
guerrero:['Guerrero II','5 respiraciones por lado','Piernas abiertas, rodilla delantera doblada y manos en la cadera. Mirada al frente.','r'],
triangulo:['Triángulo','5 respiraciones por lado','Mano en la espinilla o en una silla, la otra en la cadera. Mira al suelo, no al techo.',''],
arbol:['Árbol','5 respiraciones por lado','Pie en el tobillo o la pantorrilla, nunca en la rodilla. Una mano en la pared si hace falta.',''],
ypuente:['Puente','5 respiraciones, 2 veces','Cabeza y hombros apoyados. Sube la cadera y no gires el cuello mientras estás arriba.',''],
torsion:['Torsión tumbada','1 min por lado','Rodillas hacia un lado, hombros en el suelo y mirada al techo.',''],
mariposa:['Mariposa tumbada','1 min','Plantas de los pies juntas y un cojín bajo cada rodilla.',''],
pared:['Piernas en la pared','2 min','Tumbada, piernas apoyadas arriba. Muy buena después de la oficina.',''],
final:['Descanso final','2 min','Tumbada, cojín fino bajo la cabeza y otro bajo las rodillas. No hagas nada.','']
};
// t = minutos en total, d = minutos de la parte principal [completa, corta]
const W={
fuerzaA:{n:'Mancuernas: piernas y espalda',s:'Mancuernas 1',t:[30,15],w:['gato','cadera','hombros'],m:['goblet','remo','puente','rumano','bicho'],alt:['silla','almeja','talon','puente1'],e:['isquio','pecho','nino']},
fuerzaB:{n:'Mancuernas: glúteos y brazos',s:'Mancuernas 2',t:[30,15],w:['resp','libro','cadera'],m:['suelo','zancada','biceps','puente1','perro'],alt:['almeja','bicho','talon','puente'],e:['gluteo','pecho','nino']},
movilidad:{n:'Yoga para cuello y espalda',s:'Yoga',t:[20,10],mob:['resp','gato','nino','zbaja','guerrero','triangulo','arbol','ypuente','torsion','mariposa','pared','final'],corta:['resp','gato','nino','triangulo','torsion','final']},
baile:{n:'Bailar en casa',s:'Bailar',t:[25,12],d:[20,10],main:'baile',w:['cadera','hombros'],e:['gluteo','pecho']},
caminar:{n:'Caminar a buen ritmo',s:'Caminar',t:[30,15],d:[30,15],main:'caminar',w:[],e:[]},
piscina:{n:'Piscina',s:'Piscina',t:[20,20],d:[20,20],main:'nadar',w:[],e:[]},
bici:{n:'Bici al aire libre',s:'Bici',t:[30,20],d:[17,8],main:'bici',w:['cadera','hombros','bici5'],e:['isquio','gluteo']}
};
const ST=[['cervical','Tensión cervical'],['hinchazon','Hinchazón'],['pesadez','Pesadez'],['sofocos','Calor o sofocos'],['insomnio','Dormí mal'],['articular','Dolor articular'],['ansiedad','Ansiedad'],['dulce','Ganas de dulce'],['claridad','Claridad mental'],['vitalidad','Mucha vitalidad']];
