import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { nombre, email, telefono, empresa, mensaje, servicioInteres } = body;

    // Validación básica
    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { error: 'Nombre, email y mensaje son requeridos' },
        { status: 400 }
      );
    }

    // Obtener información adicional del visitante
    const userAgent = request.headers.get('user-agent') || '';
    const referer = request.headers.get('referer') || '';
    const ip = request.headers.get('x-forwarded-for') ||
               request.headers.get('x-real-ip') ||
               'unknown';

    // Guardar en la base de datos
    const { data, error } = await supabase
      .from('clientes')
      .insert([
        {
          nombre,
          email,
          telefono,
          empresa,
          mensaje,
          servicio_interes: servicioInteres,
          // Datos de tracking
          user_agent: userAgent,
          referer,
          ip_address: ip,
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) {
      console.error('Error al insertar en Supabase:', error);
      return NextResponse.json(
        { error: 'Error al guardar los datos' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Datos guardados exitosamente', data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error en la API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
