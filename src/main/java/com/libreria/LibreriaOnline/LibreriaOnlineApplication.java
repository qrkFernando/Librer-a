package com.libreria.LibreriaOnline;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class LibreriaOnlineApplication {

	public static void main(String[] args) {
		SpringApplication.run(LibreriaOnlineApplication.class, args);
	}

}
