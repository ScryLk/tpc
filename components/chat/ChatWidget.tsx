'use client'

import { useEffect, useRef, useState } from 'react'
import { BUSINESS } from '@/lib/business'
import { useContactModal } from '@/lib/contact-modal'

type Action =
  | { kind: 'intent'; id: string }
  | { kind: 'whatsapp' }
  | { kind: 'contact' }
  | { kind: 'map' }
  | { kind: 'restart' }

type Option = {
  label: string
  action: Action
}

type Intent = {
  answer: string[]
  options: Option[]
}

const back = (cat: string): Option => ({
  label: '← Voltar',
  action: { kind: 'intent', id: cat },
})
const menu = (): Option => ({
  label: 'Menu principal',
  action: { kind: 'restart' },
})
const wa = (): Option => ({ label: 'Falar no WhatsApp', action: { kind: 'whatsapp' } })

const INTENTS: Record<string, Intent> = {
  // ─── Menu principal ──────────────────────────────────────────────
  start: {
    answer: [
      'Oi! Sou o assistente da TPC Performance.',
      'Sobre qual assunto você quer saber?',
    ],
    options: [
      { label: 'O que é remap de ECU?', action: { kind: 'intent', id: 'cat_conceitos' } },
      { label: 'Stages (1, 2 e 3)', action: { kind: 'intent', id: 'cat_stages' } },
      { label: 'Preço e pagamento', action: { kind: 'intent', id: 'cat_precos' } },
      { label: 'Garantia e segurança', action: { kind: 'intent', id: 'cat_garantia' } },
      { label: 'Tempo e processo', action: { kind: 'intent', id: 'cat_tempo' } },
      { label: 'Carros atendidos', action: { kind: 'intent', id: 'cat_carros' } },
      { label: 'Serviços específicos', action: { kind: 'intent', id: 'cat_servicos' } },
      { label: 'Resultados esperados', action: { kind: 'intent', id: 'cat_resultados' } },
      { label: 'Localização e atendimento', action: { kind: 'intent', id: 'cat_local' } },
      { label: 'Sobre a TPC', action: { kind: 'intent', id: 'cat_empresa' } },
      { label: 'Falar com humano →', action: { kind: 'contact' } },
    ],
  },

  // ─── Categoria: Conceitos ─────────────────────────────────────────
  cat_conceitos: {
    answer: ['Beleza! Qual conceito você quer entender?'],
    options: [
      { label: 'O que é remap?', action: { kind: 'intent', id: 'what_is' } },
      { label: 'O que é ECU?', action: { kind: 'intent', id: 'what_ecu' } },
      { label: 'Diferença pra chip de pedal', action: { kind: 'intent', id: 'diff_chip_pedal' } },
      { label: 'Diferença pra módulo de potência', action: { kind: 'intent', id: 'diff_modulo' } },
      { label: 'O que é dinamômetro?', action: { kind: 'intent', id: 'what_dyno' } },
      { label: 'O que é mapa de injeção?', action: { kind: 'intent', id: 'what_mapa' } },
      menu(),
    ],
  },
  what_is: {
    answer: [
      'Remap é a reescrita do software que controla seu motor (a ECU).',
      'A montadora deixa o motor calibrado de forma conservadora pra atender vários mercados, climas e tipos de combustível. A gente recalibra pra extrair o que o motor já tem de melhor — sem trocar peça nenhuma.',
      'Resultado: mais torque, melhor resposta de acelerador, economia ajustada conforme o objetivo.',
    ],
    options: [
      { label: 'E o ECU, o que é?', action: { kind: 'intent', id: 'what_ecu' } },
      { label: 'É reversível?', action: { kind: 'intent', id: 'reversible' } },
      back('cat_conceitos'),
      menu(),
    ],
  },
  what_ecu: {
    answer: [
      'ECU = Engine Control Unit, ou Unidade de Controle do Motor.',
      'É o "cérebro" do carro: um computador que recebe leituras de dezenas de sensores e decide quanto combustível injetar, quando dar a faísca, quando abrir a turbina, etc.',
      'No remap a gente reescreve só o software dela. O hardware fica intocado.',
    ],
    options: [
      { label: 'O que é remap?', action: { kind: 'intent', id: 'what_is' } },
      { label: 'Mexe na fiação?', action: { kind: 'intent', id: 'fiacao' } },
      back('cat_conceitos'),
      menu(),
    ],
  },
  diff_chip_pedal: {
    answer: [
      'Chip de pedal só engana o sinal do acelerador eletrônico — dá impressão de mais resposta, mas não muda a potência real do motor.',
      'Remap reescreve o software da ECU: muda o mapa de combustível, ignição, pressão de turbo etc. Aí sim você tem ganho mensurável em dinamômetro.',
      'Chip de pedal é placebo. Remap é tuning de verdade.',
    ],
    options: [
      { label: 'Diferença pra módulo?', action: { kind: 'intent', id: 'diff_modulo' } },
      { label: 'Quanto cv ganho?', action: { kind: 'intent', id: 'ganho_cv' } },
      back('cat_conceitos'),
      menu(),
    ],
  },
  diff_modulo: {
    answer: [
      'Módulo de potência (powerbox, jetbag, etc.) é uma caixinha que se pluga entre sensores e ECU, "mentindo" pra ela alterar pressão de turbo ou injeção.',
      'Funciona, mas tem 2 problemas: não é fino-ajustado pro teu motor específico, e fica visível em qualquer diagnóstico — mais fácil de detectar que remap.',
      'Remap é solução nativa, dentro da ECU. Mais seguro e mais preciso.',
    ],
    options: [
      { label: 'Perde garantia?', action: { kind: 'intent', id: 'perde_garantia' } },
      { label: 'É detectado em revisão?', action: { kind: 'intent', id: 'detectado_revisao' } },
      back('cat_conceitos'),
      menu(),
    ],
  },
  what_dyno: {
    answer: [
      'Dinamômetro é o equipamento que mede potência e torque reais do motor.',
      'Não dependemos de catálogo — colocamos o carro no dyno antes e depois do remap pra provar o ganho exato em cv e kgfm.',
      'Você sai com o gráfico em mãos.',
    ],
    options: [
      { label: 'Quanto cv ganho?', action: { kind: 'intent', id: 'ganho_cv' } },
      { label: 'Mostram resultados reais?', action: { kind: 'intent', id: 'resultados_reais' } },
      back('cat_conceitos'),
      menu(),
    ],
  },
  what_mapa: {
    answer: [
      'Mapa de injeção é a tabela que a ECU consulta pra decidir: "nesse RPM com essa pressão de turbo, injeta X de combustível e adianta Y graus de ignição".',
      'A montadora tem dezenas dessas tabelas. No remap ajustamos as principais (combustível, ignição, boost, torque) pra otimizar o conjunto.',
    ],
    options: [
      { label: 'O que é remap?', action: { kind: 'intent', id: 'what_is' } },
      { label: 'É seguro pro motor?', action: { kind: 'intent', id: 'seguro_motor' } },
      back('cat_conceitos'),
      menu(),
    ],
  },

  // ─── Categoria: Stages ───────────────────────────────────────────
  cat_stages: {
    answer: ['Os estágios variam pelo nível de modificação do carro:'],
    options: [
      { label: 'Stage 1', action: { kind: 'intent', id: 'stage_1' } },
      { label: 'Stage 2', action: { kind: 'intent', id: 'stage_2' } },
      { label: 'Stage 3', action: { kind: 'intent', id: 'stage_3' } },
      { label: 'Qual é pra mim?', action: { kind: 'intent', id: 'qual_stage' } },
      menu(),
    ],
  },
  stage_1: {
    answer: [
      'Stage 1: só calibração via software. Nenhuma peça trocada.',
      'Ganho típico: 15-30% mais torque e potência. Reta limpa, sem light no painel, garantia da nossa parte de 12 meses.',
      'É o mais procurado — relação custo-benefício imbatível.',
    ],
    options: [
      { label: 'Quanto custa?', action: { kind: 'intent', id: 'custo_stage_1' } },
      { label: 'Quanto tempo demora?', action: { kind: 'intent', id: 'tempo_servico' } },
      back('cat_stages'),
      menu(),
    ],
  },
  stage_2: {
    answer: [
      'Stage 2: requer pelo menos uma modificação de hardware — geralmente downpipe, escape esportivo ou filtro de ar de alta vazão.',
      'Ganho típico: 25-40%. A ECU é recalibrada pra extrair o máximo dessas mods.',
    ],
    options: [
      { label: 'Quanto custa?', action: { kind: 'intent', id: 'custo_stage_2' } },
      { label: 'Que peças preciso?', action: { kind: 'intent', id: 'pecas_stage_2' } },
      back('cat_stages'),
      menu(),
    ],
  },
  stage_3: {
    answer: [
      'Stage 3: pacote completo. Turbo maior, injetores maiores, intercooler reforçado, embreagem reforçada.',
      'Ganho típico: 50%+. Pra quem quer carro de pista ou drag — não é uso urbano.',
      'Requer planejamento longo e budget significativo. Vamos conversar.',
    ],
    options: [
      wa(),
      { label: 'Quanto custa?', action: { kind: 'intent', id: 'custo_stage_3' } },
      back('cat_stages'),
      menu(),
    ],
  },
  qual_stage: {
    answer: [
      'Pergunta-chave: qual seu objetivo?',
      '• Mais resposta no dia-a-dia, ultrapassagem no asfalto: Stage 1 resolve.',
      '• Já tem escape/downpipe ou planeja instalar: Stage 2.',
      '• Carro só pra track/drag, sem compromisso de uso urbano: Stage 3.',
    ],
    options: [
      wa(),
      { label: 'Falar pelo formulário', action: { kind: 'contact' } },
      back('cat_stages'),
      menu(),
    ],
  },
  pecas_stage_2: {
    answer: [
      'Pacote básico Stage 2 (escolha pelo menos uma): downpipe sem catalisador, filtro de ar esportivo de alta vazão (K&N/BMC), escape cat-back.',
      'Pacote ideal: downpipe + intake + escape. Aí sim o Stage 2 entrega tudo que pode.',
    ],
    options: [
      { label: 'Voltar pra Stage 2', action: { kind: 'intent', id: 'stage_2' } },
      wa(),
      menu(),
    ],
  },

  // ─── Categoria: Preços ───────────────────────────────────────────
  cat_precos: {
    answer: [
      'O valor varia bastante por motor e estágio. Posso te dar uma ideia geral ou orçamento exato.',
    ],
    options: [
      { label: 'Quanto custa Stage 1?', action: { kind: 'intent', id: 'custo_stage_1' } },
      { label: 'Quanto custa Stage 2?', action: { kind: 'intent', id: 'custo_stage_2' } },
      { label: 'Quanto custa Stage 3?', action: { kind: 'intent', id: 'custo_stage_3' } },
      { label: 'Formas de pagamento', action: { kind: 'intent', id: 'pagamento' } },
      { label: 'Tem desconto?', action: { kind: 'intent', id: 'desconto' } },
      { label: 'Orçamento exato', action: { kind: 'contact' } },
      menu(),
    ],
  },
  custo_stage_1: {
    answer: [
      'Stage 1 varia conforme o motor — 1.0 turbo, 1.4 TSI, 2.0 TFSI etc. têm tempos de trabalho e dificuldades diferentes.',
      'Pra te dar o valor certo, manda marca/modelo/ano que respondo em minutos.',
    ],
    options: [wa(), { label: 'Pelo formulário', action: { kind: 'contact' } }, back('cat_precos'), menu()],
  },
  custo_stage_2: {
    answer: [
      'Stage 2 normalmente custa entre 1.4x e 1.8x do Stage 1, dependendo da extensão das modificações.',
      'Não incluímos hardware no preço — você compra escape/downpipe separado conforme nossa indicação.',
    ],
    options: [wa(), back('cat_precos'), menu()],
  },
  custo_stage_3: {
    answer: [
      'Stage 3 é projeto sob medida — não tem tabela.',
      'Pacote típico (turbo + injetores + IC + remap + dyno) começa em valores significativos. Vamos conversar pra dimensionar.',
    ],
    options: [wa(), back('cat_precos'), menu()],
  },
  pagamento: {
    answer: [
      'Aceitamos: PIX (preferencial), cartão de crédito (até 6x sem juros), débito e dinheiro.',
      'Stage 2/3 podem ser parcelados em mais vezes com taxa de cartão.',
    ],
    options: [
      { label: 'Tem desconto?', action: { kind: 'intent', id: 'desconto' } },
      back('cat_precos'),
      menu(),
    ],
  },
  desconto: {
    answer: [
      'Sim — PIX à vista tem 5% off no Stage 1.',
      'Trazendo um amigo (indicação que fechou serviço) você ganha 10% de desconto na próxima visita.',
    ],
    options: [wa(), back('cat_precos'), menu()],
  },

  // ─── Categoria: Garantia ─────────────────────────────────────────
  cat_garantia: {
    answer: ['Sobre segurança e garantias, o que te preocupa?'],
    options: [
      { label: 'Perde garantia da concessionária?', action: { kind: 'intent', id: 'perde_garantia' } },
      { label: 'É detectado em revisão?', action: { kind: 'intent', id: 'detectado_revisao' } },
      { label: 'Garantia da TPC', action: { kind: 'intent', id: 'garantia_tpc' } },
      { label: 'É seguro pro meu motor?', action: { kind: 'intent', id: 'seguro_motor' } },
      { label: 'Pode estourar o motor?', action: { kind: 'intent', id: 'estourar_motor' } },
      { label: 'Aumenta o consumo?', action: { kind: 'intent', id: 'aumenta_consumo' } },
      { label: 'É reversível?', action: { kind: 'intent', id: 'reversible' } },
      menu(),
    ],
  },
  perde_garantia: {
    answer: [
      'Tecnicamente, qualquer alteração de software pode ser apontada como motivo de perda de garantia pela montadora.',
      'Na prática: como a reprogramação não deixa rastro físico (nada é furado/soldado), em concessionárias com scanner padrão o trabalho passa despercebido.',
      'E pra revisões críticas ou recalls, a gente reverte pro mapa original — fica como saiu de fábrica.',
    ],
    options: [
      { label: 'É reversível?', action: { kind: 'intent', id: 'reversible' } },
      { label: 'Detectado em revisão?', action: { kind: 'intent', id: 'detectado_revisao' } },
      back('cat_garantia'),
      menu(),
    ],
  },
  detectado_revisao: {
    answer: [
      'Scanner padrão de concessionária não detecta — só lê códigos de falha, não compara software.',
      'Algumas marcas têm sistema de "checksum" da ECU em servidor — caso raro, normalmente só ativado em recalls.',
      'Pra qualquer revisão crítica, voltamos pro mapa de fábrica e depois reaplicamos. Combinamos no agendamento.',
    ],
    options: [
      { label: 'É reversível?', action: { kind: 'intent', id: 'reversible' } },
      back('cat_garantia'),
      menu(),
    ],
  },
  garantia_tpc: {
    answer: [
      '12 meses integrais sobre a calibração — qualquer problema relacionado à reprogramação a gente cobre.',
      'Inclui restore gratuito caso precise voltar à fábrica.',
      'Não inclui peças mecânicas (que não dependem do nosso serviço).',
    ],
    options: [back('cat_garantia'), wa(), menu()],
  },
  seguro_motor: {
    answer: [
      'Sim — trabalhamos dentro da margem de segurança que o próprio fabricante deixou.',
      'Toda calibração respeita limites de pressão de turbo, temperatura, tensões internas etc. Nada exotérico.',
      'Em motores com folga grande de margem (TSI, EcoBoost, B58 etc.) os ganhos são maiores. Em motores já no limite (atmosféricos antigos), os ganhos são modestos justamente pra preservar o motor.',
    ],
    options: [
      { label: 'Pode estourar o motor?', action: { kind: 'intent', id: 'estourar_motor' } },
      back('cat_garantia'),
      menu(),
    ],
  },
  estourar_motor: {
    answer: [
      'Resposta direta: não, desde que feito por gente séria.',
      'O que estoura motor é tuning amador que extrapola limites — pressão de turbo abusiva sem reforço, mistura pobre, knock contínuo.',
      'A gente trabalha conservador, com leitura de sensores em tempo real, knock protection ativa, e teste em dyno antes de liberar.',
    ],
    options: [
      { label: 'Garantia TPC', action: { kind: 'intent', id: 'garantia_tpc' } },
      back('cat_garantia'),
      menu(),
    ],
  },
  aumenta_consumo: {
    answer: [
      'Depende de como você dirige depois.',
      'Andando igual a antes: o consumo em viagem geralmente CAI 5-10%, porque o motor faz a mesma carga com menos esforço.',
      'Andando "experimentando" o ganho (acelerando mais), o consumo sobe — é trade-off direto, mais ar+combustível = mais empuxo.',
    ],
    options: [
      { label: 'Vida útil do motor', action: { kind: 'intent', id: 'vida_util' } },
      back('cat_garantia'),
      menu(),
    ],
  },

  // ─── Categoria: Tempo e processo ────────────────────────────────
  cat_tempo: {
    answer: ['Sobre o tempo do serviço:'],
    options: [
      { label: 'Quanto tempo demora?', action: { kind: 'intent', id: 'tempo_servico' } },
      { label: 'Preciso deixar o carro?', action: { kind: 'intent', id: 'deixar_carro' } },
      { label: 'Posso esperar na oficina?', action: { kind: 'intent', id: 'esperar' } },
      { label: 'Como agendar?', action: { kind: 'intent', id: 'agendar' } },
      { label: 'Tem que tirar a ECU?', action: { kind: 'intent', id: 'tirar_ecu' } },
      { label: 'Mexe na fiação?', action: { kind: 'intent', id: 'fiacao' } },
      menu(),
    ],
  },
  tempo_servico: {
    answer: [
      'Stage 1: aproximadamente 4 horas. Deixa de manhã, busca à tarde.',
      'Stage 2: 4-6 horas (depende se hardware já foi instalado).',
      'Stage 3: pode levar 1-2 dias com teste em dyno.',
    ],
    options: [
      { label: 'Preciso deixar o carro?', action: { kind: 'intent', id: 'deixar_carro' } },
      back('cat_tempo'),
      menu(),
    ],
  },
  deixar_carro: {
    answer: [
      'Sim — o ideal é deixar pra gente ter tempo de fazer backup, alterar e testar com calma.',
      'Se quiser esperar, a sala tem café e wifi. Mas como leva 4h+, geralmente é mais prático deixar.',
    ],
    options: [
      { label: 'Onde fica?', action: { kind: 'intent', id: 'endereco' } },
      back('cat_tempo'),
      menu(),
    ],
  },
  esperar: {
    answer: [
      'Pode esperar sim — tem sala com café, wifi e sofá.',
      'Mas seja realista: Stage 1 são 4 horas, Stage 2 podem ser 6+. Levar laptop, livro, paciência :)',
    ],
    options: [back('cat_tempo'), menu()],
  },
  agendar: {
    answer: [
      'Pelo formulário do site (botão Agendar no topo) ou direto pelo WhatsApp.',
      'Agenda costuma ter slot disponível em 3-5 dias. Stage 2/3 pedimos 1 semana de antecedência.',
    ],
    options: [
      { label: 'Abrir formulário', action: { kind: 'contact' } },
      wa(),
      back('cat_tempo'),
      menu(),
    ],
  },
  tirar_ecu: {
    answer: [
      'Não. A reprogramação é feita 100% pela porta OBD-II — o mesmo conector que a concessionária usa pra revisão.',
      'A ECU não sai do carro, não é desparafusada, não é aberta.',
    ],
    options: [
      { label: 'Mexe na fiação?', action: { kind: 'intent', id: 'fiacao' } },
      back('cat_tempo'),
      menu(),
    ],
  },
  fiacao: {
    answer: [
      'Não. Sem furar, sem soldar, sem cortar nenhum fio.',
      'Apenas conectamos o equipamento na porta OBD-II e o software flui por lá. O carro sai exatamente como entrou, fisicamente.',
    ],
    options: [
      { label: 'Tem que tirar a ECU?', action: { kind: 'intent', id: 'tirar_ecu' } },
      back('cat_tempo'),
      menu(),
    ],
  },
  reversible: {
    answer: [
      'Sim, 100%.',
      'Antes de qualquer alteração salvamos backup integral do mapa original da ECU.',
      'A qualquer momento — pra revisão, venda, recall — restauramos pro estado de fábrica. Dentro do período de garantia, esse restore é grátis.',
    ],
    options: [
      { label: 'Perde garantia?', action: { kind: 'intent', id: 'perde_garantia' } },
      back('cat_garantia'),
      menu(),
    ],
  },

  // ─── Categoria: Carros atendidos ────────────────────────────────
  cat_carros: {
    answer: ['Sobre compatibilidade:'],
    options: [
      { label: 'Quais marcas?', action: { kind: 'intent', id: 'marcas' } },
      { label: 'A partir de que ano?', action: { kind: 'intent', id: 'ano_minimo' } },
      { label: 'Atende diesel?', action: { kind: 'intent', id: 'diesel' } },
      { label: 'Atende moto?', action: { kind: 'intent', id: 'moto' } },
      { label: 'Atende caminhão?', action: { kind: 'intent', id: 'caminhao' } },
      { label: 'Atende híbrido/elétrico?', action: { kind: 'intent', id: 'hibrido_eletrico' } },
      { label: 'Importados?', action: { kind: 'intent', id: 'importados' } },
      menu(),
    ],
  },
  marcas: {
    answer: [
      'Maioria das marcas: VW, Audi, BMW, Mercedes, Ford, Chevrolet, Fiat, Renault, Peugeot, Citroën, Toyota, Honda, Hyundai, Kia, Jeep, Mitsubishi, Subaru, Nissan, Mini, Porsche, Range Rover, Land Rover, Volvo.',
      'Pra confirmar o seu modelo específico, manda marca/modelo/ano que checo na hora.',
    ],
    options: [wa(), back('cat_carros'), menu()],
  },
  ano_minimo: {
    answer: [
      'A partir de 1996 (qualquer carro com porta OBD-II padrão).',
      'Carros mais antigos (pré-1996) usavam ECUs proprietárias sem padrão de comunicação — esses ficam fora do nosso escopo.',
    ],
    options: [back('cat_carros'), menu()],
  },
  diesel: {
    answer: [
      'Sim, atendemos diesel. Diesel turbo (HiLux, Ranger, S10, Amarok, etc.) responde MUITO bem a remap.',
      'Ganhos típicos: 25-40% de torque, melhor resposta no fora-de-estrada, economia em viagem.',
      'Também fazemos delete de DPF/EGR quando aplicável.',
    ],
    options: [
      { label: 'O que é DPF/EGR?', action: { kind: 'intent', id: 'dpf_egr' } },
      back('cat_carros'),
      menu(),
    ],
  },
  moto: {
    answer: [
      'Não atendemos motos no momento — eletrônica de moto é muito diferente e exige equipamento específico.',
      'Se conhecer alguém que faz, posso indicar contatos que confiamos.',
    ],
    options: [back('cat_carros'), menu()],
  },
  caminhao: {
    answer: [
      'Sim, atendemos caminhões e utilitários pesados (Scania, Volvo, Mercedes, Iveco, MAN, DAF).',
      'Pra frotas, oferecemos remap focado em economia e gestão de consumo — não potência. Conversa com a gente sobre o caso.',
    ],
    options: [wa(), back('cat_carros'), menu()],
  },
  hibrido_eletrico: {
    answer: [
      'Híbridos com motor a combustão (Corolla Hybrid, HR-V, Civic) — atendemos a parte do motor convencional.',
      'Elétrico puro (BYD, Tesla, Ioniq) — não atuamos. A ECU desses carros é fechada e os ganhos viriam só pelo gerenciamento da bateria, fora do escopo.',
    ],
    options: [back('cat_carros'), menu()],
  },
  importados: {
    answer: [
      'Sim, atendemos importados com prazer — Audi, BMW, Mercedes, Porsche, Volvo etc.',
      'Importados normalmente têm motores mais conservadores no Brasil que em outros mercados (combustível, normas). Os ganhos são maiores justamente por isso.',
    ],
    options: [wa(), back('cat_carros'), menu()],
  },

  // ─── Categoria: Serviços específicos ────────────────────────────
  cat_servicos: {
    answer: ['Serviços extras além do remap básico:'],
    options: [
      { label: 'Pop & Bang', action: { kind: 'intent', id: 'pop_bang' } },
      { label: 'DPF / EGR off (diesel)', action: { kind: 'intent', id: 'dpf_egr' } },
      { label: 'Launch Control', action: { kind: 'intent', id: 'launch_control' } },
      { label: 'Desativar start-stop', action: { kind: 'intent', id: 'start_stop' } },
      { label: 'Mapas múltiplos (chave)', action: { kind: 'intent', id: 'mapas_multiplos' } },
      { label: 'Só diagnóstico', action: { kind: 'intent', id: 'so_diagnostico' } },
      menu(),
    ],
  },
  pop_bang: {
    answer: [
      'Pop & Bang (ou crackle map) faz o motor estouros e pops no escape ao tirar o pé em alta rotação.',
      'Só visual/sonoro — não dá ganho de potência. Combina com escape esportivo.',
      'Ofertado como add-on em Stage 1+.',
    ],
    options: [wa(), back('cat_servicos'), menu()],
  },
  dpf_egr: {
    answer: [
      'DPF (filtro de partículas) e EGR (recirculação de gases) são sistemas anti-poluição de motores diesel — necessários, mas frequentemente entopem ou falham, gerando perda de potência e custo alto de manutenção.',
      'Em uso off-road / agrícola onde não passa por inspeção, podemos desativar via software + delete físico.',
      'Importante: em via pública isso pode infringir normas ambientais. Conversamos cada caso.',
    ],
    options: [wa(), back('cat_servicos'), menu()],
  },
  launch_control: {
    answer: [
      'Launch Control limita o RPM durante a largada com embreagem solta, mantendo o turbo cheio.',
      'Quando você solta a embreagem, o carro sai com torque máximo já disponível — arrancada brutal.',
      'Disponível em Stage 1+ pra motores turbo com embreagem manual ou DSG.',
    ],
    options: [back('cat_servicos'), menu()],
  },
  start_stop: {
    answer: [
      'Sim, desativamos a função start-stop via software — o motor para de desligar nos sinais.',
      'Útil pra quem acha o desligamento incômodo ou pra preservar bateria/motor de partida em uso intenso urbano.',
    ],
    options: [back('cat_servicos'), menu()],
  },
  mapas_multiplos: {
    answer: [
      'Em alguns modelos podemos carregar 2-3 mapas na ECU, alternáveis por chave secreta no painel ou comando OBD.',
      'Exemplo: mapa Stock pra valet/concessionária, mapa Stage 1 pro dia-a-dia, mapa Race pra pista.',
      'Disponível conforme arquitetura da ECU — confirmamos pro seu modelo.',
    ],
    options: [wa(), back('cat_servicos'), menu()],
  },
  so_diagnostico: {
    answer: [
      'Sim, fazemos diagnóstico avulso — leitura completa da ECU + análise de logs.',
      'Útil pra quem desconfia de problema mas as luzes do painel não acenderam, ou pra avaliar carro antes da compra.',
      'Inclui laudo escrito com nossas observações.',
    ],
    options: [wa(), back('cat_servicos'), menu()],
  },

  // ─── Categoria: Resultados ──────────────────────────────────────
  cat_resultados: {
    answer: ['O que esperar do remap em termos de número?'],
    options: [
      { label: 'Quanto cv eu ganho?', action: { kind: 'intent', id: 'ganho_cv' } },
      { label: 'Quanto torque eu ganho?', action: { kind: 'intent', id: 'ganho_torque' } },
      { label: 'Mostram resultados reais?', action: { kind: 'intent', id: 'resultados_reais' } },
      { label: 'Vida útil do motor', action: { kind: 'intent', id: 'vida_util' } },
      { label: 'Preciso gasolina premium?', action: { kind: 'intent', id: 'gasolina_premium' } },
      { label: 'Aumenta consumo?', action: { kind: 'intent', id: 'aumenta_consumo' } },
      menu(),
    ],
  },
  ganho_cv: {
    answer: [
      'Depende do motor. Faixa típica:',
      '• 1.0 TSI Stage 1: +15-20 cv',
      '• 1.4 TSI Stage 1: +30-40 cv',
      '• 2.0 TFSI Stage 1: +40-60 cv',
      '• 3.0 TFSI/N55/B58 Stage 1: +60-80 cv',
    ],
    options: [
      { label: 'Quanto torque ganho?', action: { kind: 'intent', id: 'ganho_torque' } },
      back('cat_resultados'),
      menu(),
    ],
  },
  ganho_torque: {
    answer: [
      'Torque é normalmente onde o ganho é mais sentido. Faixa típica em Stage 1:',
      '• 1.0/1.4 turbo: +30-50 Nm',
      '• 2.0 turbo: +60-100 Nm',
      '• Diesel turbo: +60-120 Nm',
      'O carro fica visivelmente "mais redondo" mesmo em baixa rotação.',
    ],
    options: [back('cat_resultados'), menu()],
  },
  resultados_reais: {
    answer: [
      'Sim — testamos cada carro em dinamômetro antes e depois.',
      'Você sai com gráficos comparativos em mãos, mostrando potência e torque em cada faixa de RPM.',
      'Sem promessa de catálogo, só números reais do teu motor.',
    ],
    options: [
      { label: 'O que é dinamômetro?', action: { kind: 'intent', id: 'what_dyno' } },
      back('cat_resultados'),
      menu(),
    ],
  },
  vida_util: {
    answer: [
      'Trabalhamos dentro da margem deixada pelo fabricante — não estressamos o motor além do que ele suporta.',
      'Manutenção em dia (óleo, filtros) e dirigir com sensatez → vida útil idêntica ao original.',
      'Estatística honesta: motores com remap conservador raramente apresentam problemas relacionados à reprogramação.',
    ],
    options: [
      { label: 'Pode estourar o motor?', action: { kind: 'intent', id: 'estourar_motor' } },
      back('cat_resultados'),
      menu(),
    ],
  },
  gasolina_premium: {
    answer: [
      'Pra Stage 1 a maioria dos motores trabalha com gasolina comum sem problema.',
      'Pra Stage 2/3 ou motores de alta compressão (Audi RS, M-Power, AMG), gasolina premium (Podium, V-Power) é recomendada — extrai mais performance e protege o motor.',
      'Definimos no agendamento qual combustível tu vai usar e calibramos pra ele.',
    ],
    options: [back('cat_resultados'), menu()],
  },

  // ─── Categoria: Localização ─────────────────────────────────────
  cat_local: {
    answer: ['Sobre nosso atendimento:'],
    options: [
      { label: 'Onde fica?', action: { kind: 'intent', id: 'endereco' } },
      { label: 'Horário de funcionamento', action: { kind: 'intent', id: 'horario' } },
      { label: 'Atende fora de Panambi?', action: { kind: 'intent', id: 'fora_panambi' } },
      { label: 'Posso mandar a ECU?', action: { kind: 'intent', id: 'enviar_ecu' } },
      { label: 'Atende em domicílio?', action: { kind: 'intent', id: 'domicilio' } },
      menu(),
    ],
  },
  endereco: {
    answer: [
      `${BUSINESS.address.street}, ${BUSINESS.address.neighborhood}, ${BUSINESS.address.city} – ${BUSINESS.address.state}.`,
      `CEP ${BUSINESS.address.cep}.`,
      'Posso abrir o Google Maps pra você.',
    ],
    options: [
      { label: 'Abrir no Google Maps', action: { kind: 'map' } },
      { label: 'Horário', action: { kind: 'intent', id: 'horario' } },
      back('cat_local'),
      menu(),
    ],
  },
  horario: {
    answer: [
      'Segunda a sexta: 8h–12h e 13h30–18h.',
      'Sábados: atendimento sob agendamento prévio.',
      'WhatsApp: a gente responde mesmo fora do horário comercial, dentro do razoável :)',
    ],
    options: [wa(), back('cat_local'), menu()],
  },
  fora_panambi: {
    answer: [
      'Atendemos toda a região central do RS — Ijuí, Santa Maria, Cruz Alta, Carazinho, Passo Fundo, Santo Ângelo, etc.',
      'Cliente vem até nossa oficina em Panambi. Pra Porto Alegre ou outras regiões longe, conversamos sobre logística.',
    ],
    options: [back('cat_local'), menu()],
  },
  enviar_ecu: {
    answer: [
      'Em casos específicos sim — desmonta-se a ECU do carro, envia pelo Correio/transportadora.',
      'Pra Stage 1 simples isso pode funcionar. Mas pra Stage 2/3 ou diagnóstico completo, precisamos do carro inteiro.',
      'Avalia com a gente caso a caso.',
    ],
    options: [wa(), back('cat_local'), menu()],
  },
  domicilio: {
    answer: [
      'Geralmente não — precisamos da estrutura da oficina (dinamômetro, fontes estabilizadas, conexão).',
      'Pra clientes especiais ou casos de frota, podemos avaliar deslocamento. Conversa com a gente.',
    ],
    options: [wa(), back('cat_local'), menu()],
  },

  // ─── Categoria: Sobre empresa ───────────────────────────────────
  cat_empresa: {
    answer: ['Mais sobre a TPC Performance:'],
    options: [
      { label: 'Quem é a TPC?', action: { kind: 'intent', id: 'quem_e' } },
      { label: 'Há quanto tempo?', action: { kind: 'intent', id: 'tempo_mercado' } },
      { label: 'Quem é o responsável técnico?', action: { kind: 'intent', id: 'responsavel' } },
      { label: 'Têm certificação?', action: { kind: 'intent', id: 'certificacao' } },
      { label: 'Equipamentos usados', action: { kind: 'intent', id: 'equipamentos' } },
      menu(),
    ],
  },
  quem_e: {
    answer: [
      'TPC Performance (Thomas PowerChip) é uma oficina especializada exclusivamente em reprogramação de injeção eletrônica.',
      'Não fazemos mecânica geral — fazemos UMA coisa e fazemos bem feito: extrair o melhor que cada motor tem a oferecer.',
    ],
    options: [back('cat_empresa'), menu()],
  },
  tempo_mercado: {
    answer: ['Atuando desde 2013 com remap profissional. Mais de uma década atendendo clientes da região central do RS e além.'],
    options: [back('cat_empresa'), menu()],
  },
  responsavel: {
    answer: [
      'Thomas é o responsável técnico — formado em mecatrônica, especializado em reprogramação de ECUs europeias e asiáticas.',
      'Faz cursos de atualização periodicamente pra acompanhar protocolos novos (BMW B-series, VAG MEDC17, EDC17, etc.)',
    ],
    options: [back('cat_empresa'), menu()],
  },
  certificacao: {
    answer: [
      'Sim — usamos ferramentas certificadas (CMD, KESS3, Autotuner, Magicmotorsport, Alientech) e parceria com mapeadores europeus que assinam os arquivos.',
      'Não trabalhamos com soluções piratas/genéricas. Cada motor tem mapa próprio, testado.',
    ],
    options: [back('cat_empresa'), menu()],
  },
  equipamentos: {
    answer: [
      'Equipamentos principais: KESS3 e CMD pra leitura/escrita OBD, Autotuner pra ECUs especiais, dinamômetro inercial, osciloscópio, multímetro automotivo.',
      'Mais infraestrutura de bancada pra ECUs que precisam ser desbloqueadas via BDM/boot.',
    ],
    options: [back('cat_empresa'), menu()],
  },
}

type Message = {
  id: number
  from: 'bot' | 'user'
  text: string
}

let messageIdCounter = 0
const nextId = () => ++messageIdCounter

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentOptions, setCurrentOptions] = useState<Option[]>([])
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { open: openContact } = useContactModal()

  useEffect(() => {
    if (open && messages.length === 0) {
      goToIntent('start')
    }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    const t = setTimeout(() => setUnread(true), 8000)
    return () => clearTimeout(t)
  }, [])

  const pushBotMessages = (texts: string[]) => {
    setTyping(true)
    let delay = 350
    texts.forEach((text, i) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { id: nextId(), from: 'bot', text }])
        if (i === texts.length - 1) setTyping(false)
      }, delay)
      delay += Math.min(700, 220 + text.length * 14)
    })
    return delay
  }

  const goToIntent = (id: string) => {
    const intent = INTENTS[id]
    if (!intent) return
    setCurrentOptions([])
    const finalDelay = pushBotMessages(intent.answer)
    setTimeout(() => setCurrentOptions(intent.options), finalDelay)
  }

  const handleOption = (opt: Option) => {
    setMessages((prev) => [...prev, { id: nextId(), from: 'user', text: opt.label }])
    setCurrentOptions([])

    switch (opt.action.kind) {
      case 'intent':
        setTimeout(() => goToIntent(opt.action.kind === 'intent' ? opt.action.id : 'start'), 250)
        break
      case 'restart':
        setTimeout(() => goToIntent('start'), 250)
        break
      case 'whatsapp':
        window.open(BUSINESS.whatsappUrl, '_blank', 'noopener,noreferrer')
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { id: nextId(), from: 'bot', text: 'Abri o WhatsApp pra você. A gente continua por lá!' },
          ])
          setCurrentOptions([{ label: 'Voltar ao menu', action: { kind: 'restart' } }])
        }, 350)
        break
      case 'map':
        window.open(BUSINESS.mapsUrl, '_blank', 'noopener,noreferrer')
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { id: nextId(), from: 'bot', text: 'Mapa aberto. Te espero aqui!' },
          ])
          setCurrentOptions([{ label: 'Voltar ao menu', action: { kind: 'restart' } }])
        }, 350)
        break
      case 'contact':
        openContact()
        setOpen(false)
        break
    }
  }

  const toggle = () => {
    setOpen((v) => !v)
    setUnread(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Fechar assistente' : 'Abrir assistente'}
        className={`fixed z-[70] bottom-24 md:bottom-24 right-5 w-12 h-12 md:w-14 md:h-14 rounded-full bg-red text-ink grid place-items-center shadow-[0_15px_35px_-10px_rgba(225,38,28,0.6)] hover:bg-red-dark transition-all duration-300 ${open ? 'rotate-90' : ''}`}
      >
        {open ? (
          <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <>
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            {unread && (
              <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-ink border-2 border-red" />
            )}
          </>
        )}
      </button>

      {open && (
        <div className="fixed z-[70] bottom-44 right-5 w-[min(380px,calc(100vw-2.5rem))] h-[min(560px,calc(100vh-12rem))] bg-bg-surface border border-line rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-line bg-bg-elevated">
            <div className="w-9 h-9 rounded-full bg-red grid place-items-center text-ink">
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M12 2a3 3 0 0 0-3 3v1H7a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V5a3 3 0 0 0-3-3z" />
                <path d="M9 11v3M15 11v3M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium leading-tight">TPC Assistente</div>
              <div className="text-[11px] text-ink-subtle font-mono uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Online
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimizar"
              className="w-8 h-8 rounded-full grid place-items-center text-ink-muted hover:text-ink hover:bg-bg-surface transition-colors"
            >
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M19 12H5" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2.5 bg-bg">
            {messages.map((m) => (
              <Bubble key={m.id} from={m.from}>
                {m.text}
              </Bubble>
            ))}
            {typing && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {currentOptions.length > 0 && (
            <div className="px-3 py-3 border-t border-line bg-bg-surface max-h-[40%] overflow-y-auto">
              <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-subtle mb-2 px-1">
                Escolha uma opção
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentOptions.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleOption(opt)}
                    className="px-3 py-1.5 text-[12.5px] rounded-full border border-line bg-bg-elevated text-ink hover:border-red hover:text-red hover:bg-red-soft transition-colors"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="px-4 py-2 border-t border-line bg-bg-elevated text-center">
            <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-subtle">
              Respostas automáticas · Pra falar com pessoa,{' '}
              <button
                type="button"
                onClick={() => {
                  openContact()
                  setOpen(false)
                }}
                className="text-red hover:underline"
              >
                clique aqui
              </button>
            </span>
          </div>
        </div>
      )}
    </>
  )
}

function Bubble({ from, children }: { from: 'bot' | 'user'; children: React.ReactNode }) {
  if (from === 'bot') {
    return (
      <div className="flex justify-start">
        <div className="max-w-[85%] bg-bg-elevated border border-line rounded-2xl rounded-tl-md px-3.5 py-2.5 text-[13.5px] text-ink leading-relaxed">
          {children}
        </div>
      </div>
    )
  }
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] bg-red text-ink rounded-2xl rounded-tr-md px-3.5 py-2.5 text-[13.5px] leading-relaxed">
        {children}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-bg-elevated border border-line rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-ink-muted animate-pulse" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-ink-muted animate-pulse" style={{ animationDelay: '200ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-ink-muted animate-pulse" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  )
}
