import { ServicoDePagamento } from '../src/ServicoDePagamento.js';
import assert from 'node:assert';

describe('Testes do Serviço de Pagamento', function () {

    it('Deve pagar uma conta com categoria cara', function () {
        const servicoDePagamento = new ServicoDePagamento();

        const pagamento = servicoDePagamento.pagar(
            '0987-7656-3475',
            'Julius de Lima',
            156.87
        );

        assert.equal(pagamento.codigoBarras, '0987-7656-3475');
        assert.equal(pagamento.empresa, 'Julius de Lima');
        assert.equal(pagamento.valor, 156.87);
        assert.equal(pagamento.categoria, 'cara');
    });

    it('Deve pagar uma conta com categoria padrão', function () {
        const servicoDePagamento = new ServicoDePagamento();

        const pagamento = servicoDePagamento.pagar(
            '1111-2222-3333',
            'Coca Cola SA',
            80.50
        );

        assert.equal(pagamento.codigoBarras, '1111-2222-3333');
        assert.equal(pagamento.empresa, 'Coca Cola SA');
        assert.equal(pagamento.valor, 80.50);
        assert.equal(pagamento.categoria, 'padrão');
    });

    it('Deve consultar o último pagamento realizado', function () {
        const servicoDePagamento = new ServicoDePagamento();

        servicoDePagamento.pagar('0000-1111-2222', 'Empresa Antiga', 50.00);
        servicoDePagamento.pagar('9999-8888-7777', 'Empresa Nova', 200.00);

        const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();

        assert.equal(ultimoPagamento.codigoBarras, '9999-8888-7777');
        assert.equal(ultimoPagamento.empresa, 'Empresa Nova');
        assert.equal(ultimoPagamento.valor, 200.00);
        assert.equal(ultimoPagamento.categoria, 'cara');
    });

});