package com.bau.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bau.entity.Artista;

@Repository
public interface ArtistaRepository extends JpaRepository<Artista, Long> {
}
