package com.libreria.LibreriaOnline;

import org.springframework.boot.SpringApplication;

public class TestLibreriaOnlineApplication {

	public static void main(String[] args) {
		SpringApplication.from(LibreriaOnlineApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
