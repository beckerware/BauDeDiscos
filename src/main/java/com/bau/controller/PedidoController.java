package com.bau.controller;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bau.entity.Cliente;
import com.bau.entity.Disco;
import com.bau.entity.ItemPedido;
import com.bau.entity.Pedido;
import com.bau.exception.ResourceNotFoundException;
import com.bau.repository.ClienteRepository;
import com.bau.repository.DiscoRepository;
import com.bau.repository.PedidoRepository;

@RestController
@RequestMapping("/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    @Autowired
    private DiscoRepository discoRepository;

    @GetMapping
    public List<Pedido> listar() {
        return pedidoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pedido> consultar(@PathVariable Long id) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido nao encontrado."));
        return ResponseEntity.ok(pedido);
    }

    @PostMapping
    public Pedido incluir(@RequestBody PedidoPayload payload) {
        Pedido pedido = new Pedido();
        preencherPedido(pedido, payload);
        return pedidoRepository.save(pedido);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pedido> alterar(@PathVariable Long id, @RequestBody PedidoPayload payload) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido nao encontrado."));
        pedido.getItens().clear();
        preencherPedido(pedido, payload);
        Pedido atualizado = pedidoRepository.save(pedido);
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido nao encontrado."));
        pedidoRepository.delete(pedido);
        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Pedido excluido", true);
        return ResponseEntity.ok(resposta);
    }

    private void preencherPedido(Pedido pedido, PedidoPayload payload) {
        Cliente cliente = clienteRepository.findById(payload.clienteId)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente nao encontrado para o pedido."));
        pedido.setCliente(cliente);

        if (payload.dataPedido != null && !payload.dataPedido.isEmpty()) {
            pedido.setDataPedido(LocalDate.parse(payload.dataPedido));
        } else {
            pedido.setDataPedido(LocalDate.now());
        }

        List<ItemPedido> itens = new ArrayList<>();
        if (payload.itens != null) {
            itens = payload.itens.stream().map(itemPayload -> {
                Disco disco = discoRepository.findById(itemPayload.discoId)
                        .orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado para o item."));
                ItemPedido item = new ItemPedido();
                item.setDisco(disco);
                item.setQuantidade(itemPayload.quantidade != null ? itemPayload.quantidade : 1);
                item.setPrecoUnitario(itemPayload.precoUnitario != null ? itemPayload.precoUnitario : 0d);
                item.setPedido(pedido);
                return item;
            }).collect(Collectors.toList());
        }

        pedido.setItens(itens);
        pedido.calcularTotal();
    }

    public static class PedidoPayload {
        public Long clienteId;
        public String dataPedido;
        public List<ItemPayload> itens;
    }

    public static class ItemPayload {
        public Long discoId;
        public Integer quantidade;
        public Double precoUnitario;
    }
}
