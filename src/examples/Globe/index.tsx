/* eslint-disable no-console */
/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.2
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import * as THREE from "three";
//import { OrbitControls } from "@three-ts/orbit-controls";
import SoftBox from "@/components/SoftBox";

interface GlobeProps {
  canvasStyle?: React.CSSProperties;
  [key: string]: any;
}

const Globe = ({ canvasStyle, ...rest }: GlobeProps) => {
  const globeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    function createGlobe() {
      const container: any = globeRef.current;
      const canvas : any= canvasRef.current;

      if (!container || !canvas) return;

      const globeRadius = 100;
      const globeWidth = 4098 / 2;
      const globeHeight = 1968 / 2;

      function convertFlatCoordsToSphereCoords(x: number, y: number) {
        let latitude = ((x - globeWidth) / globeWidth) * -180;
        let longitude = ((y - globeHeight) / globeHeight) * -90;
        latitude = (latitude * Math.PI) / 180;
        longitude = (longitude * Math.PI) / 180;
        const radius = Math.cos(longitude) * globeRadius;

        return {
          x: Math.cos(latitude) * radius,
          y: Math.sin(longitude) * globeRadius,
          z: Math.sin(latitude) * radius,
        };
      }

      function makeMagic(points: { x: number; y: number }[]) {
        const { width, height } = container.getBoundingClientRect();

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height);
        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
        });
        renderer.setSize(width, height);

        const mergedGeometry = new THREE.BufferGeometry();
        const positions: number[] = [];

        for (const point of points) {
          const { x, y, z } = convertFlatCoordsToSphereCoords(point.x, point.y);

          if (x && y && z) {
            positions.push(x, y, z);
          }
        }

        mergedGeometry.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(positions, 3)
        );

        const pointMaterial = new THREE.PointsMaterial({
          color: "#989db5",
          size: 1,
        });

        const globeShape = new THREE.Points(mergedGeometry, pointMaterial);
        scene.add(globeShape);

        container.classList.add("peekaboo");

        /*const controls = new OrbitControls(camera, canvas);
        controls.enableKeys = false;
        controls.enablePan = false;
        controls.enableZoom = false;
        controls.enableDamping = false;
        controls.enableRotate = true;
        controls.autoRotate = true;
        camera.position.z = -265;

        function animate() {
          controls.update();
          requestAnimationFrame(animate);
          renderer.render(scene, camera);
        }
        animate();*/
      }

      function hasWebGL(): boolean {
        const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        return gl instanceof WebGLRenderingContext;
      }

      function init() {
        if (hasWebGL()) {
          fetch(
            "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/soft-ui-dashboard-pro/assets/js/points.json"
          )
            .then((response) => response.json())
            .then((data) => makeMagic(data.points));
        }
      }

      if (navigator.onLine) {
        init();
      } else {
        console.error(
          "Globe component can't load its data, please make sure that you're connected to the internet."
        );
      }

      return () => {
        if (canvas) {
          const context = canvas.getContext('webgl');
          if (context) {
            const loseContextExtension = context.getExtension('WEBGL_lose_context');
            if (loseContextExtension) {
              loseContextExtension.loseContext();
            }
          }
        }
      };
    }

    createGlobe();
  }, []);

  return (
    <SoftBox ref={globeRef} {...rest}>
      <canvas ref={canvasRef} width="700" height="600" style={{ outline: "none", ...canvasStyle }} />
    </SoftBox>
  );
};

// Setting default values for the props for Globe
Globe.defaultProps = {
  canvasStyle: {},
};

// Typechecking props for the Globe
Globe.propTypes = {
  canvasStyle: PropTypes.object,
};

export default Globe;
