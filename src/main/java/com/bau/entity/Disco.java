package com.bau.entity;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="disco")

public class Disco {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long codigo;

    @Column(name = "nome")
    private String nome;

    @ManyToOne
    @JoinColumn(name = "artista_id")
    @JsonIgnoreProperties(value = { "discos" }, allowSetters = true)
    private Artista artista;

    @Column(name ="datalancamento")
    private LocalDate dataLancamento;

    @Column(name ="cover")
    private boolean cover;

    @Column(name ="numfaixas")
    private int numFaixas;

    @Column(name = "numserie")
    private long numSerie;

    @ManyToMany
    @JoinTable(
        name = "disco_genero",
        joinColumns = @JoinColumn(name = "disco_id"),
        inverseJoinColumns = @JoinColumn(name = "genero_id")
    )
    @JsonIgnoreProperties(value = { "discos" }, allowSetters = true)
    private Set<Genero> generos = new HashSet<>();

    @OneToOne(mappedBy = "disco", cascade = CascadeType.ALL)
    @JsonIgnoreProperties(value = { "disco" }, allowSetters = true)
    private DetalheDisco detalhe;

    public Disco(){
        super();
    }

    public Disco(long codigo, String nome, Artista artista, LocalDate dataLancamento,
    boolean cover, int numFaixas, long numSerie){
        super();
        this.codigo = codigo;
        this.nome = nome;
        this.artista = artista;
        this.dataLancamento = dataLancamento;
        this.cover = cover;
        this.numFaixas = numFaixas;
        this.numSerie = numSerie;
    }

    public long getCodigo() {
        return codigo;
    }

    public void setCodigo(long codigo) {
        this.codigo = codigo;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Artista getArtista() {
        return artista;
    }

    public void setArtista(Artista artista) {
        this.artista = artista;
    }

    public LocalDate getDataLancamento() {
        return dataLancamento;
    }

    public void setDataLancamento(LocalDate dataLancamento) {
        this.dataLancamento = dataLancamento;
    }

    public boolean isCover() {
        return cover;
    }

    public void setCover(boolean cover) {
        this.cover = cover;
    }

    public int getNumFaixas() {
        return numFaixas;
    }

    public void setNumFaixas(int numFaixas) {
        this.numFaixas = numFaixas;
    }

    public long getNumSerie() {
        return numSerie;
    }

    public void setNumSerie(long numSerie) {
        this.numSerie = numSerie;
    }

    public Set<Genero> getGeneros() {
        return generos;
    }

    public void setGeneros(Set<Genero> generos) {
        this.generos = generos;
    }

    public DetalheDisco getDetalhe() {
        return detalhe;
    }

    public void setDetalhe(DetalheDisco detalhe) {
        this.detalhe = detalhe;
        if (detalhe != null) {
            detalhe.setDisco(this);
        }
    }


    


    

}
