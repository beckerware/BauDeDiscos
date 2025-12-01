package com.bau.controller;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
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

import com.bau.entity.Artista;
import com.bau.entity.DetalheDisco;
import com.bau.entity.Disco;
import com.bau.entity.Genero;
import com.bau.exception.ResourceNotFoundException;
import com.bau.repository.ArtistaRepository;
import com.bau.repository.DiscoRepository;
import com.bau.repository.GeneroRepository;

@RestController
@RequestMapping("/disco")
@CrossOrigin(origins = "*")
public class DiscoController {
    @Autowired
    private DiscoRepository autorep;

    @Autowired
    private ArtistaRepository artistaRepository;

    @Autowired
    private GeneroRepository generoRepository;

    @GetMapping
    public List<Disco> listar() {
        return autorep.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Disco> consultar(@PathVariable Long id) {
        Disco auto = autorep.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado."));
        return ResponseEntity.ok(auto);
    }

    @PostMapping
    public Disco incluir(@RequestBody DiscoPayload payload) {
        Disco disco = new Disco();
        preencherDisco(disco, payload);
        return autorep.save(disco);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Disco> alterar(@PathVariable Long id, @RequestBody DiscoPayload payload) {
        Disco auto = autorep.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado."));
        preencherDisco(auto, payload);
        Disco atualizado = autorep.save(auto);
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id) {
        Disco auto = autorep.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado."));
        autorep.delete(auto);
        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Disco excluido!", true);
        return ResponseEntity.ok(resposta);
    }

    private void preencherDisco(Disco disco, DiscoPayload payload) {
        disco.setNome(payload.nome);
        disco.setCover(payload.cover);
        disco.setNumFaixas(payload.numFaixas);
        disco.setNumSerie(payload.numSerie);
        if (payload.dataLancamento != null && !payload.dataLancamento.isEmpty()) {
            disco.setDataLancamento(LocalDate.parse(payload.dataLancamento));
        } else {
            disco.setDataLancamento(null);
        }

        Artista artista = artistaRepository.findById(payload.artistaId)
                .orElseThrow(() -> new ResourceNotFoundException("Artista nao encontrado para o disco."));
        disco.setArtista(artista);

        Set<Genero> generos = new HashSet<>();
        if (payload.generoIds != null && !payload.generoIds.isEmpty()) {
            generos = payload.generoIds.stream().map(id -> generoRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Genero nao encontrado: " + id)))
                    .collect(Collectors.toSet());
        }
        disco.setGeneros(generos);

        if (payload.detalhe != null) {
            DetalheDisco detalhe = disco.getDetalhe() != null ? disco.getDetalhe() : new DetalheDisco();
            detalhe.setFormato(payload.detalhe.formato);
            detalhe.setDuracaoTotalMinutos(payload.detalhe.duracaoTotalMinutos);
            detalhe.setDescricao(payload.detalhe.descricao);
            disco.setDetalhe(detalhe);
        } else {
            disco.setDetalhe(null);
        }
    }

    public static class DiscoPayload {
        public String nome;
        public String dataLancamento;
        public boolean cover;
        public int numFaixas;
        public long numSerie;
        public Long artistaId;
        public Set<Long> generoIds;
        public DetalhePayload detalhe;
    }

    public static class DetalhePayload {
        public String formato;
        public Integer duracaoTotalMinutos;
        public String descricao;
    }
}
