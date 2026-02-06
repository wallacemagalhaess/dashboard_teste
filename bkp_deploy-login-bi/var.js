// Enviar e-mail usando o FormSubmit

// --- * T E S T E * --- \\
var email_para_envio = "andressa.machado@rioonibus.com"

// --- * P R O D U Ç Ã O * --- \\
// var email_para_envio = "area.tecnica@rioonibus.com"


partial_link = "&filterPaneEnabled=false&navContentPaneEnabled=false"

var links_desktop = {
    "capa": "https://app.powerbi.com/reportEmbed?reportId=2fa0d954-c733-454b-9687-1a09d331285f&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "resumo": "https://app.powerbi.com/reportEmbed?reportId=15c45885-b093-4895-ad58-4f2dbd3aeb0f&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "manual": "Manual_Dashbard_ÁreaTénica_v2.pdf",

    // Consórcios
    "consorcios.frota": "https://app.powerbi.com/reportEmbed?reportId=f7a09fcd-e984-416a-bd63-82e7befd6275&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "consorcios.meio_ambiente": "https://app.powerbi.com/reportEmbed?reportId=9cab3035-16de-4ef3-ac8c-32db386382ea&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "consorcios.rdo": "https://app.powerbi.com/reportEmbed?reportId=caf3d296-8df4-4f77-b5fc-f87a327e98e7&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "consorcios.seguranca_faleonibus": "https://app.powerbi.com/reportEmbed?reportId=c5c58385-e9ed-4b7e-bcb6-4f917671c6cf&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "consorcios.subsidio": "https://app.powerbi.com/reportEmbed?reportId=4cd0989d-4ccf-4979-ba8d-d5ff3f7473b4&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    
    // Empresas
    "empresas.rdo_evolutivo": "https://app.powerbi.com/reportEmbed?reportId=1db3c086-deac-4f29-8e5e-12de025bd9ae&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    
    // Operação
    "operacao.servico_gps_x_validador":"https://app.powerbi.com/reportEmbed?reportId=5ebdae16-3d4c-4d99-a1d8-63841d73dafa&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "operacao.tecnologia_planejada_x_operada": "https://app.powerbi.com/reportEmbed?reportId=e29b37d1-5124-4462-abdc-7e3d0aae0b5b&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "operacao.carros_nao_identificados": "https://app.powerbi.com/reportEmbed?reportId=dd0ebd27-8104-4ec2-906e-11cf1da92dd3&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "operacao.planejamento_demanda": "https://app.powerbi.com/reportEmbed?reportId=b1626d14-e9a3-4938-8375-1ff2229afd23&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "operacao.temperatura_viagem":"https://app.powerbi.com/reportEmbed?reportId=2543bd32-97d0-4b83-a6d6-c1d26c15599a&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    
    "operacao.temperatura_comparativo": "https://app.powerbi.com/reportEmbed?reportId=811cf035-2b0f-4ae0-bb7f-80938c4d0c68&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,

    // Cadastro
    "cadastro.ordem_de_servico": "https://app.powerbi.com/reportEmbed?reportId=47461973-cdc4-4f69-bb35-fae50e92667d&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "cadastro.intervalo_viagens": "https://app.powerbi.com/reportEmbed?reportId=bab6c808-8a4e-4db9-95ea-bd0da094e46b&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "cadastro.fiscalizacao_lacre": "https://app.powerbi.com/reportEmbed?reportId=f74c3a34-0b7d-4efe-9b10-08fea8301b00&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "tecnologia_planejada_por_servico": "https://app.powerbi.com/reportEmbed?reportId=8a5440cb-967b-4f2e-91ee-63c0ccbca13a&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,

    // IQT
    "iqt.iqt":"https://app.powerbi.com/reportEmbed?reportId=5e1d21d7-0dd1-4db9-af68-0768fbbd7db4&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "iqt.ia":"https://app.powerbi.com/reportEmbed?reportId=15b8654a-2287-4450-aced-86978d8d8ceb&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "iqt.iac":"https://app.powerbi.com/reportEmbed?reportId=139fc326-2f4b-49ef-af03-5965c010a572&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "iqt.ifpa":"https://app.powerbi.com/reportEmbed?reportId=88c61aa1-c154-44dc-b575-32e99a0a7e90&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "iqt.imf":"https://app.powerbi.com/reportEmbed?reportId=c42d67cf-27b2-47ba-90d8-87a221b20187&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "iqt.reclamacoes":"https://app.powerbi.com/reportEmbed?reportId=c7839f87-9f29-4626-8164-35d9a4da3637&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    
    // Jaé
    "jae.jae_transacoes_validador":"https://app.powerbi.com/reportEmbed?reportId=2c8d8833-4548-4b9f-a07d-3d3fd4a473ee&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    "jae.evolutivo_passageiros_receita":"https://app.powerbi.com/reportEmbed?reportId=64c626bf-8c8d-4fd6-9de6-1c57594074cf&autoAuth=true&ctid=423aedb9-da1f-4bab-b1a9-20f25b01a7fc" + partial_link,
    
    "sair": "https://login.microsoftonline.com/common/oauth2/logout",
    // "sair": "https://login.microsoftonline.com/common/oauth2/logout?post_logout_redirect_uri=http://127.0.0.1:5500/index.html",
}

function loadDashboardIframe(key) {

    var dashboardIframe = document.getElementById("dashboard-iframe");
    var manualIframe = document.getElementById("manual-iframe");

    // carrega o dashboard
    dashboardIframe.src = links_desktop[key];

    // por padrão, limpa o manual
    if (manualIframe) {
        manualIframe.src = "";
        manualIframe.style.display = "none";
    }

    // remove botão existente
    var botaoExistente = document.getElementById("btn-ir-temp");
    if (botaoExistente) botaoExistente.remove();

    var footerButtons = document.getElementById("footer-buttons");

    // botão temperatura
    if (key === "operacao.temperatura_viagem") {
        var btn = document.createElement("button");
        btn.id = "btn-ir-temp";
        btn.textContent = "Comparativo Temperatura Viagem";
        btn.style.fontSize = "12px";
        btn.style.padding = "8px 14px";

        btn.onclick = function () {
            loadDashboardIframe("operacao.temperatura_comparativo");
        };

        footerButtons.appendChild(btn);
    }

    if (key === "operacao.temperatura_comparativo") {
        var btn = document.createElement("button");
        btn.id = "btn-ir-temp";
        btn.textContent = "Temperatura Viagem";
        btn.style.fontSize = "12px";
        btn.style.padding = "8px 14px";

        btn.onclick = function () {
            loadDashboardIframe("operacao.temperatura_viagem");
        };

        footerButtons.appendChild(btn);
    }

    // SE FOR CAPA, MOSTRA O MANUAL ABAIXO
    if (key === "capa" && manualIframe) {
        manualIframe.src = "Manual_Dashbard_ÁreaTénica_v2.pdf";
        manualIframe.style.display = "block";
    }
}

// carga inicial
loadDashboardIframe("operacao.temperatura_viagem");
