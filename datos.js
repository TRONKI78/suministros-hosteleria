// Datos compartidos entre la app del cliente (index.html) y el panel de la empresa (admin.html).
// Catálogo de ejemplo. Los cambios de precio y disponibilidad que hace la empresa se guardan aparte
// (clave 'sh-catalogo') y se aplican encima de estos valores al cargar.
(function(){
var CATS=[
  ['mant','Mantelería','🏁','#FDEBE5'],['cris','Cristalería','🍷','#E6F3FA'],['desc','Desechables','🥡','#FFF4CC'],
  ['limp','Limpieza','🧹','#E3F1FB'],['celu','Celulosa','🧻','#F1ECE0'],['quim','Químicos','🧪','#EEE8F8']];
// o: precio anterior (oferta) · low: últimas unidades · s: ficha técnica
var P=[
 // Mantelería: precio y descripción pendientes (p:null → «Precio próximamente», no se puede pedir hasta que la empresa ponga precio)
 {id:20,cat:'mant',e:'🧻',img:'img/rollo-mantel-blanco.webp',n:'Rollo mantel blanco 1 × 100 m',f:'Rollo · color blanco',ref:'MT-R100B',p:null,s:[]},
 {id:21,cat:'mant',e:'📦',img:'img/mantel-30x40-eco.webp',n:'Mantel 30×40 eco natural',f:'Caja 1.000 uds',ref:'MT-3040E',p:null,s:[]},
 {id:22,cat:'mant',e:'📦',img:'img/manteles-100x100.webp',n:'Manteles 100×100',f:'Caja',ref:'MT-100',p:null,s:[]},
 {id:23,cat:'mant',e:'📦',img:'img/mantel-30x40-bon-profit.webp',n:'Mantel 30×40 Bon Profit',f:'Caja 1.000 uds · Ecolabel',ref:'MT-3040BP',p:null,s:[]},
 {id:24,cat:'mant',e:'⬛',img:'img/rollo-mantel-spuntex-negro.webp',n:'Rollo mantel Spun-Tex negro',f:'Rollo · color negro',ref:'MT-SPXN',p:null,s:[]},
 // Celulosa: precio y descripción pendientes
 {id:30,cat:'celu',e:'🧻',img:'img/papel-suave-tissue-12.webp',n:'Papel Suave Tissue Práctiko',f:'Pack 12 rollos · 100 % celulosa',ref:'CL-ST12',p:null,s:[]},
 {id:31,cat:'celu',e:'📦',img:'img/servilletas-40x40-capas.webp',n:'Servilletas 40×40',f:'Caja · 48 pts. 2 capas / 36 pts. 3 capas',ref:'CL-SV4040',p:null,s:[]},
 {id:32,cat:'celu',e:'📦',img:'img/miniservi-140.webp',n:'Servilleta Miniservi',f:'Caja 140 paquetes',ref:'CL-MINI140',p:null,s:[]},
 {id:33,cat:'celu',e:'📦',img:'img/servilleta-20x20-pp-a.webp',n:'Servilleta 20×20 PP Murpapel eco-line',f:'Caja 30 paquetes de 100 h',ref:'CL-SV2020A',p:null,s:[]},
 {id:34,cat:'celu',e:'🧻',img:'img/higienico-garbi-48.webp',n:'Papel higiénico Garbi',f:'Pack 48 rollos · 300 servicios',ref:'CL-GARBI48',p:null,s:[]},
 {id:35,cat:'celu',e:'📦',img:'img/toallitas-tissue.webp',n:'Toallitas tissue laminado especial Práctiko',f:'Caja',ref:'CL-TOALL',p:null,s:[]},
 {id:36,cat:'celu',e:'🧻',img:'img/higienico-smart-12.webp',n:'Papel higiénico Smart',f:'Pack 12 rollos · 2 capas',ref:'33104LMS',p:null,s:[]},
 {id:37,cat:'celu',e:'📦',img:'img/servilleta-20x20-pp-b.webp',n:'Servilleta 20×20 PP Murpapel ecoline',f:'Caja 30 paquetes de 100 h',ref:'CL-SV2020B',p:null,s:[]},
 {id:38,cat:'celu',e:'🧻',img:'img/bobina-secamanos-roo.webp',n:'Bobina secamanos mecha ROO Práctiko',f:'Pack 6 bobinas · 100 m',ref:'CL-ROO100',p:null,s:[]},
 {id:39,cat:'celu',e:'🧻',img:'img/higienico-milmo-108.webp',n:'Papel higiénico Milmo',f:'Pack 108 rollos · 2 capas',ref:'CL-MILMO108',p:null,s:[]},
 {id:40,cat:'celu',e:'🧻',img:'img/bobina-industrial-3000.webp',n:'Bobina industrial 3000 Práctiko',f:'Pack 2 bobinas · 100 % celulosa',ref:'CL-BOB3000',p:null,s:[]},
 {id:41,cat:'celu',e:'📦',img:'img/servilletas-kanguro-40x40.webp',n:'Servilletas 40×40 Kanguro punta-punta',f:'Caja 32 paquetes de 30 uds · blanca o color',ref:'CL-KANG4040',p:null,s:[]},
 {id:42,cat:'celu',e:'🧻',img:'img/bobina-suave-tissue-2.webp',n:'Bobina industrial Suave Tissue Práctiko',f:'Pack 2 bobinas',ref:'CL-BOBST2',p:null,s:[]},
 {id:43,cat:'celu',e:'📦',img:'img/servilleta-30x30-cleanest.webp',n:'Servilleta 30×30 Cleanest',f:'Caja',ref:'CL-SV3030',p:null,s:[]},
 {id:44,cat:'celu',e:'📦',img:'img/servilletas-kanguro-40x40-eco.webp',n:'Servilletas 40×40 Kanguro punta-punta eco natural',f:'Caja 32 paquetes de 30 uds · blanca o color',ref:'CL-KANG4040E',p:null,s:[]},
 {id:45,cat:'celu',e:'📦',img:'img/servilleta-33x33-punta.webp',n:'Servilleta 33×33 punta-punta eco natural',f:'Caja 24 paquetes · blanca o color / 48 paquetes de 50 uds 2 hojas',ref:'CL-SV3333',p:null,s:[]},
 {id:46,cat:'celu',e:'📦',img:'img/servilletas-38x38-punta.webp',n:'Servilletas 38×38 punta-punta',f:'Caja 24 paquetes · blancas, natural o color',ref:'CL-SV3838',p:null,s:[]},
 {id:47,cat:'celu',e:'📦',img:'img/servilleta-17x17-miniservis.webp',n:'Servilleta 17×17 mini-servis eco natural',f:'Caja 140 paquetes',ref:'CL-MINI1717',p:null,s:[]},
 {id:48,cat:'celu',e:'📦',img:'img/higienico-zz-hz40200.webp',n:'Papel higiénico ZZ pasta',f:'Caja',ref:'HZ40200',p:null,s:[]},
 {id:49,cat:'celu',e:'🧻',img:'img/rollo-pano-azul.webp',n:'Rollo de paño multiuso azul',f:'Rollo',ref:'CL-PANOAZ',p:null,s:[]},
 // Limpieza: precio y descripción pendientes
 {id:50,cat:'limp',e:'🧽',img:'img/salvaunas-fibra-verde.webp',n:'Salvauñas fibra verde Amapola',f:'Lote 6 uds · 14 × 7 × 4 cm',ref:'003456',p:null,s:[]},
 {id:51,cat:'limp',e:'🧹',img:'img/cepillo-barrer-pla.webp',n:'Cepillo de barrer PLA azul',f:'Unidad · sin palo',ref:'LP-CEPPLA',p:null,s:[]},
 {id:52,cat:'limp',e:'🧹',img:'img/recogedor-palo-pla.webp',n:'Recogedor con palo PLA azul',f:'Unidad',ref:'LP-RECPLA',p:null,s:[]},
 {id:53,cat:'limp',e:'🧽',img:'img/pano-microfibra-teck.webp',n:'Paño microfibra azul Pamex Teck A',f:'Pack 12 uds · 38 × 40 cm',ref:'LP-TECKA',p:null,s:[]},
 {id:54,cat:'limp',e:'🧹',img:'img/fregona-microfibra-pla.webp',n:'Fregona microfibra PLA',f:'Unidad',ref:'LP-FMICPLA',p:null,s:[]},
 {id:55,cat:'limp',e:'🧽',img:'img/estropajo-acero-inox.webp',n:'Esponja estropajo acero inoxidable Nef-Pur',f:'Pack 6 uds · 14,95 × 14,9 cm',ref:'LP-ESTINOX',p:null,s:[]},
 {id:56,cat:'limp',e:'🧹',img:'img/palo-aluminio-pla.webp',n:'Palo de aluminio PLA',f:'Unidad · rosca universal',ref:'LP-PALOPLA',p:null,s:[]},
 {id:57,cat:'limp',e:'🧽',img:'img/rollo-estropajo-supra.webp',n:'Rollo estropajo fibra verde Supra Ressol',f:'Rollo 6 m',ref:'00496',p:null,s:[]},
 {id:58,cat:'limp',e:'🧹',img:'img/fregona-masstak.webp',n:'Fregona Masstak antifúngica Pamex',f:'Unidad · microfibra tratada',ref:'LP-MASSTAK',p:null,s:[]},
 {id:59,cat:'limp',e:'🧹',img:'img/fregona-algodon-pla.webp',n:'Fregona algodón PLA Profesional 10',f:'Unidad',ref:'LP-FALGPLA',p:null,s:[]},
 {id:60,cat:'limp',e:'🧽',img:'img/bayetas-microfibra-5.webp',n:'Bayetas microfibra multiuso Net-Pur',f:'Pack 5 colores · 35 × 40 cm · 240 g/m²',ref:'UT0184000000',p:null,s:[]},
 // Químicos: precio y descripción pendientes
 {id:70,cat:'quim',e:'🪰',img:'img/insecticida-yuki.webp',n:'Insecticida Yuki Matón doble acción',f:'Aerosol · insectos voladores · limón',ref:'QU-YUKI',p:null,s:[]},
 {id:71,cat:'quim',e:'🧪',img:'img/gel-anticalcareo-lb002.webp',n:'Gel anticalcáreo de baños',f:'Garrafa 5 L',ref:'LB002',p:null,s:[]},
 {id:72,cat:'quim',e:'🧪',img:'img/lavavajillas-manual-lvm.webp',n:'Lavavajillas manual LVM Jovial',f:'Garrafa 5 L',ref:'QU-LVM5',p:null,s:[]},
 {id:73,cat:'quim',e:'🧪',img:'img/brissol-10-cristales.webp',n:'Limpiacristales bioalcohol Brissol 10',f:'Garrafa 5 L',ref:'QU-BRISSOL',p:null,s:[]},
 {id:74,cat:'quim',e:'🧪',img:'img/kenex-pl-planchas.webp',n:'Desengrasante planchas Kenex PL Eco-P',f:'Garrafa 5 L',ref:'QU-KENEXPL',p:null,s:[]},
 {id:75,cat:'quim',e:'🧪',img:'img/detergente-lejia-elche.webp',n:'Detergente con lejía El Ché',f:'Botella 2 L',ref:'QU-DETLEJ2',p:null,s:[]},
 {id:76,cat:'quim',e:'🧴',img:'img/nacar-d-jabon-manos.webp',n:'Jabón de manos blanco Nacar-D',f:'Garrafa 5 L',ref:'QU-NACARD',p:null,s:[]},
 {id:77,cat:'quim',e:'🧪',img:'img/nettion-manzana.webp',n:'Limpiador general neutro Nettion manzana',f:'Garrafa 5 L',ref:'QU-NETTION',p:null,s:[]},
 {id:78,cat:'quim',e:'🧪',img:'img/brillasuelos-codina.webp',n:'Brillasuelos Codina lavanda',f:'Garrafa 5 L',ref:'QU-BRILLAS',p:null,s:[]},
 {id:79,cat:'quim',e:'📦',img:'img/lejia-3x5.webp',n:'Lejía total desinfección',f:'Caja 3 × 5 L',ref:'QU-LEJ3X5',p:null,s:[]},
 {id:80,cat:'quim',e:'🧪',img:'img/defort-desincrustante.webp',n:'Desincrustante enérgico Defort Eco-P',f:'Garrafa 5 L',ref:'QU-DEFORT',p:null,s:[]},
 {id:81,cat:'quim',e:'🧪',img:'img/kenex-desengrasante.webp',n:'Desengrasante general Kenex Eco-P',f:'Garrafa 5 L',ref:'QU-KENEX',p:null,s:[]},
 {id:82,cat:'quim',e:'🧪',img:'img/pasion-fregasuelos.webp',n:'Fregasuelos Pasión',f:'Garrafa 5 L',ref:'QU-PASION',p:null,s:[]},
 {id:83,cat:'quim',e:'🧪',img:'img/bacteriol-desinfectante.webp',n:'Desinfectante multiusos Bacteriol sin lejía',f:'Garrafa 5 L',ref:'QU-BACTER',p:null,s:[]},
 {id:84,cat:'quim',e:'🧪',img:'img/limpiador-limon.webp',n:'Fregasuelos neutro limón',f:'Garrafa 5 L',ref:'QU-LIMON',p:null,s:[]},
 {id:85,cat:'quim',e:'🧪',img:'img/amoniaco-elche.webp',n:'Amoniaco normal El Ché',f:'Botella 2 L',ref:'QU-AMON2',p:null,s:[]},
 {id:86,cat:'quim',e:'🧪',img:'img/nico-lavavajillas.webp',n:'Lavavajillas manual ultra concentrado Nico',f:'Garrafa 5 L',ref:'QU-NICO',p:null,s:[]},
 {id:87,cat:'quim',e:'🧪',img:'img/briliant-abrillantador.webp',n:'Abrillantador lavavajillas aguas duras Briliant',f:'Garrafa 5 L',ref:'QU-BRILIANT',p:null,s:[]},
 {id:88,cat:'quim',e:'🧪',img:'img/fairy-professional.webp',n:'Lavavajillas Fairy Professional Regular',f:'Garrafa 5 L',ref:'QU-FAIRY',p:null,s:[]},
 {id:89,cat:'quim',e:'🌸',img:'img/ambientador-pa031.webp',n:'Ambientador manzana',f:'Garrafa 5 L',ref:'PA031',p:null,s:[]},
 {id:90,cat:'quim',e:'🧪',img:'img/dermak-vajillas-automaticas.webp',n:'Detergente vajillas automáticas aguas duras Dermak',f:'Garrafa 6 kg',ref:'QU-DERMAK',p:null,s:[]},
 {id:91,cat:'quim',e:'🧴',img:'img/jabon-manos-chicle.webp',n:'Jabón de manos chicle',f:'Garrafa 5 L',ref:'QU-JABCHI',p:null,s:[]},
 // Cristalería: precio y descripción pendientes
 {id:100,cat:'cris',e:'🥃',img:'img/vaso-chiquito-20.webp',n:'Vaso chiquito 20 cl Premium Glass',f:'Caja 12 uds · vidrio tensionado',ref:'MPPG220012',p:null,s:[]},
 {id:101,cat:'cris',e:'🥛',img:'img/vaso-pinta-36.webp',n:'Vaso Pinta 36 cl Arcoroc',f:'Caja 12 uds · 85 × 88 mm',ref:'1005506',p:null,s:[]},
 {id:102,cat:'cris',e:'🥛',img:'img/vaso-sidra-maxi-50.webp',n:'Vaso Sidra Maxi 50 cl Vicrila',f:'Caja 12 uds · templado',ref:'V0386',p:null,s:[]},
 {id:103,cat:'cris',e:'🥃',img:'img/chupito-cok-48.webp',n:'Vaso chupito CoK 4,8 cl',f:'Pack 6 uds',ref:'CR-COK48',p:null,s:[]},
 {id:104,cat:'cris',e:'🥃',img:'img/vaso-colombia-11.webp',n:'Vaso Colombia 11 cl Vicrila',f:'Caja 12 uds',ref:'CR-COLOM11',p:null,s:[]},
 {id:105,cat:'cris',e:'🥃',img:'img/vaso-clasico-11.webp',n:'Vaso clásico 11 cl Premium Glass',f:'Caja 24 uds · vidrio tensionado',ref:'MPPG220615',p:null,s:[]},
 {id:106,cat:'cris',e:'🥃',img:'img/vaso-saboya-11.webp',n:'Vaso Saboya 11 cl Bormioli Rocco',f:'Caja 6 uds · vidrio templado',ref:'CR-SABOYA11',p:null,s:[]},
 {id:107,cat:'cris',e:'🍸',img:'img/copa-ibiza-63.webp',n:'Copa combinado Ibiza 63 cl Premium Glass',f:'Caja 6 uds',ref:'MPPPG210601',p:null,s:[]},
 {id:108,cat:'cris',e:'🍷',img:'img/copa-sumiller-42.webp',n:'Copa Sumiller 42 cl Vintia',f:'Caja 6 uds',ref:'CR-SUMIL42',p:null,s:[]},
 // Desechables (agrupados: vasos, tapas, envases, bolsas alimentarias, bolsas de asa, bolsas de basura). Precio pendiente
 {id:120,cat:'desc',e:'☕',img:'img/vaso-papel-4oz.webp',n:'Vaso de papel Standard 4 oz',f:'Paquete 50 uds',ref:'GVASCP080Z',p:null,s:[]},
 {id:121,cat:'desc',e:'☕',img:'img/vaso-papel-8oz.webp',n:'Vaso de papel Standard 8 oz',f:'Paquete 50 uds',ref:'CSM-008007',p:null,s:[]},
 {id:122,cat:'desc',e:'☕',img:'img/vaso-papel-vending.webp',n:'Vaso de papel vending 7 oz',f:'Paquete 50 uds · 200 ml',ref:'MNAC200PS',p:null,s:[]},
 {id:138,cat:'desc',e:'☕',img:'img/vaso-papel-vending.webp',n:'Vaso de papel vending 4 oz',f:'Paquete 50 uds · 100 ml',ref:'MNAC100PS-V',p:null,s:[]},
 {id:123,cat:'desc',e:'⚪',img:'img/tapa-travel-70.webp',n:'Tapa travel blanca económica Ø 70 mm',f:'Paquete 100 uds',ref:'MNAC100PS',p:null,s:[]},
 {id:124,cat:'desc',e:'⚪',img:'img/tapa-travel-ps-80.webp',n:'Tapa travel PS blanca económica Ø 80 mm',f:'Paquete 100 uds',ref:'DS-TAPA80',p:null,s:[]},
 {id:125,cat:'desc',e:'⚪',img:'img/tapas-blancas-vaso.webp',n:'Tapas blancas para vaso',f:'Paquete',ref:'DS-TAPAS',p:null,s:[]},
 {id:126,cat:'desc',e:'🥡',img:'img/envase-ovalado-500.webp',n:'Envase ovalado tapa bisagra PP 500 cc',f:'Paquete 50 uds',ref:'PPFOV000107',p:null,s:[]},
 {id:127,cat:'desc',e:'🥡',img:'img/envase-ovalado-750.webp',n:'Envase ovalado tapa bisagra PP 750 cc',f:'Paquete 50 uds',ref:'EP98000109',p:null,s:[]},
 {id:128,cat:'desc',e:'🛍️',img:'img/bolsa-alimentaria-15x30.webp',n:'Bolsa alimentaria Adeplast 15×30 / 15×35 cm',f:'Paquete',ref:'DS-ADE1530',p:null,s:[]},
 {id:129,cat:'desc',e:'🛍️',img:'img/bolsa-alimentaria-27x35.webp',n:'Bolsa alimentaria Adeplast 27×35 cm',f:'Paquete',ref:'DS-ADE2735',p:null,s:[]},
 {id:130,cat:'desc',e:'🛍️',img:'img/bolsa-asa-30x40.webp',n:'Bolsa asa blanca Nevaplast 30×40',f:'Paquete 1 kg',ref:'DS-NEVA3040',p:null,s:[]},
 {id:131,cat:'desc',e:'🛍️',img:'img/bolsa-camiseta-50x70.webp',n:'Bolsa camiseta block blanca reciclada 50×70 cm',f:'Paquete 1 kg',ref:'DS-CAM5070',p:null,s:[]},
 {id:132,cat:'desc',e:'🛍️',img:'img/bolsa-domestica-50x70.webp',n:'Bolsa doméstica block blanca reciclada resistente 50×70 cm',f:'Paquete 1 kg',ref:'DS-DOM5070',p:null,s:[]},
 {id:133,cat:'desc',e:'🛍️',img:'img/bolsa-kraft-asa.webp',n:'Bolsa kraft asa plana 28×17×28',f:'Paquete 50 uds',ref:'DS-KRAFT',p:null,s:[]},
 {id:134,cat:'desc',e:'🗑️',img:'img/bolsa-basura-ite-10l.webp',n:'Bolsas de basura Ite 10 L · 39×40 cm',f:'Rollo 30 uds',ref:'DS-ITE10',p:null,s:[]},
 {id:135,cat:'desc',e:'🗑️',img:'img/bolsa-basura-binbag-30l.webp',n:'Bolsas de basura Binbag 30 L',f:'Rollo 15 uds · 50 % reciclado',ref:'DS-BINBAG30',p:null,s:[]},
 {id:136,cat:'desc',e:'🗑️',img:'img/bolsa-basura-eliot-50l.webp',n:'Bolsa de basura autocierre Eliot 50 L',f:'Rollo 15 uds',ref:'DS-ELIOT50',p:null,s:[]},
 {id:137,cat:'desc',e:'🗑️',img:'img/saco-basura-85x105.webp',n:'Saco de basura Di-élite Host Extra 85×105',f:'Rollo 10 uds · autocierre',ref:'DS-DIEL85',p:null,s:[]},
];
P.forEach(function(p){p.base=p.p});
try{var o=JSON.parse(localStorage.getItem('sh-catalogo')||'{}');P.forEach(function(p){var x=o[p.id];if(x){if(x.p!=null)p.p=x.p;p.out=!!x.out}})}catch(e){}
// Pedidos de ejemplo del cliente de la demo (Bar La Lonja)
// Precios de ejemplo (sin IVA) con los que se hicieron estos pedidos de demostración
var PRECIOS_DEMO={34:22.50,40:18.90,88:21.40,79:9.60,41:31.80,78:7.90,107:19.20,101:16.80,57:6.40,59:3.90};
function pd(it){var o={};it.forEach(function(x){o[x[0]]=PRECIOS_DEMO[x[0]]});return o}
var ORDERS=[
 {n:'SH-25841',d:'17 nov',st:'reparto',items:[[34,2],[40,3],[88,1]]},
 {n:'SH-25602',d:'6 nov',st:'ok',items:[[79,2],[41,1],[57,4]]},
 {n:'SH-25377',d:'22 oct',st:'ok',items:[[107,2],[101,1],[78,3]]}
];
ORDERS.forEach(function(o){o.precios=pd(o.items)});
window.SH_DATA={CATS:CATS,P:P,ORDERS:ORDERS,PRECIOS_DEMO:PRECIOS_DEMO};
})();
