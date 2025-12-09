import { MercadoPagoConfig } from "mercadopago";

const mercadoPagoConfig = (): MercadoPagoConfig | null => {
  const MERCADO_PAGO_TOKEN = process.env.MERCADO_PAGO_TOKEN;

  if (!MERCADO_PAGO_TOKEN) {
    return null; 
  }

  return new MercadoPagoConfig({ accessToken: MERCADO_PAGO_TOKEN });
};

export default mercadoPagoConfig;