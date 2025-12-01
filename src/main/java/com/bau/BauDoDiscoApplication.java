package com.bau;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "com.bau") 
@EnableJpaRepositories(basePackages = "com.bau.repository")
@EntityScan(basePackages = "com.bau.entity")
public class BauDoDiscoApplication {


	//main do projeto, onde ele inicia
	public static void main(String[] args) {
		SpringApplication.run(BauDoDiscoApplication.class, args);
	}

}
