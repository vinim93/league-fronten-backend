import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { loadImageShape } from "@tsparticles/shape-image";
import poroImg from "../assets/poro.svg";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
      await loadImageShape(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: { distance: 150, links: { opacity: 1 } },
            push: { quantity: 4 },
          },
        },
        particles: {
          color: { value: "#ffffff" },
          links: { color: "#c8aa6e", distance: 150, enable: true, opacity: 0.3, width: 1 },
          collisions: { enable: false },
          move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 1.5, straight: false },
          number: { density: { enable: true, area: 800 }, value: 40 },
          opacity: { value: 0.8 },
          shape: { 
            type: "image",
            options: {
              image: [
                {
                  src: poroImg,
                  width: 120,
                  height: 120,
                  replaceColor: false
                }
              ]
            }
          },
          size: { value: { min: 8, max: 15 } },
        },
        detectRetina: true,
      }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: -1,
        width: '100%',
        height: '100%',
      }}
    />
  );
};

export default ParticlesBackground;
