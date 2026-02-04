// This is for basic threejs scene setup

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { setupTweaks } from './tweaks.js';


const scene = new THREE.Scene();
scene.background=new THREE.Color(0x00a22)

// Get initial size
const size = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
const camera = new THREE.PerspectiveCamera(75, size.width / size.height);
camera.position.z=20
scene.add(camera)

const target = document.querySelector(".canvas1");
const renderer = new THREE.WebGLRenderer({ canvas: target,antialias:true });
renderer.setSize(size.width, size.height);
renderer.render(scene, camera);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;

const controls = new OrbitControls(camera, renderer.domElement);

// const ambientLight=new THREE.AmbientLight("pink",1.0)
// scene.add(ambientLight)

let envMap = null;
const rgbeLoader = new RGBELoader();
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();
rgbeLoader.load('/env/autoshop_01_2k.hdr', (hdrTexture) => {
  envMap = pmremGenerator.fromEquirectangular(hdrTexture).texture;
  scene.environment = envMap;
  // scene.background = envMap;
  hdrTexture.dispose();
  pmremGenerator.dispose();
});

const textureLoader = new THREE.TextureLoader();
const boxTexture = textureLoader.load('/images/door.jpg', () => {
  console.log('Texture loaded');
});
boxTexture.colorSpace=THREE.SRGBColorSpace



const gemoetry=new THREE.BoxGeometry(5,5,5);
const material = new THREE.MeshStandardMaterial({
  color: 'green',
  metalness: 0.5,
  roughness: 0.3,
  envMapIntensity: 1,
});
const object1=new THREE.Mesh(gemoetry,material)
object1.position.set(-5,0,0)
scene.add(object1)

const object2=new THREE.Mesh(
  new THREE.BoxGeometry(5,5,5),
  new THREE.MeshBasicMaterial({map:boxTexture})
)
object2.position.set(5,0,0)
scene.add(object2)

// ---------- TWEAKPANE ----------
setupTweaks({
  scene,
  renderer,
  envMapRef: () => envMap, // lazy reference
});


function animate() {
  requestAnimationFrame(animate)
  renderer.render(scene, camera)

}
animate()

window.addEventListener('resize', () => {
    size.width = window.innerWidth;
    size.height = window.innerHeight;

    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
  
    renderer.setSize(size.width, size.height);
    renderer.render(scene, camera); 
  });
  