// Demo estática: não há backend real por trás deste build.
// Este shim intercepta chamadas de API e responde com dados de exemplo
// capturados de uma execução real do backend (Express + Postgres), para
// que o dashboard mostre uma demonstração fiel e funcional sem depender
// de um servidor ao vivo.
(function () {
  var MOCKS = {"/api/dashboard": {"revenue": 0, "pending": 7050, "expenses": 1319.7, "invoiceCount": 6, "monthlyRevenue": [{"month": "Mar", "value": 4200}, {"month": "Abr", "value": 5800}, {"month": "Mai", "value": 5100}, {"month": "Jun", "value": 7300}, {"month": "Jul", "value": 6800}, {"month": "Ago", "value": 6200}]}, "/api/activity": [{"id": 1, "type": "invoice", "title": "Nota fiscal emitida", "detail": "NFS-2026-0046 para Pet Shop Amigo Fiel", "time": "há 2 horas"}, {"id": 2, "type": "payment", "title": "Pagamento recebido", "detail": "R$ 4.800,00 de Clínica OdontoVida", "time": "há 5 horas"}, {"id": 3, "type": "quote", "title": "Orçamento aceito", "detail": "Academia Corpo & Forma aprovou vídeo institucional", "time": "ontem"}, {"id": 4, "type": "client", "title": "Novo cliente cadastrado", "detail": "Pet Shop Amigo Fiel", "time": "há 2 dias"}, {"id": 5, "type": "expense", "title": "Despesa registrada", "detail": "Assinatura Adobe Creative Cloud - R$ 249,90", "time": "há 3 dias"}], "/api/compliance": {"currentYear": 2026, "annualRevenue": 14350, "annualLimit": 81000, "annualLimitLabel": "R$ 81 mil (referência atual)", "employeeCount": 0, "employeeLimit": 1, "otherCnpjsRevenue": 0, "autonomousRevenue": 0, "invoicesRequiredFrom": "2027-01-01", "ibsCbsRequiredFrom": "2027-01-01", "dasFixedMonthly": true, "ibsCbsRegularApportionment": false}, "/api/nfse/status": {"configured": false, "environment": "production", "municipalityCode": "3106200", "officialDocsUrl": "https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica", "message": "A emissão oficial aguarda os dados do município e os segredos do certificado A1.", "missingConfiguration": ["certificado A1 configurado como segredo", "chave privada A1 configurada como segredo"]}, "/api/nfse/parameters": {"error": "A emissão oficial aguarda os dados do município e os segredos do certificado A1.", "missingConfiguration": ["certificado A1 configurado como segredo", "chave privada A1 configurada como segredo"]}, "/api/clients": [{"id": 4, "name": "Academia Corpo & Forma", "document": "33.221.100/0001-44", "email": "adm@corpoforma.com.br", "city": "Nova Lima", "invoices": 1, "total": 1500}, {"id": 2, "name": "Clínica OdontoVida", "document": "12.987.654/0001-22", "email": "financeiro@odontovida.com.br", "city": "Contagem", "invoices": 1, "total": 4800}, {"id": 3, "name": "Loja Modas Bella", "document": "98.765.432/0001-33", "email": "bella@modasbella.com.br", "city": "Belo Horizonte", "invoices": 1, "total": 2100}, {"id": 1, "name": "Padaria Pão Dourado", "document": "45.123.456/0001-10", "email": "contato@paodourado.com.br", "city": "Belo Horizonte", "invoices": 1, "total": 3200}, {"id": 6, "name": "Pet Shop Amigo Fiel", "document": "77.665.544/0001-66", "email": "contato@amigofiel.com.br", "city": "Betim", "invoices": 1, "total": 1890}, {"id": 5, "name": "Restaurante Sabor Mineiro", "document": "55.443.322/0001-55", "email": "gerencia@sabormineiro.com.br", "city": "Belo Horizonte", "invoices": 1, "total": 2750}], "/api/invoices": [{"id": 3, "number": "NFS-2026-0043", "client": "Loja Modas Bella", "service": "Catálogo digital de produtos", "amount": 2100, "issueDate": "2026-06-10", "dueDate": "2026-06-25", "status": "processing", "code": "1.07", "governmentKey": "BH2026061000043", "ibsCbsStatus": "not_required"}, {"id": 4, "number": "NFS-2026-0044", "client": "Academia Corpo & Forma", "service": "Material de marketing mensal", "amount": 1500, "issueDate": "2026-06-12", "dueDate": "2026-06-27", "status": "processing", "code": "1.07", "governmentKey": "BH2026061200044", "ibsCbsStatus": "not_required"}, {"id": 6, "number": "NFS-2026-0046", "client": "Pet Shop Amigo Fiel", "service": "Logo e embalagens", "amount": 1890, "issueDate": "2026-06-15", "dueDate": "2026-06-30", "status": "draft", "code": "1.07", "ibsCbsStatus": "not_required"}, {"id": 1, "number": "NFS-2026-0041", "client": "Padaria Pão Dourado", "service": "Identidade visual completa", "amount": 3200, "issueDate": "2026-06-02", "dueDate": "2026-06-17", "status": "authorized", "code": "1.07", "governmentKey": "BH2026060200041", "ibsCbsStatus": "not_required"}, {"id": 2, "number": "NFS-2026-0042", "client": "Clínica OdontoVida", "service": "Redesign de site institucional", "amount": 4800, "issueDate": "2026-06-05", "dueDate": "2026-06-20", "status": "authorized", "code": "1.07", "governmentKey": "BH2026060500042", "ibsCbsStatus": "not_required"}, {"id": 5, "number": "NFS-2026-0045", "client": "Restaurante Sabor Mineiro", "service": "Cardápio digital e placas", "amount": 2750, "issueDate": "2026-05-20", "dueDate": "2026-06-04", "status": "processing", "code": "1.07", "governmentKey": "BH2026052000045", "ibsCbsStatus": "not_required"}], "/api/receipts": [{"id": 4, "number": "REC-2026-094", "client": "Academia Corpo & Forma", "description": "Mensalidade de marketing - Junho", "amount": 1500, "date": "2026-06-12", "status": "pending"}, {"id": 1, "number": "REC-2026-091", "client": "Padaria Pão Dourado", "description": "Sinal de 50% - Identidade visual", "amount": 1600, "date": "2026-05-28", "status": "paid"}, {"id": 2, "number": "REC-2026-092", "client": "Clínica OdontoVida", "description": "Pagamento integral - Redesign site", "amount": 4800, "date": "2026-06-05", "status": "paid"}, {"id": 3, "number": "REC-2026-093", "client": "Loja Modas Bella", "description": "Sinal de 50% - Catálogo digital", "amount": 1050, "date": "2026-06-10", "status": "paid"}], "/api/quotes": [{"id": 1, "number": "ORC-2026-018", "client": "Restaurante Sabor Mineiro", "service": "Fotografia profissional de pratos", "amount": 1800, "validUntil": "2026-07-10", "status": "sent"}, {"id": 2, "number": "ORC-2026-019", "client": "Pet Shop Amigo Fiel", "service": "Gestão de redes sociais - 3 meses", "amount": 2700, "validUntil": "2026-07-15", "status": "draft"}, {"id": 3, "number": "ORC-2026-020", "client": "Academia Corpo & Forma", "service": "Vídeo institucional", "amount": 3500, "validUntil": "2026-06-30", "status": "approved"}], "/api/payments": [{"id": 3, "description": "NFS-2026-0045 - Cardápio digital", "client": "Restaurante Sabor Mineiro", "amount": 2750, "dueDate": "2026-06-04", "status": "late", "method": "pix"}, {"id": 1, "description": "NFS-2026-0043 - Catálogo digital (50%)", "client": "Loja Modas Bella", "amount": 1050, "dueDate": "2026-06-25", "status": "pending", "method": "pix"}, {"id": 2, "description": "NFS-2026-0044 - Material de marketing", "client": "Academia Corpo & Forma", "amount": 1500, "dueDate": "2026-06-27", "status": "pending", "method": "boleto"}, {"id": 4, "description": "ORC-2026-020 - Vídeo institucional (sinal)", "client": "Academia Corpo & Forma", "amount": 1750, "dueDate": "2026-07-05", "status": "pending", "method": "transferencia"}], "/api/expenses": [{"id": 6, "description": "Banco de imagens - licença anual", "category": "Software", "amount": 89.9, "date": "2026-06-15"}, {"id": 5, "description": "Combustível - visitas a clientes", "category": "Transporte", "amount": 220, "date": "2026-06-12"}, {"id": 4, "description": "Notebook - parcela", "category": "Equipamento", "amount": 450, "date": "2026-06-10"}, {"id": 2, "description": "Internet fibra 500MB", "category": "Infraestrutura", "amount": 129.9, "date": "2026-06-05"}, {"id": 3, "description": "Contador - mensalidade", "category": "Contabilidade", "amount": 180, "date": "2026-06-05"}, {"id": 1, "description": "Assinatura Adobe Creative Cloud", "category": "Software", "amount": 249.9, "date": "2026-06-01"}], "/api/settings": {"businessName": "Estúdio Criativo Mano Design", "ownerName": "Fernando Mano", "document": "12.345.678/0001-90", "email": "fernando@manodesign.com.br", "city": "Belo Horizonte", "taxRegime": "MEI", "serviceCode": "1.07", "autoEmail": true, "municipalityCode": "3106200", "nfseEnvironment": "production", "employeeCount": 0, "otherCnpjsRevenue": 0, "autonomousRevenue": 0}};

  function findMock(pathname) {
    // match exato primeiro
    if (MOCKS[pathname]) return MOCKS[pathname];
    // tenta casar prefixo para rotas com parâmetros (ex: /api/clients/5)
    var keys = Object.keys(MOCKS).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < keys.length; i++) {
      if (pathname.indexOf(keys[i]) === 0) return MOCKS[keys[i]];
    }
    return null;
  }

  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    var method = ((init && init.method) || "GET").toUpperCase();

    if (url.indexOf("/api/") === -1) {
      return realFetch(input, init);
    }

    var pathname;
    try {
      pathname = new URL(url, window.location.href).pathname;
    } catch (e) {
      pathname = url;
    }
    // remove o subpath do GitHub Pages, mantendo só a partir de /api/
    var apiIdx = pathname.indexOf("/api/");
    if (apiIdx !== -1) pathname = pathname.slice(apiIdx);

    if (method === "GET") {
      var data = findMock(pathname);
      if (data !== null) {
        return Promise.resolve(
          new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
        );
      }
      return Promise.resolve(
        new Response(JSON.stringify({ error: "Não disponível na demo estática" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        })
      );
    }

    // POST/PATCH/DELETE: demo estática não persiste, mas simula sucesso
    // para que a interface reaja normalmente (fecha modal, mostra toast, etc).
    return Promise.resolve(
      new Response(JSON.stringify({ ok: true, demo: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
  };
})();
