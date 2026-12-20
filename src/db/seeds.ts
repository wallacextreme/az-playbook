import { db } from './schema';
import type {
  CallScript,
  ComboSyncConfig,
  CrossSellItem,
  LogisticsProtocol,
  ObjectionItem,
  WhatsappTemplate,
} from './types';

export const SEED_CALL_SCRIPTS: CallScript[] = [
  {
    id: 'call-1010-elevador',
    category: 'ROTINA_10_10',
    title: 'Rotina 10/10 — Sondagem de Elevador (Ativa)',
    isFavorite: true,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Fala {{contato}}, tudo certo? Aqui é {{coordenador}} da {{loja}}. Te pego em 1 minutinho só pra ver o giro de hoje da {{oficina}}.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'Tô fechando a rota do motoboy agora cedo e já deixei nosso estoque de linha leve — freio, suspensão e revisão — pronto pra saída expressa no seu bairro.',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'O que já entrou no elevador hoje ou tá agendado pra tarde que ainda falta peça? Se já tiver foto do documento ou chassi, me manda que confirmo aplicação sem erro.',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Perfeito, {{contato}}! Me manda a placa ou código no WhatsApp que te devolvo o orçamento em menos de 3 minutos. Posso contar com a gente nessa janela?',
      },
    ],
    tips: [
      'Ligue preferencialmente entre 08h15–09h30 (abertura do elevador) ou 13h30–15h00 (virada da tarde).',
      'Não pergunte "tá precisando de algo?" — pergunte "o que entrou no elevador hoje?".',
      'Se o cliente pedir retorno, já crave horário e crie alerta no Radar de SLAs.',
    ],
  },
  {
    id: 'call-1010-reposicao',
    category: 'ROTINA_10_10',
    title: 'Rotina 10/10 — Reposição de Curva A',
    isFavorite: false,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Bom dia {{contato}}, {{coordenador}} da {{loja}}! Passo rápido pra não travar seu box.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'Como hoje tem saída rápida aí pra região da {{oficina}}, vale repor aquele kit que sempre gira — óleo, filtros, pastilhas ou lâmpadas — sem pagar frete extra depois.',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'Qual desses itens de giro rápido tá baixo na prateleira ou saindo mais nessa semana?',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Separo aqui junto com a rota da manhã? Me diz a quantidade no Zap que já te mando o resumo fechado.',
      },
    ],
    tips: [
      'Use o gancho de "mesmo motoboy" para eliminar objeção de frete e aumentar ticket médio.',
      'Tenha em mente 2 marcas de confiança (primeira linha e alternativa homologada).',
    ],
  },
  {
    id: 'call-rac-recuperacao',
    category: 'RAC_COMP_NEGATIVO',
    title: 'Recuperação RAC — Oficina em Queda / Sumiu',
    isFavorite: true,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Olá {{contato}}, tudo bem? {{coordenador}} da {{loja}}. Notei que faz alguns dias que a {{oficina}} não cota com a gente e quis te ligar pessoalmente.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'Meu compromisso aqui é garantir entrega no prazo e peça certa na primeira vez. Queria saber direto de você: falhamos em preço, prazo ou alguma peça errada na última compra?',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'Se eu te colocar na prioridade da rota hoje e acompanhar pessoalmente sua próxima cotação, o que tá parado aí na oficina pra gente testar agora?',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Me dá uma chance nessa próxima cotação: me chama no Zap com a placa/chassi e eu mesmo garanto o orçamento em até 3 minutos e saída expressa.',
      },
    ],
    tips: [
      'Escute sem se defender! Se houve erro antigo, assuma, agradeça o toque e mostre o ajuste feito.',
      'Não ofereça desconto logo na abertura — primeiro descubra o motivo real da queda.',
      'Registre o motivo exato nas observações para o AZ-COMMAND.',
    ],
  },
  {
    id: 'call-rac-winback',
    category: 'RAC_COMP_NEGATIVO',
    title: 'Recuperação RAC — Cotação Perdida Recente',
    isFavorite: false,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Fala {{contato}}, {{coordenador}} da {{loja}}. Vi que te passamos um orçamento recente pra {{oficina}} e não fechamos.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'Não tô ligando pra te pressionar, só pra calibrar nosso atendimento: foi diferença de marca, prazo de entrega ou condição comercial?',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'Hoje a gente tá com pronta entrega forte em freio, correia e suspensão. Já tem algum serviço engatilhado pra essa semana onde a gente consegue ser competitivo?',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Combinado, {{contato}}! Da próxima vez, me avisa se o preço travar que a gente avalia uma alternativa homologada na mesma linha antes de perder o serviço.',
      },
    ],
    tips: [
      'Descobrir se o cliente comparou marca diferente (ex.: primeira linha vs segunda linha) salva muitas vendas.',
    ],
  },
  {
    id: 'call-prospeccao',
    category: 'PROSPECCAO',
    title: 'Prospecção Nova — Segundo Fornecedor Ágil',
    isFavorite: false,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Bom dia {{contato}}! Sou {{coordenador}}, da {{loja}}. Sei que a correria de oficina é grande, prometo ser objetivo: 40 segundos.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'Atendemos oficinas aqui perto da {{oficina}} com orçamento em até 3 minutos no WhatsApp e confirmação técnica por chassi pra não deixar carro parado no elevador.',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'Não quero trocar seu fornecedor principal — quero ser seu plano B mais rápido quando faltar peça ou atrasar entrega. Hoje qual linha mais dá dor de cabeça pra achar rápido?',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Posso salvar seu WhatsApp pra te mandar nosso contato direto de balcão? Quando pintar uma urgência, faz um teste com a gente sem compromisso.',
      },
    ],
    tips: [
      'Posicionar-se como "plano B mais rápido" reduz resistência imediata de oficinas fiéis.',
      'Após a ligação, envie o contato formatado no WhatsApp para gravar seu nome na agenda.',
    ],
  },
  {
    id: 'call-pos-venda',
    category: 'POS_VENDA',
    title: 'Pós-Venda Rápido — Confirmação de Entrega e Qualidade',
    isFavorite: false,
    steps: [
      {
        phase: 'Abertura',
        durationSec: 10,
        text: 'Fala {{contato}}, {{coordenador}} da {{loja}}! Só passando rapidinho pra saber se a entrega de {{peca}} chegou certinha aí na {{oficina}}.',
      },
      {
        phase: 'Gancho',
        durationSec: 20,
        text: 'A aplicação bateu 100% na montagem? Nosso foco é evitar retrabalho e carro travando elevador.',
      },
      {
        phase: 'Sondagem de Elevador',
        durationSec: 20,
        text: 'Aproveitando que o motoboy roda aí por perto à tarde, precisou complementar algum item desse serviço — junta, fluido, parafuso ou filtro?',
      },
      {
        phase: 'Fechamento',
        durationSec: 15,
        text: 'Show de bola, {{contato}}! Qualquer dúvida técnica ou garantia, é só me chamar direto. Bom trabalho aí no box!',
      },
    ],
    tips: [
      'Ligue 1 a 2 horas após a entrega ou na manhã seguinte em pedidos grandes.',
      'Pós-venda gera confiança e quase sempre revela uma peça extra para o mesmo carro.',
    ],
  },
];

export const SEED_WHATSAPP_TEMPLATES: WhatsappTemplate[] = [
  {
    id: 'zap-sla-1',
    category: 'SLA_3MIN',
    title: 'Trava de SLA — Recebido em < 3 min',
    usageCount: 0,
    body: 'Fala {{contato}}! Já recebi sua cotação de *{{peca}}* aqui na {{loja}} ✅\nEstou validando aplicação OEM e estoque físico agora mesmo. Em até *3 minutos* te mando opções de marca, valor e prazo do motoboy!',
  },
  {
    id: 'zap-sla-2',
    category: 'SLA_3MIN',
    title: 'Trava de SLA — Fila Curta com Compromisso',
    usageCount: 0,
    body: 'Oi {{contato}}, bom atendimento por aqui! Seu pedido da {{oficina}} já está na fila prioritária.\nEstou checando disponibilidade da peça *{{peca}}* pra te responder certinho em poucos minutos, sem te deixar no escuro.',
  },
  {
    id: 'zap-tech-1',
    category: 'CONFIRMACAO_TECNICA',
    title: 'Validação Técnica — Zero Erro na 1ª Vez',
    usageCount: 0,
    body: 'Pra acertarmos *de primeira* e não travar o carro no elevador da {{oficina}}, me confirma esses dados rapidinho, {{contato}}:\n• *Ano / Modelo:*\n• *Motorização / Válvulas:* (ex: 1.0 8V / 1.6 16V)\n• *Sistema:* (com/sem ABS, ar ou direção?)\n• *Chassi ou Placa:* (ou foto do doc/peça antiga)\n\nAssim já travo a aplicação exata! 🔧',
  },
  {
    id: 'zap-orc-1',
    category: 'ORCAMENTO',
    title: 'Orçamento Estruturado — Padrão Balcão B2B',
    usageCount: 0,
    body: '*ORÇAMENTO — {{loja}}*\nCliente: {{oficina}} ({{contato}})\n\n• *Peça:* {{peca}}\n• *Marca:* {{marca}}\n• *Valor:* {{valor}}\n• *Prazo Motoboy:* {{prazo}}\n\nAplicação conferida. Confirmando agora, já libero na próxima saída! 🚀',
  },
  {
    id: 'zap-fup-1',
    category: 'FOLLOWUP_20MIN',
    title: 'Follow-up 20 min — Janela do Motoboy',
    usageCount: 0,
    body: 'E aí {{contato}}, conseguiu confirmar com o cliente final o orçamento de *{{peca}}* ({{valor}})?\nNosso próximo motoboy sai rumo à região da {{oficina}} em *{{horario}}*. Se aprovar antes, já encaixo nessa rota sem atraso! 🏍️',
  },
  {
    id: 'zap-fup-2',
    category: 'FOLLOWUP_20MIN',
    title: 'Follow-up Leve — Reserva de Estoque',
    usageCount: 0,
    body: 'Fala {{contato}}! Passei só pra avisar que ainda estou segurando a peça *{{peca}}* pra {{oficina}}.\nQuer que eu mantenha separada pro serviço de hoje ou libero o estoque?',
  },
  {
    id: 'zap-atraso-1',
    category: 'ATRASO_ENTREGA',
    title: 'Aviso Proativo — Atraso de Motoboy',
    usageCount: 0,
    body: '{{contato}}, estou te avisando *antes* de estourar o prazo pra você não ficar sem posição aí na {{oficina}}: nosso motoboy pegou trânsito/imprevisto na rota anterior.\nNovo horário estimado para entrega de *{{peca}}*: *{{prazo}}*.\nQualquer urgência maior no elevador, me avisa agora que aciono alternativa expressa!',
  },
  {
    id: 'zap-troca-1',
    category: 'TROCA_CRISE',
    title: 'Troca Expressa — Peça Errada / Divergência',
    usageCount: 0,
    body: '{{contato}}, peço desculpas pela divergência em *{{peca}}*! Já estou priorizando a solução agora pra não prender seu box.\n• Peça correta confirmada e já separada no balcão.\n• Estou despachando o motoboy em *troca simultânea* (leva a certa e recolhe a errada na mesma viagem).\n• Previsão de chegada: *{{prazo}}*.\nEstou acompanhando pessoalmente até você me confirmar o OK na montagem!',
  },
  {
    id: 'zap-camp-1',
    category: 'CAMPANHA',
    title: 'Campanha Giro Rápido — Rota da Manhã',
    usageCount: 0,
    body: 'Bom dia {{contato}}! Tudo certo na {{oficina}}?\nHoje estamos com saída expressa e condição especial na linha de *Revisão e Freio* (pastilhas, discos, óleo e filtros) com garantia de procedência.\nTem carro entrando no elevador hoje? Manda a placa que respondo em até 3 min! ⚡',
  },
  {
    id: 'zap-camp-2',
    category: 'CAMPANHA',
    title: 'Reativação RAC — Check-in Direto',
    usageCount: 0,
    body: 'Fala {{contato}}, aqui é {{coordenador}} da {{loja}}! Faz uns dias que não te vejo cotando com a gente.\nEstamos com estoque reforçado e atendimento rápido por chassi/placa. Me manda a próxima cotação da {{oficina}} pra gente mostrar agilidade na entrega!',
  },
];

export const SEED_CROSS_SELL_MATRIX: CrossSellItem[] = [
  {
    id: 'cs-pastilha-freio',
    mainPart: 'Pastilha de Freio',
    category: 'FREIO',
    keywords: ['freio', 'pastilha', 'lona', 'chiado', 'disco', 'frenagem'],
    relatedItems: ['Disco de Freio', 'Sensor de Desgaste', 'Fluido de Freio DOT4', 'Lubrificante/Graxa de Guia', 'Kit Reparo da Pinça'],
    technicalReason: 'Disco vitrificado ou empenado destrói a pastilha nova em semanas e gera chiado/vibração; fluido velho perde ponto de ebulição e compromete garantia e segurança.',
    pitchPhrase: 'Como vai trocar a pastilha, já confere disco e fluido DOT4 — evita chiado, retorno em garantia e o carro já sai com frenagem 100%. Quer incluir no mesmo motoboy?',
  },
  {
    id: 'cs-correia-dentada',
    mainPart: 'Kit Correia Dentada',
    category: 'MOTOR',
    keywords: ['correia', 'dentada', 'tensor', 'bomba agua', 'sincronismo', 'motor'],
    relatedItems: ['Bomba D\'água', 'Correia Poly-V (Acessórios)', 'Tensor da Poly-V', 'Aditivo de Radiador', 'Retentores de Comando/Virabrequim'],
    technicalReason: 'Mão de obra já desmontou toda a frente do motor. Se a bomba d\'água vazar ou a Poly-V arrebentar depois, pode contaminar ou pular dente na correia nova — perda total da garantia.',
    pitchPhrase: 'Como já vai abrir o sincronismo, a recomendação técnica é levar bomba d\'água, Poly-V e aditivo junto — aproveita a mesma mão de obra e blinda o motor contra retorno.',
  },
  {
    id: 'cs-amortecedor',
    mainPart: 'Amortecedor',
    category: 'SUSPENSAO',
    keywords: ['amortecedor', 'suspensao', 'coxim', 'batente', 'coifa', 'mola', 'torre'],
    relatedItems: ['Kit Batente e Coifa', 'Coxim do Amortecedor com Rolamento', 'Bieleta', 'Parafusos de Fixação'],
    technicalReason: 'Fabricantes invalidam a garantia do amortecedor novo se montado com batente, coifa ou coxim ressecado/estourado, pois poeira e impacto danificam haste e retentor.',
    pitchPhrase: 'Pra garantir a cobertura total do fabricante no amortecedor, precisa trocar kit batente/coifa e coxim junto. Já separo o kit completo pra não travar o alinhamento?',
  },
  {
    id: 'cs-oleo-motor',
    mainPart: 'Óleo do Motor',
    category: 'REVISAO',
    keywords: ['oleo', 'lubrificante', 'filtro', 'revisao', 'troca de oleo', '5w30', '5w40', '0w20'],
    relatedItems: ['Filtro de Óleo', 'Filtro de Ar do Motor', 'Filtro de Combustível', 'Filtro de Cabine (Ar-Condicionado)', 'Anel de Vedação do Bujão'],
    technicalReason: 'Óleo novo com filtro velho contamina imediatamente o lubrificante e reduz a vida útil; trocar o anel do bujão evita vazamento pós-revisão.',
    pitchPhrase: 'Junto do óleo já fecho o combo dos 4 filtros + anel do bujão com saída única? Aumenta a qualidade da revisão aí na oficina e fecha o serviço completo.',
  },
  {
    id: 'cs-bateria',
    mainPart: 'Bateria Automotiva',
    category: 'ELETRICA',
    keywords: ['bateria', 'partida', 'eletrica', 'alternador', 'polo', 'terminal', 'amperes'],
    relatedItems: ['Terminal/Conector de Bateria', 'Cabo Terra / Negativo', 'Spray Limpa Contato', 'Protetor de Polos / Graxa Dielétrica', 'Regulador de Voltagem (se fuga)'],
    technicalReason: 'Terminal oxidado ou folgado gera mau contato, queda de tensão e sobrecarga no alternador, podendo queimar a bateria nova e anular garantia por sulfatação/carga irregular.',
    pitchPhrase: 'Vale mandar terminal novo e limpa contato junto da bateria? Elimina mau contato, garante partida forte e protege a garantia.',
  },
  {
    id: 'cs-kit-embreagem',
    mainPart: 'Kit Embreagem',
    category: 'EMBREAGEM',
    keywords: ['embreagem', 'platô', 'plato', 'disco embreagem', 'colar', 'atuador', 'cambio'],
    relatedItems: ['Atuador Hidráulico / Rolamento', 'Cabo de Embreagem', 'Garfo / Guia do Rolamento', 'Retentor do Volante (Traseiro)', 'Óleo de Câmbio'],
    technicalReason: 'Com o câmbio fora do carro, retentor traseiro ressecado ou atuador cansado vaza direto no disco novo, gerando patinação e perda imediata da garantia.',
    pitchPhrase: 'Já que vai baixar o câmbio pra embreagem, te mando retentor do volante, atuador/cabo e óleo de câmbio pra ficar zerado sem risco de abrir tudo de novo?',
  },
  {
    id: 'cs-velas-cabos',
    mainPart: 'Velas de Ignição',
    category: 'MOTOR',
    keywords: ['vela', 'ignicao', 'cabo de vela', 'bobina', 'falhando', 'consumo'],
    relatedItems: ['Jogo de Cabos de Vela', 'Bobina de Ignição', 'Limpa TBI / Corpo de Borboleta', 'Junta da Tampa de Válvulas (se óleo no poço)'],
    technicalReason: 'Vela nova trabalhando com cabo ressecado ou bobina com fuga de centelha queima prematuramente e mantém falha de ignição e consumo elevado.',
    pitchPhrase: 'Pra resolver a falha de vez e não forçar a bobina, quer conferir os cabos de vela e levar um limpa TBI na mesma entrega?',
  },
  {
    id: 'cs-bomba-combustivel',
    mainPart: 'Bomba de Combustível',
    category: 'MOTOR',
    keywords: ['bomba', 'combustivel', 'refil', 'pre filtro', 'sensor nivel', 'flange', 'tanque'],
    relatedItems: ['Pré-filtro da Bomba', 'Filtro de Combustível Externo', 'Anel de Vedação da Flange', 'Conector/Chicote Interno', 'Sensor de Nível (Boia)'],
    technicalReason: 'Quase toda queima prematura de bomba nova vem de pré-filtro/filtro saturado ou conector derretido por resistência elétrica — condição obrigatória de garantia.',
    pitchPhrase: 'Pra não perder a garantia do refil da bomba, é essencial trocar pré-filtro, filtro externo e revisar o conector. Já incluo o kit de montagem completo?',
  },
  {
    id: 'cs-radiador-mangueiras',
    mainPart: 'Radiador / Mangueiras',
    category: 'ARREFECIMENTO',
    keywords: ['radiador', 'mangueira', 'arrefecimento', 'aditivo', 'reservatorio', 'valvula termostatica', 'aquecimento'],
    relatedItems: ['Aditivo Concentrado + Água Desmineralizada', 'Válvula Termostática', 'Reservatório de Expansão e Tampa', 'Abraçadeiras Novas', 'Sensor de Temperatura'],
    technicalReason: 'Água da torneira causa corrosão e cavitação; tampa sem vedação ou termostática travada gera sobrepressão que estoura o radiador e as mangueiras novas.',
    pitchPhrase: 'Sistema de arrefecimento trabalha em conjunto: fechando radiador/mangueira, já vai aditivo, água desmineralizada, tampa e válvula termostática pra blindar o motor?',
  },
  {
    id: 'cs-pivo-terminal',
    mainPart: 'Pivô / Terminal de Direção',
    category: 'SUSPENSAO',
    keywords: ['pivo', 'terminal', 'direcao', 'axial', 'bieleta', 'folga', 'alinhamento', 'bandeja'],
    relatedItems: ['Barra Axial', 'Coifa da Caixa de Direção', 'Bieleta', 'Buchas da Bandeja', 'Porcas Travantes'],
    technicalReason: 'Ao abrir a dianteira para alinhar, qualquer folga residual em axial ou bucha come pneu novo irregularmente e obriga novo alinhamento e retorno à oficina.',
    pitchPhrase: 'Como o carro já vai pro alinhamento, quer checar barra axial, coifa da caixa e bieletas? Assim o serviço sai firme e o cliente não volta reclamando de barulho.',
  },
  {
    id: 'cs-lampadas-farol',
    mainPart: 'Lâmpadas / Farol',
    category: 'ELETRICA',
    keywords: ['lampada', 'farol', 'h4', 'h7', 'h1', 'lanterna', 'soquete', 'eletrica', 'iluminacao'],
    relatedItems: ['Par da Lâmpada (trocar os dois lados)', 'Soquete/Conector Cerâmico', 'Fusíveis Lâmina/Mini', 'Palhetas do Limpador'],
    technicalReason: 'Trocar só uma lâmpada causa diferença de tonalidade/foco e a outra costuma queimar logo em seguida; soquete derretido queima o bulbo novo por superaquecimento.',
    pitchPhrase: 'Te mando o *par* da lâmpada + soquete cerâmico pra igualar o foco e não queimar de novo? Ainda dá pra aproveitar e mandar palheta nova se estiver ressecada.',
  },
  {
    id: 'cs-discos-cubo',
    mainPart: 'Disco de Freio / Cubo de Roda',
    category: 'FREIO',
    keywords: ['disco', 'cubo', 'rolamento', 'roda', 'empenamento', 'vibracao', 'abs'],
    relatedItems: ['Pastilha de Freio Nova', 'Rolamento de Roda', 'Parafusos/Prisioneiros de Roda', 'Graxa para Rolamento (quando aplicável)', 'Sensor ABS'],
    technicalReason: 'Montar disco novo com pastilha usada marca a pista nova e causa vibração; folga no cubo ou rolamento roncando gera empenamento aparente no pedal.',
    pitchPhrase: 'Disco/cubo novo pede pastilha zero e checagem do rolamento pra não empenar nem vibrar pedal. Quer que eu orce o pacote de freio completo?',
  },
  {
    id: 'cs-junta-cabecote',
    mainPart: 'Junta do Cabeçote',
    category: 'MOTOR',
    keywords: ['junta', 'cabecote', 'retifica', 'parafuso cabecote', 'agua no oleo', 'motor'],
    relatedItems: ['Jogo de Parafusos do Cabeçote', 'Kit Retentores de Válvula / Junta Coletor', 'Óleo + Filtro Novos', 'Aditivo + Água Desmineralizada', 'Válvula Termostática'],
    technicalReason: 'Parafusos de cabeçote trabalham com estiramento plástico (uso único) e fluido contaminado após queima precisa ser descartado integralmente na montagem.',
    pitchPhrase: 'No pacote de cabeçote, já separo os parafusos novos, jogo superior, óleo/filtro e arrefecimento completo pra evitar retorno depois da retífica?',
  },
  {
    id: 'cs-alternador-partida',
    mainPart: 'Alternador / Motor de Partida',
    category: 'ELETRICA',
    keywords: ['alternador', 'motor de partida', 'arranque', 'regulador', 'escova', 'polia', 'roda livre'],
    relatedItems: ['Correia Poly-V', 'Polia Roda Livre do Alternador', 'Regulador de Voltagem / Porta-escovas', 'Terminais de Carga', 'Bateria (se teste reprovar)'],
    technicalReason: 'Polia roda livre travada ou Poly-V ressecada destrói rolamento do alternador novo e gera ruído na correia em poucos dias.',
    pitchPhrase: 'Aproveitando que vai mexer no alternador/arranque, já confere a correia Poly-V e a polia roda livre — evita ruído e protege a peça elétrica nova.',
  },
];

export const SEED_OBJECTIONS: ObjectionItem[] = [
  {
    id: 'obj-preco-1',
    category: 'PRECO',
    triggerPhrase: 'No concorrente tá R$ 20 mais barato!',
    rootCause: 'Comparação pura de etiqueta sem avaliar marca, garantia, prazo de entrega ou risco de peça errada travando o elevador.',
    responseScript: 'Entendo, {{contato}}! Só pra gente comparar maçã com maçã: é a *mesma marca/linha* e com entrega imediata aí na {{oficina}}? Uma peça que atrasa 2 horas ou vem errada custa bem mais que R$ 20 de elevador parado.',
    counterOffer: 'Se precisar ajustar no bolso do seu cliente final, tenho opção de segunda linha homologada com garantia e saída no mesmo motoboy — ou mantenho a primeira linha e melhoro o pacote se levar o item complementar.',
    keywords: ['caro', 'barato', 'concorrente', 'preco', 'valor', 'diferenca'],
  },
  {
    id: 'obj-preco-2',
    category: 'PRECO',
    triggerPhrase: 'Achei caro, tá acima do mercado.',
    rootCause: 'Cliente quer âncora de segurança ou está com cliente final sensível a preço na ponta.',
    responseScript: 'Justo você conferir, {{contato}}! Nessa peça tô te passando linha homologada com garantia total e confirmação por chassi pra não ter dor de cabeça. Qual é a faixa de orçamento que seu cliente aprovou?',
    counterOffer: 'Apresente 2 opções: (1) Primeira linha original/OEM e (2) Alternativa homologada de custo menor — devolve o controle da escolha ao mecânico.',
    keywords: ['caro', 'acima', 'mercado', 'salgado', 'preco'],
  },
  {
    id: 'obj-tempo-1',
    category: 'TEMPO',
    triggerPhrase: 'Tô na correria agora, não posso falar.',
    rootCause: 'Oficina com elevador cheio ou telefone tocando. Insistir no discurso gera rejeição.',
    responseScript: 'Tranquilo, {{contato}}, zero atraso! Me manda só a placa ou foto do documento no WhatsApp quando respirar — te devolvo o orçamento pronto em até 3 minutos.',
    counterOffer: 'Combine horário exato de retorno rápido (ex.: "Te chamo no Zap às 13h45?") e crie um alerta no Radar de SLAs.',
    keywords: ['correria', 'tempo', 'ocupado', 'depois', 'agora nao', 'pressa'],
  },
  {
    id: 'obj-concorrente-1',
    category: 'CONCORRENTE',
    triggerPhrase: 'Já tenho fornecedor fixo, compro tudo lá.',
    rootCause: 'Zona de conforto, crédito/prazo antigo ou relacionamento consolidado — não adianta atacar o concorrente.',
    responseScript: 'Excelente, parceiro bom tem que valorizar mesmo! Não quero tirar sua conta principal — só quero ser seu *plano B mais rápido* quando faltar estoque ou atrasar entrega na {{oficina}}.',
    counterOffer: 'Peça apenas um teste sem compromisso numa urgência ou cotação de difícil aplicação por chassi.',
    keywords: ['fornecedor', 'fixo', 'fiel', 'ja tenho', 'compro la', 'parceiro'],
  },
  {
    id: 'obj-concorrente-2',
    category: 'CONCORRENTE',
    triggerPhrase: 'Eles me dão mais prazo no boleto.',
    rootCause: 'Necessidade de fluxo de caixa na oficina (não necessariamente preço menor).',
    responseScript: 'Faz total sentido olhar fluxo de caixa, {{contato}}! Em cima do seu giro mensal aqui com a gente, consigo analisar uma faixa de prazo progressiva ou concentrar seus itens de giro num pedido só pra aliviar o caixa.',
    counterOffer: 'Leve para alinhamento com gerente após confirmar histórico/volume mínimo — nunca prometa prazo sem aprovação.',
    keywords: ['prazo', 'boleto', 'cartao', 'pagamento', 'faturar'],
  },
  {
    id: 'obj-desconto-1',
    category: 'DESCONTO',
    triggerPhrase: 'Faz um descontinho aí pra fechar agora?',
    rootCause: 'Hábito de negociação do balcão. Dar desconto sem contrapartida corrói margem e desvaloriza o preço.',
    responseScript: '{{contato}}, meu preço unitário já tá no limite pra manter pronta entrega e motoboy rápido. O que consigo negociar é no *combo do serviço*!',
    counterOffer: 'Troque desconto por volume ou venda agregada: "Se levar disco + fluido junto da pastilha, consigo segurar X% no pacote" ou bonifique taxa/prioridade de entrega.',
    keywords: ['desconto', 'descontinho', 'abaixa', 'tira', 'margem', 'fechar'],
  },
  {
    id: 'obj-desconto-2',
    category: 'DESCONTO',
    triggerPhrase: 'Se não baixar mais, vou fechar fora.',
    rootCause: 'Pressão de fechamento ou blefe para testar piso de margem.',
    responseScript: 'Quero muito te atender, {{contato}}, mas baixar abaixo da margem compromete a entrega expressa e o suporte de garantia que você usa quando precisa. Vamos conferir se a outra cotação é a mesma marca?',
    counterOffer: 'Ofereça marca alternativa homologada dentro da faixa desejada ou frete priorizado no combo.',
    keywords: ['baixar', 'fechar fora', 'perder', 'desconto', 'margem'],
  },
  {
    id: 'obj-peca-errada-1',
    category: 'PECA_ERRADA',
    triggerPhrase: 'Vocês mandaram a peça errada e meu carro tá travando o elevador!',
    rootCause: 'Prejuízo direto de hora/box parado e quebra de confiança. Não discuta de quem foi a culpa durante a crise.',
    responseScript: '{{contato}}, te entendo 100% e peço desculpas pelo transtorno! Minha prioridade agora é *liberar seu elevador*: me manda foto da peça antiga/etiqueta que já separo a correta e mando o motoboy em troca simultânea agora.',
    counterOffer: 'Acione o protocolo de Troca Expressa na aba Logística, dê horário real de chegada e só investigue causa raiz (interno vs pedido) depois do cliente atendido.',
    keywords: ['errada', 'erro', 'trocada', 'nao serviu', 'aplicacao', 'elevador', 'garantia'],
  },
  {
    id: 'obj-atraso-1',
    category: 'ATRASO',
    triggerPhrase: 'Cadê meu motoboy? Tá atrasado!',
    rootCause: 'Falta de previsibilidade impede o mecânico de responder ao cliente final dele.',
    responseScript: '{{contato}}, já estou confirmando a localização exata com nosso motoboy agora e em menos de 2 minutos te retorno com o horário real de chegada na {{oficina}}. Não vou te deixar sem posição!',
    counterOffer: 'Se passar do SLA crítico, avalie segundo motoboy/Uber Flash para pedido prioritário e registre no fechamento do dia.',
    keywords: ['atraso', 'atrasado', 'motoboy', 'cade', 'demora', 'entrega', 'prazo'],
  },
  {
    id: 'obj-rac-1',
    category: 'COMP_NEGATIVO',
    triggerPhrase: 'Parei de comprar porque da última vez deu problema e ninguém resolveu.',
    rootCause: 'Quebra de confiança por pós-venda mal conduzido (oficina em RAC / comp negativo).',
    responseScript: 'Obrigado por falar na lata, {{contato}}! Não vou dar desculpa — se falhamos naquele atendimento, foi erro nosso. Hoje estou acompanhando pessoalmente as contas prioritárias e quero te provar na prática que ajustamos o processo.',
    counterOffer: 'Convide para uma cotação-teste acompanhada do início ao fim por você (SLA < 3 min + conferência dupla de aplicação + pós-venda).',
    keywords: ['problema', 'parei', 'sumiu', 'rac', 'insatisfeito', 'reclamacao', 'negativo'],
  },
  {
    id: 'obj-rac-2',
    category: 'COMP_NEGATIVO',
    triggerPhrase: 'Meu movimento caiu muito, não tá entrando carro.',
    rootCause: 'Sazonalidade real ou perda de serviços rápidos — oportunidade de manter relacionamento leve.',
    responseScript: 'Sei como o mês oscila, {{contato}}. Não precisa forçar compra agora — deixa que te mantenho nos contatos diretos de oferta rápida de giro (óleo, filtros, freio) pra quando pintar orçamento você ganhar margem.',
    counterOffer: 'Agende próximo toque em 7 dias na Rotina 10/10 e envie campanha útil de giro rápido sem pressão.',
    keywords: ['caiu', 'movimento', 'fraco', 'devagar', 'sem carro', 'rac'],
  },
  {
    id: 'obj-orc-sumiu',
    category: 'TEMPO',
    triggerPhrase: 'Vou ver com o cliente e te retorno (e some).',
    rootCause: 'Falta de urgência de decisão ou cliente comparando preços em paralelo.',
    responseScript: 'Fechado, {{contato}}! Já te mando o orçamento bem limpinho pra você só encaminhar se precisar. Nosso próximo motoboy sai em {{horario}} — se aprovar antes, já entra na rota.',
    counterOffer: 'Crie imediatamente um Follow-up de 20 min no Radar de SLAs com horário da próxima saída do motoboy.',
    keywords: ['cliente', 'ver com', 'retorno', 'sumiu', 'followup', 'orcamento'],
  },
];

export const SEED_LOGISTICS_PROTOCOLS: LogisticsProtocol[] = [
  {
    id: 'log-roteirizacao',
    type: 'ROTEIRIZACAO',
    title: 'Checklist de Despacho Sem Erro & Roteirização',
    checklistSteps: [
      'Conferir número da peça (OEM/fabricante) x pedido e etiqueta do cliente.',
      'Validar lado (LE/LD), quantidade de peças/jogos e itens agregados no mesmo pacote.',
      'Conferir nota/romaneio, forma de pagamento (boleto/pix/dinheiro/maquininha) e troco se aplicável.',
      'Embalar itens frágeis (elétrica, vidro, óleo) separando vazamentos e fixando etiqueta visível.',
      'Agrupar entregas por corredor/bairro (evitar zigue-zague) respeitando urgências de elevador.',
      'Registrar horário de saída do motoboy e criar SLA "Entrega em Rota" no Radar se pedido crítico.',
    ],
    customerMessageTemplate: 'Fala {{contato}}! Seu pedido de *{{peca}}* já passou na conferência técnica e *saiu para entrega* agora com nosso motoboy 🏍️\nPrevisão de chegada na {{oficina}}: *{{prazo}}*. Qualquer dúvida me chama aqui!',
  },
  {
    id: 'log-sla-urgencia',
    type: 'SLA_URGENCIA',
    title: 'Protocolo SLA de Urgência (Carro no Elevador)',
    checklistSteps: [
      'Confirmar com o cliente se o carro já está desmontado no elevador (prioridade máxima).',
      'Fazer dupla checagem de estoque físico na prateleira ANTES de prometer prazo.',
      'Identificar próximo motoboy disponível ou cotar app expresso se a rota demorar > 35 min.',
      'Sinalizar pacote com fita/aviso "URGENTE — ELEVADOR".',
      'Enviar horário real estimado no WhatsApp e acionar alerta no Radar de SLAs.',
    ],
    customerMessageTemplate: '{{contato}}, marquei o pedido de *{{peca}}* como *URGÊNCIA DE ELEVADOR* aqui na {{loja}}! Já confirmei no estoque físico e estou priorizando a saída imediata.\nPrevisão real de entrega: *{{prazo}}*.',
  },
  {
    id: 'log-crise-peca-errada',
    type: 'CRISE_PECA_ERRADA',
    title: 'Troca Expressa — Peça Errada (Gestão de Crise)',
    checklistSteps: [
      'Acolher o cliente sem culpar ninguém: prioridade absoluta é destravar o elevador.',
      'Solicitar foto da peça antiga + etiqueta enviada + chassi/placa para validação dupla.',
      'Separar imediatamente a peça correta no balcão e conferir fisicamente (furo, plugue, medida).',
      'Despachar motoboy em "Troca Simultânea": entrega a certa e recolhe a errada na mesma viagem.',
      'Avisar o coordenador e registrar no Fechamento do Dia (causa raiz: erro de catálogo, separação ou pedido).',
      'Fazer pós-venda 30 minutos após entrega confirmando montagem OK.',
    ],
    customerMessageTemplate: '{{contato}}, peço desculpas pela divergência em *{{peca}}*. Já conferi a peça correta no estoque e despachei *troca expressa simultânea* (o motoboy leva a certa e retira a errada na mesma viagem).\nPrevisão de chegada na {{oficina}}: *{{prazo}}*. Estou acompanhando pessoalmente!',
  },
  {
    id: 'log-atraso-motoboy',
    type: 'ATRASO_MOTOBOY',
    title: 'Aviso Proativo de Atraso de Motoboy',
    checklistSteps: [
      'Monitorar saída: se atrasar mais de 10 min da janela prevista, NÃO espere o cliente cobrar.',
      'Ligar para o motoboy e obter localização real + novo ETA honesto.',
      'Avisar o cliente imediatamente no WhatsApp com novo prazo realista.',
      'Se o atraso passar de 25 min em pedido crítico, oferecer alternativa expressa (2º motoboy / Uber Flash).',
      'Confirmar chegada efetiva e agradecer a paciência.',
    ],
    customerMessageTemplate: '{{contato}}, te avisando de forma transparente *antes* de estourar o prazo: nosso motoboy pegou trânsito/imprevisto na rota anterior.\nNova previsão real de *{{peca}}* na {{oficina}}: *{{prazo}}*. Se estiver urgente no elevador, me avisa agora que mando por app expresso!',
  },
  {
    id: 'log-reversa',
    type: 'LOGISTICA_REVERSA',
    title: 'Logística Reversa — Devolução & Garantia Limpa',
    checklistSteps: [
      'Verificar estado da embalagem original, peça limpa (sem graxa excessiva se devolução) e ausência de marcas de montagem.',
      'Confirmar número da NF/romaneio e data da compra dentro do prazo de devolução.',
      'Em caso de garantia técnica, preencher ficha de defeito + foto/laudo da oficina.',
      'Emitir protocolo de coleta e agendar retirada junto da próxima rota do bairro.',
      'Garantir baixa financeira/crédito ao cliente e comunicar conclusão no WhatsApp.',
    ],
    customerMessageTemplate: 'Oi {{contato}}! Registrei sua solicitação de devolução/garantia de *{{peca}}* da {{oficina}}.\nVou coletar junto da próxima rota (*{{prazo}}*). Por favor, deixe a peça na *embalagem original* com a nota/romaneio pra agilizar a baixa/crédito pra você!',
  },
];

export const DEFAULT_COMBO_CONFIG: ComboSyncConfig = {
  id: 'default',
  azCommandUrl: 'https://wallacextreme.github.io/az-command/',
  defaultCoordinatorName: 'Coordenador',
  defaultStoreName: 'AZ Autopeças B2B',
  importedPriorityClients: [
    {
      id: 'sample-cli-1',
      name: 'Auto Center São Jorge (Exemplo)',
      contactName: 'Marcos',
      phone: '11999990001',
      status: 'RAC_INATIVO',
      lastPurchaseDate: '2026-11-28',
      monthlyAvg: 8400,
      notes: 'Exemplo local — substitua importando o JSON do AZ-COMMAND.',
    },
    {
      id: 'sample-cli-2',
      name: 'Oficina Mecânica Progresso (Exemplo)',
      contactName: 'Ricardo',
      phone: '11999990002',
      status: 'EM_QUEDA',
      lastPurchaseDate: '2026-12-10',
      monthlyAvg: 6200,
      notes: 'Exemplo local — foco em freio e suspensão.',
    },
    {
      id: 'sample-cli-3',
      name: 'Box Turbo Serviços Automotivos (Exemplo)',
      contactName: 'Aline',
      phone: '11999990003',
      status: 'ATIVO',
      lastPurchaseDate: '2026-12-19',
      monthlyAvg: 9800,
      notes: 'Exemplo local — rotina 10/10 pela manhã.',
    },
  ],
};

export async function seedIfEmpty(): Promise<void> {
  const [
    scriptsCount,
    templatesCount,
    crossSellCount,
    objectionsCount,
    logisticsCount,
    config,
  ] = await Promise.all([
    db.callScripts.count(),
    db.whatsappTemplates.count(),
    db.crossSellMatrix.count(),
    db.objections.count(),
    db.logisticsProtocols.count(),
    db.comboSyncConfig.get('default'),
  ]);

  const ops: Promise<unknown>[] = [];

  if (scriptsCount === 0) ops.push(db.callScripts.bulkPut(SEED_CALL_SCRIPTS));
  if (templatesCount === 0) ops.push(db.whatsappTemplates.bulkPut(SEED_WHATSAPP_TEMPLATES));
  if (crossSellCount === 0) ops.push(db.crossSellMatrix.bulkPut(SEED_CROSS_SELL_MATRIX));
  if (objectionsCount === 0) ops.push(db.objections.bulkPut(SEED_OBJECTIONS));
  if (logisticsCount === 0) ops.push(db.logisticsProtocols.bulkPut(SEED_LOGISTICS_PROTOCOLS));
  if (!config) ops.push(db.comboSyncConfig.put(DEFAULT_COMBO_CONFIG));

  if (ops.length > 0) {
    await Promise.all(ops);
  }
}

export async function resetToFactorySeeds(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.callScripts,
      db.whatsappTemplates,
      db.crossSellMatrix,
      db.objections,
      db.logisticsProtocols,
    ],
    async () => {
      await Promise.all([
        db.callScripts.clear(),
        db.whatsappTemplates.clear(),
        db.crossSellMatrix.clear(),
        db.objections.clear(),
        db.logisticsProtocols.clear(),
      ]);
      await Promise.all([
        db.callScripts.bulkPut(SEED_CALL_SCRIPTS),
        db.whatsappTemplates.bulkPut(SEED_WHATSAPP_TEMPLATES),
        db.crossSellMatrix.bulkPut(SEED_CROSS_SELL_MATRIX),
        db.objections.bulkPut(SEED_OBJECTIONS),
        db.logisticsProtocols.bulkPut(SEED_LOGISTICS_PROTOCOLS),
      ]);
    },
  );
}
