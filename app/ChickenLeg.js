'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';

function buildLeg(){
 const group=new THREE.Group();
 const meatProfile=[];
 for(let i=0;i<=40;i++){
  const t=i/40;
  const y=-0.95+1.2*t;
  const r=0.08+0.5*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.05)),0.75);
  meatProfile.push(new THREE.Vector2(Math.max(0.001,r),y));
 }
 const meat=new THREE.Mesh(
  new THREE.LatheGeometry(meatProfile,48),
  new THREE.MeshStandardMaterial({color:0xc8702a,roughness:0.45,metalness:0.02})
 );
 meat.scale.set(1,1,0.85);
 group.add(meat);

 const boneMat=new THREE.MeshStandardMaterial({color:0xf6efe0,roughness:0.35});
 const bone=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.065,0.7,24),boneMat);
 bone.position.y=0.6;
 group.add(bone);
 for(const x of [-0.08,0.08]){
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.085,24,24),boneMat);
  knob.position.set(x,0.95,0);
  group.add(knob);
 }

 const skinMat=new THREE.MeshStandardMaterial({color:0xa9531a,roughness:0.6});
 for(let i=0;i<5;i++){
  const crisp=new THREE.Mesh(new THREE.SphereGeometry(0.09,16,16),skinMat);
  const a=(i/5)*Math.PI*2;
  crisp.position.set(Math.cos(a)*0.4,-0.3+Math.sin(a*2)*0.15,Math.sin(a)*0.25);
  crisp.scale.set(1.3,0.6,1);
  group.add(crisp);
 }
 return group;
}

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
  scene.add(new THREE.AmbientLight(0xffffff,0.7));
  const key=new THREE.DirectionalLight(0xfff1dc,1.6);
  key.position.set(3,4,5);
  scene.add(key);
  const rim=new THREE.DirectionalLight(0xffb36b,0.8);
  rim.position.set(-4,-2,-3);
  scene.add(rim);

  const leg=buildLeg();
  leg.scale.setScalar(1.25);
  scene.add(leg);

  let x=0,targetX=0,raf=0;
  const size=()=>{
   const w=innerWidth,h=innerHeight;
   renderer.setSize(w,h,false);
   camera.aspect=w/h;
   camera.updateProjectionMatrix();
  };
  size();
  addEventListener('resize',size);

  const frame=()=>{
   const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
   const p=Math.min(1,Math.max(0,scrollY/max));
   const halfH=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.z;
   const halfW=halfH*camera.aspect;
   const side=Math.floor(p*4)%2===0?1:-1;
   targetX=side*halfW*0.62;
   x+=(targetX-x)*0.06;
   leg.position.set(x,halfH*(0.85-1.7*p),0);
   leg.rotation.y+=0.012;
   leg.rotation.z=Math.sin(p*Math.PI*4)*0.25;
   renderer.render(scene,camera);
   raf=requestAnimationFrame(frame);
  };
  frame();

  return()=>{
   cancelAnimationFrame(raf);
   removeEventListener('resize',size);
   renderer.dispose();
   renderer.domElement.remove();
  };
 },[]);

 return <div ref={ref} className="leg" aria-hidden="true"/>;
}
