package com.bau.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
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
import com.bau.entity.Disco;
import com.bau.exception.ResourceNotFoundException;
import com.bau.repository.DiscoRepository;

@RestController
@RequestMapping("/disco")
@CrossOrigin(origins = "*")
public class DiscoController {
    @Autowired
    private DiscoRepository autorep;

    //lista os discos no banco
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
    public Disco incluir(@RequestBody Disco disco) {
        return autorep.save(disco);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Disco> alterar(@PathVariable Long id, @RequestBody Disco disco) {
        Disco auto = autorep.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado."));
        auto.setCodigo(disco.getCodigo());
        auto.setNome(disco.getNome());
        auto.setArtista(disco.getArtista());
        auto.setDataLancamento(disco.getDataLancamento());
        auto.setCover(disco.isCover());
        auto.setNumFaixas(disco.getNumFaixas());
        auto.setNumSerie(disco.getNumSerie());
        Disco atualizado = autorep.save(auto);
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id) {
        Disco auto = autorep.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disco nao encontrado."));
        autorep.delete(auto);
        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Disco excluído!", true);
        return ResponseEntity.ok(resposta);
    }
}