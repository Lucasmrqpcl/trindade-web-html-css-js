/**
 * SISTEMA DE VALIDAÇÃO DE CRÉDITO
 * Exemplo de Raciocínio Lógico e Estrutura de Dados
 */

// Entrada de Dados (O Objeto)
const cliente = {
    nome: "João Silva",
    salario: 5000,
    idade: 25,
    possuiDebitos: false,
    tempoDeContaMeses: 12
};

// Regras de Negócio (Critérios Lógicos)
const CRITERIOS = {
    SALARIO_MINIMO: 3000,
    IDADE_MINIMA: 18,
    TEMPO_MINIMO_CONTA: 6
};

// Processamento do Raciocínio (Lógica Booleana)
const aprovadoPeloSalario = cliente.salario >= CRITERIOS.SALARIO_MINIMO;
const aprovadoPelaIdade = cliente.idade >= CRITERIOS.IDADE_MINIMA;
const aprovadoPeloHistorico = !cliente.possuiDebitos && (cliente.tempoDeContaMeses >= CRITERIOS.TEMPO_MINIMO_CONTA);

// Conclusão Final (Operador AND ligando tudo)
const resultadoFinal = aprovadoPeloSalario && aprovadoPelaIdade && aprovadoPeloHistorico;

// Saída Visual no Terminal
console.log("========================================");
console.log(`ANALISANDO CRÉDITO PARA: ${cliente.nome}`);
console.log("========================================");
console.log(`> Salário compatível: ${aprovadoPeloSalario ? "SIM" : "NÃO"}`);
console.log(`> Idade legal: ${aprovadoPelaIdade ? "SIM" : "NÃO"}`);
console.log(`> Histórico limpo: ${aprovadoPeloHistorico ? "SIM" : "NÃO"}`);
console.log("----------------------------------------");
console.log(`VEREDITO: ${resultadoFinal ? "APROVADO ✅" : "NEGADO ❌"}`);
console.log("========================================");