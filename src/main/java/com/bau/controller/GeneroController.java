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

import com.bau.entity.Genero;
import com.bau.exception.ResourceNotFoundException;
import com.bau.repository.GeneroRepository;

@RestController
@RequestMapping("/generos")
@CrossOrigin(origins = "*")
public class GeneroController {

    @Autowired
    private GeneroRepository generoRepository;

    @GetMapping
    public List<Genero> listar() {
        return generoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Genero> consultar(@PathVariable Long id) {
        Genero genero = generoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Genero nao encontrado."));
        return ResponseEntity.ok(genero);
    }

    @PostMapping
    public Genero incluir(@RequestBody Genero genero) {
        return generoRepository.save(genero);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Genero> alterar(@PathVariable Long id, @RequestBody Genero generoPayload) {
        Genero genero = generoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Genero nao encontrado."));
        genero.setNome(generoPayload.getNome());
        genero.setDescricao(generoPayload.getDescricao());
        Genero atualizado = generoRepository.save(genero);
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id) {
        Genero genero = generoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Genero nao encontrado."));
        generoRepository.delete(genero);
        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Genero excluido", true);
        return ResponseEntity.ok(resposta);
    }
}
