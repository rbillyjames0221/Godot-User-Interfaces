import {FAMILIES,THEMES,LAYOUTS,COMPONENTS,BUTTON_VARIANTS,SOURCES,blend,isLight} from "./catalog.js";

const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const icon=(name)=>'<svg class="ic"><use href="#ico-'+name+'"/></svg>';
const esc=(value)=>String(value??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
const stored=(()=>{try{return JSON.parse(localStorage.getItem("mmoui-state")||"{}")}catch{return {}}})();
const state={
 page:"home",themeId:stored.themeId||"obsidian-slate",family:"all",category:"all",query:"",layout:stored.layout||"classic",
 device:stored.device||"desktop",overrides:stored.overrides||{},positions:stored.positions||{},editingHud:false,favorites:new Set(stored.favorites||[]),
 inventory:false,inspector:"style",sourceTab:"theme",docTab:"quickstart",buttonState:"normal",
 componentQuery:"",componentCategory:"all",customPresets:stored.customPresets||[],chatCount:0,
 commandOpen:false,working:false,selectedPreset:0
};
const sourcePaths={
 theme:null,
 json:null,
 script:"addons/mmoui/scripts/mmo_theme_factory.gd",
 hud:"addons/mmoui/scripts/mmo_player_hud.gd",
 bar:"addons/mmoui/scripts/mmo_action_bar.gd",
 inventory:"addons/mmoui/scripts/mmo_inventory.gd",
 slot:"addons/mmoui/scripts/mmo_item_slot.gd",
 quest:"addons/mmoui/scripts/mmo_quest_tracker.gd",
 chat:"addons/mmoui/scripts/mmo_chat.gd",
 minimap:"addons/mmoui/scripts/mmo_minimap.gd",
 demo:"addons/mmoui/scripts/mmo_demo.gd",
 buttons:"addons/mmoui/scripts/mmo_button_factory.gd",
 buttonGallery:"addons/mmoui/scripts/mmo_button_gallery.gd",
 buttonScene:"scenes/buttons.tscn",
 scene:"scenes/showcase.tscn",
 project:"project.godot"
};
const sourceLabels={theme:"Generated Theme (.tres)",json:"Theme tokens (.json)",script:"Theme factory (.gd)",hud:"Player HUD (.gd)",bar:"Action bar (.gd)",inventory:"Inventory (.gd)",slot:"Item slot (.gd)",quest:"Quest tracker (.gd)",chat:"Chat (.gd)",minimap:"Minimap (.gd)",demo:"Demo script (.gd)",buttons:"Button factory (.gd)",buttonGallery:"Button showcase (.gd)",buttonScene:"Button scene (.tscn)",scene:"Demo scene (.tscn)",project:"Godot project"};
const exportPaths=["project.godot","scenes/showcase.tscn","addons/mmoui/scripts/mmo_theme_factory.gd","addons/mmoui/scripts/mmo_player_hud.gd","addons/mmoui/scripts/mmo_action_bar.gd","addons/mmoui/scripts/mmo_item_slot.gd","addons/mmoui/scripts/mmo_inventory.gd","addons/mmoui/scripts/mmo_quest_tracker.gd","addons/mmoui/scripts/mmo_chat.gd","addons/mmoui/scripts/mmo_minimap.gd","addons/mmoui/scripts/mmo_demo.gd","addons/mmoui/scripts/mmo_button_factory.gd","addons/mmoui/scripts/mmo_button_gallery.gd","scenes/buttons.tscn"];
const theme=()=>THEMES.find(t=>t.id===state.themeId)||THEMES[0];
const layout=()=>LAYOUTS.find(l=>l.id===state.layout)||LAYOUTS[0];
const tokens=()=>{
 const t=theme(),o=state.overrides;
 return {version:"0.1.0",id:t.id,recipe_id:t.id,layout_id:state.layout,input_profile:state.device,colors:{
  background:o.background||t.background,surface:o.surface||t.surface,accent:o.accent||t.accent,
  text:o.text||t.text,border:o.border||t.border,muted:blend(o.text||t.text,o.surface||t.surface,.46)
 },shape:{button_radius:Number(o.radius??t.radius),border_width:Number(o.borderWidth??1),panel_opacity:Number(o.opacity??88)/100},density:o.density||"comfortable",style:t.style,hud_positions:state.positions};
};
const persist=()=>{try{localStorage.setItem("mmoui-state",JSON.stringify({themeId:state.themeId,layout:state.layout,device:state.device,overrides:state.overrides,positions:state.positions,favorites:[...state.favorites],customPresets:state.customPresets}))}catch{}};
const rgb=(hex)=>{const h=hex.replace("#","");const v=h.length===3?h.split("").map(x=>x+x).join(""):h;return [0,2,4].map(i=>(parseInt(v.slice(i,i+2),16)/255).toFixed(4))};
const godotColor=(hex,alpha=1)=>"Color("+rgb(hex).join(", ")+", "+Number(alpha).toFixed(4)+")";
const vars=(t=theme(),o={})=>{
 const accent=o.accent||t.accent,bg=o.background||t.background,surface=o.surface||t.surface,text=o.text||t.text,border=o.border||t.border;
 const radius=o.radius??t.radius,opacity=o.opacity??88,bw=o.borderWidth??1;
 return ['--hud-accent:'+accent,'--hud-bg:'+bg,'--hud-surface:'+surface,'--hud-text:'+text,'--hud-radius:'+radius+'px','--hud-border:'+border,'--hud-opacity:'+(opacity/100),'--hud-border-width:'+bw+'px'].join(";");
};
const renderPanel=(children,extra="")=>'<div class="hud-panel '+extra+'">'+children+"</div>";
function hudMarkup(t=theme(),mode=state.device,hero=false){
 const mobile=mode==="mobile"||state.layout==="landscape"||state.layout==="portrait";
 const cls=(["fantasy","dark-fantasy","survival"].includes(t.style)?"theme-fantasy":t.style==="scifi"?"theme-scifi":t.style==="neon"?"theme-neon":t.style==="pixel"?"theme-pixel":"")+(isLight(state.overrides.background||t.background)?" theme-light":"");
 const skillIcons=["✦","⚡","✹","✧","❖","♛","☄","✸"],l=state.layout;
 let skills=skillIcons.map((g,i)=>'<button class="skill-slot" data-skill="'+i+'" title="Cast ability '+(i+1)+'" aria-label="Cast ability '+(i+1)+'">'+g+'<small>'+(i+1)+'</small></button>').join("");
 let inventory=state.inventory&&!hero?renderPanel('<div class="inv-top">Inventory <button data-close-inventory aria-label="Close inventory">×</button></div><div class="inv-grid">'+Array.from({length:25},(_,i)=>'<button class="'+(i%7===0?"rare":"")+'" data-item="'+i+'" title="Item slot '+(i+1)+'">'+(["✦","✧","⚔","✺","◈","✹","◆","●","❖"][i%9])+(i%6===0?'<small>'+((i%3)+2)+'</small>':"")+'</button>').join("")+'</div><div class="inv-footer"><span>Bag 1 / 4</span><span>24 / 80 slots</span></div>',"hud-inventory"):"";
 return '<div class="hud-scene '+cls+(mobile?" is-mobile":"")+'" style="'+vars(t,hero?{}:state.overrides)+'">'+
 '<div class="world-sky"></div><div class="world-mountain back"></div><div class="world-mountain"></div><div class="world-tower"></div><div class="world-ground"></div>'+
 '<div class="game-hud">'+
 renderPanel('<div class="hud-portrait">LV 65</div><div class="hud-player-info"><div class="hud-player-name">Aether Knight <span>65</span></div><div class="hud-bars"><div class="hud-bar hp" title="Health: 86%"><b style="width:86%"></b></div><div class="hud-bar mp" title="Mana: 72%"><b style="width:72%"></b></div><div class="hud-bar sp" title="Stamina: 93%"><b style="width:93%"></b></div></div></div>',"hud-player")+
 '<div class="hud-top-center">◈ &nbsp; THE FORGOTTEN HIGHLANDS &nbsp; ◈</div>'+
 (l!=="minimal"?'<div class="hud-sideleft">'+renderPanel('<div class="hud-section-title">ACTIVE QUESTS <span>2 / 5</span></div><div class="hud-quest-item">The Lost Relic</div><div class="hud-quest-sub">Collect ancient shards (3/5)</div><div class="hud-quest-item">A King’s Request</div><div class="hud-quest-sub">Return to the sanctuary</div>',"hud-quest")+
 renderPanel('<div class="hud-section-title">PARTY <span>3 / 5</span></div><div class="party-member"><span class="dot">✚</span>Luna <span class="bar"><i style="width:92%"></i></span></div><div class="party-member"><span class="dot">♘</span>Riven <span class="bar"><i style="width:67%"></i></span></div>',"hud-party")+'</div>':"")+
 renderPanel('<div class="minimap-circle"><i class="pin"></i><span class="arrow">◆</span></div><div class="minimap-name">Whispering Valley</div>',"hud-map")+
 '<div class="hud-buffs"><span title="Blessing">✧</span><span title="Haste">⚡</span><span title="Shield">◇</span></div>'+
 (l!=="minimal"?renderPanel('<div class="hud-section-title">CHAT <span>General</span></div><div class="chat-messages"><div><b>[Guild]</b> Ready for the raid?</div><div><b>[Party]</b> Meet at north gate</div><div><b>[You]</b> '+(state.chatCount?"On my way!":"Let’s go!")+'</div></div><button class="chat-input-row" data-chat title="Send a quick chat message">Say something... ▸</button>',"hud-chat"):"")+
 (l==="raid"||l==="action"||l==="classic"?renderPanel('LV 72 · ANCIENT SENTINEL<div class="hud-bar"><b></b></div>',"hud-target"):"")+
 '<div class="hud-skills hud-panel">'+skills+'</div>'+
 '<div class="hud-menu">'+renderPanel('<button data-inventory title="Open inventory" aria-label="Open inventory">▦</button>')+renderPanel('<button data-hud-menu title="Open menu" aria-label="Open menu">⚙</button>')+'</div>'+
 '<div class="hud-mobile-control" title="Virtual joystick"></div>'+inventory+'</div></div>';
}
function header(title,sub,right=""){
 return '<div class="page-title-block"><div><div class="eyebrow"><span class="eyeline"></span> GODOT MMORPG UI LIBRARY</div><h1>'+title+'</h1><p>'+sub+'</p></div>'+right+'</div>';
}
function themeCard(t){
 const accent=t.accent,bg=t.background;
 return '<article class="theme-card"><div class="theme-visual" style="--t-accent:'+accent+';--t-bg:'+bg+';--t-text:'+t.text+';--t-radius:'+t.radius+'px"><div class="theme-fake"><div class="theme-fake-panel"><div class="theme-fake-title">AETHER • LV65</div><div class="fake-lines"><span class="fake-line"></span><span class="fake-line"></span><span class="fake-line"></span></div><div class="fake-row"><span class="fake-slot"></span><span class="fake-slot"></span><span class="fake-slot"></span></div></div><div class="theme-fake-main"><div class="fake-art"></div><div class="fake-skills">'+Array.from({length:5},()=>'<span></span>').join("")+'</div></div></div></div>'+
 '<div class="theme-card-body"><div class="theme-card-top"><h3>'+esc(t.name)+'</h3><button class="icon-btn" data-fav="'+t.id+'" aria-label="'+(state.favorites.has(t.id)?"Remove from":"Add to")+' favorites" style="color:'+(state.favorites.has(t.id)?"#e59ac5":"#6d7a91")+'">'+icon("heart")+'</button></div><p>'+esc(t.category)+' · Godot 4 · GDScript</p><div class="theme-card-foot"><div class="palette-dots"><i style="background:'+t.accent+'"></i><i style="background:'+t.background+'"></i><i style="background:'+t.surface+'"></i><i style="background:'+t.text+'"></i></div><button class="card-action" data-theme="'+t.id+'">Customize '+icon("arrow")+'</button></div></div></article>';
}
function renderHome(){
 const featured=THEMES.filter(t=>t.featured).slice(0,6),family=state.family;
 const list=family==="all"?featured:THEMES.filter(t=>t.familyId===family).slice(0,6);
 return '<section class="hero-card"><div class="hero-copy"><div class="pill green"><span class="status-dot"></span> THE OPEN-SOURCE GODOT UI WORKSHOP</div><h1>Build a world.<br><em>Style every moment.</em></h1><p>Beautiful, editable MMORPG interfaces for Godot. Explore 72 original theme recipes, customize a live HUD, and take the GDScript home.</p><div class="hero-buttons"><button class="btn btn-primary" data-page="studio">Launch UI builder '+icon("arrow")+'</button><button class="btn btn-soft" data-page="themes">Explore themes '+icon("layers")+'</button></div></div><div class="hero-right"><div class="hero-glow"></div><div class="hero-ui"><div class="hero-ui-caption">MMO UI STUDIO / LIVE CANVAS</div><div class="hero-ui-chip">GODOT 4</div>'+hudMarkup(THEMES[0],"desktop",true)+'</div></div></section>'+
 '<section class="stats-row"><div class="stat-card"><span class="stat-icon">'+icon("palette")+'</span><div><b>72</b><span>Design recipes</span></div></div><div class="stat-card"><span class="stat-icon">'+icon("grid")+'</span><div><b>'+COMPONENTS.length+'+</b><span>Component ideas</span></div></div><div class="stat-card"><span class="stat-icon">'+icon("layout")+'</span><div><b>12</b><span>HUD layouts</span></div></div><div class="stat-card"><span class="stat-icon">'+icon("monitor")+'</span><div><b>4</b><span>Platform profiles</span></div></div></section>'+
 '<div class="section-head"><div><h2>Explore the collections</h2><p>From polished minimal to enchanted medieval and neon sci-fi.</p></div><button class="text-link" data-page="themes">All 72 designs '+icon("arrow")+'</button></div>'+
 '<div class="collections-row"><button class="chip '+(family==="all"?"selected":"")+'" data-family="all">✦ &nbsp; Featured</button>'+FAMILIES.map(f=>'<button class="chip '+(family===f.id?"selected":"")+'" data-family="'+f.id+'">'+esc(f.short)+'</button>').join("")+'</div>'+
 '<div class="theme-grid" style="margin-top:17px">'+list.map(themeCard).join("")+'</div>'+
 '<div class="section-head"><div><h2>Everything you need to ship</h2><p>A workflow from inspiration to an importable Godot project.</p></div><button class="text-link" data-page="docs">Read the docs '+icon("arrow")+'</button></div>'+
 '<section class="feature-row">'+[
  ["sliders","Customize everything","Edit semantic colors, panel opacity, borders, radius, density and HUD layouts. Every change is exportable."],
  ["code","Own the source","Copy native GDScript or download the starter Godot project with working Control nodes and original demo content."],
  ["mobile","Design for every screen","Preview desktop, phone and tablet layouts. Keep touch, mouse and gamepad experiences in mind from day one."]
 ].map(x=>'<div class="feature-card"><span class="feature-icon">'+icon(x[0])+'</span><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>').join("")+'</section>';
}
function renderThemes(){
 const q=state.query.trim().toLowerCase();
 let themes=THEMES.filter(t=>(state.family==="all"||state.family==="favorites"&&state.favorites.has(t.id)||t.familyId===state.family)&&(!q||[t.name,t.category,t.family,t.description].join(" ").toLowerCase().includes(q)));
 return header("Discover themes","Original visual recipes, from understated to extraordinary.",'<button class="btn btn-primary" data-page="studio">'+icon("sliders")+' Open builder</button>')+
 '<div class="toolbar"><div class="search-field">'+icon("search")+'<input id="themeSearch" placeholder="Search all 72 themes..." value="'+esc(state.query)+'" /></div><select id="familySelect" class="select-field" aria-label="Filter family"><option value="all">All families</option><option value="favorites" '+(state.family==="favorites"?"selected":"")+'>♥ Favorites</option>'+FAMILIES.map(f=>'<option value="'+f.id+'" '+(state.family===f.id?"selected":"")+'>'+esc(f.label)+'</option>').join("")+'</select></div>'+
 '<div class="collections-row"><button data-family="all" class="chip '+(state.family==="all"?"selected":"")+'">All</button><button data-family="favorites" class="chip '+(state.family==="favorites"?"selected":"")+'">♥ Saved</button>'+FAMILIES.map(f=>'<button data-family="'+f.id+'" class="chip '+(state.family===f.id?"selected":"")+'">'+esc(f.short)+'</button>').join("")+'</div>'+
 '<div class="results-label">'+themes.length+' design recipes · All styles use an editable native Godot token model</div>'+
 (themes.length?'<div class="theme-grid">'+themes.map(themeCard).join("")+'</div>':'<div class="empty-state">'+icon("search")+'<h3>No themes found</h3><p>Try another search or family.</p></div>');
}
function renderComponents(){
 let comps=COMPONENTS.filter(x=>(state.componentCategory==="all"||x.category===state.componentCategory)&&x.name.toLowerCase().includes(state.componentQuery.toLowerCase()));
 const cats=[...new Set(COMPONENTS.map(x=>x.category))];
 const demo=(c)=>c.icon==="grid"?'<div class="demo-row">'+Array.from({length:5},()=>'<i></i>').join("")+'</div>':c.icon==="bar"?'<div class="demo-bar"><i></i></div>':'<span class="demo-pill">'+esc(c.name.length>20?"UI CONTROL":c.name)+'</span>';
 return header("Components","A complete MMORPG component map, with a growing native Godot starter implementation.",'<button class="btn btn-primary" data-page="code">'+icon("code")+' Browse source</button>')+
 '<div class="toolbar"><div class="search-field">'+icon("search")+'<input id="componentSearch" placeholder="Search components..." value="'+esc(state.componentQuery)+'" /></div><select id="componentCategory" class="select-field" aria-label="Filter component category"><option value="all">All categories</option>'+cats.map(x=>'<option '+(state.componentCategory===x?"selected":"")+' value="'+esc(x)+'">'+esc(x)+'</option>').join("")+'</select></div>'+
 '<div class="results-label">'+comps.length+' components · Starter implementation labels identify downloadable code; remaining entries are planned design recipes.</div>'+
 (comps.length?'<div class="component-grid">'+comps.map(c=>'<button class="component-card" data-component="'+c.id+'"><div class="component-demo">'+demo(c)+'</div><h3>'+esc(c.name)+'</h3><p>'+esc(c.category)+'</p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px"><span class="pill '+(c.status==="Starter implementation"?"green":"ghost")+'">'+(c.status==="Starter implementation"?"SOURCE":"RECIPE")+'</span>'+icon("arrow")+'</div></button>').join("")+'</div>':'<div class="empty-state">'+icon("search")+'<h3>No components found</h3></div>');
}
function renderLayouts(){
 return header("HUD layouts","12 adaptable compositions for desktop, mobile, raids, exploration and accessibility.")+
 '<div class="layout-grid">'+LAYOUTS.map(l=>'<button class="layout-card" data-layout="'+l.id+'"><div class="layout-diagram"><i class="lay-el lay-player" '+(l.id==="spectator"?'style="left:35%;width:30%"':"")+'></i>'+(l.id!=="minimal"&&l.id!=="portrait"?'<i class="lay-el lay-quest"></i>':"")+'<i class="lay-el lay-map"></i><i class="lay-el lay-skills" '+(l.id==="landscape"?'style="left:auto;right:5%;width:30%;height:29%"':"")+'></i>'+(l.id==="classic"||l.id==="raid"?'<i class="lay-el lay-chat"></i>':"")+'</div><div class="row"><h3>'+esc(l.name)+'</h3>'+icon("arrow")+'</div><p>'+esc(l.description)+'</p><span class="pill ghost">'+esc(l.platform)+'</span></button>').join("")+'</div>';
}
const colorField=(key,title)=>{const t=tokens();return '<div class="field-group"><label>'+title+'</label><div class="color-field"><input data-color="'+key+'" aria-label="'+title+'" type="color" value="'+esc(t.colors[key])+'"><span class="color-value" data-val="'+key+'">'+esc(t.colors[key].toUpperCase())+'</span></div></div>'};
function studioInspector(){
 if(state.inspector==="buttons"){
  return '<h3>Button playground</h3><p class="inspector-note">Try the state and visual treatments. Download the original GDScript factory for 30 playable native Godot Button styles.</p><div class="field-group"><label>Interaction state</label><div class="segmented">'+["normal","hover","pressed","disabled"].map(s=>'<button class="'+(state.buttonState===s?"active":"")+'" data-button-state="'+s+'">'+s+'</button>').join("")+'</div></div>'+
  '<div class="buttons-gallery">'+["Primary","Outlined","Ghost","Glass","Neon","Pixel","Pill","Chamfer","Danger","Success"].map(c=>'<button class="sample-btn '+c.toLowerCase()+'" data-sample-button="'+c+'" '+(state.buttonState==="disabled"?"disabled":"")+'>'+c+'</button>').join("")+'</div><div class="studio-sep"></div><h3>30 design patterns</h3><div style="display:flex;flex-wrap:wrap;gap:5px">'+BUTTON_VARIANTS.map(v=>'<span class="pill ghost">'+esc(v)+'</span>').join("")+'</div>';
 }
 if(state.inspector==="export"){
  return '<h3>Export to Godot</h3><p class="inspector-note">The generated palette affects native Godot Theme resources. Downloadable GDScript contains the reusable HUD controls.</p>'+
  '<div class="inspector-mini"><strong>Godot 4 · GDScript</strong><p>Self-contained example project, demo scene, theme factory and working starter controls.</p><button class="btn btn-primary" data-action="download">'+icon("download")+' Download project ZIP</button></div>'+
  '<div class="inspector-mini"><strong>Copy individual files</strong><p>Inspect the generated native files and integration guide.</p><button class="btn btn-soft" data-page="code">'+icon("code")+' View Godot source</button></div>'+
  '<button class="btn btn-outline" style="width:100%" data-action="json">'+icon("download")+' Download tokens JSON</button>'+
  '<p class="inspector-note" style="margin-top:15px">Preview is a browser-based HUD visualization, not a running Godot Web export. Import the ZIP in Godot to inspect actual rendering.</p>';
 }
 const t=tokens(),o=state.overrides;
 return '<h3>Appearance inspector</h3><div class="color-grid">'+colorField("accent","Accent color")+colorField("background","Background")+colorField("surface","Panel surface")+colorField("text","Text color")+colorField("border","Panel border")+'</div>'+
 '<div class="studio-sep"></div><div class="field-group"><div class="range-head">Corner radius <output id="radiusValue">'+t.shape.button_radius+'px</output></div><input id="radiusInput" type="range" min="0" max="24" step="1" value="'+t.shape.button_radius+'" /></div>'+
 '<div class="field-group"><div class="range-head">Panel opacity <output id="opacityValue">'+Math.round(t.shape.panel_opacity*100)+'%</output></div><input id="opacityInput" type="range" min="35" max="100" step="1" value="'+Math.round(t.shape.panel_opacity*100)+'" /></div>'+
 '<div class="field-group"><div class="range-head">Border width <output id="borderWidthValue">'+t.shape.border_width+'px</output></div><input id="borderWidthInput" type="range" min="0" max="3" step="1" value="'+t.shape.border_width+'" /></div>'+
 '<div class="inspector-mini"><strong>Color harmony</strong><p>Every edited token is applied to the HUD preview and added to the generated Godot .tres file.</p><button class="btn btn-outline" data-action="reset">'+icon("refresh")+' Reset theme</button></div>';
}
function renderStudio(){
 const t=theme();
 return '<div class="studio-header"><div><div class="eyebrow"><span class="eyeline"></span> LIVE THEME WORKSHOP</div><h1>Shape your interface.</h1><p>Craft, preview and export a Godot-native MMORPG design.</p></div><div class="studio-actions"><button class="btn btn-outline" data-action="save">'+icon("heart")+' Save preset</button><button class="btn btn-soft" data-page="code">'+icon("code")+' View source</button><button class="btn btn-primary" data-action="download">'+icon("download")+' Download Godot ZIP</button></div></div>'+
 '<div class="studio-shell"><section class="studio-panel left"><h3>Design settings</h3>'+
 '<div class="field-group"><label>Theme recipe</label><select id="studioTheme">'+THEMES.map(x=>'<option value="'+x.id+'" '+(x.id===state.themeId?"selected":"")+'>'+esc(x.name)+'</option>').join("")+'</select></div>'+
 '<div class="field-group"><label>HUD layout</label><select id="studioLayout">'+LAYOUTS.map(x=>'<option value="'+x.id+'" '+(x.id===state.layout?"selected":"")+'>'+esc(x.name)+'</option>').join("")+'</select></div>'+
 '<div class="field-group"><label>Visual family</label><div class="pill ghost">'+esc(t.family)+'</div></div>'+
 '<div class="field-group"><label>Quick palettes</label><div class="presets">'+["#a58bff","#4cb9ed","#53ceae","#f1ba76","#f37ba3"].map(c=>'<button class="preset-swatch '+((state.overrides.accent||t.accent).toLowerCase()===c.toLowerCase()?"active":"")+'" data-palette="'+c+'" style="--swatch:'+c+'" title="Set accent '+c+'" aria-label="Set accent '+c+'"></button>').join("")+'</div></div>'+
 '<div class="studio-sep"></div><div class="field-group"><label>Saved designs ('+state.customPresets.length+')</label><select id="savedPreset" aria-label="Your saved designs">'+(state.customPresets.length?state.customPresets.map((p,i)=>'<option value="'+i+'" '+(state.selectedPreset===i?"selected":"")+'>'+esc(p.name)+'</option>').join(""):'<option disabled>No saved presets yet</option>')+'</select><div style="display:flex;gap:7px;margin-top:8px"><button class="btn btn-soft" data-action="load-preset" style="flex:1;padding:8px" '+(!state.customPresets.length?"disabled":"")+'>Load</button><button class="btn btn-outline" data-action="delete-preset" style="flex:1;padding:8px" '+(!state.customPresets.length?"disabled":"")+'>Delete</button></div></div><div class="studio-sep"></div><div class="field-group"><label>Pixel density</label><div class="segmented">'+["compact","comfortable"].map(d=>'<button class="'+((state.overrides.density||"comfortable")===d?"active":"")+'" data-density="'+d+'">'+d+'</button>').join("")+'</div></div>'+
 '<div class="inspector-mini"><strong>'+esc(t.name)+'</strong><p>'+esc(t.description)+' <br>Render cost: '+esc(t.renderCost)+'.</p><span class="pill green">'+icon("check")+' Original recipe</span></div>'+
 '<button class="btn btn-outline" data-action="reset" style="width:100%">'+icon("refresh")+' Reset changes</button></section>'+
 '<section class="studio-stage"><div class="stage-top"><div class="segmented">'+[['desktop','monitor','Desktop'],['tablet','tablet','Tablet'],['mobile','mobile','Mobile']].map(a=>'<button data-device="'+a[0]+'" class="'+(state.device===a[0]?"active":"")+'">'+icon(a[1])+' '+a[2]+'</button>').join("")+'</div><button class="btn '+(state.editingHud?"btn-primary":"btn-soft")+'" data-action="arrange" style="padding:8px 10px">'+icon("layout")+' '+(state.editingHud?"Finish layout":"Arrange HUD")+'</button><span class="stage-status"><i></i> Interactive browser preview</span></div>'+
 '<div class="stage-canvas"><div class="stage-preview '+state.device+'">'+hudMarkup()+'</div></div>'+
 '<div class="stage-foot"><span>'+esc(t.name)+' / '+esc(layout().name)+' · '+(state.device==="mobile"?"Touch landscape mock":"Editable browser mock")+'</span><button class="text-link" data-action="toggle-inventory">'+icon("box")+' Inventory demo</button></div>'+
 '<div class="stage-note">'+icon("info")+' '+(state.editingHud?'Drag the highlighted player, quest, chat, minimap and skill elements. Positions save automatically and export to Godot.':'The stage visualizes design tokens in HTML. Native .gd, .tscn and .tres are included in the ZIP; Godot Web export is not embedded.')+'</div>'+(state.editingHud?'<button class="btn btn-outline" data-action="reset-layout" style="align-self:start;padding:7px 10px">'+icon("refresh")+' Reset positions for this layout</button>':'')+'</section>'+
 '<section class="studio-panel right"><h3>Inspector</h3><div class="inspector-tabs">'+[["style","Style"],["buttons","Buttons"],["export","Export"]].map(x=>'<button class="inspector-tab '+(state.inspector===x[0]?"active":"")+'" data-inspector="'+x[0]+'">'+x[1]+'</button>').join("")+'</div>'+studioInspector()+'</section></div>';
}
const docPages={
 quickstart:{label:"Quick start",title:"Get started with MMO UI Studio",text:"Browse a theme, adjust its appearance in the builder, and download a standalone Godot 4 project. Open project.godot in the Godot editor and run scenes/showcase.tscn.",steps:["Choose a base theme from 72 visual recipes.","Customize color, opacity, radius and the 12 layout recipes.","Select Export to Godot and download the ZIP.","Extract to a new folder, open project.godot in Godot 4, and run the showcase scene.","Integrate scripts from addons/mmoui/scripts/ into your own project."]},
 architecture:{label:"Architecture",title:"Native-first architecture",text:"Every starter widget is written in GDScript using native Control nodes and signals. The HUD is designed to be server-agnostic. Visual tokens generate a Godot Theme resource and the demo imports the same color configuration.",steps:["Godot Theme and StyleBoxFlat resources define appearance.","Player stats, inventory, action bar, quest tracker, minimap and chat live in separate scripts.","Gameplay data should enter via signals and public update methods; do not trust client UI as the server authority.","Use Godot theme variations and .tscn scenes for runtime reuse.","The web visualizer approximates the layout; a future WebGL2 preview requires an actual Godot export."]},
 platforms:{label:"Platforms",title:"Windows, macOS, Android and iOS",text:"The downloaded source uses cross-platform Godot Controls, but platform-readiness is not equivalent to tested native builds. Godot 4 Web previews target the Compatibility renderer via WebGL2.",steps:["Desktop: keyboard/mouse, window resize, configurable HUD scale and input actions.","Mobile: respect device safe areas, support multitouch, avoid hover-only actions, and maintain large touch targets.","Tablet: space-aware HUD with expandable panels.","Gamepad: set focus modes, directional navigation and button hints explicitly.","Test each package in an actual Android/iOS/macOS/Windows build before claiming device certification."]},
 license:{label:"Licensing",title:"Open source, original visuals",text:"The site demo and original source files are published under the MIT license. They do not contain proprietary art, fonts or MMORPG game assets.",steps:["Keep the MIT license notice if redistributing the code.","Inspect the licenses of any icons, fonts, textures or artwork added to a design.","Theme names are descriptive starting points, not claims of affiliation with other game franchises.","References such as shadcn and gohud provide technical inspiration; third-party implementation source was not copied into this starter.","Community marketplace, authentication and hosted user uploads are planned rather than deployed."]},
 roadmap:{label:"Release roadmap",title:"What is live and what remains",text:"This first deployment delivers the interactive site, 72 recipe catalog, 12 layout options, component coverage map, editable browser HUD, source viewer and downloadable Godot example. It is not a finished 72-pack runtime art library.",steps:["Live: theme discovery, previews, token customization, local favorites, copy/download, Godot starter project.","Native starter: player HUD, inventory/slots, action bar, quests, chat, minimap, and a scene showcasing their interaction.","Next: Godot WebGL2 build pipeline showing the actual .tscn/.tres output in-browser.","Next: per-theme original illustration/9-slice assets, animation packs and tested mobile layouts.","Later: persistent accounts, community submissions, asset licenses, moderation, Figma import, GodotMCP validation and device CI."]}
};
function renderDocs(){
 const p=docPages[state.docTab]||docPages.quickstart;
 return header("Documentation","Learn how the native source, preview system and cross-device layouts work.")+
 '<div class="docs-grid"><div class="docs-nav">'+Object.entries(docPages).map(([id,d])=>'<button data-doc="'+id+'" class="'+(state.docTab===id?"active":"")+'">'+esc(d.label)+'</button>').join("")+'</div>'+
 '<div class="doc-content"><div class="pill ghost">GODOT 4 · MMOUi v0.1</div><h2>'+esc(p.title)+'</h2><p>'+esc(p.text)+'</p><h3>Implementation guide</h3><ol>'+p.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>'+
 '<div class="code-card"><div class="code-top">Quick example <button data-action="copy-snippet">'+icon("copy")+' Copy</button></div><pre>'+esc('var player_hud = MMOPlayerHUD.new()\nadd_child(player_hud)\nplayer_hud.set_stats("Aether Knight", 65, 86, 72, 93)')+'</pre></div><h3>Engineering references</h3><p>Research used in the architecture (links open external documentation):</p>'+SOURCES.map(s=>'<p><a class="text-link" href="'+esc(s.href)+'" target="_blank" rel="noopener noreferrer">'+esc(s.name)+' '+icon("external")+'</a><span class="hint">'+esc(s.description)+'</span></p>').join("")+'</div></div>';
}
function renderSource(){
 const tab=state.sourceTab;
 return header("Source & exports","Inspect exactly what the Godot ZIP contains. Copy snippets or export individual native resources.",'<button class="btn btn-primary" data-action="download">'+icon("download")+' Download Godot ZIP</button>')+
 '<div class="source-actions" style="margin-bottom:20px"><button class="btn btn-soft" data-action="tres">'+icon("download")+' Download theme .tres</button><button class="btn btn-soft" data-action="json">'+icon("download")+' Download config JSON</button><button class="btn btn-outline" data-page="studio">'+icon("sliders")+' Edit design</button></div>'+
 '<div class="source-tabs">'+Object.entries(sourceLabels).map(([id,label])=>'<button data-source="'+id+'" class="'+(tab===id?"active":"")+'">'+esc(label)+'</button>').join("")+'</div>'+
 '<div class="source-meta">These are downloadable native Godot files, not CSS conversions. Source templates are served directly from this repository. The Theme resource is regenerated from your current editor tokens.</div>'+
 '<div class="code-card"><div class="code-top"><span id="sourceName">'+esc(sourceLabels[tab]||"Source")+'</span><div style="display:flex;gap:12px"><button data-action="download-source">'+icon("download")+' Download file</button><button data-action="copy-source">'+icon("copy")+' Copy code</button></div></div><pre id="sourceText">Loading native source...</pre></div>'+
 '<div class="feature-row" style="margin-top:17px"><div class="feature-card"><h3>Native controls</h3><p>Godot Buttons, Containers, ProgressBars, Panels, RichTextLabel and signals.</p></div><div class="feature-card"><h3>Inspectable</h3><p>No proprietary backend required. Bring your own gameplay and network data adapters.</p></div><div class="feature-card"><h3>Shareable</h3><p>Generated color tokens and native Theme resources travel together in the ZIP.</p></div></div>';
}
function render(){
 const titles={home:"Overview",themes:"Theme library",components:"Components",layouts:"HUD layouts",studio:"Theme builder",docs:"Documentation",code:"Source & exports"};
 $("#pageTitle").textContent=titles[state.page]||titles.home;
 $$(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.page===state.page));
 const view={home:renderHome,themes:renderThemes,components:renderComponents,layouts:renderLayouts,studio:renderStudio,docs:renderDocs,code:renderSource};
 $("#content").innerHTML=(view[state.page]||renderHome)();
 if(state.page==="code")loadSource();
 if(state.page==="studio")decorateHud();
 persist();
}
function navigate(page,opts={}){
 state.page=page;state.inventory=false;
 if(!opts.keepScroll)window.scrollTo({top:0,behavior:"instant"});
 const url="#"+page+(page==="studio"?"/"+state.themeId:"");
 if(location.hash!==url)history.replaceState(null,"",url);
 render();closeSidebar();
}
function chooseTheme(id){if(!THEMES.some(t=>t.id===id))return;state.themeId=id;state.overrides={};state.inspector="style";navigate("studio")}
function changeLayout(id){if(!LAYOUTS.some(x=>x.id===id))return;state.layout=id;if(["portrait","landscape"].includes(id))state.device="mobile";if(id==="tablet")state.device="tablet";navigate("studio",{keepScroll:true})}
function toast(text){const reg=$("#toastRegion"),item=document.createElement("div");item.className="toast";item.innerHTML=icon("check")+"<span>"+esc(text)+"</span>";reg.appendChild(item);setTimeout(()=>{item.style.opacity="0";setTimeout(()=>item.remove(),180)},3100)}
function closeSidebar(){$("#sidebar").classList.remove("open");$("#backdrop").classList.remove("active")}
function refreshHud(){const scene=$(".stage-preview .hud-scene");if(!scene)return;scene.setAttribute("style",vars(theme(),state.overrides));scene.classList.toggle("theme-light",isLight(state.overrides.background||theme().background))}
function refreshThemeControls(){refreshHud();const v=tokens();$$("[data-val]").forEach(x=>x.textContent=v.colors[x.dataset.val].toUpperCase())}
function handleInput(event){
 const x=event.target;
 if(x.id==="themeSearch"){let pos=x.selectionStart;state.query=x.value;render();const next=$("#themeSearch");if(next){next.focus();next.setSelectionRange(pos,pos)}return}
 if(x.id==="componentSearch"){let pos=x.selectionStart;state.componentQuery=x.value;render();const next=$("#componentSearch");if(next){next.focus();next.setSelectionRange(pos,pos)}return}
 if(x.matches("[data-color]")){state.overrides[x.dataset.color]=x.value;refreshThemeControls();persist();return}
 const ranges={radiusInput:["radius","radiusValue","px"],opacityInput:["opacity","opacityValue","%"],borderWidthInput:["borderWidth","borderWidthValue","px"]};
 if(ranges[x.id]){const [key,out,unit]=ranges[x.id];state.overrides[key]=Number(x.value);const node=$("#"+out);if(node)node.textContent=x.value+unit;refreshHud();persist();return}
 if(x.id==="commandInput"){renderCommandResults(x.value)}
}
function handleChange(event){
 const x=event.target;
 if(x.matches("[data-color]")){render();return}
 if(x.id==="familySelect"){state.family=x.value;render();return}
 if(x.id==="componentCategory"){state.componentCategory=x.value;render();return}
 if(x.id==="studioTheme"){chooseTheme(x.value);return}
 if(x.id==="studioLayout"){changeLayout(x.value);return}
 if(x.id==="savedPreset"){state.selectedPreset=Number(x.value)}
}
async function copyText(text){
 try{await navigator.clipboard.writeText(text);toast("Copied to clipboard");return}
 catch{const field=document.createElement("textarea");field.value=text;field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();const ok=document.execCommand("copy");field.remove();toast(ok?"Copied to clipboard":"Clipboard unavailable — use source viewer")}
}
function downloadBlob(name,content,type="text/plain"){
 const blob=content instanceof Blob?content:new Blob([content],{type});const url=URL.createObjectURL(blob);
 const anchor=document.createElement("a");anchor.href=url;anchor.download=name;document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1800);
}
function makeTRES(){
 const t=tokens(),c=t.colors,r=t.shape.button_radius,bw=t.shape.border_width;
 const box=(id,fill,border,rad,width,alpha=1)=>[
  '[sub_resource type="StyleBoxFlat" id="'+id+'"]',
  'bg_color = '+godotColor(fill,alpha),
  'border_width_left = '+width,
  'border_width_top = '+width,
  'border_width_right = '+width,
  'border_width_bottom = '+width,
  'border_color = '+godotColor(border),
  'corner_radius_top_left = '+rad,
  'corner_radius_top_right = '+rad,
  'corner_radius_bottom_right = '+rad,
  'corner_radius_bottom_left = '+rad,
  'content_margin_left = 9.0','content_margin_top = 6.0','content_margin_right = 9.0','content_margin_bottom = 6.0',''
 ].join("\n");
 return [
  '[gd_resource type="Theme" load_steps=6 format=3]','',
  box("StyleBoxFlat_panel",c.surface,c.border,r,bw,t.shape.panel_opacity),
  box("StyleBoxFlat_normal",c.surface,c.border,r,bw),
  box("StyleBoxFlat_hover",blend(c.surface,c.accent,.2),c.accent,r,bw),
  box("StyleBoxFlat_pressed",blend(c.surface,c.accent,.4),c.accent,r,bw),
  box("StyleBoxFlat_focus",c.background,c.accent,r,2),
  '[resource]',
  'default_font_size = 13',
  'Label/colors/font_color = '+godotColor(c.text),
  'Button/colors/font_color = '+godotColor(c.text),
  'Button/colors/font_hover_color = '+godotColor(c.text),
  'Button/colors/font_pressed_color = '+godotColor(c.text),
  'Button/colors/font_disabled_color = '+godotColor(c.muted),
  'Button/styles/normal = SubResource("StyleBoxFlat_normal")',
  'Button/styles/hover = SubResource("StyleBoxFlat_hover")',
  'Button/styles/pressed = SubResource("StyleBoxFlat_pressed")',
  'Button/styles/focus = SubResource("StyleBoxFlat_focus")',
  'Panel/styles/panel = SubResource("StyleBoxFlat_panel")',
  'PanelContainer/styles/panel = SubResource("StyleBoxFlat_panel")',''
 ].join("\n");
}
async function readSource(tab=state.sourceTab){
 if(tab==="theme")return makeTRES();
 if(tab==="json")return JSON.stringify(tokens(),null,2);
 const path=sourcePaths[tab];
 if(!path)return "Source not found";
 const response=await fetch("/godot/"+path,{cache:"force-cache"});
 if(!response.ok)throw Error("Cannot retrieve "+path+" ("+response.status+")");
 return response.text();
}
async function loadSource(){
 const name=state.sourceTab;
 const node=$("#sourceText");if(!node)return;
 try{const data=await readSource(name);if(state.sourceTab===name&&$("#sourceText"))$("#sourceText").textContent=data}
 catch(e){if($("#sourceText"))$("#sourceText").textContent="Could not retrieve source: "+e.message}
}
let crcTable=null;
function crc32(bytes){
 if(!crcTable){crcTable=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let j=0;j<8;j++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);crcTable[i]=c>>>0}}
 let crc=0xffffffff;for(const x of bytes)crc=crcTable[(crc^x)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;
}
function makeZip(files){
 const encoder=new TextEncoder(),parts=[],central=[];let offset=0;const entries=Object.entries(files);
 for(const [filename,content] of entries){
  const name=encoder.encode(filename),data=typeof content==="string"?encoder.encode(content):content,crc=crc32(data);
  const local=new Uint8Array(30+name.length),view=new DataView(local.buffer);
  view.setUint32(0,0x04034b50,true);view.setUint16(4,20,true);view.setUint16(6,0,true);view.setUint16(8,0,true);view.setUint32(14,crc,true);view.setUint32(18,data.length,true);view.setUint32(22,data.length,true);view.setUint16(26,name.length,true);local.set(name,30);
  const cd=new Uint8Array(46+name.length),cv=new DataView(cd.buffer);
  cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);cd.set(name,46);
  parts.push(local,data);central.push(cd);offset+=local.length+data.length;
 }
 const centralOffset=offset,centralBytes=central.reduce((n,a)=>n+a.length,0),end=new Uint8Array(22),e=new DataView(end.buffer);
 e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,centralBytes,true);e.setUint32(16,centralOffset,true);
 return new Blob([...parts,...central,end],{type:"application/zip"});
}
async function downloadPackage(){
 if(state.working)return;
 state.working=true;toast("Preparing your Godot source package...");
 try{
  const contents=await Promise.all(exportPaths.map(async path=>{
   const response=await fetch("/godot/"+path);if(!response.ok)throw Error("Missing package file: "+path);return response.text();
  }));
  const files={};for(let i=0;i<exportPaths.length;i++){
   const path=exportPaths[i];
   files[path]=contents[i];
  }
  files["addons/mmoui/themes/generated_theme.tres"]=makeTRES();
  files["addons/mmoui/themes/theme_config.json"]=JSON.stringify(tokens(),null,2);
  files["README.md"]="# MMO UI Studio — Godot MMORPG starter\n\nThis project includes native Godot 4 GDScript widgets and demo scene.\n\n1. Open project.godot in Godot 4.5+ (recommended latest stable).\n2. Run scenes/showcase.tscn.\n3. Copy addons/mmoui into your existing Godot project.\n4. Set the exported theme at Project Settings > GUI > Theme > Custom, or load it in code.\n\nThe web preview is a browser mock and cannot replace native device testing.\nNo proprietary MMORPG graphics or third-party game assets are bundled.\n\nMIT License. See LICENSE.md.\n";
  files["LICENSE.md"]=LICENSE;
  downloadBlob("mmoui-"+theme().id+"-godot4.zip",makeZip(files),"application/zip");
  toast("Godot source ZIP downloaded");
 }catch(err){toast("Export failed: "+err.message)}finally{state.working=false}
}
const LICENSE="MIT License\n\nCopyright (c) 2026 MMO UI Studio contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.";
function handleAction(action){
 switch(action){
  case "download":downloadPackage();break;
  case "tres":downloadBlob(theme().id+".tres",makeTRES());toast("Theme resource saved");break;
  case "json":downloadBlob(theme().id+".json",JSON.stringify(tokens(),null,2),"application/json");toast("Theme tokens saved");break;
  case "reset":state.overrides={};render();toast("Theme settings reset");break;
  case "save":state.customPresets.push({name:theme().name+" · "+new Date().toLocaleDateString(),tokens:tokens()});state.selectedPreset=state.customPresets.length-1;persist();render();toast("Preset saved in this browser ("+state.customPresets.length+" total)");break;
  case "load-preset":{
   const p=state.customPresets[state.selectedPreset];if(!p){toast("No design saved yet");break}
   const v=p.tokens||{},c=v.colors||{},sh=v.shape||{};
   if(THEMES.some(t=>t.id===v.recipe_id))state.themeId=v.recipe_id;
   if(LAYOUTS.some(l=>l.id===v.layout_id))state.layout=v.layout_id;
   if(["desktop","tablet","mobile"].includes(v.input_profile))state.device=v.input_profile;
   state.overrides={accent:c.accent,background:c.background,surface:c.surface,text:c.text,border:c.border,radius:sh.button_radius,opacity:Math.round((sh.panel_opacity??.88)*100),borderWidth:sh.border_width,density:v.density};
   state.positions=v.hud_positions||state.positions;
   render();toast("Saved design loaded");break;
  }
  case "delete-preset":state.customPresets.splice(state.selectedPreset,1);state.selectedPreset=Math.max(0,state.selectedPreset-1);persist();render();toast("Saved design deleted");break;
  case "toggle-inventory":state.inventory=!state.inventory;render();break;
  case "arrange":state.editingHud=!state.editingHud;state.inventory=false;render();break;
  case "reset-layout":delete state.positions[state.layout+"@"+state.device];render();toast("HUD positions restored");break;
  case "copy-source":readSource().then(copyText).catch(e=>toast(e.message));break;
  case "download-source":readSource().then(code=>{const filename=state.sourceTab==="theme"?theme().id+".tres":state.sourceTab==="json"?theme().id+".json":sourcePaths[state.sourceTab].split("/").at(-1);downloadBlob(filename,code);toast("Native source downloaded")}).catch(e=>toast(e.message));break;
  case "copy-snippet":copyText('var player_hud = MMOPlayerHUD.new()\nadd_child(player_hud)\nplayer_hud.set_stats("Aether Knight", 65, 86, 72, 93)');break;
 }
}
function renderCommandResults(query=""){
 const q=query.toLowerCase(),matches=[
  ...THEMES.filter(t=>t.name.toLowerCase().includes(q)).slice(0,5).map(t=>({label:t.name,meta:"Theme · "+t.category,id:t.id,type:"theme"})),
  ...COMPONENTS.filter(c=>c.name.toLowerCase().includes(q)).slice(0,4).map(c=>({label:c.name,meta:"Component · "+c.category,id:c.id,type:"component"})),
  ...LAYOUTS.filter(l=>l.name.toLowerCase().includes(q)).slice(0,3).map(l=>({label:l.name,meta:"HUD layout",id:l.id,type:"layout"}))
 ];
 $("#commandResults").innerHTML='<div class="command-results">'+(matches.length?matches.map(m=>'<button class="command-result" data-command-type="'+m.type+'" data-command-id="'+m.id+'"><span>'+icon(m.type==="theme"?"palette":m.type==="layout"?"layout":"box")+' &nbsp; '+esc(m.label)+'</span><small>'+esc(m.meta)+'</small></button>').join(""):'<div class="empty-state" style="min-height:130px">No results found.</div>')+'</div>';
}
function openCommand(){
 state.commandOpen=true;$("#commandBackdrop").hidden=false;$("#commandInput").value="";renderCommandResults("");$("#commandInput").focus();
}
function closeCommand(){state.commandOpen=false;$("#commandBackdrop").hidden=true}
function interactHUD(button){
 if(state.editingHud&&button.closest(".stage-preview"))return true;
 if(button.matches("[data-skill]")){if(button.classList.contains("in-cooldown"))return;button.classList.add("in-cooldown");const hud=button.closest(".game-hud");let text=document.createElement("div");text.className="hud-combat-toast";text.textContent=["CRITICAL!","2,485","SKILL READY","COMBO ×3"][Math.floor(Math.random()*4)];hud.appendChild(text);setTimeout(()=>{button.classList.remove("in-cooldown");text.remove()},2600);return true}
 if(button.matches("[data-inventory]")){state.inventory=true;render();return true}
 if(button.matches("[data-close-inventory]")){state.inventory=false;render();return true}
 if(button.matches("[data-item]")){button.classList.toggle("selected");toast("Item selected — use the Godot demo for native drag and drop");return true}
 if(button.matches("[data-chat]")){state.chatCount++;render();toast("Sample chat message sent");return true}
 if(button.matches("[data-hud-menu]")){toast("Settings menu · Godot control example");return true}
 return false;
}

/** User-arranged HUD elements. Coordinates are normalized [0,1] and exported
 *  alongside the Theme in theme_config.json for native Godot loading. */
const HUD_TARGETS={player:".hud-player",quests:".hud-sideleft",minimap:".hud-map",buffs:".hud-buffs",skills:".hud-skills",chat:".hud-chat",menu:".hud-menu",target:".hud-target"};
let dragging=null;
function decorateHud(){
 const scene=$(".stage-preview .hud-scene");if(!scene)return;
 scene.classList.toggle("editing",state.editingHud);
 const set=state.positions[state.layout+"@"+state.device]||{};
 for(const [id,selector] of Object.entries(HUD_TARGETS)){
  const el=scene.querySelector(selector);if(!el)continue;
  el.dataset.hudElement=id;
  el.dataset.hudLabel=id==="quests"?"Quest & party":id[0].toUpperCase()+id.slice(1);
  const p=set[id];if(!p)continue;
  el.style.position="absolute";el.style.left=(Number(p.x)*100)+"%";el.style.top=(Number(p.y)*100)+"%";
  el.style.right="auto";el.style.bottom="auto";el.style.transform="none";
 }
}
document.addEventListener("pointerdown",event=>{
 if(!state.editingHud||state.page!=="studio")return;
 const el=event.target.closest("[data-hud-element]");
 if(!el||!el.closest(".stage-preview")||getComputedStyle(el).display==="none")return;
 const scene=el.closest(".hud-scene");
 const r=el.getBoundingClientRect(),parent=scene.getBoundingClientRect();
 event.preventDefault();event.stopPropagation();
 const x=r.left-parent.left,y=r.top-parent.top;
 el.style.position="absolute";el.style.left=x+"px";el.style.top=y+"px";
 el.style.right="auto";el.style.bottom="auto";el.style.transform="none";
 dragging={el,scene,id:el.dataset.hudElement,startX:event.clientX,startY:event.clientY,left:x,top:y};
 document.body.classList.add("hud-dragging");
});
document.addEventListener("pointermove",event=>{
 if(!dragging)return;
 event.preventDefault();
 const {el,scene,left,top,startX,startY}=dragging;
 const x=Math.max(0,Math.min(scene.clientWidth-el.offsetWidth,left+event.clientX-startX));
 const y=Math.max(0,Math.min(scene.clientHeight-el.offsetHeight,top+event.clientY-startY));
 el.style.left=x+"px";el.style.top=y+"px";
});
function stopHudDrag(){
 if(!dragging)return;
 const {el,scene,id}=dragging,rect=el.getBoundingClientRect(),r=scene.getBoundingClientRect();
 const x=Math.max(0,Math.min(1,(rect.left-r.left)/r.width)),y=Math.max(0,Math.min(1,(rect.top-r.top)/r.height));
 const key=state.layout+"@"+state.device;
 if(!state.positions[key])state.positions[key]={};
 state.positions[key][id]={x:Number(x.toFixed(4)),y:Number(y.toFixed(4))};
 dragging=null;document.body.classList.remove("hud-dragging");
 persist();
}
document.addEventListener("pointerup",stopHudDrag);
document.addEventListener("pointercancel",stopHudDrag);

document.addEventListener("click",async ev=>{
 const target=ev.target,button=target.closest("button");
 if(target.id==="backdrop"){closeSidebar();return}
 if(target.id==="commandBackdrop"){closeCommand();return}
 if(!button)return;
 if(button.id==="openSidebar"){$("#sidebar").classList.add("open");$("#backdrop").classList.add("active");return}
 if(button.id==="closeSidebar"){closeSidebar();return}
 if(button.id==="searchTrigger"){openCommand();return}
 if(button.dataset.commandType){
  const type=button.dataset.commandType,id=button.dataset.commandId;closeCommand();
  if(type==="theme")chooseTheme(id);else if(type==="layout")changeLayout(id);else{state.componentQuery=COMPONENTS.find(c=>c.id===id)?.name||"";navigate("components")}return;
 }
 if(button.dataset.page){navigate(button.dataset.page);return}
 if(button.dataset.theme){chooseTheme(button.dataset.theme);return}
 if(button.dataset.fav){const id=button.dataset.fav;if(state.favorites.has(id))state.favorites.delete(id);else state.favorites.add(id);persist();render();toast(state.favorites.has(id)?"Added to favorites":"Removed from favorites");return}
 if(button.dataset.family){state.family=button.dataset.family;render();return}
 if(button.dataset.layout){changeLayout(button.dataset.layout);return}
 if(button.dataset.component){const c=COMPONENTS.find(x=>x.id===button.dataset.component);if(c){toast(c.name+": "+c.status+" · "+c.native);if(c.status==="Starter implementation"){state.sourceTab=c.name.includes("Button")?"buttons":c.name.includes("Inventory")?"inventory":c.name.includes("Skill")?"bar":c.name.includes("Chat")?"chat":c.name.includes("Quest")?"quest":c.name.includes("Minimap")?"minimap":"hud";navigate("code")}}return}
 if(button.dataset.device){state.device=button.dataset.device;state.inventory=false;render();return}
 if(button.dataset.inspector){state.inspector=button.dataset.inspector;render();return}
 if(button.dataset.palette){state.overrides.accent=button.dataset.palette;render();return}
 if(button.dataset.density){state.overrides.density=button.dataset.density;render();return}
 if(button.dataset.buttonState){state.buttonState=button.dataset.buttonState;render();return}
 if(button.dataset.sampleButton){toast(button.dataset.sampleButton+" button · "+state.buttonState+" state");return}
 if(button.dataset.source){state.sourceTab=button.dataset.source;render();return}
 if(button.dataset.doc){state.docTab=button.dataset.doc;render();return}
 if(button.dataset.action){handleAction(button.dataset.action);return}
 if(interactHUD(button))return;
});
document.addEventListener("input",handleInput);document.addEventListener("change",handleChange);
document.addEventListener("keydown",event=>{
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();openCommand()}
 if(event.key==="Escape"){closeCommand();closeSidebar()}
 if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement?.tagName)){event.preventDefault();openCommand()}
});
window.addEventListener("hashchange",()=>{const p=location.hash.slice(1).split("/");if(["home","themes","components","layouts","studio","docs","code"].includes(p[0])){state.page=p[0];if(p[0]==="studio"&&THEMES.some(t=>t.id===p[1]))state.themeId=p[1];render()}});
const start=location.hash.slice(1).split("/");
if(["home","themes","components","layouts","studio","docs","code"].includes(start[0]))state.page=start[0];
if(start[0]==="studio"&&THEMES.some(t=>t.id===start[1]))state.themeId=start[1];
render();
