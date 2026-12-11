document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. PRELOADER CINEMATOGRÁFICO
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

    const intervalTexto = setInterval(() => {
      indiceTexto++;
      if (indiceTexto >= textosCarga.length) {
        clearInterval(intervalTexto);
      } else {
        textoPreloader.textContent = textosCarga[indiceTexto];
      }
    }, 800);

    const intervalo = setInterval(() => {
      progreso += Math.floor(Math.random() * 8) + 2;

      if (progreso >= 100) {
        progreso = 100;
        contador.textContent = progreso;
        clearInterval(intervalo);
        clearInterval(intervalTexto);

        setTimeout(() => {
          preloader.classList.add("oculto");
          setTimeout(() => {
            preloader.style.display = "none";
          }, 1000);
        }, 400);
      } else {
        contador.textContent = progreso;
      }
    }, 40);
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
  // 3. EFECTO MÁQUINA DE ESCRIBIR
  // =========================================
  const texto = "Frank Ezcurra Bendezu";
  const elemento = document.getElementById("texto-escribir");
  let i = 0;

  function escribir() {
    if (elemento && i < texto.length) {
      elemento.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, 150);
    }
  }
  setTimeout(escribir, 500);

  // =========================================
  // 4. SCROLL REVEAL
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
    { threshold: 0.15 },
  );
  elementosAnimar.forEach((elemento) => observador.observe(elemento));

  // =========================================
  // 5. FORMULARIO DE SUSCRIPCIÓN (FORMSPREE)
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
  // 6. BOTÓN DE TEMA (CLARO / OSCURO)
  // =========================================
  const botonTema = document.getElementById("boton-tema");
  if (botonTema) {
    const iconoBoton = botonTema.querySelector("i");
    botonTema.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      if (document.body.classList.contains("light-mode")) {
        iconoBoton.classList.replace("fa-moon", "fa-sun");
      } else {
        iconoBoton.classList.replace("fa-sun", "fa-moon");
      }
    });
  }

  // =========================================
  // 7. RELOJ DE AYACUCHO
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
  // 8. SISTEMA DE SONIDOS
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
  // 9. BOTÓN DE SONIDO (ON / OFF)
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
  // 10. EFECTO CONSTELACIÓN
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
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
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
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.6})`;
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
  // 11. MENÚ HAMBURGUESA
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
  // 12. EFECTO MOUSE GLOW
  // =========================================
  const punteroGlow = document.getElementById("puntero-glow");
  if (punteroGlow) {
    document.addEventListener("mouseenter", () => {
      punteroGlow.style.opacity = "1";
    });
    document.addEventListener("mouseleave", () => {
      punteroGlow.style.opacity = "0";
    });
    document.addEventListener("mousemove", (e) => {
      window.requestAnimationFrame(() => {
        punteroGlow.style.left = e.clientX + "px";
        punteroGlow.style.top = e.clientY + "px";
      });
    });
  }

  // =========================================
  // 13. NAVBAR PREMIUM (ISLA Y SCROLL SPY)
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
});

// =========================================
// 10. EFECTO CONSTELACIÓN (ADAPTADO A MODO CLARO)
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

      // --- NUEVO: Cambiar color de partículas según el modo ---
      if (document.body.classList.contains("light-mode")) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.6)"; // Puntos gris oscuro en modo claro
      } else {
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)"; // Puntos blancos en modo oscuro
      }
      // -----------------------------------------------------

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

          // --- NUEVO: Cambiar color de líneas según el modo ---
          if (document.body.classList.contains("light-mode")) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.8})`; // Cian más fuerte en claro
          } else {
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacidad * 0.6})`; // Cian normal en oscuro
          }
          // ----------------------------------------------------

          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animar);
  }
  animar();
}
