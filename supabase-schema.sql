-- Crear tabla de clientes
CREATE TABLE IF NOT EXISTS clientes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefono VARCHAR(50),
  empresa VARCHAR(255),
  mensaje TEXT NOT NULL,
  servicio_interes VARCHAR(255),
  -- Campos de tracking/analytics
  user_agent TEXT,
  referer TEXT,
  ip_address VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para búsquedas más rápidas
CREATE INDEX IF NOT EXISTS idx_clientes_email ON clientes(email);
CREATE INDEX IF NOT EXISTS idx_clientes_created_at ON clientes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_clientes_servicio_interes ON clientes(servicio_interes);

-- Agregar comentarios a las columnas
COMMENT ON TABLE clientes IS 'Tabla para almacenar información de clientes que contactan a través del sitio web';
COMMENT ON COLUMN clientes.nombre IS 'Nombre completo del cliente';
COMMENT ON COLUMN clientes.email IS 'Email de contacto del cliente';
COMMENT ON COLUMN clientes.telefono IS 'Número de teléfono del cliente';
COMMENT ON COLUMN clientes.empresa IS 'Nombre de la empresa del cliente';
COMMENT ON COLUMN clientes.mensaje IS 'Mensaje enviado por el cliente';
COMMENT ON COLUMN clientes.servicio_interes IS 'Servicio en el que está interesado el cliente';
COMMENT ON COLUMN clientes.user_agent IS 'User agent del navegador (para analytics)';
COMMENT ON COLUMN clientes.referer IS 'URL de referencia (para analytics)';
COMMENT ON COLUMN clientes.ip_address IS 'Dirección IP del cliente (para analytics)';

-- Habilitar Row Level Security (RLS)
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;

-- Política: Permitir inserción desde cualquier lado (anónimo)
CREATE POLICY "Permitir inserción pública" ON clientes
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Política: Solo usuarios autenticados pueden leer
-- Nota: Si necesitas un panel de administración, crea un usuario en Supabase
-- y podrás consultar los registros desde el dashboard
CREATE POLICY "Solo autenticados pueden leer" ON clientes
  FOR SELECT
  TO authenticated
  USING (true);
