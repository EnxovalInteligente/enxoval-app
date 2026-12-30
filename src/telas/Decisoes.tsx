import { Link } from 'react-router-dom'
import logo from '../img/logo.png'

// Página "App 2.0: decisões e telas". Atualizar a cada decisão nova.
// status: 'ok' = decidido, 'pend' = pendente, 'prop' = proposta do Claude aguardando a Elisa

type Linha = { status: 'ok' | 'pend' | 'prop'; texto: string }
type Secao = { num: string; titulo: string; estado: string; telas?: { nome: string; para: string }[]; linhas: Linha[] }

const ATUALIZADO = '30/12/2026'

const SECOES: Secao[] = [
  {
    num: '00', titulo: 'Base e hospedagem', estado: 'No ar para teste',
    linhas: [
      { status: 'ok', texto: 'App fora do WordPress, no endereço app.enxovalinteligente.com.br. WordPress fica só para vendas, blog e captura.' },
      { status: 'ok', texto: 'Marcas nos exemplos (30/12): só as parceiras já confirmadas: UpaSlings, Lolly, Maxi-Cosi, Safety 1st, UVline, Lulli for babies e Casulo de Anjo. Descontos, preços, produtos e códigos nas telas de teste são de exemplo.' },
      { status: 'ok', texto: 'Hospedagem na Vercel (conta da Elisa) e código no GitHub (enxoval-app). No ar desde 16/12 em enxoval-app-navy.vercel.app; cada mudança publica sozinha.' },
      { status: 'ok', texto: 'Mesmo Supabase de hoje. Alunas atuais entram com a conta que já têm, sem importação.' },
      { status: 'pend', texto: 'Endereço app.enxovalinteligente.com.br: o DNS está na Cloudflare da agência. Pedir à agência acesso de Super Administrator. Até lá, os testes usam o link da Vercel.' },
      { status: 'prop', texto: 'Parte de banco (tabelas novas para consentimentos, marcas seguidas e assinatura do clube, e revisão das regras de acesso, porque hoje "ter conta" significa "pagou"; preço e link das ofertas só saem do banco para sócias; contagem de cópias dos cupons). Vai como plano separado para a Elisa aprovar antes de mexer no Supabase de produção.' },
      { status: 'pend', texto: 'Plataforma de pagamento do clube: continuar na Hotmart ou mudar (16/12, em aberto; Asaas recomendado, Stripe como plano B). O app não fica preso à Hotmart: ele só consulta um "status da assinatura" (ativa, cancelada, vencida), preenchido por um conector de cada plataforma. Trocar de plataforma = trocar só o conector.' },
      { status: 'ok', texto: 'Por enquanto as telas usam dados de exemplo e não gravam nada no Supabase.' },
      { status: 'ok', texto: 'Regra: a mãe precisa ter ótima experiência no celular e no computador. Toda decisão que afete uma das duas é levada à Elisa.' },
      { status: 'ok', texto: 'DECIDIDO 16/12: no computador, layout próprio: menu lateral no lugar da barra de baixo e conteúdo em colunas; cadastro em cartão no centro. Já dá para ver nas telas (botão "Ver como: Computador" no topo).' },
      { status: 'ok', texto: 'Identidade visual oficial (16/12): 8 cores, Fraunces nos títulos (no lugar da Recoleta até confirmar a licença web), Montserrat no texto e Caveat na nota da Elisa.' },
    ],
  },
  {
    num: '01', titulo: 'Acesso e cadastro', estado: 'Telas prontas para testar',
    telas: [
      { nome: '1 Entrar', para: '/cadastro/entrar' }, { nome: '2 Senha', para: '/cadastro/senha' },
      { nome: '3 Código', para: '/cadastro/codigo' }, { nome: '4 Dados', para: '/cadastro/dados' },
      { nome: '5 Termos', para: '/cadastro/termos' }, { nome: '6 Fase', para: '/cadastro/fase' },
      { nome: '7 Marcas', para: '/cadastro/marcas' },
      { nome: 'Login: senha', para: '/entrar/senha' }, { nome: 'Login: esqueci a senha', para: '/entrar/esqueci' },
      { nome: 'Login: senha nova', para: '/entrar/nova-senha' },
    ],
    linhas: [
      { status: 'ok', texto: 'Manter as 7 etapas: entrar, senha, código, dados, termos, fase, marcas.' },
      { status: 'ok', texto: 'Google ou e-mail e senha. Pelo Google pula senha e código.' },
      { status: 'ok', texto: 'Cidade: escolher o estado e depois a cidade da lista de temperaturas (como hoje), não texto livre.' },
      { status: 'ok', texto: 'Quem já é cliente termina o cadastro como fundadora.' },
      { status: 'ok', texto: 'Os 27 estados pelo nome e depois a cidade, sempre em lista: a base de temperaturas tem todos os municípios de todos os estados. O teste já usa as cidades da planilha base 2025.' },
      { status: 'ok', texto: 'Tela de entrada sem o link "Conheça o clube" e com rodapé discreto: Termos, Privacidade e Ajuda. CNPJ, razão social e contato completos ficam em Ajustes > Sobre.' },
      { status: 'ok', texto: 'Fase: pede a data completa (prevista ou de nascimento), para mostrar as semanas exatas. Consentimento: "Usar a data prevista do nascimento para montar a lista. É dado de saúde; dá para apagar quando quiser." Marketing: "Receber descontos por e-mail e WhatsApp".' },
      { status: 'ok', texto: 'Sem o consentimento da data: ela entra no app normalmente, a etapa Fase é pulada e nenhuma data é guardada. A lista aparece completa (todas as categorias e fases, sem filtro). Roupas aparecem sem quantidade, com o aviso "Informe a data prevista para ver quantas peças comprar". Ela pode autorizar depois em Ajustes e a lista se ajusta.' },
      { status: 'prop', texto: 'Senha: além de 8 caracteres com letras e números, conferir se as duas senhas são iguais (incluído no teste).' },
      { status: 'ok', texto: 'Login com Google: um toque escolhe a conta do Google e volta direto ao Início. Google e senha com o mesmo e-mail entram na mesma conta (o Supabase faz isso pronto).' },
      { status: 'ok', texto: 'Login com e-mail e senha: e-mail, Continuar, senha; "Esqueci a senha" logo abaixo do campo.' },
      { status: 'ok', texto: 'Esqueci a senha: código de 6 números no e-mail, válido por 10 minutos, e senha nova com as regras do cadastro. A mensagem é a mesma exista ou não a conta. A senha nova encerra as sessões nos outros aparelhos (o Supabase faz isso pronto).' },
      { status: 'ok', texto: 'Sessão lembrada: quem entrou nos últimos 30 dias abre direto no Início; cada uso renova por mais 30 dias e confere a assinatura. Assinatura cancelada entra no Início gratuito.' },
      { status: 'ok', texto: 'Travar o login por 15 minutos depois de 5 senhas erradas: fica para depois (16/12). O Supabase não faz isso por e-mail, só limita por IP, então vai precisar de uma regra nossa.' },
      { status: 'ok', texto: 'Sair depois de 30 dias sem uso: fica para depois (16/12). Só existe no Supabase Pro (US$ 25/mês); até lá ela fica logada até sair.' },
      { status: 'ok', texto: 'Alunas atuais já têm conta, mas sem senha (hoje entram por código). Aprovado em 16/12: o app percebe que a conta não tem senha e manda direto o código para ela criar a senha.' },
      { status: 'ok', texto: 'Código do e-mail: o Supabase usa o mesmo prazo para todos os códigos (cadastro e senha). Fica 10 minutos para os dois.' },
      { status: 'pend', texto: 'Encomendar à advogada os Termos de Uso (30/12) e a Política de Privacidade, com atenção à LGPD, porque a data da gestação é dado de saúde.' },
      { status: 'pend', texto: 'Ligar o login pelo Google no Supabase (precisa criar o acesso no Google Cloud).' },
    ],
  },
  {
    num: '02', titulo: 'Início', estado: 'Telas prontas para testar',
    telas: [
      { nome: 'Início da sócia', para: '/inicio/socia' }, { nome: 'Início gratuito', para: '/inicio/gratuita' },
      { nome: 'Início da convidada', para: '/inicio/convidada' }, { nome: 'Folha de vantagens', para: '/inicio/vantagens' },
      { nome: 'Cupons (aberto pelo "Ver cupom")', para: '/cupons?c=upaslings30' },
    ],
    linhas: [
      { status: 'ok', texto: 'Uma versão para sócia e outra gratuita. Na gratuita, Cupons e Ofertas aparecem com cadeado e abrem a folha de vantagens.' },
      { status: 'ok', texto: 'Níveis de acesso (v2, 16/12). Sócia e fundadora: tudo completo. Gratuita: Início parcial (só a planilha abre), Cupons bloqueado (mostra as vantagens do clube), Ofertas parcial (vitrine sem preço e sem link), Fórum parcial (lê e pergunta, sem avaliar), Lista parcial (itens sem as ofertas), Clube parcial (carteirinha gratuita e botão de assinar).' },
      { status: 'ok', texto: 'Início da sócia em 7 partes (desenhos de 16/12): 1 topo com logo, sino de avisos, avatar com iniciais (foto opcional em Ajustes > Perfil), saudação e selo da fase que leva à Lista; 2 card de economia; 3 ofertas só para sócias; 4 itens da fase; 5 cupons acabando e kits; 6 meu enxoval, grupo e convites; 7 barra de navegação.' },
      { status: 'ok', texto: 'Ofertas só para sócias: carrossel com etiqueta, preço e preço de. Relâmpago mostra o timer, queimão mostra o estoque; o título traz o relâmpago que acaba primeiro. Cadastradas no painel admin e filtradas pela fase. Não vão para os grupos; saem do ar no fim do timer ou quando o estoque acaba.' },
      { status: 'ok', texto: 'Itens da fase: os 3 próximos itens ainda não comprados, com quantas ofertas e cupons cada um tem agora (pode ser "Sem oferta agora").' },
      { status: 'ok', texto: 'Cupons acabando: carrossel com os cupons perto de esgotar ou vencer, ordenados pelo que acaba primeiro. "Ver cupom" abre a aba Cupons já no cupom escolhido. Kits exclusivos do painel admin com a nota da Elisa.' },
      { status: 'ok', texto: 'Meu enxoval com progresso geral e por categoria, atalho do grupo de WhatsApp da fase e card "Você tem 3 convites de fundadora" (cada amiga que assinar vale +1 cupom exclusivo).' },
      { status: 'ok', texto: 'Barra com 6 abas fixas e marcador de cupom novo e de oferta nova. Aba Cupons: busca por marca, filtro por marca, ordenar por prazo, estoque ("12 de 50 já resgatados · quando acabar, acaba") e validade.' },
      { status: 'ok', texto: 'Card de economia (30/12): estimada agora, confirmada depois. Cupom em R$ entra assim que ela pega o código, como "estimado". Cupom em % não entra com valor (o app não sabe quanto ela gastou): aparece como "aguardando a marca". Quando chega o relatório mensal da marca (o desconto de cada código individual), tudo vira "confirmado" com o valor real. Não perguntamos à sócia quanto gastou.' },
      { status: 'ok', texto: 'Estoque do queimão e dos cupons (16/12): o app conta quantas sócias copiaram o código e a equipe ajusta à mão no painel.' },
      { status: 'ok', texto: 'Convites de fundadora (16/12): ficam para a 2ª etapa, junto do convite de 15%. Cada sócia ganha um link com código e, quando a amiga assina, o cupom extra é liberado.' },
      { status: 'prop', texto: 'Grupo da fase: link cadastrado no painel admin para cada fase, trocado à mão quando o grupo enche (como hoje os grupos por mês da DPP). É simples.' },
      { status: 'ok', texto: 'Início gratuito em 5 partes (desenhos de 17/12): 1 planilha liberada, "Meu enxoval" com as 10 categorias como no site de hoje, salvando na mesma lista da sócia (a planilha é a porta de entrada grátis do clube); 2 card "Você economizaria até R$", sempre escrito como estimativa; 3 vitrine bloqueada, ofertas com cadeado e preço borrado com "Preço para sócias", e Cupons e Ofertas com cadeado na barra; 4 folha de vantagens; 5 convidada com cupom de 15%.' },
      { status: 'ok', texto: 'Folha de vantagens: abre por cima da tela atual (não é tela separada) em "Quero ser sócia", nas abas Cupons e Ofertas, no botão de assinar da carteirinha, numa oferta bloqueada e no Avaliar do Fórum. O botão leva ao checkout da plataforma de pagamento (ainda em aberto) e a camada de status da assinatura libera o acesso de sócia quando a compra é aprovada.' },
      { status: 'ok', texto: 'Vitrine bloqueada: para quem não é sócia, o servidor manda só foto, marca e nome. Preço e link nunca saem do banco, não ficam só escondidos na tela. Entra no plano do banco.' },
      { status: 'pend', texto: '"Você economizaria até R$" na gratuita: soma, nos itens ainda não comprados, o desconto dos cupons das marcas do clube. Precisa de preço de referência por item no catálogo (painel admin); até lá aparece R$ 000.' },
      { status: 'ok', texto: 'Convidada com cupom de 15% (desenho de 17/12), tela pronta mas fica para a 2ª etapa: faixa amarela logo abaixo do topo, "Cupom de 15% disponível" com contador, só no Início, só para conta gratuita que entrou por link de convite e ainda não assinou. Assinar abre o checkout com os 15% aplicados; a faixa some depois que ela assina.' },
      { status: 'pend', texto: 'Preço do clube (aparece como R$ 00/mês).' },
    ],
  },
  {
    num: '03', titulo: 'Cupons e ofertas', estado: 'Cupons prontos para testar; Ofertas a construir',
    telas: [
      { nome: 'Cupons da sócia (pegar código e "Preciso de ajuda")', para: '/cupons?c=upaslings30' },
    ],
    linhas: [
      { status: 'ok', texto: 'Cupons por marca com quantidade e prazo. Ofertas só para sócias; gratuita vê vitrine sem preço e sem link.' },
      { status: 'ok', texto: 'Código individual de uso único (23/12): a sócia toca em "Pegar meu código" e recebe um código só dela, um por marca em cada lote, com o aviso "Pegue quando for comprar". O código entregue não volta para a fila, porque o app não sabe se ele foi usado no site da marca. Contra falta: pedir à marca códigos de sobra (gerar código não custa nada para ela) e lote novo todo mês.' },
      { status: 'ok', texto: 'Botão "Preciso de ajuda" (23/12) no cupom já pego: a sócia escolhe o que aconteceu (código inválido, desconto diferente, código já usado, outra coisa) e pode escrever mais. O pedido chega ao painel já com a marca, o código e o nome dela. Sem troca nem pausa automática por enquanto: o suporte resolve.' },
      { status: 'ok', texto: 'Suporte: o pedido fica registrado no painel e, depois de enviar, a sócia pode abrir o WhatsApp de suporte, (61) 99196-0000, com a mensagem pronta (marca, código e o que aconteceu).' },
      { status: 'pend', texto: 'Prazo de resposta do suporte: a tela não promete prazo até a Elisa definir.' },
    ],
  },
  {
    num: '04', titulo: 'Minha lista', estado: 'A construir',
    linhas: [
      { status: 'ok', texto: 'Itens por fase, com as ofertas vigentes de cada um, e a planilha atual. Gratuita vê os itens sem as ofertas.' },
    ],
  },
  {
    num: '05', titulo: 'Fórum', estado: 'A construir',
    linhas: [
      { status: 'ok', texto: 'Avaliações com ranking por categoria e perguntas respondidas pela Elisa. Gratuita lê e pergunta, mas não avalia.' },
    ],
  },
  {
    num: '06', titulo: 'Meu clube', estado: 'A construir',
    linhas: [
      { status: 'ok', texto: 'Carteirinha, economia, sequência, desafios e convites. Gratuita tem carteirinha grátis e botão para assinar.' },
    ],
  },
  {
    num: '07', titulo: 'Ajustes da conta', estado: 'A construir',
    linhas: [
      { status: 'ok', texto: 'Perfil, avisos, privacidade (inclui tirar os consentimentos) e excluir conta.' },
    ],
  },
  {
    num: '08', titulo: 'Painel admin (computador)', estado: 'Módulo Cupons pronto para testar',
    telas: [
      { nome: 'Painel: Cupons', para: '/admin/cupons' }, { nome: 'Novo lote de códigos', para: '/admin/cupons/novo' },
      { nome: 'Pedidos de ajuda', para: '/admin/cupons?aba=ajuda' },
    ],
    linhas: [
      { status: 'ok', texto: 'Para a equipe: marcas, cupons, ofertas, catálogo e moderação.' },
      { status: 'ok', texto: 'Módulo Cupons (23/12): resumo (lotes no ar, códigos disponíveis, lotes acabando, pedidos abertos), lista de lotes com validade, códigos que restam e situação, e aviso para pedir mais à marca quando restam menos de 20%.' },
      { status: 'ok', texto: 'Novo lote: marca, desconto, onde vale, validade e quantidade que a marca disse que mandou; sobe a planilha (CSV, modelo para baixar) ou cola os códigos. O app confere na hora: repetidos, códigos que já existiam em outro lote da marca, linhas que não parecem código, linhas vazias, quantidade diferente da informada e validade vencida. Dá para seguir só com os códigos bons.' },
      { status: 'ok', texto: 'Teste antes de liberar: o lote nasce fora do ar; o painel mostra 3 códigos (início, meio e fim da planilha) para pôr no carrinho sem finalizar. Só libera quando os 3 funcionam. Depois dá para pausar e voltar a liberar.' },
      { status: 'ok', texto: 'Pedidos de ajuda: lista com sócia, marca, código e o que aconteceu; o suporte pode "Dar outro código" (sai um novo do mesmo lote e aparece no app dela) ou "Marcar como resolvido".' },
      { status: 'ok', texto: 'Página para a marca enviar a planilha sozinha: fica para depois do piloto. No piloto a marca manda a planilha e a equipe sobe no painel, com a mesma conferência.' },
      { status: 'prop', texto: 'Planilha do Excel (.xlsx) direto, sem salvar como CSV: dá para incluir quando for para valer.' },
    ],
  },
  {
    num: '09', titulo: 'Marca e nome do clube', estado: 'Em aberto',
    linhas: [
      { status: 'ok', texto: 'Logo em uso por enquanto (16/12): "enxoval inteligente" em azul, com coração rosa como pingo do primeiro "i" e pingo rosa claro no segundo. Já aplicada em todas as telas. Logo definitiva segue em aberto.' },
      { status: 'pend', texto: 'Nome do clube: "Clube do Bebê" está bloqueado no INPI na classe 35.' },
    ],
  },
]

const ROTULO = { ok: 'Decidido', pend: 'Pendente', prop: 'Proposta' }

export function Decisoes() {
  const total = SECOES.flatMap((s) => s.linhas)
  const conta = (st: Linha['status']) => total.filter((l) => l.status === st).length
  return (
    <div className="decisoes">
      <header className="dec-cab">
        <img src={logo} alt="Enxoval Inteligente" className="dec-logo" />
        <p className="dec-kicker">Atualizado em {ATUALIZADO}</p>
        <h1>App 2.0: decisões e telas</h1>
        <p className="dec-sub">O que já foi decidido, o que está pendente e as telas prontas para clicar. As telas usam dados de exemplo: nada é gravado no sistema das alunas.</p>
        <div className="dec-resumo">
          <span className="st st-ok">{conta('ok')} decididos</span>
          <span className="st st-prop">{conta('prop')} propostas</span>
          <span className="st st-pend">{conta('pend')} pendentes</span>
        </div>
        <Link className="btn dec-btn" to="/cadastro/entrar">Testar do começo: cadastro até o Início</Link>
      </header>

      {SECOES.map((s) => (
        <section className="dec-secao" key={s.num} id={`s${s.num}`}>
          <div className="dec-secao-cab">
            <span className="dec-num">{s.num}</span>
            <h2>{s.titulo}</h2>
            <span className={`dec-estado ${s.estado.startsWith('A construir') ? 'cinza' : s.estado === 'Em aberto' ? 'amarelo' : 'verde'}`}>{s.estado}</span>
          </div>
          {s.telas && (
            <div className="dec-telas">
              {s.telas.map((t) => <Link key={t.para} to={t.para} className="dec-tela">{t.nome} →</Link>)}
            </div>
          )}
          <ul>
            {s.linhas.map((l, i) => (
              <li key={i}><span className={`st st-${l.status}`}>{ROTULO[l.status]}</span><span>{l.texto}</span></li>
            ))}
          </ul>
        </section>
      ))}
      <footer className="dec-rodape">Versão de teste. Endereço provisório da Vercel até o domínio app.enxovalinteligente.com.br ser ligado.</footer>
    </div>
  )
}
