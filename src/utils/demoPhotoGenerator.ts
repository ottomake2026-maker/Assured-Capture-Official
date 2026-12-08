/**
 * Procedural realistic inspection photograph generator.
 * Produces crisp, professional, realistic field inspection JPEG data URLs
 * rendered onto an HTML5 canvas with realistic surface textures, defect details,
 * measurement scales, and surveyor HUD watermarks.
 */

export interface DemoPhotoConfig {
  category:
    | 'concrete'
    | 'water'
    | 'sealant'
    | 'firestop'
    | 'roof'
    | 'timber'
    | 'cladding'
    | 'shutter'
    | 'electrical'
    | 'plumbing'
    | 'asphalt'
    | 'drainage'
    | 'retaining'
    | 'facade_cover';
  subType?: string;
  title: string;
  callout?: string;
  jobReference: string;
  timestamp: string; // e.g. "2026-10-08 09:42:15"
  issueNumber: number;
  photoNumber: number;
}

const WIDTH = 704;
const HEIGHT = 432;

export function generateDemoPhotoDataUrl(config: DemoPhotoConfig): string {
  if (typeof document === 'undefined') {
    return 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';
  }

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const { category, title, callout, jobReference, timestamp, issueNumber, photoNumber } = config;

  // Background and base texture
  renderBaseSurface(ctx, category);

  // Render defect-specific visual representation
  renderDefectDetails(ctx, category, config.subType);

  // Realistic technical inspection overlay / HUD
  renderSurveyorHUD(ctx, {
    title,
    callout,
    jobReference,
    timestamp,
    issueNumber,
    photoNumber,
  });

  return canvas.toDataURL('image/jpeg', 0.88);
}

function renderBaseSurface(ctx: CanvasRenderingContext2D, category: string) {
  switch (category) {
    case 'concrete': {
      // Cast concrete surface with subtle grain and mottling
      const grad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
      grad.addColorStop(0, '#949BA0');
      grad.addColorStop(0.5, '#A8AFB5');
      grad.addColorStop(1, '#8D9499');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Aggregate specks
      ctx.fillStyle = 'rgba(60, 65, 70, 0.15)';
      for (let i = 0; i < 400; i++) {
        const x = (i * 37) % WIDTH;
        const y = (i * 83) % HEIGHT;
        const r = 1 + (i % 3);
        ctx.fillRect(x, y, r, r);
      }
      break;
    }

    case 'water': {
      // Basement concrete / masonry with moisture gradients
      const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      grad.addColorStop(0, '#757D84');
      grad.addColorStop(0.6, '#4E575E');
      grad.addColorStop(1, '#343B42');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Damp contour gradient
      const dampGrad = ctx.createRadialGradient(WIDTH * 0.45, HEIGHT * 0.7, 30, WIDTH * 0.45, HEIGHT * 0.7, 240);
      dampGrad.addColorStop(0, 'rgba(20, 28, 35, 0.7)');
      dampGrad.addColorStop(0.7, 'rgba(40, 50, 60, 0.4)');
      dampGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = dampGrad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      break;
    }

    case 'sealant': {
      // Aluminum window framing and masonry reveal
      ctx.fillStyle = '#C5CCD2';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Anodized dark bronze/charcoal aluminum mullion profile on left
      const frameGrad = ctx.createLinearGradient(0, 0, WIDTH * 0.35, 0);
      frameGrad.addColorStop(0, '#26292C');
      frameGrad.addColorStop(0.85, '#383E44');
      frameGrad.addColorStop(1, '#1E2124');
      ctx.fillStyle = frameGrad;
      ctx.fillRect(0, 0, WIDTH * 0.36, HEIGHT);

      // Glazing glass reflection area
      const glassGrad = ctx.createLinearGradient(0, 0, WIDTH * 0.35, HEIGHT);
      glassGrad.addColorStop(0, 'rgba(70, 110, 140, 0.4)');
      glassGrad.addColorStop(1, 'rgba(30, 60, 80, 0.6)');
      ctx.fillStyle = glassGrad;
      ctx.fillRect(0, 0, WIDTH * 0.15, HEIGHT);

      // Masonry stone reveal on right
      ctx.fillStyle = '#D1D7DC';
      ctx.fillRect(WIDTH * 0.46, 0, WIDTH * 0.54, HEIGHT);
      break;
    }

    case 'firestop': {
      // Plasterboard drywall and structural service opening
      ctx.fillStyle = '#E5E8EB';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Drywall studs and opening cutout
      ctx.fillStyle = '#2F343A';
      ctx.fillRect(WIDTH * 0.22, HEIGHT * 0.18, WIDTH * 0.56, HEIGHT * 0.64);
      break;
    }

    case 'roof': {
      // Roof pitch with slate / tiles courses
      ctx.fillStyle = '#3E444B';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Slate courses
      const rows = 9;
      const rowH = HEIGHT / rows;
      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = r % 2 === 0 ? '#4A515A' : '#393F46';
        ctx.fillRect(0, r * rowH, WIDTH, rowH - 2);

        // Vertical joints
        ctx.strokeStyle = '#272B30';
        ctx.lineWidth = 2;
        const offset = (r % 2) * 45;
        for (let c = offset; c < WIDTH; c += 90) {
          ctx.beginPath();
          ctx.moveTo(c, r * rowH);
          ctx.lineTo(c, (r + 1) * rowH - 2);
          ctx.stroke();
        }
      }
      break;
    }

    case 'timber': {
      // Weathered softwood / hardwood joinery grain
      const woodGrad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      woodGrad.addColorStop(0, '#8C7456');
      woodGrad.addColorStop(0.5, '#735B3F');
      woodGrad.addColorStop(1, '#5C4730');
      ctx.fillStyle = woodGrad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Grain lines
      ctx.strokeStyle = 'rgba(45, 30, 15, 0.25)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 30; i++) {
        const y = i * 15;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(WIDTH * 0.3, y + 8, WIDTH * 0.7, y - 6, WIDTH, y + 4);
        ctx.stroke();
      }
      break;
    }

    case 'cladding': {
      // Profiled architectural steel cladding panels
      ctx.fillStyle = '#78828C';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Trapezoidal ribs
      const ribW = 80;
      for (let x = 20; x < WIDTH; x += ribW) {
        ctx.fillStyle = '#9CA6B0';
        ctx.fillRect(x, 0, ribW * 0.35, HEIGHT);
        ctx.fillStyle = '#5F6872';
        ctx.fillRect(x + ribW * 0.35, 0, 8, HEIGHT);
      }
      break;
    }

    case 'shutter': {
      // Industrial roller shutter curtain and guide
      ctx.fillStyle = '#B0B8C0';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Horizontal interlocking laths
      for (let y = 0; y < HEIGHT; y += 28) {
        ctx.fillStyle = '#C4CCD4';
        ctx.fillRect(0, y, WIDTH * 0.72, 24);
        ctx.fillStyle = '#8E969E';
        ctx.fillRect(0, y + 24, WIDTH * 0.72, 4);
      }

      // Vertical guide channel on right
      ctx.fillStyle = '#2E353B';
      ctx.fillRect(WIDTH * 0.72, 0, WIDTH * 0.28, HEIGHT);
      break;
    }

    case 'electrical': {
      // High-bay warehouse roof truss & purlins
      ctx.fillStyle = '#1D2228';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Steel roof beams
      ctx.fillStyle = '#3A424B';
      ctx.fillRect(0, 40, WIDTH, 35);
      ctx.fillRect(0, 180, WIDTH, 25);
      break;
    }

    case 'plumbing': {
      // Bathroom porcelain tile wall & acrylic surface
      ctx.fillStyle = '#F3F5F7';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Tile grid
      ctx.strokeStyle = '#D0D6DC';
      ctx.lineWidth = 3;
      const tileW = 120;
      const tileH = 100;
      for (let x = 0; x < WIDTH; x += tileW) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT * 0.7);
        ctx.stroke();
      }
      for (let y = 0; y < HEIGHT * 0.7; y += tileH) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
      }

      // Tub or vanity deck below
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, HEIGHT * 0.7, WIDTH, HEIGHT * 0.3);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, HEIGHT * 0.7, WIDTH, 4);
      break;
    }

    case 'asphalt': {
      // Coarse road asphalt
      ctx.fillStyle = '#2E3135';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Aggregate texture
      ctx.fillStyle = 'rgba(210, 215, 220, 0.2)';
      for (let i = 0; i < 500; i++) {
        const x = (i * 47) % WIDTH;
        const y = (i * 97) % HEIGHT;
        ctx.fillRect(x, y, 2, 2);
      }
      break;
    }

    case 'drainage': {
      // Road surface with cast-iron gully basin
      ctx.fillStyle = '#33373C';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Concrete kerb channel
      ctx.fillStyle = '#8C949C';
      ctx.fillRect(0, 0, WIDTH, 70);
      break;
    }

    case 'retaining': {
      // Stacked modular masonry retaining wall
      ctx.fillStyle = '#827E78';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Block courses
      const bH = 60;
      for (let y = 0; y < HEIGHT; y += bH) {
        ctx.fillStyle = '#9E9992';
        ctx.fillRect(0, y, WIDTH, bH - 4);
        ctx.fillStyle = '#4A4642';
        ctx.fillRect(0, y + bH - 4, WIDTH, 4);
      }
      break;
    }

    case 'facade_cover':
    default: {
      // Commercial modern building facade with sky and glass curtain wall
      const skyGrad = ctx.createLinearGradient(0, 0, 0, HEIGHT * 0.45);
      skyGrad.addColorStop(0, '#5C9BD6');
      skyGrad.addColorStop(1, '#B2E5F6');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, WIDTH, HEIGHT * 0.45);

      // Building structure
      ctx.fillStyle = '#2C353D';
      ctx.fillRect(WIDTH * 0.12, HEIGHT * 0.18, WIDTH * 0.76, HEIGHT * 0.82);

      // Glass windows grid
      ctx.fillStyle = 'rgba(165, 215, 245, 0.65)';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          const wx = WIDTH * 0.16 + c * 70;
          const wy = HEIGHT * 0.24 + r * 50;
          ctx.fillRect(wx, wy, 55, 38);
        }
      }

      // Ground pavement
      ctx.fillStyle = '#8C949C';
      ctx.fillRect(0, HEIGHT * 0.86, WIDTH, HEIGHT * 0.14);
      break;
    }
  }
}

function renderDefectDetails(ctx: CanvasRenderingContext2D, category: string, subType?: string) {
  switch (category) {
    case 'concrete': {
      // Prominent jagged concrete crack
      ctx.save();
      ctx.strokeStyle = '#222528';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'miter';

      ctx.beginPath();
      ctx.moveTo(WIDTH * 0.15, HEIGHT * 0.2);
      ctx.lineTo(WIDTH * 0.28, HEIGHT * 0.35);
      ctx.lineTo(WIDTH * 0.38, HEIGHT * 0.32);
      ctx.lineTo(WIDTH * 0.52, HEIGHT * 0.55);
      ctx.lineTo(WIDTH * 0.64, HEIGHT * 0.62);
      ctx.lineTo(WIDTH * 0.78, HEIGHT * 0.82);
      ctx.stroke();

      // Micro branch crack
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(WIDTH * 0.38, HEIGHT * 0.32);
      ctx.lineTo(WIDTH * 0.46, HEIGHT * 0.25);
      ctx.lineTo(WIDTH * 0.55, HEIGHT * 0.22);
      ctx.stroke();

      // Measurement scale ruler overlay (yellow surveyor ruler)
      const rx = WIDTH * 0.45;
      const ry = HEIGHT * 0.45;
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(rx, ry, 120, 26);
      ctx.strokeStyle = '#0E1E2B';
      ctx.lineWidth = 2;
      ctx.strokeRect(rx, ry, 120, 26);

      // Ticks on ruler
      ctx.fillStyle = '#0E1E2B';
      for (let t = 0; t <= 120; t += 10) {
        const th = t % 50 === 0 ? 14 : t % 20 === 0 ? 10 : 6;
        ctx.fillRect(rx + t, ry, 1.5, th);
      }
      ctx.font = 'bold 9px monospace';
      ctx.fillText('CRACK: 2.8mm', rx + 14, ry + 21);
      ctx.restore();
      break;
    }

    case 'water': {
      // Efflorescence mineral bloom (white chalky crystals)
      ctx.save();
      ctx.fillStyle = 'rgba(240, 245, 250, 0.75)';
      for (let i = 0; i < 45; i++) {
        const bx = WIDTH * 0.3 + (i * 19) % (WIDTH * 0.45);
        const by = HEIGHT * 0.35 + (i * 13) % (HEIGHT * 0.4);
        ctx.beginPath();
        ctx.arc(bx, by, 6 + (i % 8), 0, Math.PI * 2);
        ctx.fill();
      }

      // Moisture measurement callout box
      ctx.fillStyle = 'rgba(14, 30, 43, 0.85)';
      ctx.strokeStyle = '#628EF7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(WIDTH * 0.52, HEIGHT * 0.28, 140, 50, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#8DE9F6';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('WME MOISTURE', WIDTH * 0.55, HEIGHT * 0.34);
      ctx.font = 'bold 18px monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('28.6% SAT', WIDTH * 0.55, HEIGHT * 0.42);
      ctx.restore();
      break;
    }

    case 'sealant': {
      // Debonded gap between frame and masonry
      const jx = WIDTH * 0.36;
      const jw = WIDTH * 0.1;

      // Dark joint recess
      ctx.fillStyle = '#181C20';
      ctx.fillRect(jx, 0, jw, HEIGHT);

      // Torn silicone bead flapping
      ctx.fillStyle = '#6E767E';
      ctx.beginPath();
      ctx.moveTo(jx, 0);
      ctx.lineTo(jx + 15, 0);
      ctx.bezierCurveTo(jx + 35, HEIGHT * 0.4, jx + 10, HEIGHT * 0.7, jx + 5, HEIGHT);
      ctx.lineTo(jx, HEIGHT);
      ctx.closePath();
      ctx.fill();

      // Red callout circle around debonded tear
      ctx.save();
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(jx + 25, HEIGHT * 0.45, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'firestop': {
      // Unsealed penetration with exposed PVC pipes and cabling
      const cx = WIDTH * 0.5;
      const cy = HEIGHT * 0.5;

      // Unsealed pipe
      ctx.fillStyle = '#737C84';
      ctx.beginPath();
      ctx.arc(cx - 50, cy, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#383D42';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Electrical cables
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx + 20, HEIGHT * 0.2);
      ctx.bezierCurveTo(cx + 30, cy, cx + 50, cy + 50, cx + 70, HEIGHT * 0.8);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.beginPath();
      ctx.moveTo(cx + 40, HEIGHT * 0.2);
      ctx.bezierCurveTo(cx + 45, cy, cx + 60, cy + 40, cx + 90, HEIGHT * 0.8);
      ctx.stroke();

      // Void alert marker
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 90, cy + 60, 180, 26, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('NO FIRE COLLAR / UNSEALED', cx - 82, cy + 77);
      break;
    }

    case 'roof': {
      // Slipped roof slate
      const sx = WIDTH * 0.42;
      const sy = HEIGHT * 0.38;

      // Dark gap where slate slipped from
      ctx.fillStyle = '#151719';
      ctx.fillRect(sx, sy - 35, 90, 80);

      // Displaced tilted slate
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(0.18);
      ctx.fillStyle = '#5A626C';
      ctx.fillRect(0, 0, 85, 95);
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, 85, 95);
      ctx.restore();
      break;
    }

    case 'timber': {
      // Decayed timber sill / joist area
      const tx = WIDTH * 0.35;
      const ty = HEIGHT * 0.38;

      ctx.fillStyle = '#302214';
      ctx.beginPath();
      ctx.roundRect(tx, ty, 180, 100, 12);
      ctx.fill();

      // Fungal rot sporing texture
      ctx.fillStyle = '#D4B886';
      for (let i = 0; i < 30; i++) {
        const px = tx + 10 + (i * 17) % 160;
        const py = ty + 10 + (i * 23) % 80;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Surveyor probe indicator
      ctx.strokeStyle = '#E06A55';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tx + 70, ty - 20);
      ctx.lineTo(tx + 70, ty + 40);
      ctx.stroke();
      break;
    }

    case 'cladding': {
      // Forklift puncture impact dent
      const dx = WIDTH * 0.45;
      const dy = HEIGHT * 0.45;

      // Indented shadow
      ctx.fillStyle = 'rgba(20, 25, 30, 0.65)';
      ctx.beginPath();
      ctx.ellipse(dx, dy, 75, 45, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Torn sheet puncture hole
      ctx.fillStyle = '#111315';
      ctx.beginPath();
      ctx.ellipse(dx, dy, 32, 18, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Exposed yellow insulation core
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(dx - 12, dy - 6, 24, 12);
      break;
    }

    case 'shutter': {
      // Buckled roller shutter guide rail
      const gx = WIDTH * 0.74;

      // Buckled rail line
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, HEIGHT * 0.35);
      ctx.lineTo(gx - 35, HEIGHT * 0.55);
      ctx.lineTo(gx, HEIGHT * 0.75);
      ctx.lineTo(gx, HEIGHT);
      ctx.stroke();

      // Warning chevron tape
      for (let y = HEIGHT * 0.35; y < HEIGHT * 0.75; y += 16) {
        ctx.fillStyle = (Math.floor(y / 16) % 2 === 0) ? '#FACC15' : '#0E1E2B';
        ctx.fillRect(gx - 55, y, 16, 16);
      }
      break;
    }

    case 'asphalt': {
      // Rutting depression and crocodile cracks
      const ax = WIDTH * 0.4;
      const ay = HEIGHT * 0.48;

      ctx.fillStyle = 'rgba(10, 12, 14, 0.7)';
      ctx.beginPath();
      ctx.ellipse(ax, ay, 140, 55, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Alligator cracking pattern
      ctx.strokeStyle = '#181A1D';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 6; i++) {
        const cx = ax - 80 + i * 30;
        ctx.strokeRect(cx, ay - 20, 25, 20);
        ctx.strokeRect(cx + 10, ay, 22, 18);
      }
      break;
    }

    case 'drainage': {
      // Cast iron gully grating
      const gx = WIDTH * 0.35;
      const gy = HEIGHT * 0.35;
      const gw = 180;
      const gh = 130;

      ctx.fillStyle = '#1E2226';
      ctx.fillRect(gx, gy, gw, gh);

      // Grate bars
      ctx.fillStyle = '#4B525A';
      for (let b = 15; b < gw - 15; b += 22) {
        ctx.fillRect(gx + b, gy + 10, 10, gh - 20);
      }

      // Compacted silt layer over grating
      ctx.fillStyle = 'rgba(92, 70, 45, 0.85)';
      ctx.beginPath();
      ctx.ellipse(gx + gw * 0.5, gy + gh * 0.5, gw * 0.42, gh * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    default:
      break;
  }
}

interface HUDOptions {
  title: string;
  callout?: string;
  jobReference: string;
  timestamp: string;
  issueNumber: number;
  photoNumber: number;
}

function renderSurveyorHUD(ctx: CanvasRenderingContext2D, opts: HUDOptions) {
  const { title, callout, jobReference, timestamp, issueNumber, photoNumber } = opts;

  // 1. Top-Left: Evidence badge & category callout
  ctx.save();
  ctx.fillStyle = 'rgba(14, 30, 43, 0.85)';
  ctx.strokeStyle = 'rgba(178, 229, 246, 0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(16, 16, 210, 48, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#B2E5F6';
  ctx.font = 'bold 10px monospace';
  ctx.fillText(`EVIDENCE ITEM #${issueNumber}.${photoNumber}`, 26, 33);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 12px sans-serif';
  const shortTitle = title.length > 24 ? title.substring(0, 23) + '…' : title;
  ctx.fillText(shortTitle, 26, 52);
  ctx.restore();

  // 2. Top-Right: Specific inspection callout tag if present
  if (callout) {
    ctx.save();
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(WIDTH - 190, 16, 174, 28, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(callout.toUpperCase(), WIDTH - 180, 34);
    ctx.restore();
  }

  // 3. Bottom HUD Strip (Technical timestamp & Job Ref)
  ctx.save();
  ctx.fillStyle = 'rgba(14, 30, 43, 0.82)';
  ctx.fillRect(0, HEIGHT - 32, WIDTH, 32);

  ctx.strokeStyle = '#628EF7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, HEIGHT - 32);
  ctx.lineTo(WIDTH, HEIGHT - 32);
  ctx.stroke();

  // Left text: Assured Capture watermark + Job Reference
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('ASSURED CAPTURE', 16, HEIGHT - 12);

  ctx.fillStyle = '#B2E5F6';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(`JOB: ${jobReference}`, 145, HEIGHT - 12);

  // Right text: EXIF Timestamp
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '11px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(timestamp, WIDTH - 16, HEIGHT - 12);

  // Subtle crosshair in centre of photo
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1;
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  ctx.beginPath();
  ctx.moveTo(cx - 16, cy);
  ctx.lineTo(cx + 16, cy);
  ctx.moveTo(cx, cy - 16);
  ctx.lineTo(cx, cy + 16);
  ctx.stroke();

  ctx.restore();
}
