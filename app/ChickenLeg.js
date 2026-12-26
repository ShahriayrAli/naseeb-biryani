'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function ChickenLeg(){
 const ref=useRef(null);

 useEffect(()=>{
  const host=ref.current;
  if(!host||matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  host.appendChild(renderer.domElement);

  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38,1,0.1,100);
  camera.position.z=5;
  scene.add(new THREE.AmbientLight(0xffffff,1.2));
  const key=new THREE.DirectionalLight(0xfff1dc,1.8);
  key.position.set(3,4,5);
  scene.add(key);
  const rim=new THREE.DirectionalLight(0xffb36b,0.8);
  rim.position.set(-4,-2,-3);
  scene.add(rim);

  const pivot=new THREE.Group();
  scene.add(pivot);

  new GLTFLoader().load('/models/chicken-leg.glb',gltf=>{
   const model=gltf.scene;
   const box=new THREE.Box3().setFromObject(model);
   const dims=box.getSize(new THREE.Vector3());
   const center=box.getCenter(new THREE.Vector3());
   model.position.sub(center);
   model.scale.setScalar(2/Math.max(dims.x,dims.y,dims.z));
   pivot.add(model);
  });

  let x=0,targetX=0,raf=0;
  const resize=()=>{
   const w=innerWidth,h=innerHeight;
   renderer.setSize(w,h,false);
   camera.aspect=w/h;
   camera.updateProjectionMatrix();
  };
  resize();
  addEventListener('resize',resize);

  const frame=()=>{
   const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
   const p=Math.min(1,Math.max(0,scrollY/max));
   const halfH=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.z;
   const halfW=halfH*camera.aspect;
   const side=Math.floor(p*4)%2===0?1:-1;
   targetX=side*halfW*0.55;
   x+=(targetX-x)*0.06;
   pivot.position.set(x,halfH*(0.4-0.8*p),0);
   pivot.rotation.y+=0.012;
   pivot.rotation.z=Math.sin(p*Math.PI*4)*0.25;
   renderer.render(scene,camera);
   raf=requestAnimationFrame(frame);
  };
  frame();

  return()=>{
   cancelAnimationFrame(raf);
   removeEventListener('resize',resize);
   renderer.dispose();
   renderer.domElement.remove();
  };
 },[]);

 return <div ref={ref} className="leg" aria-hidden="true"/>;
}
