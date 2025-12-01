package com.bau.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "detalhe_disco")
public class DetalheDisco {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String formato;

    private Integer duracaoTotalMinutos;

    private String descricao;

    @OneToOne
    @JoinColumn(name = "disco_id")
    @JsonIgnoreProperties(value = { "detalhe", "generos", "artista" }, allowSetters = true)
    private Disco disco;

    public DetalheDisco() {
        // default
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFormato() {
        return formato;
    }

    public void setFormato(String formato) {
        this.formato = formato;
    }

    public Integer getDuracaoTotalMinutos() {
        return duracaoTotalMinutos;
    }

    public void setDuracaoTotalMinutos(Integer duracaoTotalMinutos) {
        this.duracaoTotalMinutos = duracaoTotalMinutos;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Disco getDisco() {
        return disco;
    }

    public void setDisco(Disco disco) {
        this.disco = disco;
    }
}
