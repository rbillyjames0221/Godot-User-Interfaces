// Original design recipes. No third-party MMORPG art is bundled.
export const FAMILIES = [
  {id:"M01",label:"Minimal & editorial",short:"Minimal",style:"minimal",description:"Quiet surfaces and clear hierarchy."},
  {id:"M02",label:"Design systems",short:"Modern",style:"system",description:"Token-first patterns inspired by modern product interfaces."},
  {id:"M03",label:"High fantasy",short:"Fantasy",style:"fantasy",description:"Metalwork, parchment, and enchanted frames."},
  {id:"M04",label:"Dark fantasy",short:"Dark fantasy",style:"dark-fantasy",description:"Gothic panels and atmospheric ornament."},
  {id:"M05",label:"Eastern fantasy & anime",short:"Anime",style:"anime",description:"Illustrated RPG surfaces and expressive details."},
  {id:"M06",label:"Pixel & retro RPG",short:"Pixel",style:"pixel",description:"Crisp pixels, square corners and retro rhythm."},
  {id:"M07",label:"Science fiction",short:"Sci-fi",style:"scifi",description:"Angular telemetry and tactical holographics."},
  {id:"M08",label:"Cyberpunk & neon",short:"Cyberpunk",style:"neon",description:"Electric edge lighting and synthetic accents."},
  {id:"M09",label:"Competitive & tactical",short:"Competitive",style:"tactical",description:"Low-clutter precision for combat readability."},
  {id:"M10",label:"Adventure & survival",short:"Adventure",style:"survival",description:"Tactile, weathered elements for exploration."},
  {id:"M11",label:"Arcade & expressive",short:"Arcade",style:"arcade",description:"Playful depth, bold colors and action."},
  {id:"M12",label:"Premium effects",short:"Premium",style:"premium",description:"Sophisticated gradients and opt-in shader accents."}
];

// [name, accent, background, surface, radius] — each look is a distinctive starting recipe.
const RECIPES = [
 [
  ["Obsidian Slate","#a58bff","#121a29","#222b3b",8],
  ["Quartz Light","#7965df","#e9eef7","#ffffff",9],
  ["Northern Frost","#70d8fa","#15232f","#25404d",10],
  ["Paper Minimal","#252e51","#f6f2e9","#ffffff",3],
  ["Warm Studio","#efb376","#241c20","#413135",12],
  ["Monochrome Ink","#f4f4f5","#101114","#282a30",2]
 ],
 [
  ["Shadcn Slate","#8b8df8","#131826","#24293b",7],
  ["Material Expressive","#c0a7ff","#23213a","#3d3554",19],
  ["Fluent Desktop","#67aefb","#101d32","#233855",6],
  ["Carbon Dense","#7fafff","#171b22","#252c37",0],
  ["Cupertino Clean","#1877fa","#f0f4fa","#ffffff",12],
  ["Swiss Modular","#f84e60","#f9f7f4","#ffffff",0]
 ],
 [
  ["High Fantasy Gold","#e9c47c","#24202a","#46392d",3],
  ["Medieval Iron","#c2a16a","#161d26","#34353a",2],
  ["Parchment Sage","#9db680","#eee7d1","#f9f1da",5],
  ["Elven Leaf","#8fe8af","#112b25","#2e5647",12],
  ["Dwarven Forge","#f6ad63","#241915","#49332a",1],
  ["Celestial Silver","#c8dbf9","#192439","#303950",11]
 ],
 [
  ["Gothic Crimson","#f27885","#1b0f19","#40202e",3],
  ["Necromancer Bone","#d0c3a0","#1a1b16","#38372c",2],
  ["Abyssal Void","#936aff","#0c0b1d","#28203f",0],
  ["Blood Moon","#ed5c65","#230e17","#491f2b",1],
  ["Runic Black","#9b9da7","#0b0c10","#27282e",3],
  ["Obsidian Ember","#f98c53","#1c1514","#483027",4]
 ],
 [
  ["Sakura JRPG","#f3a9d4","#352233","#584157",15],
  ["Wuxia Ink","#de6b78","#1e2327","#364044",3],
  ["Xianxia Jade","#78d3ae","#132d2c","#285851",10],
  ["Anime Cel Shade","#5bbdf4","#1a2e40","#264d65",16],
  ["Gacha Radiance","#ffd074","#382948","#64465e",14],
  ["Chibi Candy","#f37eba","#fff0fb","#ffffff",18]
 ],
 [
  ["8-bit Compact","#8ada75","#171d2a","#333b48",0],
  ["16-bit JRPG","#e0bbff","#26213d","#453a64",0],
  ["Pixel Parchment","#ca985d","#eee0bd","#fbf2d7",0],
  ["Retro Handheld","#b7d58d","#222d21","#46563b",0],
  ["Isometric Pixel","#52cdfc","#1a2942","#304562",0],
  ["CRT Terminal","#6aff83","#0a1510","#142b1c",0]
 ],
 [
  ["Starship Navy","#7cb8ff","#121e33","#223553",3],
  ["Blueprint Cyan","#54ddfa","#0b2433","#164456",0],
  ["Military HUD","#a4b58b","#1a2525","#38463f",1],
  ["Holographic Hex","#62f5ee","#0b1f30","#143d4b",0],
  ["Space Opera White","#6384f6","#ebf0f9","#ffffff",5],
  ["Scanner Grid","#fbaf61","#11212d","#283e49",1]
 ],
 [
  ["Neon Circuit","#6ee7f9","#081422","#132c3d",4],
  ["Synthwave Magenta","#ff72df","#24143d","#49265e",6],
  ["Hacker Lime","#b7ff67","#101c14","#253a22",0],
  ["Glitch Red","#ff566d","#1f0d19","#451e31",1],
  ["Vaporwave Dream","#a7a4ff","#30264d","#584271",13],
  ["Tech-Noir Violet","#b284ff","#13111f","#312542",2]
 ],
 [
  ["Combat Focus","#a1bbff","#131923","#232a36",4],
  ["PvP Overlay","#f48686","#1d1720","#352936",2],
  ["Esports Minimal","#87e9bc","#101c22","#24343e",5],
  ["Tactical Strike","#dcbb77","#171e23","#363e3c",1],
  ["Raid Utility","#83c6e9","#171c29","#303a4c",2],
  ["Tournament Broadcast","#fba3b3","#1e2033","#41374e",7]
 ],
 [
  ["Wasteland Rust","#dba57a","#241d1c","#4e3930",2],
  ["Industrial Steel","#a8b9c9","#1e272e","#374550",1],
  ["Forest Survival","#9ac47b","#16271d","#334638",5],
  ["Pirate Nautical","#f2d188","#122330","#284b57",3],
  ["Desert Nomad","#daa577","#372923","#655041",5],
  ["Steampunk Brass","#ebaf67","#1e1a1e","#40312d",7]
 ],
 [
  ["Arcade Gloss","#8c9bff","#22264e","#46519a",12],
  ["Comic Bold","#f9cc65","#202a43","#425071",1],
  ["Toybox Jelly","#fa85b2","#3a2648","#66446d",21],
  ["Pastel Pop","#e99dcf","#fff0f7","#ffffff",15],
  ["Pop Art Punch","#fb8260","#352437","#704658",2],
  ["Retro Console","#74e7ac","#1d1b2f","#3f3c5c",5]
 ],
 [
  ["Frosted Glass","#c3b9ff","#24334a","#7180a3",16],
  ["Liquid Chrome","#d5e3ff","#101725","#46546d",12],
  ["Aurora Gradient","#68f2d1","#182142","#344a6b",15],
  ["Neumorphic Soft","#8c8dce","#e5e9f2","#e8ecf5",18],
  ["Clay 3D","#ffb68c","#342d43","#67556b",19],
  ["Prismatic Holo","#db8dff","#211d3d","#493c72",11]
 ]
];
export function slugify(str){return str.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}
export function hexToRGB(hex){const s=String(hex).replace("#","");let a=s.length===3?s.split("").map(x=>x+x).join(""):s;if(!/^[0-9a-f]{6}$/i.test(a))a="121a29";return [0,2,4].map(i=>parseInt(a.slice(i,i+2),16))}
export function blend(a,b,t){const x=hexToRGB(a),y=hexToRGB(b);return "#"+x.map((v,i)=>Math.round(v*(1-t)+y[i]*t).toString(16).padStart(2,"0")).join("")}
export function isLight(hex){const [r,g,b]=hexToRGB(hex).map(x=>x/255);return 0.2126*r+0.7152*g+0.0722*b>0.64}
export const THEMES=RECIPES.flatMap((rows,index)=>rows.map((r,offset)=>{
 const light=isLight(r[2]);return {id:slugify(r[0]),name:r[0],family:FAMILIES[index].label,familyId:FAMILIES[index].id,category:FAMILIES[index].short,style:FAMILIES[index].style,accent:r[1],background:r[2],surface:r[3],text:light?"#172335":"#f2f3fc",border:blend(r[1],r[2],0.48),radius:r[4],featured:[0,1,7,12,13,37,43,54,66,71].includes(index*6+offset),version:"0.1.0",description:FAMILIES[index].description,renderCost:index===11?"High":index===7?"Medium":"Low",platforms:["Windows","macOS","Android","iOS"]};
}));
export const LAYOUTS=[
 {id:"classic",name:"Classic MMORPG",description:"Player stats, quests, party, minimap and bottom skill bar.",platform:"Desktop · Mobile",category:"Everyday",positions:"status · quest · party · minimap · skills · chat"},
 {id:"minimal",name:"Clean & minimal",description:"A quiet HUD with essential status and reveal-on-demand panels.",platform:"All devices",category:"Exploration",positions:"status · minimal skills · minimap"},
 {id:"action",name:"Action combat",description:"Prominent skill clusters, dodge controls and target feedback.",platform:"Desktop · Mobile",category:"Combat",positions:"target · skills · movement"},
 {id:"raid",name:"Tactical raid",description:"Raid frames, boss timeline and dense status coverage.",platform:"Desktop · Tablet",category:"Cooperative",positions:"status · raid · target · minimap · skills"},
 {id:"classic2d",name:"Classic 2D RPG",description:"Compact bottom action strip and traditional floating windows.",platform:"Desktop · Mobile",category:"Retro",positions:"status · skills · chat"},
 {id:"landscape",name:"Mobile landscape",description:"Thumb-zone joystick, compact minimap, large action buttons.",platform:"Android · iOS",category:"Touch",positions:"status · minimap · joystick · skills"},
 {id:"portrait",name:"Mobile portrait",description:"Exploration-forward single-handed navigation.",platform:"Android · iOS",category:"Touch",positions:"status · minimap · bottom navigation"},
 {id:"tablet",name:"Tablet split",description:"Two side rails with more room for full-game view.",platform:"iPad · Android",category:"Touch",positions:"status · quest · minimap · skills"},
 {id:"controller",name:"Controller / TV",description:"Focus-first navigation, radial actions and big touch targets.",platform:"Desktop · Console",category:"Gamepad",positions:"status · action wheel"},
 {id:"spectator",name:"Streamer / spectator",description:"Clean broadcast-oriented overlays and event notices.",platform:"Desktop",category:"Social",positions:"boss · rankings · status"},
 {id:"ultrawide",name:"Ultrawide / 21:9",description:"Edge-anchored panels keeping critical combat near the center.",platform:"Desktop",category:"Wide",positions:"status · peripheral panels · skills"},
 {id:"accessible",name:"Accessibility",description:"High-contrast, low-clutter HUD with larger controls.",platform:"All devices",category:"Inclusive",positions:"status · zoomed action · minimap"}
];
const COMPONENT_FAMILIES=[
 ["Combat & status",["Player profile","Health bar","Mana bar","Stamina bar","Experience bar","Target frame","Boss healthbar","Cast bar","Combat floating text","Cooldown indicator","Status effects","Buff tray","Debuff tracker","Enemy nameplate","Attack reticle","Global cooldown","Threat meter"]],
 ["Skills & equipment",["Skill bar","Skill slot","Skill tree","Ability tooltip","Keybind indicator","Inventory grid","Inventory slot","Item tooltip","Equipment paper doll","Item comparison","Rarity badge","Loot feed","Enchant panel","Pet / mount panel"]],
 ["Quest & world",["Quest tracker","Quest journal","Objective progress","Waypoint indicator","Minimap","Compass","World map","Region status","Teleport menu","World event banner","Achievement toast"]],
 ["Social & guild",["Chat window","Chat channels","Private message","Party frames","Raid frames","Party invite","Friend list","Guild roster","Guild ranks","Voice status","Looking for group","Player inspection"]],
 ["Economy",["Merchant shop","Player trading","Auction house","Crafting recipes","Crafting progress","Currency wallet","Marketplace search","Reward claim","Battle pass"]],
 ["System & navigation",["Button gallery","Main menu","Settings dialog","Audio controls","Graphics settings","Keybinding","Responsive tabs","Context menu","Radial wheel","Notification toast","Confirmation dialog","Modal sheet","Reconnect banner","Latency meter","Login form","Character select","Loading overlay","Mobile joystick","Touch skill cluster","Gamepad focus ring"]]
];
const nativeByName=(s)=>/bar|experience|progress|cooldown|meter/i.test(s)?"ProgressBar":/inventory|slot|equipment|skill tree/i.test(s)?"GridContainer / Button":/chat|private message/i.test(s)?"PanelContainer / RichTextLabel":/minimap|compass|map|reticle/i.test(s)?"Control._draw()":/button|claim|menu|tab|wheel|keybind/i.test(s)?"Button / PopupMenu":/toast|notice|banner|modal|dialog/i.test(s)?"PanelContainer / AnimationPlayer": "PanelContainer / Label";
export const COMPONENTS=COMPONENT_FAMILIES.flatMap(([category,names])=>names.map((name,index)=>({id:slugify(name),name,category,native:nativeByName(name),status:["Player profile","Health bar","Mana bar","Stamina bar","Skill bar","Skill slot","Inventory grid","Inventory slot","Chat window","Quest tracker","Minimap","Button gallery"].includes(name)?"Starter implementation":"Reference recipe",summary:"Reusable MMORPG "+name.toLowerCase()+" component",icon:index%3===0?"grid":index%3===1?"bar":"button"})));
export const BUTTON_VARIANTS=["Primary solid","Secondary surface","Tertiary text","Outlined","Ghost","Destructive","Success","Warning","Pill","Square","Chamfered","Beveled","Glass","Neon glow","Holographic","Medieval iron","Pixel","Raised","Soft","Icon-only","Icon with label","Loading","Hold to cast","Toggle","Segmented","Floating action","Radial","Draggable","Cooldown","Disabled"];
export const SOURCES=[
 {name:"Godot GUI skinning",href:"https://docs.godotengine.org/en/stable/tutorials/ui/gui_skinning.html",category:"Engine",description:"Native Theme, StyleBoxes, variations and overrides."},
 {name:"Godot Web exports",href:"https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html",category:"Engine",description:"WebGL2/Compatibility limitations and browser requirements."},
 {name:"Godot Control reference",href:"https://docs.godotengine.org/en/stable/classes/class_control.html",category:"Engine",description:"Input, focus, drag and drop and UI node behavior."},
 {name:"gohud",href:"https://github.com/thruthesky/gohud",category:"Inspiration",description:"Godot-native preset systems, safe area and mobile patterns."},
 {name:"GodotMCP",href:"https://github.com/Coding-Solo/godot-mcp",category:"Tooling",description:"Trusted project automation; not executed in public browser."},
 {name:"shadcn/ui",href:"https://ui.shadcn.com",category:"Inspiration",description:"Copy-own-source distribution patterns."},
 {name:"Material Design 3",href:"https://m3.material.io",category:"Inspiration",description:"Semantic color roles, density and control states."},
 {name:"Radix Primitives",href:"https://www.radix-ui.com/primitives",category:"Inspiration",description:"Focus and interaction patterns."},
 {name:"Carbon Design System",href:"https://carbondesignsystem.com",category:"Inspiration",description:"Semantic design tokens."},
 {name:"WCAG 2.2",href:"https://www.w3.org/TR/WCAG22/",category:"Accessibility",description:"Focus visibility, contrast, target sizing and reduced motion."},
 {name:"Figma-to-Godot",href:"https://github.com/TTing-123/figma-to-godot",category:"Tooling",description:"Design-import scaffolding with limits."},
 {name:"Theme Assist",href:"https://store.godotengine.org/",category:"Inspiration",description:"Component playground and theme authoring patterns."}
];
