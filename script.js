document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. PRELOADER (SINCRONIZADO CON UNICORN STUDIO)
  // =========================================
  const preloader = document.getElementById("preloader");
  const contador = document.getElementById("preloader-contador");
  const textoPreloader = document.getElementById("preloader-texto");

  if (preloader && contador && textoPreloader) {
    const textosCarga = [
      "Iniciando sistemas...",
      "Cargando módulos...",
      "Preparando la magia...",
      "Optimizando código...",
      "Bienvenido a mi mundo.",
    ];

    let progreso = 0;
    let indiceTexto = 0;
    let escenaLista = false;
    let preloaderCerrado = false;

    // Textos dinámicos
    const intervalTexto = setInterval(() => {
      indiceTexto++;
      if (indiceTexto >= textosCarga.length) {
        clearInterval(intervalTexto);
      } else {
        textoPreloader.textContent = textosCarga[indiceTexto];
      }
    }, 800);

    // Función para cerrar el preloader
    function cerrarPreloader() {
      if (preloaderCerrado) return;
      preloaderCerrado = true;

      clearInterval(intervalo);
      clearInterval(intervalTexto);
      contador.textContent = 100;

      setTimeout(() => {
        preloader.classList.add("oculto");
        setTimeout(() => {
          preloader.style.display = "none";
        }, 1000);
      }, 400);
    }

    // Contador que sube más lento si la escena no está lista
    const intervalo = setInterval(() => {
      if (escenaLista) {
        // Si la escena está lista, sube rápido
        progreso += Math.floor(Math.random() * 8) + 2;
      } else {
        // Si no, sube lento (para dar tiempo a que cargue)
        progreso += 1;
      }

      if (progreso >= 100) {
        progreso = 100;
        contador.textContent = 100;

        if (escenaLista) {
          cerrarPreloader();
        }
      } else {
        contador.textContent = progreso;
      }
    }, 40);

    // Inicializar Unicorn Studio y esperar a que esté listo
    if (typeof UnicornStudio !== "undefined") {
      UnicornStudio.init()
        .then(() => {
          escenaLista = true;
          // Añadir clase "ready" al bloom para fade-in
          const bloom = document.querySelector(".preloader-bloom");
          if (bloom) bloom.classList.add("ready");

          // Si el contador ya llegó a 100, cerrar
          if (progreso >= 100) {
            cerrarPreloader();
          }
        })
        .catch(() => {
          escenaLista = true;
          if (progreso >= 100) cerrarPreloader();
        });
    } else {
      // Si no hay Unicorn Studio, cerrar de todas formas
      escenaLista = true;
    }

    // Timeout de seguridad: cerrar a los 5 segundos máximo
    setTimeout(() => {
      if (!preloaderCerrado) {
        cerrarPreloader();
      }
    }, 5000);
  }
  // =========================================
  // 2. CURSOR PERSONALIZADO
  // =========================================
  const cursorCirculo = document.querySelector(".cursor-personalizado");
  const cursorPunto = document.querySelector(".cursor-punto");

  if (cursorCirculo && cursorPunto) {
    document.addEventListener("mousemove", (e) => {
      cursorCirculo.style.left = e.clientX + "px";
      cursorCirculo.style.top = e.clientY + "px";
      cursorPunto.style.left = e.clientX + "px";
      cursorPunto.style.top = e.clientY + "px";
    });
    const interactivos = document.querySelectorAll(
      "a, button, .tech-chip, .tarjeta, .formacion-card, .curso-card",
    );
    interactivos.forEach((el) => {
      el.addEventListener("mouseenter", () =>
        cursorCirculo.classList.add("hover"),
      );
      el.addEventListener("mouseleave", () =>
        cursorCirculo.classList.remove("hover"),
      );
    });
  }

  // =========================================
  // 3. EFECTO MÁQUINA DE ESCRIBIR (NOMBRE)
  // =========================================
  const texto = "Frank Ezcurra Bendezu";
  const elemento = document.getElementById("texto-escribir");

  if (elemento) {
    let i = 0;
    elemento.innerHTML = "";

    function escribir() {
      if (i < texto.length) {
        elemento.innerHTML += texto.charAt(i);
        i++;
        setTimeout(escribir, 150);
      }
    }
    setTimeout(escribir, 500);
  }

  // =========================================
  // 4. FORMULARIO DE SUSCRIPCIÓN (FORMSPREE)
  // =========================================
  const formulario = document.getElementById("formulario-suscripcion");
  const inputNombre = document.getElementById("input-nombre");
  const mensajeGracias = document.getElementById("mensaje-gracias");
  const nombreUsuario = document.getElementById("nombre-usuario");

  if (formulario) {
    formulario.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(formulario);

      try {
        const respuesta = await fetch(formulario.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (respuesta.ok) {
          nombreUsuario.textContent = inputNombre.value;
          mensajeGracias.style.display = "block";
          formulario.reset();
          setTimeout(() => {
            mensajeGracias.style.display = "none";
          }, 5000);
        } else {
          alert("Hubo un error al enviar. Inténtalo de nuevo.");
        }
      } catch (error) {
        alert("Hubo un error de red. Inténtalo de nuevo.");
      }
    });
  }

  // =========================================
  // 5. BOTÓN DE TEMA (CON PERSISTENCIA)
  // =========================================
  const botonTema = document.getElementById("boton-tema");

  if (localStorage.getItem("tema") === "claro") {
    document.body.classList.add("light-mode");
  }

  if (botonTema) {
    const iconoBoton = botonTema.querySelector("i");

    if (document.body.classList.contains("light-mode")) {
      iconoBoton.classList.replace("fa-moon", "fa-sun");
    }

    botonTema.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const esClaro = document.body.classList.contains("light-mode");

      if (esClaro) {
        iconoBoton.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("tema", "claro");
      } else {
        iconoBoton.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("tema", "oscuro");
      }
    });
  }

  // =========================================
  // 6. RELOJ DE AYACUCHO
  // =========================================
  const reloj = document.getElementById("reloj-ayacucho");
  function actualizarReloj() {
    if (!reloj) return;
    const opciones = {
      timeZone: "America/Lima",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };
    reloj.textContent = new Date()
      .toLocaleTimeString("es-PE", opciones)
      .toUpperCase();
  }
  setInterval(actualizarReloj, 1000);
  actualizarReloj();

  // =========================================
  // 7. SISTEMA DE SONIDOS
  // =========================================
  const sonidoHover = new Audio("hover.mp3");
  const sonidoClick = new Audio("click.mp3");
  sonidoHover.volume = 0.1;
  sonidoClick.volume = 0.15;
  let usuarioInteractuo = false;
  document.addEventListener(
    "click",
    () => {
      usuarioInteractuo = true;
    },
    { once: true },
  );
  const elementosConSonido = document.querySelectorAll(
    "a, button, .tech-chip, .tarjeta, .formacion-card, .curso-card",
  );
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
  // 8. BOTÓN DE SONIDO (ON / OFF)
  // =========================================
  const botonSonido = document.getElementById("boton-sonido");
  if (botonSonido) {
    const iconoSonido = botonSonido.querySelector("i");
    const sonidoOn = new Audio("sonido-on.mp3");
    const sonidoOff = new Audio("sonido-off.mp3");
    let sonidoActivado = localStorage.getItem("sonido") !== "off";

    const actualizarIconoSonido = () => {
      if (sonidoActivado) {
        iconoSonido.classList.replace("fa-volume-xmark", "fa-volume-high");
      } else {
        iconoSonido.classList.replace("fa-volume-high", "fa-volume-xmark");
      }
    };
    actualizarIconoSonido();

    botonSonido.addEventListener("click", () => {
      sonidoActivado = !sonidoActivado;
      (sonidoActivado ? sonidoOn : sonidoOff).play().catch(() => {});
      localStorage.setItem("sonido", sonidoActivado ? "on" : "off");
      actualizarIconoSonido();
    });
  }

  // =========================================
  // 9. EFECTO CONSTELACIÓN (PARTÍCULAS)
  // =========================================
  function iniciarParticulas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width,
      height,
      particulas = [];
    const distanciaConexion = 120,
      velocidad = 0.5,
      cantidad = 60;

    function resize() {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    class Particula {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * velocidad;
        this.vy = (Math.random() - 0.5) * velocidad;
        this.radio = Math.random() * 2 + 1;
      }
      dibujar() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
        if (document.body.classList.contains("light-mode")) {
          ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        }
        ctx.fill();
      }
      actualizar() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        this.dibujar();
      }
    }

    for (let i = 0; i < cantidad; i++) particulas.push(new Particula());

    function animar() {
      ctx.clearRect(0, 0, width, height);
      particulas.forEach((p) => p.actualizar());
      for (let i = 0; i < particulas.length; i++) {
        for (let j = i + 1; j < particulas.length; j++) {
          const dx = particulas[i].x - particulas[j].x;
          const dy = particulas[i].y - particulas[j].y;
          const distancia = Math.sqrt(dx * dx + dy * dy);
          if (distancia < distanciaConexion) {
            const opacidad = 1 - distancia / distanciaConexion;
            ctx.beginPath();
            ctx.moveTo(particulas[i].x, particulas[i].y);
            ctx.lineTo(particulas[j].x, particulas[j].y);
            if (document.body.classList.contains("light-mode")) {
              ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.8})`;
            } else {
              ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.6})`;
            }
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animar);
    }
    animar();
  }
  iniciarParticulas("canvas-particulas");
  iniciarParticulas("canvas-footer");

  // =========================================
  // 10. MENÚ HAMBURGUESA
  // =========================================
  const botonHamburguesa = document.getElementById("menu-hamburguesa");
  const menuNav = document.getElementById("nav-menu");
  const enlacesMenu = document.querySelectorAll(".nav-links a");

  if (botonHamburguesa && menuNav) {
    botonHamburguesa.addEventListener("click", () => {
      botonHamburguesa.classList.toggle("activo");
      menuNav.classList.toggle("activo");
    });
    enlacesMenu.forEach((enlace) => {
      enlace.addEventListener("click", () => {
        botonHamburguesa.classList.remove("activo");
        menuNav.classList.remove("activo");
      });
    });
  }
  // =========================================
  // 11. EFECTO MOUSE GLOW (FORZADO)
  // =========================================
  const punteroGlow = document.getElementById("puntero-glow");
  if (punteroGlow) {
    document.addEventListener("mousemove", (e) => {
      punteroGlow.style.left = e.clientX + "px";
      punteroGlow.style.top = e.clientY + "px";
    });
    // Forzar visibilidad
    punteroGlow.style.opacity = "1";
  }
  // =========================================
  // 12. NAVBAR PREMIUM (ISLA Y SCROLL SPY)
  // =========================================
  const navbar = document.querySelector(".navbar");
  const badgeUbicacion = document.querySelector(".badge-ubicacion");

  if (navbar && badgeUbicacion) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("navbar-scrolled");
        badgeUbicacion.classList.add("oculto-scroll");
      } else {
        navbar.classList.remove("navbar-scrolled");
        badgeUbicacion.classList.remove("oculto-scroll");
      }
    });
  }

  const secciones = document.querySelectorAll(
    "section[id], header[id], footer[id]",
  );
  const enlacesNav = document.querySelectorAll(".nav-links a");

  if (secciones.length > 0 && enlacesNav.length > 0) {
    window.addEventListener("scroll", () => {
      let seccionActual = "";
      secciones.forEach((seccion) => {
        const seccionTop = seccion.offsetTop;
        if (window.scrollY >= seccionTop - 200) {
          seccionActual = seccion.getAttribute("id");
        }
      });
      enlacesNav.forEach((enlace) => {
        enlace.classList.remove("activo");
        if (enlace.getAttribute("href") === `#${seccionActual}`) {
          enlace.classList.add("activo");
        }
      });
    });
  }

  // =========================================
  // 13. ANIMACIONES CON FÍSICA (GSAP)
  // =========================================
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Animación para los proyectos
    gsap.utils.toArray(".tarjeta").forEach((tarjeta) => {
      gsap.from(tarjeta, {
        scrollTrigger: {
          trigger: tarjeta,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });
    });

    // Animación para las tarjetas de formación y cursos
    gsap.utils
      .toArray(".formacion-card, .curso-card")
      .forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "back.out(1.7)",
        });
      });
  }
});

// =========================================
// 14. SISTEMA DE IDIOMA (ES / EN) PRO
// =========================================
const idiomaSwitch = document.getElementById("idioma-switch");
const opcionesIdioma = document.querySelectorAll(".idioma-opcion");

let idiomaActual = localStorage.getItem("idioma") || "es";

function cambiarIdioma(idioma) {
  if (idiomaSwitch) {
    if (idioma === "en") {
      idiomaSwitch.classList.add("en");
      if (opcionesIdioma[0]) opcionesIdioma[0].classList.remove("activo");
      if (opcionesIdioma[1]) opcionesIdioma[1].classList.add("activo");
    } else {
      idiomaSwitch.classList.remove("en");
      if (opcionesIdioma[0]) opcionesIdioma[0].classList.add("activo");
      if (opcionesIdioma[1]) opcionesIdioma[1].classList.remove("activo");
    }
  }

  document.querySelectorAll("[data-es]").forEach((el) => {
    el.innerHTML =
      idioma === "es" ? el.getAttribute("data-es") : el.getAttribute("data-en");
  });

  document.querySelectorAll("[data-es-placeholder]").forEach((el) => {
    el.placeholder =
      idioma === "es"
        ? el.getAttribute("data-es-placeholder")
        : el.getAttribute("data-en-placeholder");
  });

  localStorage.setItem("idioma", idioma);
  idiomaActual = idioma;
}

if (idiomaSwitch) {
  cambiarIdioma(idiomaActual);
  idiomaSwitch.addEventListener("click", () => {
    cambiarIdioma(idiomaActual === "es" ? "en" : "es");
  });
}

// =========================================
// 15. EFECTO MÁQUINA DE ESCRIBIR PARA EL ROL
// =========================================
const rolElemento = document.getElementById("rol-escribir");
const cursorRol = document.querySelector(".cursor-rol");

if (rolElemento) {
  const roles = [
    "Desarrollador Full Stack",
    "Backend Developer",
    "Apasionado por la IA",
    "Python & Laravel Lover",
  ];

  let rolIndice = 0;
  let letraIndice = 0;
  let borrando = false;

  function escribirRol() {
    const rolActual = roles[rolIndice];

    if (!borrando) {
      rolElemento.textContent = rolActual.substring(0, letraIndice + 1);
      letraIndice++;

      if (letraIndice === rolActual.length) {
        borrando = true;
        setTimeout(escribirRol, 1500); // Pausa más corta al terminar (antes 2000ms)
      } else {
        setTimeout(escribirRol, 60); // Escribe más rápido (antes 100ms)
      }
    } else {
      rolElemento.textContent = rolActual.substring(0, letraIndice - 1);
      letraIndice--;

      if (letraIndice === 0) {
        borrando = false;
        rolIndice = (rolIndice + 1) % roles.length;
        setTimeout(escribirRol, 300); // Pausa más corta antes del siguiente (antes 500ms)
      } else {
        setTimeout(escribirRol, 30); // Borra más rápido (antes 50ms)
      }
    }
  }

  setTimeout(escribirRol, 1500); // Empieza antes (antes 2500ms)
}
// =========================================
// 16. BOTÓN VOLVER ARRIBA
// =========================================
const botonVolverArriba = document.getElementById("boton-volver-arriba");
if (botonVolverArriba) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      botonVolverArriba.classList.add("visible");
    } else {
      botonVolverArriba.classList.remove("visible");
    }
  });

  botonVolverArriba.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
// =========================================
// SPOTLIGHT QUE SIGUE AL MOUSE (FORZADO)
// =========================================
const spotlight = document.getElementById("puntero-glow");
if (spotlight) {
  document.addEventListener("mousemove", (e) => {
    spotlight.style.left = e.clientX + "px";
    spotlight.style.top = e.clientY + "px";
  });
  // Forzar visibilidad
  spotlight.style.opacity = "1";
}

// =========================================
// UNICORN STUDIO (FONDO DEL PRELOADER)
// =========================================
window.addEventListener("load", () => {
  if (typeof UnicornStudio !== "undefined") {
    UnicornStudio.init();
  }
});
