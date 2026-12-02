import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    const consent = body.consent === true;

    // Honeypot contra bots
    if (body.website) {
      return NextResponse.json({
        message: "Solicitação recebida.",
      });
    }

    // Validação dos dados
    if (
      !name ||
      name.length > 100 ||
      !email ||
      email.length > 254 ||
      !consent
    ) {
      return NextResponse.json(
        {
          message: "Preencha todos os campos e aceite o consentimento.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          message: "Informe um endereço de e-mail válido.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;

    const listId = Number(process.env.BREVO_LIST_ID);

    if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
      console.error("Configuração do Brevo indisponível.");

      return NextResponse.json(
        {
          message: "Serviço temporariamente indisponível.",
        },
        { status: 503 }
      );
    }

    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email,

        attributes: {
          FIRSTNAME: name,
        },

        listIds: [listId],

        updateEnabled: false,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const error = await response.json().catch(() => null);

      // Resposta genérica para contatos existentes
      if (error?.code === "duplicate_parameter") {
        return NextResponse.json({
          message:
            "Sua solicitação foi recebida. Se você já estiver inscrito, não precisa realizar um novo cadastro.",
        });
      }

      console.error(
        "Erro na integração com Brevo:",
        response.status,
        error?.code
      );

      return NextResponse.json(
        {
          message: "Não foi possível realizar sua inscrição. Tente novamente.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message:
        "Obrigado pelo interesse! Sua inscrição foi registrada com sucesso.",
    });
  } catch {
    return NextResponse.json(
      {
        message: "Ocorreu um erro ao processar sua solicitação.",
      },
      { status: 500 }
    );
  }
}
