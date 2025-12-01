package com.bau.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bau.entity.Disco;

@Repository
public interface DiscoRepository extends JpaRepository<Disco, Long> {
}
