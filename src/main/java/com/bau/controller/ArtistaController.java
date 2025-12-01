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

import com.bau.entity.Artista;
import com.bau.exception.ResourceNotFoundException;
import com.bau.repository.ArtistaRepository;

@RestController
@RequestMapping("/artistas")
@CrossOrigin(origins = "*")
public class ArtistaController {

    @Autowired
    private ArtistaRepository artistaRepository;

    @GetMapping
    public List<Artista> listar() {
        return artistaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Artista> consultar(@PathVariable Long id) {
        Artista artista = artistaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Artista nao encontrado."));
        return ResponseEntity.ok(artista);
    }

    @PostMapping
    public Artista incluir(@RequestBody Artista artista) {
        return artistaRepository.save(artista);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Artista> alterar(@PathVariable Long id, @RequestBody Artista artistaPayload) {
        Artista artista = artistaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Artista nao encontrado."));
        artista.setNome(artistaPayload.getNome());
        artista.setPais(artistaPayload.getPais());
        artista.setEstilo(artistaPayload.getEstilo());
        Artista atualizado = artistaRepository.save(artista);
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id) {
        Artista artista = artistaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Artista nao encontrado."));
        artistaRepository.delete(artista);
        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Artista excluído", true);
        return ResponseEntity.ok(resposta);
    }
}
