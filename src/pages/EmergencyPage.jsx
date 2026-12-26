import { useState, useRef, useEffect } from 'react';
import {
  PhoneCall,
  MapPin,
  Volume2,
  VolumeX,
  Copy,
  Check,
  ShieldAlert,
  Navigation,
  MessageSquareShare,
  Clock,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { EMERGENCY_PROTOCOLS } from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './EmergencyPage.css';

const INSTANT_DIALS = [
  { number: '112', label: 'National Emergency', detail: 'Police, Ambulance & Fire' },
  { number: '181', label: 'Women Helpline', detail: '24/7 Distress & Shelter' },
  { number: '1091', label: 'Women Police', detail: 'Immediate PCR Dispatch' },
  { number: '1930', label: 'Cyber Crime', detail: 'Online Abuse & Fraud' },
];

export default function EmergencyPage() {
  useScrollReveal('emergency');
  const [coords, setCoords] = useState(null);
  const [geoStatus, setGeoStatus] = useState('');
  const [copiedSos, setCopiedSos] = useState(false);
  const [sirenOn, setSirenOn] = useState(false);

  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const intervalRef = useRef(null);

  const stopSiren = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {
        // Ignore already stopped oscillator
      }
      oscRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setSirenOn(false);
  };

  useEffect(() => {
    return () => stopSiren();
  }, []);

  const toggleSiren = () => {
    if (sirenOn) {
      stopSiren();
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      setGeoStatus('Audio alarm is not supported in this browser.');
      return;
    }
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 880;
    gain.gain.value = 0.25;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    let high = true;
    intervalRef.current = setInterval(() => {
      high = !high;
      osc.frequency.setValueAtTime(high ? 1150 : 720, ctx.currentTime);
    }, 260);

    audioCtxRef.current = ctx;
    oscRef.current = osc;
    setSirenOn(true);
  };

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is unavailable in this browser.');
      return;
    }
    setGeoStatus('Acquiring GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        setCoords({ lat, lng, accuracy: Math.round(pos.coords.accuracy) });
        setGeoStatus('Location ready to copy or share.');
      },
      () => {
        setGeoStatus('Location permission declined or unavailable. Describe nearby landmarks to 112.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const sosMessage = coords
    ? `EMERGENCY HELP NEEDED: Please call me or alert 112. My live GPS location is https://maps.google.com/?q=${coords.lat},${coords.lng} (accuracy ~${coords.accuracy}m).`
    : 'EMERGENCY HELP NEEDED: I feel unsafe right now. Please call me immediately or alert 112.';

  const copySosMessage = async () => {
    try {
      await navigator.clipboard.writeText(sosMessage);
      setCopiedSos(true);
      setTimeout(() => setCopiedSos(false), 2500);
    } catch {
      setGeoStatus('Unable to access clipboard automatically; select and copy the message text.');
    }
  };

  return (
    <div className="emergency-page">
      <PageHeader
        variant="emergency"
        eyebrow="Immediate Crisis Response"
        currentLabel="Emergency Help"
        title="Emergency Help & Rapid Action Center"
        subtitle="Stay as calm as possible. Tap to call emergency dispatch immediately, generate a GPS SOS alert, or activate an audible personal alarm."
      />

      {/* One-Tap Emergency Dials */}
      <section className="section">
        <div className="container">
          <div className="alert-banner alert-banner--emergency reveal">
            <ShieldAlert size={22} />
            <p>
              <strong>In immediate physical danger?</strong> Dial <strong>112</strong> first and put your
              phone on speaker—even if you cannot speak clearly, responders treat open emergency calls seriously.
            </p>
          </div>

          <div className="grid grid-4 emergency-dial-grid">
            {INSTANT_DIALS.map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="card card--interactive emergency-dial-card reveal"
              >
                <span className="badge badge--emergency">Tap to Call</span>
                <strong>{item.number}</strong>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
                <span className="emergency-dial-card__cta">
                  <PhoneCall size={15} /> Dial {item.number} Now
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Live Safety Toolkit */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow eyebrow--emergency">Interactive SOS Tools</span>
            <h2>Live Location Alert &amp; Audible Deterrent</h2>
            <p>
              Fetch your current coordinates for emergency messaging or trigger a high-attention personal alarm
              to deter followers and alert bystanders.
            </p>
          </div>

          <div className="grid grid-2">
            {/* GPS Message Builder */}
            <div className="card toolkit-card reveal">
              <div className="icon-box icon-box--teal">
                <MapPin size={24} />
              </div>
              <h3>GPS SOS Message Builder</h3>
              <p>
                Generate a ready-to-paste emergency message containing your Google Maps coordinates to send
                to trusted ICE contacts via SMS or WhatsApp.
              </p>

              <div className="toolkit-actions">
                <button type="button" className="btn btn--teal btn--sm" onClick={fetchLocation}>
                  <Navigation size={15} />
                  Get My GPS Coordinates
                </button>
                <button type="button" className="btn btn--secondary btn--sm" onClick={copySosMessage}>
                  {copiedSos ? <Check size={15} /> : <Copy size={15} />}
                  {copiedSos ? 'Copied SOS Text!' : 'Copy SOS Message'}
                </button>
              </div>

              {geoStatus && <p className="toolkit-status">{geoStatus}</p>}

              <div className="sos-preview-box">
                <MessageSquareShare size={16} />
                <p>{sosMessage}</p>
              </div>
            </div>

            {/* Personal Safety Siren */}
            <div className={`card toolkit-card ${sirenOn ? 'is-siren-active' : ''} reveal`}>
              <div className="icon-box icon-box--emergency">
                {sirenOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
              </div>
              <h3>Audible Safety Alarm &amp; Strobe</h3>
              <p>
                Activate a sharp, attention-drawing dual-tone alarm from your device speakers to break
                isolation and summon nearby bystanders.
              </p>

              <button
                type="button"
                className={`btn ${sirenOn ? 'btn--secondary' : 'btn--emergency'}`}
                onClick={toggleSiren}
              >
                {sirenOn ? <VolumeX size={18} /> : <Volume2 size={18} />}
                {sirenOn ? 'Stop Safety Alarm' : 'Activate Loud Alarm'}
              </button>

              <div className="siren-note">
                <Clock size={16} />
                <span>
                  {sirenOn
                    ? 'ALARM ACTIVE: High-visibility strobe and dual-tone sound running.'
                    : 'Tip: Ensure device volume is raised if you intend to use the audible deterrent.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Crisis Protocols */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Action Playbooks</span>
            <h2>Step-by-Step Crisis Response Protocols</h2>
            <p>Clear, prioritized actions tailored to the most common urgent safety situations.</p>
          </div>

          <div className="grid grid-3">
            {EMERGENCY_PROTOCOLS.map((protocol) => (
              <div key={protocol.id} className="card protocol-card reveal">
                <span className="badge badge--accent">{protocol.badge}</span>
                <h3>{protocol.title}</h3>
                <ol className="protocol-steps">
                  {protocol.steps.map((step, index) => (
                    <li key={index}>
                      <span className="protocol-num">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* 15-Second Dispatch Script */}
          <div className="dispatch-script-card reveal">
            <div>
              <span className="eyebrow eyebrow--glass">What To Say When Dispatch Answers</span>
              <h3>The 15-Second Emergency Dispatch Script</h3>
              <p>
                Speak clearly in this exact order so police or medical units can deploy before a call drops:
              </p>
            </div>
            <div className="dispatch-script-grid">
              <div className="dispatch-step">
                <strong>1. Exact Location First</strong>
                <span>Street name, metro pillar, shop sign, bus stop, or vehicle plate number.</span>
              </div>
              <div className="dispatch-step">
                <strong>2. Nature of Threat</strong>
                <span>"I am being followed," "Cab deviating," or "Medical emergency / assault."</span>
              </div>
              <div className="dispatch-step">
                <strong>3. Your Description</strong>
                <span>What you are wearing and whether you are moving into a nearby store/booth.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
