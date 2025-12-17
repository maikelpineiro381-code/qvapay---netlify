// netlify/functions/ipn.js
exports.handler = async (event, context) => {
  const data = JSON.parse(event.body);

  if(data.status === "completed"){
    await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: "@TuCanalDeStickers",
        text: `✅ Pago confirmado\nFactura: ${data.invoice_id}\nMonto: ${data.amount}\nPack: ${data.packId}`
      })
    });
  }

  return { statusCode: 200, body: "OK" };
};
