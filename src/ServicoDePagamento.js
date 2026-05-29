const pagamentos = [];

export class ServicoDePagamento {

    pagar(codigoBarras, empresa, valor) {
        const pagamento = {
            codigoBarras: codigoBarras,
            empresa: empresa,
            valor: valor,
            categoria: valor > 100.00 ? 'cara' : 'padrão'
        };

        pagamentos.push(pagamento);

        return pagamentos.at(-1);
    }

    consultarUltimoPagamento() {
        return pagamentos.at(-1);
    }
}