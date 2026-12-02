document.addEventListener("DOMContentLoaded", () => {

  const preloader = document.getElementById("preloader");

  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("oculto");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 600);
    }, 1000); 
  }

  // =========================================
  // 2. CURSOR PERSONALIZADO
  // =========================================
  const cursorCirculo = document.querySelector(".cursor-personalizado");
  const cursorPunto = document.querySelector(".cursor-punto");

  if (cursorCirculo && cursorPunto) {
    document.addEventListener("mousemove", (e) => {
      // Movemos con left y top (el CSS ya tiene translate(-50%, -50%))
      cursorCirculo.style.left = e.clientX + "px";
      cursorCirculo.style.top = e.clientY + "px";
      cursorPunto.style.left = e.clientX + "px";
      cursorPunto.style.top = e.clientY + "px";
    });

    const elementosInteractivos = document.querySelectorAll(
      "a, button, .tech-chip, .tarjeta, .formacion-card, .curso-card"
    );
    elementosInteractivos.forEach((el) => {
      el.addEventListener("mouseenter", () =>
        cursorCirculo.classList.add("hover")
      );
      el.addEventListener("mouseleave", () =>
        cursorCirculo.classList.remove("hover")
      );
    });
  }

  // =========================================
  // 3. EFECTO MÁQUINA DE ESCRIBIR
  // =========================================
  const texto = "Frank Ezcurra Bendezu";
  const elemento = document.getElementById("texto-escribir");
  let i = 0;

  function escribir() {
    if (elemento && i < texto.length) {
      elemento.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, 200);
    }
  }
  setTimeout(escribir, 500);

  // =========================================
  // 4. SCROLL REVEAL (Intersection Observer)
  // =========================================
  const elementosAnimar = document.querySelectorAll(".aparecer");

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elementosAnimar.forEach((elemento) => {
    observador.observe(elemento);
  });

  // =========================================
  // 5. FORMULARIO DE SUSCRIPCIÓN
  // =========================================
  const formulario = document.getElementById("formulario-suscripcion");
  const inputNombre = document.getElementById("input-nombre");
  const mensajeGracias = document.getElementById("mensaje-gracias");
  const nombreUsuario = document.getElementById("nombre-usuario");

  if (formulario) {
    formulario.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = inputNombre.value;

      nombreUsuario.textContent = nombre;
      mensajeGracias.style.display = "block";

      formulario.reset();

      setTimeout(() => {
        mensajeGracias.style.display = "none";
      }, 5000);
    });
  }

  // =========================================
  // 6. BOTÓN DE TEMA (CLARO / OSCURO)
  // =========================================
  const botonTema = document.getElementById("boton-tema");

  if (botonTema) {
    const iconoBoton = botonTema.querySelector("i");
    
    botonTema.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");

      if (document.body.classList.contains("light-mode")) {
        iconoBoton.classList.remove("fa-moon");
        iconoBoton.classList.add("fa-sun");
      } else {
        iconoBoton.classList.remove("fa-sun");
        iconoBoton.classList.add("fa-moon");
      }
    });
  }

  // =========================================
  // 7. RELOJ DE AYACUCHO
  // =========================================
  const reloj = document.getElementById("reloj-ayacucho");

  function actualizarReloj() {
    if (!reloj) return;

    const ahora = new Date();

    const opciones = {
      timeZone: "America/Lima",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };

    const horaFormateada = ahora.toLocaleTimeString("es-PE", opciones);

    reloj.textContent = horaFormateada.toUpperCase();
  }
  setInterval(actualizarReloj, 1000);
  actualizarReloj();

  // =========================================
  // 8. SISTEMA DE SONIDOS
  // =========================================
  const sonidoHover = new Audio("hover.mp3");
  const sonidoClick = new Audio("click.mp3");

  sonidoHover.volume = 0.10;
  sonidoClick.volume = 0.15;

  const elementosConSonido = document.querySelectorAll(
    "a, button, .tech-chip, .tarjeta, .formacion-card, .curso-card"
  );

  let usuarioInteractuo = false;
  document.addEventListener("click", () => {
    usuarioInteractuo = true;
  }, { once: true });

  elementosConSonido.forEach((elemento) => {

    elemento.addEventListener("mouseenter", () => {
      if (usuarioInteractuo && localStorage.getItem("sonido") !== "off") {
        sonidoHover.currentTime = 0;
        sonidoHover.play().catch(() => {});
      }
    });

    elemento.addEventListener("click", () => {
      usuarioInteractuo = true;
      if (localStorage.getItem("sonido") !== "off") {
        sonidoClick.currentTime = 0;
        sonidoClick.play().catch(() => {});
      }
    });
  });

  // =========================================
  // 9. BOTÓN DE SONIDO (ON / OFF)
  // =========================================
  const botonSonido = document.getElementById("boton-sonido");

  if (botonSonido) {
    const iconoSonido = botonSonido.querySelector("i");

    const sonidoOn = new Audio("sonido-on.mp3");
    const sonidoOff = new Audio("sonido-off.mp3");
    sonidoOn.volume = 0.3;
    sonidoOff.volume = 0.3;

    let sonidoActivado = localStorage.getItem("sonido") !== "off";

    function actualizarIconoSonido() {
      if (sonidoActivado) {
        iconoSonido.classList.remove("fa-volume-xmark");
        iconoSonido.classList.add("fa-volume-high");
      } else {
        iconoSonido.classList.remove("fa-volume-high");
        iconoSonido.classList.add("fa-volume-xmark");
      }
    }
    actualizarIconoSonido();

    botonSonido.addEventListener("click", () => {
      sonidoActivado = !sonidoActivado;

      if (sonidoActivado) {
        sonidoOn.currentTime = 0;
        sonidoOn.play().catch(() => {});
      } else {
        sonidoOff.currentTime = 0;
        sonidoOff.play().catch(() => {});
      }

      localStorage.setItem("sonido", sonidoActivado ? "on" : "off");

      actualizarIconoSonido();
    });
  }

});

  // =========================================
  // 10. EFECTO CONSTELACIÓN (PARTÍCULAS)
  // =========================================
  const canvas = document.getElementById("canvas-particulas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height;
    let particulas = [];
    
    // Configuración
    const cantidadParticulas = 60; // Ajusta cuántas partículas quieres
    const distanciaConexion = 120; // Distancia máxima para conectar con una línea
    const velocidad = 0.5; // Qué tan rápido se mueven

    // Ajustar el tamaño del canvas al tamaño de la ventana
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    // Clase para cada partícula
    class Particula {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Velocidad aleatoria (positiva o negativa)
        this.vx = (Math.random() - 0.5) * velocidad;
        this.vy = (Math.random() - 0.5) * velocidad;
        this.radio = Math.random() * 2 + 1; // Tamaño entre 1 y 3
      }

      dibujar() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
        // Color de la partícula (puedes usar var(--color-principal) o blanco)
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)"; 
        ctx.fill();
      }

      actualizar() {
        // Mover
        this.x += this.vx;
        this.y += this.vy;

        // Rebote en los bordes
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.dibujar();
      }
    }

    // Crear las partículas
    for (let i = 0; i < cantidadParticulas; i++) {
      particulas.push(new Particula());
    }

    // Función de animación
    function animar() {
      ctx.clearRect(0, 0, width, height); // Limpiar pantalla

      // Actualizar y dibujar cada partícula
      particulas.forEach((p) => p.actualizar());

      // Dibujar líneas entre partículas cercanas
      for (let i = 0; i < particulas.length; i++) {
        for (let j = i + 1; j < particulas.length; j++) {
          const dx = particulas[i].x - particulas[j].x;
          const dy = particulas[i].y - particulas[j].y;
          const distancia = Math.sqrt(dx * dx + dy * dy);

          if (distancia < distanciaConexion) {
            // La opacidad depende de la distancia (más cerca = más visible)
            const opacidad = 1 - distancia / distanciaConexion;
            ctx.beginPath();
            ctx.moveTo(particulas[i].x, particulas[i].y);
            ctx.lineTo(particulas[j].x, particulas[j].y);
            // Líneas de color cian o blanco
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.4})`; // Usando el cian de tu diseño
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animar);
    }

    animar();
  }
    // =========================================
  // 11. MENÚ HAMBURGUESA (MÓVIL)
  // =========================================
  const botonHamburguesa = document.getElementById("menu-hamburguesa");
  const menuNav = document.getElementById("nav-menu");
  const enlacesMenu = document.querySelectorAll(".nav-links a");

  if (botonHamburguesa && menuNav) {
    // Abrir/Cerrar al hacer clic en el botón
    botonHamburguesa.addEventListener("click", () => {
      botonHamburguesa.classList.toggle("activo");
      menuNav.classList.toggle("activo");
    });

    // Cerrar el menú automáticamente al hacer clic en un enlace
    enlacesMenu.forEach((enlace) => {
      enlace.addEventListener("click", () => {
        botonHamburguesa.classList.remove("activo");
        menuNav.classList.remove("activo");
      });
    });
  }