export const departments = [
  {
    id: 1,
    name: "Armazém/Logística",
    procedures: [
      {
        procedureId: 1,
        title: "PEDIDO PENDENTE EXPEDIÇÃO, SEPARAÇÃO E FATURAMENTO",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/ped_pend_fat/img1.png",
            description: "Seleciona os pedidos e roteiriza"
          },
          {
            image: "/src/assets/storageLogisticsInstructionsImages/ped_pend_fat/img2.png",
            description: "Pega os pedidos roteirizados e imprime"
          },
          {
            image: "/src/assets/storageLogisticsInstructionsImages/ped_pend_fat/img3.png",
            description: "Fatura os pedidos. OBS: Para avarias, necessário incluir o pedido de venda como tal, depois faturar aqui"
          }
        ]
      },
      {
        procedureId: 2,
        title: "CONSULTA NF FORNECEDOR",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/cons_nf_forn/img1.png",
            description: "Lançar validade e lote"
          }
        ]
      },
      {
        procedureId: 3,
        title: "CONSULTA MOVIMENTAÇÃO ESTOQUE",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/cons_mov_est/img1.png",
            description: "Pode ser usado para consultar movimentações e posição de estoque. Aplique os filtros que achar necessário."
          }
        ]
      },
      {
        procedureId: 4,
        title: "MOVIMENTAÇÃO EXCEPCIONAL",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/mov_excepc/img1.png",
            description: "Movimentação entre estoques"
          }
        ]
      },
      {
        procedureId: 5,
        title: "CONFIRMAÇÃO ENTREGA",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/conf_entrega/img1.png",
            description: "Fechar roteiro"
          }
        ]
      },
      {
        procedureId: 6,
        title: "CONSULTA ROTEIRO ENTREGA",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/cons_rot_entrega/img1.png",
            description: "Roteiros em aberto"
          }
        ]
      },
      {
        procedureId: 7,
        title: "PEDIDO PENDENTE DE EXPEDIÇÃO",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/ped_pend_exp/img1.png",
            description: "Imprimir mapa para separação"
          }
        ]
      },
      {
        procedureId: 8,
        title: "ADMINISTRAÇÃO DE NF",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/adm_nf/img1.png",
            description: "Devolução"
          }
        ]
      },
      {
        procedureId: 9,
        title: "TARGET NF-E PAINEL",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/target_nfe_painel/img1.png",
            description: "Utilizado para reimprimir notas"
          },
          {
            image: "/src/assets/storageLogisticsInstructionsImages/target_nfe_painel/img2.png",
            description: ""
          }
        ]
      },
      {
        procedureId: 10,
        title: "INCLUSÃO PEDIDO DE VENDA",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/inclus_ped_vend/img1.png",
            description: "Entrada em avarias ou vencimentos. Seleciona a empresa Virginia e o tipo de venda como quebra de estoque"
          }
        ]
      },
      {
        procedureId: 11,
        title: "POSIÇÃO ESTOQUE POR LOTE",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/pos_est_p_lote/img1.png",
            description: "Utilizado para verificar a quantidade em estoque por data de validade"
          }
        ]
      },
      {
        procedureId: 12,
        title: "CADASTRO ENDEREÇO DE ESTOQUE",
        instructions: [
          {
            image: "/src/assets/storageLogisticsInstructionsImages/cad_end_est/img1.png",
            description: "Busque pela tela Cadastro de endereços de estoque"
          },
          {
            image: "/src/assets/storageLogisticsInstructionsImages/cad_end_est/img2.png",
            description: "Cadastrar novo endereço de estoque"
          }
        ]
      },
      {
        procedureId: 13,
        title: "AGENDAMENTO DE ENTREGAS",
        instructions: [
          { 
            image: "",
            description: "Consultar data disponível para realizar agendamento de entrega, através de site/plataforma próprio/própria do cliente."
          }
        ]
      },
      {
        procedureId: 14,
        title: "ADMINISTRAÇÃO ATIVIDADES LOGÍSTICAS",
        instructions: [
          { 
            image: "/src/assets/storageLogisticsInstructionsImages/adm_ativ_logist/img1.png",
            description: "Modificar algum pedido de venda"
          }
        ]
      },
      {
        procedureId: 15,
        title: "IMPORTAÇÃO XML E AUTORIZAÇÃO",
        instructions: [
          { 
            image: "/src/assets/storageLogisticsInstructionsImages/imp_xml_autor/img1.png",
            description: "Indique a pasta correspondente para mostrar os dados dos XML's baixados, selecione e importe os arquivos que deseja."
          },
          { 
            image: "",
            description: "Para facilitar na importação, crie uma pasta no seu computador própria para downloads de arquivos .xml"
          },
          { 
            image: "/src/assets/storageLogisticsInstructionsImages/imp_xml_autor/img2.png",
            description: "Na tela de autorização de XML, autorize a nota se tudo estiver correto."
          }
        ]
      },
      {
        procedureId: 16,
        title: "INCONSISTÊNCIAS EM NOTAS FISCAIS",
        instructions: [
          { 
            image: "",
            description: "Acesse o link: https://virginiadistribuidora-my.sharepoint.com/:w:/g/personal/ti_refrigerados_virginiadistribuidora_onmicrosoft_com/IQBKI49c7FJnTKElBWoU2y7-AcIX8rikxUeZ8_nDoZsvZsw?rtime=W9qHXW9_3kg"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Vendas",
    procedures: [
      {
        procedureId: 1,
        title: "INDENIZAÇÕES",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/indenizacoes/img1.png",
            description: "Para liberar um cliente para indenização, vamos à tela indenizações, clicamos no canto superior esquerdo e selecionamos o caminho 'perfis'."
          },
          { 
            image: "/src/assets/salesInstructionsImages/indenizacoes/img2.png",
            description: "O vendedor nos dirá qual o perfil do cliente, com nota fiscal ou sem nota fiscal."
          },
          { 
            image: "/src/assets/salesInstructionsImages/indenizacoes/img3.png",
            description: "Após isso, clicaremos no perfil indicado e adicionaremos o cliente para este tipo de indenização. É só salvar e avisar ao vendedor que sincronize seu mob."
          },
          { 
            image: "/src/assets/salesInstructionsImages/indenizacoes/img4.png",
            description: "Para alterar o prazo de indenizações, vá em configurações e mude para a quantidade de tempo que precisa acrescentar, sendo nosso padrão de aumento um ano. Depois da nota lançada retorne a 180 dias, prazo normal utilizado."
          }
        ]
      },
      {
        procedureId: 2,
        title: "INCLUSÃO MANUAL PEDIDO DE VENDA",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/incl_man_ped_v/img1.png",
            description: "Acesse a tela de inclusão de pedido de venda, e selecione o cliente que você quer lançar o pedido manualmente."
          },
          { 
            image: "/src/assets/salesInstructionsImages/incl_man_ped_v/img2.png",
            description: "Mantenha a tabela de preço e modo de entrega já atribuídos. Se for um pedido para retirada, avise o setor da logística para que façam a separação e planejem a retirada."
          },
          { 
            image: "/src/assets/salesInstructionsImages/incl_man_ped_v/img3.png",
            description: "Faça a busca do produto que quer faturar, selecione  a quantidade desejada e adicione ao pedido dando enter. Depois de escolher os produtos, atribua o tipo de venda para venda normal (condição de pagamento muda de cliente para cliente)."
          },
        ]
      },
      {
        procedureId: 3,
        title: "TABELA DE PREÇOS",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/tab_precos/img1.png",
            description: "Na tela Tabela de Preços, preencha os campos indicados:"
          },
          { 
            image: "/src/assets/salesInstructionsImages/tab_precos/img2.png",
            description: "Para vincular valores a essa tabela, é necessário acessar o cadastro de produtos e digitar o valor de venda para aquela tabela."
          },
          { 
            image: "/src/assets/salesInstructionsImages/tab_precos/img3.png",
            description: "É possível gerar uma tabela de preço com valor percentual para um fabricante selecionado."
          }
        ]
      },
      {
        procedureId: 4,
        title: "CADASTRO DE PRODUTOS",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img1.png",
            description: "Preencha todos os campos necessários indicados abaixo, utilizando as informações do produto encaminhadas pelo supervisor de vendas."
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img2.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img3.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img4.png",
            description: "Após efetivar o produto, as demais configurações serão liberadas. Primeiramente, cadastro de comissão:"
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img5.png",
            description: "Cadastro de dados de IPI do produto:"
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_prod/img6.png",
            description: "Consulte com a Escoplan as questões tributárias para venda e cadastre as especificidades de ICMS, após ter uma nota de compra emitida. E por fim, realize a liberação fiscal depois de tudo configurado."
          }
        ]
      },
      {
        procedureId: 5,
        title: "CANCELAMENTO DE PEDIDO",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/cancel_ped/img1.png",
            description: "Insira o número do pedido que deseja cancelar. Selecione-o e efetive no botão Cancelamento."
          }
        ]
      },
      {
        procedureId: 6,
        title: "CONSULTA PEDIDO DE VENDA",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/cons_ped_vend/img1.png",
            description: "Selecione ao menos um filtro e consulte ou acompanhe os pedidos de venda."
          }
        ]
      },
      {
        procedureId: 7,
        title: "NÚMERO DE COTAÇÕES",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/num_cot/img1.png",
            description: "Acesse o painel target e vá em configurações do Target Mob. No grupo vendedor, clique em editar e na seção de cotação altere para a quantidade desejada. Após essa alteração avise no grupo 'cotações target' no WhatsApp."
          }
        ]
      },
      {
        procedureId: 8,
        title: "ALTERAÇÃO PEDIDO",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/alter_ped/img1.png",
            description: "Preencha os filtros de acordo com as informações conhecidas para localizar o pedido, clique no pedido e logo em seguida em alteração."
          },
          { 
            image: "/src/assets/salesInstructionsImages/alter_ped/img2.png",
            description: "Selecione um motivo e escreva uma observação, depois faça as alterações, seja corte ou alteração de valores e efetive."
          }
        ]
      },
      {
        procedureId: 9,
        title: "CADASTRO DE NOVOS CLIENTES",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img1.png",
            description: "Link onde são enviadas as informações: https://docs.google.com/spreadsheets/d/1uS3MezzLubwAiSt-gz5Z0UeeoW4vwqpfLmGJK5REcnw/edit?resourcekey=&gid=1499637450#gid=1499637450."
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img2.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img3.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img4.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img5.png",
            description: ""
          },
          { 
            image: "/src/assets/salesInstructionsImages/cad_nov_cli/img6.png",
            description: ""
          }
        ]
      },
      {
        procedureId: 10,
        title: "CADASTRO PROMOTORES VPR",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/cad_prom_vpr/img1.png",
            description: "No site https://v2.intranetvirginia.com.br/promotores, vá em promotores e depois cadastrar. Coloque um código, nome completo, cpf, telefone e senha (por padrão usamos: 123@Promotor)."
          }
        ]
      },
      {
        procedureId: 11,
        title: "ALTERAÇÃO CLIENTES/PROMOTOR",
        instructions: [
          { 
            image: "/src/assets/salesInstructionsImages/alter_cli_prom/img1.png",
            description: "Na tela Associação Cliente X Vendedor, localize o promotor, clique no ícone da folha e busque o cliente desejado. Após efetivado não o coloque como vendedor prioritário, recuse na tela de aviso que irá abrir. Caso queira excluir um cliente, selecione-o, clique no botão X em vermelho e efetive a alteração."
          }
        ]
      },
    ]
  },
  {
    id: 3,
    name: "Financeiro",
    procedures: [
      {
        procedureId: 1,
        title: "ENTRADA NF FORNECEDOR",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/ent_nf_forn/img1.png",
            description: "Preencha os campos indicados com as informações."
          }
        ]
      },
      {
        procedureId: 2,
        title: "ADMINISTRAÇÃO DESPESAS",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/adm_desp/img1.png",
            description: "Consultar contas a pagar"
          }
        ]
      },
      {
        procedureId: 3,
        title: "PEDIDOS PENDENTES CRÉDITO",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/ped_pend_cred/img1.png",
            description: "Nesta tela do target ficarão os clientes que por alguma pêndencia financeira estão bloqueados para realizar outro pedido, cabendo análise do financeiro para liberação."
          }
        ]
      },
      {
        procedureId: 4,
        title: "LIQUIDAÇÃO MANUAL TíTULOS",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/liq_man_tit/img1.png",
            description: "Selecione pelos filtros o título que deseja liquidar."
          }
        ]
      },
      {
        procedureId: 5,
        title: "CADASTRO DE CLIENTE COMO FORNECEDOR",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/cad_cli_forn/img1.png",
            description: "Siga as indicações para o cadastro com as informações fornecidas. No campo Conta Contábil, selecione o tipo de fornecedor que ele é para a empresa (opções ja cadastradas)."
          },
          { 
            image: "/src/assets/financialInstructionsImages/cad_cli_forn/img2.png",
            description: "Caso seja um fornecedor de nossos produtos comercializados, acesse a seção fabricantes para associar com o fabricante correspondente."
          },
          { 
            image: "/src/assets/financialInstructionsImages/cad_cli_forn/img3.png",
            description: "Efetive a associação Fornecedor X Fabricante."
          }
        ]
      },
      {
        procedureId: 6,
        title: "CONFIRMAÇÃO E VISUALIZAÇÃO DE ENTREGA",
        instructions: [
          { 
            image: "",
            description: "Em caso de reclamação referente a não entrega, verifique no roteiro o status do procedimento e confirme com documento assinado (canhoto)."
          }
        ]
      },
      {
        procedureId: 7,
        title: "INDENIZAÇÃO",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/indenizacao/img1.png",
            description: "Para aceitar ou recusar as indenizações enviadas pelos vendedores e promotores."
          },
          { 
            image: "/src/assets/financialInstructionsImages/indenizacao/img2.png",
            description: ""
          }
        ]
      },
      {
        procedureId: 8,
        title: "ESTORNO DE ARQUIVO REMESSA",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/est_arq_rem/img1.png",
            description: "Caso a remessa de títulos enviada ao banco for gerada errada, selecione o título a ser extornado."
          },
          { 
            image: "/src/assets/financialInstructionsImages/est_arq_rem/img2.png",
            description: ""
          }
        ]
      },
      {
        procedureId: 9,
        title: "ROTEIROS PENDENTES PARA ACERTO DE CONTAS",
        instructions: [
          { 
            image: "/src/assets/financialInstructionsImages/rot_pend_ac_cont/img1.png",
            description: "Conferência de informações do mapa para dar fechamento no acerto de contas."
          }
        ]
      },
    ]
  },
  {
    id: 4,
    name: "Contabilidade",
    procedures: [
      {
        procedureId: 1 ,
        title: "FISCAL",
        instructions: [
          { 
            image: "/src/assets/accountingInstructionsImages/fiscal/img1.png",
            description: ""
          },
          { 
            image: "/src/assets/accountingInstructionsImages/fiscal/img2.png",
            description: ""
          }
        ]
      },
      {
        procedureId: 2,
        title: "LIVROS",
        instructions: [
          { 
            image: "/src/assets/accountingInstructionsImages/livros/img1.png",
            description: "Retirar Livros - Registros de Entrada."
          },
        ]
      },
      {
        procedureId: 3,
        title: "NF-E PAINEL",
        instructions: [
          { 
            image: "/src/assets/accountingInstructionsImages/nfe_painel/img1.png",
            description: "Acesse o Target NF-e Painel"
          },
          { 
            image: "/src/assets/accountingInstructionsImages/nfe_painel/img2.png",
            description: "Baixe XML de NF's autorizadas, em massa."
          },
          { 
            image: "/src/assets/accountingInstructionsImages/nfe_painel/img3.png",
            description: "Compacte em uma pasta."
          }
        ]
      },
      {
        procedureId: 4,
        title: "POSIÇÃO DE ESTOQUE",
        instructions: [
          { 
            image: "/src/assets/accountingInstructionsImages/pos_estoq/img1.png",
            description: ""
          }
        ]
      }
    ]
  },
]