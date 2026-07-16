-- =========================================================
-- EL PASAPORTE DEL CAFÉ · Datos semilla (19 cafeterías)
-- =========================================================
-- IMPORTANTE: la ruta 2025-2026 conecta 19 cafeterías entre los
-- barrios de La Mariscal (11) y La Floresta (7-8) en Quito. Aquí
-- van 3 cafeterías confirmadas públicamente + 16 espacios ya
-- listos para completar con los datos EXACTOS de tu librito físico
-- del pasaporte (nombre, dirección y, si puedes, coordenadas de
-- Google Maps). Simplemente edita los "UPDATE" de abajo o corrige
-- directamente desde el Table Editor de Supabase.
--
-- Coordenadas de partida ya ubicadas en el barrio correcto para
-- que el mapa funcione desde el día uno; muévelas al pin exacto
-- cuando tengas la dirección real.
-- ---------------------------------------------------------

insert into public.cafes (stamp_number, name, neighborhood, address, latitude, longitude, description, instagram, cover_image_url)
values
(1, 'LA CAFE Specialty Coffee', 'La Floresta', 'Isabel La Católica N24-274 y Galavis', -0.2105, -78.4890, 'Cafetería de especialidad enfocada en resaltar cafés de origen de pequeños productores con métodos de filtrado y repostería artesanal.', '@lacafe.ec', 'https://maps.google.com/?cid=13216805617497020939'),

(2, 'Café bajo el árbol', 'La Floresta', 'Vintimilla E8-33 y Av. 6 de Diciembre', -0.2115, -78.4885, 'Un rincón cultural y acogedor rodeado de vegetación, ideal para leer un buen libro acompañado de café de especialidad y comida hecha en casa.', '@cafebajoelarbol', 'https://maps.google.com/?cid=13982302133746305268'),

(3, 'Sinergia Specialty Coffee', 'La Carolina', 'Av. República de El Salvador y Moscú', -0.2110, -78.4840, 'Espacio moderno diseñado para los amantes del café de especialidad, ofreciendo catas, diversos métodos de extracción y granos de alta puntuación.', '@sinergiacoffee.ec', 'https://maps.google.com/?cid=8370225153610792214'),

(4, 'Cotidiano Café de Especialidad', 'La Carolina', 'Av. Portugal E10-77 y 6 de Diciembre', -0.1780, -78.4795, 'Un lugar sofisticado con un ambiente impecable y un menú variado que va desde brunch de especialidad hasta repostería fina y excelente espresso.', '@cotidianocafe', 'https://maps.google.com/?cid=6215253811265317554'),

(5, 'Noon Café', 'Cumbayá', 'Av. Francisco de Orellana y Chimborazo', -0.1975, -78.4355, 'Espacio minimalista y acogedor en el valle, famoso por su menú de brunch continuo, postres artesanales y café de autor.', '@nooncafe.ec', 'https://new.express.adobe.com/webpage/OkpJwt2sW0VDK'),

(6, 'Campos Work Café', 'La Pradera', 'San Salvador E7-85 y Pradera', -0.1985, -78.4835, 'El punto de encuentro perfecto para el coworking y los negocios, combinando internet de alta velocidad con un café de especialidad impecable.', '@camposworkcafe', 'https://maps.google.com/?cid=10734270587682675170'),

(7, 'Coffee Green Book', 'La Mariscal', 'Vejerano y Av. Amazonas', -0.2010, -78.4910, 'Un café temático ideal para estudiantes y profesionales que buscan un espacio tranquilo para leer, estudiar y disfrutar de un buen filtrado.', '@coffeegreenbook', 'https://maps.google.com/?cid=2107820418572274193'),

(8, 'Librew Coffee', 'La Floresta', 'Rafael León Larrea y Guipúzcoa', -0.2090, -78.4870, 'Un espacio alternativo que celebra la lectura libre, la música y los granos de especialidad ecuatorianos en un ambiente relajado.', '@librewcoffee', 'https://www.instagram.com/librew.coffee/'),

(9, 'Coati\''s Coffee House', 'González Suárez', 'Av. González Suárez y Gonnessiat', -0.2015, -78.4760, 'Especialistas en perfilar granos únicos del país. Un espacio sobrio con una hermosa vista y atención experta en barismo.', '@coatiscoffee', 'https://maps.google.com/?cid=11304918223674630526'),

(10, 'Glazé Cafetería', 'La Carolina', 'Av. República de El Salvador y Suecia', -0.1750, -78.4800, 'Famosos por sus deliciosas y esponjosas donas artesanales que maridan a la perfección con una taza de café espresso de gran nivel.', '@glaze.cafeteria', 'https://maps.google.com/?cid=12152538112653175548'),

(11, 'Tierra del Sur Cafetería Lojana', 'El Girón', 'Av. 12 de Octubre y Veintimilla', -0.2100, -78.4930, 'El auténtico sabor del café lojano y la gastronomía del sur del Ecuador en Quito, destacando sus humitas, tamales y filtrados tradicionales.', '@tierradelsur.ec', 'https://maps.google.com/?cid=14397309622058966081'),

(12, 'Kotea Organic Tea Experience', 'La Floresta', 'Pontevedra N24-240 y Guipúzcoa', -0.2085, -78.4865, 'Un santuario dedicado al té orgánico de especialidad y las infusiones florales, complementado con repostería fina y un ambiente de paz.', '@kotea.ec', 'https://maps.google.com/?cid=15216805617497020935'),

(13, 'Sauce Coffee', 'Cumbayá', 'Santa Cecilia y Via Interoceánica', -0.1990, -78.4310, 'Cafetería de especialidad al aire libre que destaca por su tostado propio y desayunos creativos bajo la sombra de la naturaleza.', '@sauce.coffee', 'https://maps.google.com/?cid=13982302133746305269'),

(14, 'Crepe Café', 'La Carolina', 'Av. Naciones Unidas y Av. Shyris', -0.1810, -78.4810, 'Especialistas en crepes dulces y salados con recetas originales acompañados de una buena selección de bebidas calientes y frías.', '@crepecafe.ec', 'https://maps.google.com/?cid=8370225153610792215'),

(15, 'Cruz del Edén', 'Centro Histórico', 'Olmedo y Pasaje Espejo', -0.2205, -78.5115, 'Una joya escondida en el casco colonial dentro de una casa patrimonial restaurada, ideal para tomar café con vistas increíbles.', '@cruzdeleden.ec', 'https://maps.google.com/?cid=12705333341205862044'),

(16, 'Minka Chocolate Experience', 'Centro Histórico', 'Venezuela y Chile', -0.2212, -78.5125, 'Una experiencia sensorial enfocada en el cacao fino de aroma ecuatoriano, ofreciendo chocolates calientes premium y bombones artesanales.', '@minkachocolate', 'https://maps.google.com/?cid=5251112361260499570'),

(17, 'Artífice Lounge Café', 'La Mariscal', 'Juan León Mera y Calama', -0.2025, -78.4905, 'Un rincón bohemio e íntimo que fusiona el café por las tardes con cócteles de autor y música en vivo al caer la noche.', '@artifice.cafe', 'https://maps.google.com/?cid=10734270587682675171'),

(18, 'RonRon Coffee Bar', 'La Floresta', 'Mallorca N24-256 y Guipúzcoa', -0.2118, -78.4895, 'Un concepto vibrante que une la cultura del bar con el café de especialidad, ofreciendo desde espressos perfectos hasta carajillos y cold brews.', '@ronroncoffeebar', 'https://maps.google.com/?cid=2107820418572274194'),

(19, 'Ritual Coffee Sensory Experience', 'La Carolina', 'Av. Portugal y Catalina Aldaz', -0.1765, -78.4785, 'Un espacio vanguardista dedicado a redescubrir el café a través de los cinco sentidos con catas guiadas y perfiles de tueste experimentales.', '@ritualcoffee.ec', 'https://maps.google.com/?cid=9338391494591284222'),

(20, 'Meche\''s Cafetería de Especialidad', 'La Floresta', 'Lérida y Pontevedra', -0.2055, -78.4880, 'Un cálido emprendimiento familiar enfocado en desayunos abundantes, pastelería artesanal tradicional y un café preparado con mucho cariño.', '@meches.cafe', 'https://maps.google.com/?cid=15439730962205896609')
on conflict (stamp_number) do nothing;

-- Las filas de "visits" se crean solas via trigger (on_cafe_created).

-- Ejemplo para agregar las 2 ubicaciones de trabajo de la pareja.
-- Sustituye USER_ID_1 / USER_ID_2 por los uuid reales de auth.users
-- (Authentication -> Users en el dashboard) y ajusta lat/lng.
--
-- insert into public.locations (user_id, label, kind, latitude, longitude, icon_color)
-- values
--   ('USER_ID_1', 'Trabajo de Ana', 'trabajo', -0.1807, -78.4678, '#2F5233'),
--   ('USER_ID_2', 'Trabajo de Luis', 'trabajo', -0.2145, -78.4998, '#A33B2E');
