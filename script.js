document.addEventListener("DOMContentLoaded", () => { 
	const releaseBtn = document.getElementById("release-btn");
	const resetBtn = document.getElementById("reset-btn"); 
	const envelopeScene = document.getElementById("envelope-scene"); 
	const envelopeStage = document.getElementById("envelope-stage"); 
	const slidesStage = document.getElementById("slides-stage"); 
	const reelTransition = document.getElementById("reel-transition"); 
	const slides = document.querySelectorAll(".card-slide"); 
	const navButtons = document.querySelectorAll(".nav-btn[data-target]"); 
	let isTransitioning = false;

// Transición de carrete antiguo de 3 segundos (3000 ms) 

function playReelTransition(onMidpoint, onComplete) { 
	if (isTransitioning) return; 
	isTransitioning = true; 
	reelTransition.classList.remove("playing"); 
	void reelTransition.offsetWidth; 

	// Reinicia animación CSS 

	reelTransition.classList.add("playing");

	 // Cambia la diapositiva justo a la mitad (1.5 segundos) 

	 setTimeout(() => { 
	 	if (typeof onMidpoint === "function") onMidpoint(); 
	 	}, 1500); 

	 // Termina la transición a los 3 segundos

	 setTimeout(() => { 
	 	reelTransition.classList.remove("playing"); 
	 	isTransitioning = false; 
	 	if (typeof onComplete === "function") onComplete(); 
	 	}, 3000); 
	 } 
	 function showSlide(targetName) { 
	 	slides.forEach((slide) => { 
	 		slide.classList.toggle("active", slide.dataset.slide === targetName);
	 		 }); 
	 	} 

// 1. Abrir sobre y pasar a la primera diapositiva con efecto carrete de 3s 

releaseBtn.addEventListener("click", () => { 
	envelopeScene.classList.add("releasing"); 
	setTimeout(() => { 
		envelopeScene.classList.add("exit-stage"); 
		}, 700); 
	setTimeout(() => { 
		envelopeStage.classList.remove("active");
		slidesStage.classList.add("active"); 
		showSlide("portada"); 
		playReelTransition(); 
		}, 1100); 
	}); 

// 2. Navegar entre diapositivas con transición de carrete antiguo de 3s 

navButtons.forEach((btn) => { 
	btn.addEventListener("click", () => { 
		const target = btn.dataset.target; 
		playReelTransition(() => { 
			showSlide(target); 
			}); 
		}); 
	}); 

// 3. Regresar al sobre desde la última diapositiva 

if (resetBtn) { 
	resetBtn.addEventListener("click", () => { 
		slidesStage.classList.remove("active"); 
		envelopeScene.classList.remove("releasing", "exit-stage"); 
		envelopeStage.classList.add("active"); 
		}); 
	}
	 });
