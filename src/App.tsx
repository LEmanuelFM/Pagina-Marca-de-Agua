import {useState,useRef,useEffect} from 'react';

export function App(){
  // 1. MEMORIA: Guardamos la URL temporal de la imagen y los ajustes
  const [imageUrl,setImageUrl]=useState<string|null>(null);
  const [logoUrl,setLogoUrl]=useState<string|null>(null);
  const [escalaLogo,setEscalaLogo]=useState(20);
  //const [texto,setTexto]=useState('© Mi Portfolio 2026');
  const [opacidad,setOpacidad]=useState(0.7);
  //const [color,setColor]=useState('#ffffff');
  const [posX,setPosX]=useState(50);
  const [posY,setPosY]=useState(50);
  //const [tamano,setTamano]=useState(5);


  // 2. REFERENCIA: El dedo que apunta a la etiqueta <canvas>
  const canvasRef = useRef<HTMLCanvasElement | null >(null);

  // 3. VIGILANTE: Se ejecuta solo cuando cambia imageUrl, texto, opacidad o color
  useEffect(()=>{
    if(!imageUrl || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if(!ctx) return;

    //Creamos una imagen en memoria de JavaScript
    const img = new Image();
    img.src = imageUrl;

    //Esperamos a que el navegador termine de leer los pixeles de la foto
    img.onload=() =>{
      canvas.width=img.naturalWidth;
      canvas.height=img.naturalHeight;

      // Paso A: Dibujamos la foto original
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0);

      // Paso B: configuramos la transparencia y fuente proporcional al ancho de la foto
      ctx.globalAlpha = opacidad;
      //const tamanoFuente=Math.floor(canvas.width*(tamano/100));
      //ctx.font = `bold ${tamanoFuente}px sans-serif`;
      //ctx.fillStyle=color;

      // Calculamos el punto central (x,y) donde ira la marca sea texto o logo.ç
      const x = (canvas.width * posX)/100;
      const y = (canvas.height * posY)/100;
  
      // Paso C1: Subimos imagen del logo
      if (logoUrl){
        //si hay logo, lo cargamos en memoria igual que la foto principal
        const logoImg = new Image();
        logoImg.src  =logoUrl;
        logoImg.onload = () => {
          // 1. Calculamos ancho y alto manteniendo la porporcion original
          const anchoLogo = (canvas.width * escalaLogo) / 100;
          const altoLogo = anchoLogo * (logoImg.naturalHeight / logoImg.naturalWidth);

          // 2. Restamos la mitad del ancho y alto para que (x,y) sea el centro del loogo
          ctx.drawImage(logoImg,x - (anchoLogo/2), y - (altoLogo / 2) , anchoLogo, altoLogo);
        };

      }{/*else {
        // Paso C2: Estampamos el texto en la esquina inferior derecha
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const x = ((canvas.width * posX) / 100);
        const y = ((canvas.height * posY) / 100);
  
        
        ctx.fillText(texto,x,y);
      };*/}

      }
  


  },[imageUrl,{/*texto,color,tamano,*/},opacidad,posX,posY,logoUrl,escalaLogo]);// <-- Lista de variables vigiladas

  // 4. MANEJADOR DE ARCHIVO: Convierte el archivo subido en una URL temporal local
  const manejarSubidaImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (archivo){
      const urlTemporal=URL.createObjectURL(archivo);
      setImageUrl(urlTemporal);
    }
  };
  const manejarSubidaLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if(archivo){
      const urlTemporal = URL.createObjectURL(archivo);
      setLogoUrl(urlTemporal);
    }
  };

  // 5. DESCARGA: Convierte el canvas en un archivo PNG real
  const descargarImagen=()=>{
    if (!canvasRef.current) return;
    const enlace = document.createElement('a');
    enlace.download='foto-con-marca.png';
    enlace.href=canvasRef.current.toDataURL('image/png');
    enlace.click();
  };

  return(
    <div style={{ padding:'30px', fontFamily:'sans-serif', maxWidth:'900px',margin:'0 auto'}}>
      <h1>Estudio de Marcas de Agua</h1>

      {/* Selector de archivo */}
      <div style={{marginBottom:'20px'}}>
        <input type="file" accept="image/*" onChange={manejarSubidaImagen}/>
      </div>

      {/* Controles */}
      <div>
        <label>Logo (PNG): </label>
        <input type="file" accept="image/*" onChange={manejarSubidaLogo} />
        {logoUrl && (
          <button onClick={() => setLogoUrl(null)} style={{marginLeft:'8px'}}>
            Quitar logo
          </button>
        )}
      </div>

      {logoUrl && (
        <div>
          <label>Tamano logo ({escalaLogo}%): </label>
          <input 
            type="range" 
            min="5"
            max="80"
            value={escalaLogo}
            onChange={(e) => setEscalaLogo(Number(e.target.value))}
          /> 
        </div>
      )}
      <div style={{display:'flex',gap:'20px',marginBottom:'20px',flexWrap:'wrap'}}>
      {/*
        <div>
          <label>Texto: </label>
          <input type="text" value={texto} onChange={(e)=>setTexto(e.target.value)}/>
        </div>

        <div>
          <label>Color: </label>
          <input type="color" value={color} onChange={(e)=>setColor(e.target.value)}/>
        </div>
        */}
        <div>
          <label>Posicion Horizontal ({posX}): </label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="1"
            value={posX} 
            onChange={(e) =>setPosX(Number(e.target.value))}
            />
        </div>
        <div>
          <label>Posicion Vertical ({posY}): </label>
          <input 
            type="range" 
            min="0" 
            max="100"
            step="1" 
            value={posY} 
            onChange={(e) =>setPosY(Number(e.target.value))}
            />
        </div>

        <div>
          <label>Opacidad ({opacidad}): </label>
          <input 
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={opacidad}
            onChange={(e)=>setOpacidad(Number(e.target.value))}
          />
        </div>
        {/*<div>
          <label>Tamaño ({tamano}): </label>
          <input 
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={tamano}
            onChange={(e)=>setTamano(Number(e.target.value))}
          />
        </div>
        */}
      </div>

      {/* Area de vista previa */}
      {imageUrl ? (
        <div>
          <canvas 
            ref={canvasRef}
            style={{ maxWidth: '100%',height:'auto',border:'1px solid #ccc',display:'block',marginBottom:'15px'}}
          />
          <button onClick={descargarImagen} style={{ padding:'10px 20px',cursor:'pointer'}}>
            Descargar Imagen
          </button>
        </div>
      ) : (
        <p style={{ color:'#666'}}>Sube una imagen de tu ordenador para empezar ...</p>
      )}
    </div>
  );
}

export default App;