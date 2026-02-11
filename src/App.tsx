import { useState, useRef, useEffect, useCallback } from "react";
import "./App.css";
import React from "react";


const BASE_URL = "http://localhost:8000";
const CHAT_URL = `${BASE_URL}/api/chat/`;
const RESET_CHAT_URL = `${BASE_URL}/api/chat/reset/`;
const HISTORIAL_CHAT_URL = `${BASE_URL}/api/chat/historial/`;
const CLIENTES_WEBHOOK_URL = `${BASE_URL}/webhooks/clientes/`;
const AUTOS_WEBHOOK_URL = `${BASE_URL}/webhooks/autos/`;
const BUSCAR_CLIENTES_URL = `${BASE_URL}/api/buscar-clientes/`;
const BUSCAR_AUTOS_URL = `${BASE_URL}/api/buscar-autos/`;
const CLIENTES_API_URL = `${BASE_URL}/api/clientes/`;
const AUTOS_API_URL = `${BASE_URL}/api/autos/`;

type Message = {
  text: string;
  sender: "ai" | "user";
  loading?: boolean;
};

type Cliente = {
  id: number;
  Nombre: string;
  Apellido: string;
  Mail: string | null;
  Telefono: string | null;
  Rut: string;
  Metodo_Pago: string;
};

type Auto = {
  id: number;
  Tipo: string;
  Marca: string;
  Modelo: string;
  Color: string;
  Precio: number;
  Ano: number;
  Estado: boolean;
};

function App() {
  const [newInputValue, setNewInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [autos, setAutos] = useState<Auto[]>([]);
  const [autoSeleccionado, setAutoSeleccionado] = useState<Auto | null>(null);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
  const [searchCliente, setSearchCliente] = useState("");
  const [searchAuto, setSearchAuto] = useState("");
  const [tempSearchCliente, setTempSearchCliente] = useState("");
  const [tempSearchAuto, setTempSearchAuto] = useState("");
  const [tempEstadoAuto, setTempEstadoAuto] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showClientes, setShowClientes] = useState(true);
  const [showAutos, setShowAutos] = useState(true);
  const [isFilteringClientes, setIsFilteringClientes] = useState(false);
  const [isFilteringAutos, setIsFilteringAutos] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cargarHistorial = async () => {
      try {
        const response = await fetch(HISTORIAL_CHAT_URL, {
          method: "GET",
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          if (data.historial && data.historial.length > 0) {
            setMessages(data.historial);
          }
        }
      } catch (error) {
        console.error("Error cargando historial:", error);
      }
      setIsInitialLoad(false);
    };
    cargarHistorial();
  }, []);

  useEffect(() => {
    const link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
    if (link) {
      link.href = "/pefc.png";
    } else {
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.href = '/pefc.png';
      document.getElementsByTagName('head')[0].appendChild(newLink);
    }
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const fetchClientes = useCallback(async () => {
    try {
      let url = CLIENTES_WEBHOOK_URL;
      if (searchCliente.trim() !== "") {
        url = `${BUSCAR_CLIENTES_URL}?search=${encodeURIComponent(searchCliente)}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setClientes(Array.isArray(data) ? data : data.clientes || data.data || []);
    } catch (error) {
      console.error("Error fetching clientes:", error);
    }
  }, [searchCliente]);

  const filterTimeoutCliente = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleSearchClienteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setTempSearchCliente(newValue);
    
    if (clientes.length > 0) {
      setIsFilteringClientes(true);
    }
    
    if (filterTimeoutCliente.current) {
      clearTimeout(filterTimeoutCliente.current);
    }
    
    filterTimeoutCliente.current = setTimeout(() => {
      setSearchCliente(newValue);
      setIsFilteringClientes(false);
    }, 400);
  };

  const fetchAutos = useCallback(async () => {
    try {
      let url = AUTOS_WEBHOOK_URL;
      if (searchAuto.trim() !== "") {
        url = `${BUSCAR_AUTOS_URL}?search=${encodeURIComponent(searchAuto)}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setAutos(Array.isArray(data) ? data : data.autos || data.results || data.data || []);
    } catch (error) {
      console.error("Error fetching autos:", error);
    }
  }, [searchAuto]);

  const filterTimeoutAuto = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleSearchAutoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setTempSearchAuto(newValue);
    
    if (autos.length > 0) {
      setIsFilteringAutos(true);
    }
    
    if (filterTimeoutAuto.current) {
      clearTimeout(filterTimeoutAuto.current);
    }
    
    filterTimeoutAuto.current = setTimeout(() => {
      setSearchAuto(newValue);
      setIsFilteringAutos(false);
    }, 400);
  };

  useEffect(() => {
    fetchClientes();
    fetchAutos();
    let interval: number | null = null;
    if (searchCliente === "" && searchAuto === "") {
        interval = setInterval(() => {
            fetchClientes();
            fetchAutos();
        }, 30000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [fetchClientes, fetchAutos, searchCliente, searchAuto]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  const resetChat = async () => {
    if (isLoading || isResetting) return;
    if (!window.confirm("¿Estás seguro de que deseas borrar la memoria del agente y reiniciar la conversación?")) return;
    setIsResetting(true);
    try {
        const response = await fetch(RESET_CHAT_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include"
        });
        if (response.ok) {
            setMessages([]);
        } else {
            alert("Error al intentar resetear la memoria");
        }
    } catch (error) {
        console.error("Error reset:", error);
    } finally {
        setTimeout(() => setIsResetting(false), 500);
    }
  };

  const newMessage: React.FormEventHandler = async (e) => {
    e.preventDefault();
    if (!newInputValue.trim() || isLoading) return;
    const currentInput = newInputValue;
    setNewInputValue("");
    setIsLoading(true);
    setMessages(prev => [
      ...prev,
      { text: currentInput, sender: "user" },
      { text: "...", sender: "ai", loading: true },
    ]);
    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify({ comentario: currentInput }),
      });
      if (!response.ok) throw new Error("Error servidor");
      const data = await response.json();
      setMessages(prev =>
        prev.slice(0, -1).concat({ sender: "ai", text: data.respuesta })
      );
      fetchClientes();
      fetchAutos();
    } catch {
      setMessages(prev =>
        prev.slice(0, -1).concat({
          sender: "ai",
          text: "Hubo un error al conectar con el servidor.",
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  const openAutoModal = (auto: Auto) => {
    setTempEstadoAuto(auto.Estado);
    setAutoSeleccionado(auto);
  };

  const saveAutoChanges = async () => {
    if (!autoSeleccionado) return;
    

    if (tempEstadoAuto !== autoSeleccionado.Estado) {
        try {

            const res = await fetch(`${AUTOS_API_URL}${autoSeleccionado.id}/cambiar-estado/`, {
                method: "POST",

                headers: { 
                    "Content-Type": "application/json" 
                },

                body: JSON.stringify({ 
                    nuevo_estado: tempEstadoAuto 
                }) 
            });


            if (res.ok) {
                alert("Estado actualizado correctamente");
                fetchAutos(); 
                setAutoSeleccionado(null); 
            } else {
                alert("Error al actualizar el estado");
            }
        } catch (e) {
            console.error(e);
            alert("Error de conexión");
        }
    } else {
        setAutoSeleccionado(null);
    }
  };

  const deleteCliente = async () => {
    if (!clienteSeleccionado) return;
    if(!window.confirm(`¿Estás seguro de eliminar a ${clienteSeleccionado.Nombre}?`)) return;
    try {
        const res = await fetch(`${CLIENTES_API_URL}${clienteSeleccionado.id}/eliminar/`, {
            method: "DELETE"
        });
        if (res.ok) {
            fetchClientes();
            setClienteSeleccionado(null);
        } else {
            alert("No se pudo eliminar el cliente.");
        }
    } catch (e) {
        console.error(e);
        alert("Error de conexión");
    }
  };

  return (
    <>

      <aside className={`sidebar sidebar-left ${!showClientes ? 'collapsed' : ''}`}>
        <div className="sidebar-header-row">
            {showClientes && <h3>Clientes</h3>}
            <button 
                className="toggle-btn" 
                onClick={() => setShowClientes(!showClientes)}
                title={showClientes ? "Ocultar menú" : "Mostrar clientes"}
            >
                {showClientes ? 
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg> : 
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                }
            </button>
        </div>
        

        <div className={`sidebar-content ${!showClientes ? 'hidden' : ''}`}>
            <div className="search-box">
                <input 
                    type="text" 
                    placeholder="Buscar por nombre..." 
                    value={tempSearchCliente}
                    onChange={handleSearchClienteChange}
                />
            </div>
            <ul>
                {clientes.map((c, index) => (
                <li 
                    key={c.id} 
                    className={`clickable animate-item ${isFilteringClientes ? 'fade-out' : ''}`}
                    onClick={() => setClienteSeleccionado(c)}
                    style={{ animationDelay: `${index * 0.05}s` }} 
                >
                    {c.Nombre} {c.Apellido}
                </li>
                ))}
                {clientes.length === 0 && <li className="empty-msg">No se encontraron clientes</li>}
            </ul>
        </div>
      </aside>


      <aside className={`sidebar sidebar-right ${!showAutos ? 'collapsed' : ''}`}>
        <div className="sidebar-header-row right-header">
             <button 
                className="toggle-btn" 
                onClick={() => setShowAutos(!showAutos)}
                title={showAutos ? "Ocultar menú" : "Mostrar autos"}
            >
                {showAutos ? 
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg> : 
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                }
            </button>
            {showAutos && <h3>Autos</h3>}
        </div>

        <div className={`sidebar-content ${!showAutos ? 'hidden' : ''}`}>
            <div className="search-box">
                <input 
                    type="text" 
                    placeholder="Buscar marca, modelo..." 
                    value={tempSearchAuto}
                    onChange={handleSearchAutoChange}
                />
            </div>
            <ul>
                {autos.map((a, index) => (
                <li
                    key={a.id}
                    className={`clickable animate-item ${isFilteringAutos ? 'fade-out' : ''}`}
                    onClick={() => openAutoModal(a)}
                    style={{ animationDelay: `${index * 0.05}s` }} 
                >
                    {a.Marca} {a.Modelo}
                </li>
                ))}
                {autos.length === 0 && <li className="empty-msg">No se encontraron autos</li>}
            </ul>
        </div>
      </aside>

      <main>

        <div className={`chat-header ${isScrolled ? "scrolled" : ""}`}>
          <img src="/pefc.png" alt="PEFC Logo" className="chat-logo-img" />
        </div>

        <div className="theme-selector">
          <button
            className={`theme-dot dark-theme ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => toggleTheme('dark')}
            title="Modo oscuro"
          >
            <span className="dot-inner"></span>
          </button>
          <button
            className={`theme-dot light-theme ${theme === 'light' ? 'active' : ''}`}
            onClick={() => toggleTheme('light')}
            title="Modo claro"
          >
            <span className="dot-inner"></span>
          </button>
        </div>

        <div 
            className="chat-container"
            onScroll={(e) => {
                const scrollTop = e.currentTarget.scrollTop;
                if (scrollTop > 20 && !isScrolled) setIsScrolled(true);
                if (scrollTop <= 20 && isScrolled) setIsScrolled(false);
            }}
        >
          {messages.map((message, index) => (
            <div key={index} className={`message-wrapper ${message.sender} ${isInitialLoad ? 'animate-item' : ''}`} style={isInitialLoad ? { animationDelay: `${index * 0.05}s` } : {}}>
              <div className={`message ${message.sender} ${message.loading ? "loading" : ""}`}>
                {message.loading ? (
                  <div className="dots">
                    <span>•</span><span>•</span><span>•</span>
                  </div>
                ) : (
                  typeof message.text === 'string' 
                    ? message.text 
                    : JSON.stringify(message.text) 
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <div className="input-layout-wrapper">
              
             <div className="reset-container">
                <button 
                    className={`btn-reset-memory ${isResetting ? "spinning" : ""}`} 
                    onClick={resetChat}
                    disabled={isLoading || isResetting}
                >
                    <span className="reset-tooltip-text">Resetear memoria del agente</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                    </svg>
                </button>
             </div>

            <form className="input-form" onSubmit={newMessage}>
                <input
                type="text"
                placeholder="Escribe tu consulta..."
                value={newInputValue}
                onChange={(e) => setNewInputValue(e.currentTarget.value)}
                disabled={isLoading}
                />
                <button type="submit" disabled={!newInputValue.trim() || isLoading}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                </button>
            </form>
          </div>
        </div>
      </main>

      {autoSeleccionado && (
        <div className="modal-overlay" onClick={() => setAutoSeleccionado(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
                <h3>{autoSeleccionado.Marca} {autoSeleccionado.Modelo}</h3>
                <span className="close-icon" onClick={() => setAutoSeleccionado(null)}>✕</span>
            </div>
            
            <p><b>Tipo:</b> {autoSeleccionado.Tipo}</p>
            <p><b>Color:</b> {autoSeleccionado.Color}</p>
            <p><b>Año:</b> {autoSeleccionado.Ano}</p>
            <p><b>Precio:</b> ${autoSeleccionado.Precio.toLocaleString()}</p>
            
            <div className="modal-field">
                <label><b>Estado:</b></label>
                <select 
                    value={tempEstadoAuto ? "true" : "false"} 
                    onChange={(e) => setTempEstadoAuto(e.target.value === "true")}
                    className="modal-select"
                >
                    <option value="true">Disponible</option>
                    <option value="false">No disponible</option>
                </select>
            </div>

            <div className="modal-actions">
                <button className="btn-save" onClick={saveAutoChanges}>Guardar Cambios</button>
            </div>
          </div>
        </div>
      )}

      {clienteSeleccionado && (
        <div className="modal-overlay" onClick={() => setClienteSeleccionado(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
             <div className="modal-header">
                <h3>Detalles del Cliente</h3>
                <span className="close-icon" onClick={() => setClienteSeleccionado(null)}>✕</span>
            </div>

            <p><b>Nombre:</b> {clienteSeleccionado.Nombre} {clienteSeleccionado.Apellido}</p>
            <p><b>RUT:</b> {clienteSeleccionado.Rut}</p>
            <p><b>Email:</b> {clienteSeleccionado.Mail || "No proporcionado"}</p>
            <p><b>Método de Pago:</b> {clienteSeleccionado.Metodo_Pago}</p>
            
            <div className="modal-actions">
                 <button className="btn-danger" onClick={deleteCliente}>Eliminar Cliente</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;