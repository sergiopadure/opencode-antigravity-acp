"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),i=require("solid-js"),H=require("@opencode/plugin/gui"),Ue=require("@opencode/plugin/rpc"),he={type:"object",properties:{sessionID:{type:"string"}},required:["sessionID"],additionalProperties:!1},G={type:"object",properties:{sessionID:{type:"string"},mode:{type:"string",enum:["auto","accept-edits","default","plan"]},codeModeEnabled:{type:"boolean"},starting:{type:"boolean"},acpSessionId:{anyOf:[{type:"string"},{type:"null"}]},connected:{type:"boolean"},busy:{type:"boolean"},modelCount:{type:"number"},relayedToolCount:{type:"number"},lastError:{anyOf:[{type:"string"},{type:"null"}]},cooldownUntil:{anyOf:[{type:"number"},{type:"null"}]},availableModes:{type:"array",items:{type:"string",enum:["auto","accept-edits","default","plan"]}},modeNotice:{type:"string"}},required:["sessionID","mode","codeModeEnabled","starting","acpSessionId","connected","busy","modelCount","relayedToolCount","lastError","cooldownUntil"],additionalProperties:!1},Be=Ue.Rpc.define({id:"antigravity-acp",methods:{getState:{input:he,output:G},setMode:{input:{type:"object",properties:{sessionID:{type:"string"},mode:{type:"string",enum:["auto","accept-edits","default","plan"]}},required:["sessionID","mode"],additionalProperties:!1},output:G},setCodeMode:{input:{type:"object",properties:{sessionID:{type:"string"},codeModeEnabled:{type:"boolean"}},required:["sessionID","codeModeEnabled"],additionalProperties:!1},output:G},resetSession:{input:he,output:G},warmSession:{input:{type:"object",properties:{sessionID:{type:"string"}},additionalProperties:!1},output:G},reloadModels:{input:{type:"object",properties:{},additionalProperties:!1},output:{type:"object",properties:{modelCount:{type:"number"}},required:["modelCount"],additionalProperties:!1}}},events:{}});var Le=t.template("<div class=agy-pop><div class=agy-status><div class=agy-status-main><span class=agy-dot aria-hidden=true></span><span class=agy-status-text></span></div><div class=agy-meta-chips><span class=agy-chip></span></div></div><div class=agy-sec><div class=agy-sec-head><span class=agy-sec-title>Approval mode</span></div><div role=group class=agy-mode-grid></div><p class=agy-hint></p></div><div class=agy-sec><div class=agy-sec-head><span class=agy-sec-title>ACP mode</span><span class=agy-sec-badge></span></div><div role=group class=agy-bridge-seg><button type=button class=agy-bridge-btn><span>Pure ACP</span></button><button type=button class=agy-bridge-btn><span>+ Code Mode</span></button></div><p class=agy-hint></p></div><div class=agy-actions>"),He=t.template("<div role=alert class=agy-alert><span class=agy-alert-icon aria-hidden=true></span><span class=agy-alert-body>"),Ge=t.template("<span class=agy-check-icon aria-hidden=true>"),Je=t.template("<button type=button class=agy-seg-btn><span>");const Ke="antigravity-acp",xe=1e4,J={auto:"Auto","accept-edits":"Accept edits",default:"Ask",plan:"Plan"},X=[{id:"auto",label:"Auto",detail:"Approves edits and shell commands automatically."},{id:"accept-edits",label:"Accept edits",detail:"Approves file edits; prompts before shell commands."},{id:"default",label:"Ask",detail:"Prompts before file edits and shell commands."},{id:"plan",label:"Plan",detail:"Creates a plan before executing changes."}];function ne(r){if(r instanceof Error)return r.message;if(typeof r=="string")return r;try{const m=JSON.stringify(r);return m===void 0?String(r):m}catch{return String(r)}}const Ve=`
.agy-pop {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 2px 4px 4px;
  box-sizing: border-box;
  color: var(--v2-text-text-base, #fafafa);
  font-family: var(--v2-font-family-sans, ui-sans-serif, system-ui, -apple-system, sans-serif);
  font-size: 13px;
  line-height: 18px;
  letter-spacing: -0.04px;
  font-variant-numeric: tabular-nums;
}

.agy-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  background: var(--v2-background-bg-base, #161616);
  border: 0.5px solid var(--v2-border-border-muted, rgba(255, 255, 255, 0.08));
}

.agy-status-main {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.agy-dot {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--v2-text-text-faint, #777777);
}
.agy-dot[data-state="connected"] { background: var(--v2-state-fg-success, #4ade80); }
.agy-dot[data-state="busy"] {
  background: var(--v2-state-fg-info, #60a5fa);
  animation: agy-pulse 1.5s ease-in-out infinite;
}
.agy-dot[data-state="cooldown"] { background: var(--v2-state-fg-warning, #f59e0b); }
.agy-dot[data-state="error"] { background: var(--v2-state-fg-danger, #f87171); }

@keyframes agy-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.42; }
}
:root[data-motion="reduce"] .agy-dot[data-state="busy"] { animation: none; }
@media (prefers-reduced-motion: reduce) {
  .agy-dot[data-state="busy"] { animation: none; }
}

.agy-status-text {
  font-size: 12.5px;
  font-weight: 530;
  color: var(--v2-text-text-base, #fafafa);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.agy-meta-chips {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.agy-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--v2-background-bg-layer-02, #2e2e2e);
  color: var(--v2-text-text-muted, #aeaeae);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
}

.agy-alert {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 7px 9px;
  border-radius: 7px;
  font-size: 12px;
  line-height: 16px;
  word-break: break-word;
  border: 0.5px solid var(--v2-state-border-danger, rgba(248, 113, 113, 0.3));
  background: var(--v2-state-bg-danger, rgba(127, 29, 29, 0.35));
  color: var(--v2-state-fg-danger, #fca5a5);
}
.agy-alert[data-tone="warning"] {
  border-color: var(--v2-state-border-warning, rgba(245, 158, 11, 0.35));
  background: var(--v2-state-bg-warning, rgba(120, 53, 15, 0.35));
  color: var(--v2-state-fg-warning, #fcd34d);
}
.agy-alert-icon {
  flex-shrink: 0;
  margin-top: 1px;
}
.agy-alert-body {
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.agy-sec {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.agy-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.agy-sec-title {
  font-size: 11px;
  font-weight: 530;
  line-height: 15px;
  color: var(--v2-text-text-faint, #888888);
  user-select: none;
}

.agy-sec-badge {
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: var(--v2-text-text-muted, #aeaeae);
}

.agy-mode-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}

.agy-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-block-size: 30px;
  padding: 5px 9px;
  border-radius: 6px;
  border: 0.5px solid var(--v2-border-border-muted, rgba(255, 255, 255, 0.08));
  background: var(--v2-background-bg-base, #161616);
  color: var(--v2-text-text-muted, #aeaeae);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 480;
  line-height: 16px;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease, border-color 100ms ease, color 100ms ease;
}
.agy-seg-btn:hover:not(:disabled, [aria-pressed="true"]) {
  background: var(--v2-overlay-simple-overlay-hover, rgba(255, 255, 255, 0.06));
  color: var(--v2-text-text-base, #fafafa);
}
.agy-seg-btn[aria-pressed="true"] {
  background: var(--v2-background-bg-layer-02, #2e2e2e);
  border-color: var(--v2-border-border-strong, rgba(255, 255, 255, 0.2));
  color: var(--v2-text-text-base, #fafafa);
  font-weight: 540;
}
.agy-seg-btn[aria-pressed="true"] .agy-check-icon {
  color: var(--v2-state-fg-success, #4ade80);
}
.agy-seg-btn:focus-visible {
  outline: 2px solid var(--v2-border-border-focus, #3b82f6);
  outline-offset: 1px;
}
.agy-seg-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.agy-bridge-seg {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3px;
  padding: 3px;
  border-radius: 7px;
  background: var(--v2-background-bg-base, #161616);
  border: 0.5px solid var(--v2-border-border-muted, rgba(255, 255, 255, 0.08));
}

.agy-bridge-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-block-size: 28px;
  padding: 4px 8px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--v2-text-text-muted, #aeaeae);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}
.agy-bridge-btn:hover:not(:disabled, [aria-pressed="true"]) {
  background: var(--v2-overlay-simple-overlay-hover, rgba(255, 255, 255, 0.06));
  color: var(--v2-text-text-base, #fafafa);
}
.agy-bridge-btn[aria-pressed="true"] {
  background: var(--v2-background-bg-layer-02, #2e2e2e);
  color: var(--v2-text-text-base, #fafafa);
  box-shadow: var(--v2-elevation-elements, inset 0 0 0 0.5px rgba(255, 255, 255, 0.14));
  font-weight: 540;
}
.agy-bridge-btn:focus-visible {
  outline: 2px solid var(--v2-border-border-focus, #3b82f6);
  outline-offset: 1px;
}
.agy-bridge-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.agy-hint {
  margin: 0;
  font-size: 11.5px;
  line-height: 15px;
  color: var(--v2-text-text-muted, #9a9a9a);
}

.agy-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  padding-top: 8px;
  border-top: 0.5px solid var(--v2-border-border-muted, rgba(255, 255, 255, 0.08));
}

.agy-action-btn {
  width: 100%;
  min-width: 0;
  justify-content: center;
}
`,Qe=H.Plugin.define({setup(r){r.add(H.Style,Ve);const m=()=>r.client.rpc(Be),Y=new Map,K=new Set,z=new Set,j=new Map,S=new Set,O=new Map,R=new Map,V=new Map,Q=new Map,q=new Map,T=e=>{const n=(V.get(e)??0)+1;return V.set(e,n),n},P=e=>{let n=Y.get(e);return n||(n=i.createSignal(void 0),Y.set(e,n)),n},k=e=>({...e?{location:{directory:e}}:{},signal:r.signal}),F=(e,n,s)=>{if(s!==void 0){const b=Q.get(e)??0;if(s<b)return;Q.set(e,s)}else Q.set(e,V.get(e)??0);const[g,u]=P(e),d=i.untrack(g);K.add(e),j.delete(e),u(n),d?.starting&&!n.starting&&!n.connected&&S.delete(e),n.starting||R.delete(e),n.starting&&!r.signal.aborted&&i.untrack(()=>Z(e,void 0))},N=(e,n,s=!1)=>{if(!e||r.signal.aborted)return Promise.resolve();if(!s){if(K.has(e)||z.has(e))return Promise.resolve();const d=j.get(e);if(d!==void 0&&Date.now()-d<xe)return Promise.resolve()}const g=T(e);z.add(e);const u=m().getState({sessionID:e},k(n)).then(d=>{r.signal.aborted||F(e,d,g)}).catch(()=>{j.set(e,Date.now())}).finally(()=>{z.delete(e)});return q.set(e,u),u.finally(()=>{q.get(e)===u&&q.delete(e)}),u},we=(e,n)=>{if(!e||K.has(e)||z.has(e))return;const s=j.get(e);s!==void 0&&Date.now()-s<xe||queueMicrotask(()=>{i.untrack(()=>N(e,n,!1))})},Ce=(e,n)=>{if(!e||r.signal.aborted)return;if(S.has(e)){const g=i.untrack(()=>P(e)[0]());if(g?.connected||g?.starting)return;S.delete(e)}S.add(e);const s=T(e);m().warmSession({sessionID:e},k(n)).then(g=>{r.signal.aborted||(!g.starting&&!g.connected&&S.delete(e),F(e,g,s))}).catch(()=>{S.delete(e)})},Z=(e,n)=>{if(!e||r.signal.aborted||O.has(e))return;const s=R.get(e)??0;R.set(e,s+1);const g=Math.min(1500*Math.pow(2,s),12e3);O.set(e,setTimeout(()=>{if(O.delete(e),r.signal.aborted)return;if(!i.untrack(()=>P(e)[0]())?.starting){R.delete(e);return}const d=()=>N(e,n,!0),b=q.get(e);(b?b.then(d,d):d()).finally(()=>{if(r.signal.aborted)return;i.untrack(()=>P(e)[0]())?.starting&&i.untrack(()=>Z(e,n))})},g))};function Se(e){const n=i.createUniqueId(),[s,g]=i.createSignal(null),[u,d]=i.createSignal(!1),[b,U]=i.createSignal(!1),[C,f]=i.createSignal(null),[ke,ie]=i.createSignal(Date.now()),B=()=>e.session.id,W=()=>e.session.directory,h=()=>P(B())[0]();i.createEffect(()=>{const a=B(),o=W();i.untrack(()=>N(a,o,!0))}),i.createEffect(()=>{const a=h()?.cooldownUntil;if(!a||a<=Date.now())return;ie(Date.now());const o=setInterval(()=>{const c=Date.now();ie(c),c>=a&&clearInterval(o)},1e3);i.onCleanup(()=>clearInterval(o))});const I=()=>h()?.mode??"auto",$=()=>h()?.codeModeEnabled??!0,Ae=()=>{const a=h()?.availableModes;return!a||a.length===0?X:X.filter(o=>a.includes(o.id))},Me=()=>X.find(a=>a.id===I())??X[0],D=()=>{const a=h()?.cooldownUntil;if(!a)return 0;const o=a-ke();return o>0?Math.ceil(o/1e3):0},Pe=()=>{const a=h();return a?.busy||a?.starting?"busy":D()>0?"cooldown":a?.lastError?"error":a?.connected?"connected":"idle"},$e=()=>{const a=h();if(a?.busy)return"Running";if(a?.starting)return"Starting...";const o=D();return o>0?`Cooldown · ${o}s`:a?.lastError?"Error":a?.connected?"Connected":"Standby"},Ee=()=>{const a=C();if(a)return{tone:"danger",text:a};const o=D(),c=h();if(o>0)return{tone:"warning",text:`Circuit breaker paused requests for ${o}s after upstream API error${c?.lastError?`: ${c.lastError}`:"."}`};if(c?.lastError)return{tone:"danger",text:c.lastError};if(c?.modeNotice)return{tone:"warning",text:c.modeNotice}},se=()=>{const a=h();return a?a.codeModeEnabled?a.relayedToolCount>0?`Code Mode (${a.relayedToolCount})`:"Code Mode":"Pure ACP":"Code Mode"},_e=async a=>{if(s()!==null||I()===a)return;const o=B(),c=W();f(null),g(a);const E=T(o);try{const y=await m().setMode({sessionID:o,mode:a},k(c));F(o,y,E),y.modeNotice&&r.toast.show({title:"Approval mode unchanged",description:y.modeNotice,variant:"default"})}catch(y){f(ne(y))}finally{g(null)}},de=async a=>{if(u()||$()===a)return;const o=B(),c=W();f(null),d(!0);const E=T(o);try{const y=await m().setCodeMode({sessionID:o,codeModeEnabled:a},k(c));F(o,y,E),r.toast.show({title:"ACP mode updated",description:a?"Code Mode MCP attached (single 'oc' server, switching reconnects with a plain-text handoff of conversation context)":"Pure ACP — 100% native agy acp, zero bridged MCPs (switching reconnects with a plain-text handoff of conversation context)",variant:"success"})}catch(y){f(ne(y))}finally{d(!1)}},ze=async()=>{if(b())return;const a=B(),o=W();f(null),U(!0);try{const c=await m().reloadModels({},k(o));N(a,o,!0),r.toast.show({title:"Antigravity models refreshed",description:`${c.modelCount} models available`,variant:"success"})}catch(c){f(ne(c))}finally{U(!1)}},le=`${n}-mode`,ce=`${n}-mode-hint`,ge=`${n}-bridge`,ee=`${n}-bridge-hint`;return(()=>{var a=Le(),o=a.firstChild,c=o.firstChild,E=c.firstChild,y=E.nextSibling,je=c.nextSibling,Oe=je.firstChild,te=o.nextSibling,ue=te.firstChild,Re=ue.firstChild,ae=ue.nextSibling,pe=ae.nextSibling,be=te.nextSibling,fe=be.firstChild,ve=fe.firstChild,qe=ve.nextSibling,re=fe.nextSibling,A=re.firstChild,Te=A.firstChild,_=A.nextSibling,Fe=_.firstChild,ye=re.nextSibling,Ne=be.nextSibling;return t.insert(y,$e),t.insert(Oe,se),t.insert(a,t.createComponent(i.Show,{get when(){return Ee()},children:l=>(()=>{var x=He(),M=x.firstChild,v=M.nextSibling;return t.insert(M,t.createComponent(r.ui.Icon,{get name(){return l().tone==="warning"?"warning":"circle-exclamation"},size:"small"})),t.insert(v,()=>l().text),t.effect(w=>{var p=l().tone,L=l().text;return p!==w.e&&t.setAttribute(x,"data-tone",w.e=p),L!==w.t&&t.setAttribute(x,"title",w.t=L),w},{e:void 0,t:void 0}),x})()}),te),t.setAttribute(Re,"id",le),t.setAttribute(ae,"aria-labelledby",le),t.insert(ae,t.createComponent(i.For,{get each(){return Ae()},children:l=>{const x=()=>I()===l.id,M=()=>s()===l.id;return(()=>{var v=Je(),w=v.firstChild;return v.$$click=()=>{_e(l.id)},t.setAttribute(v,"aria-describedby",ce),t.insert(w,()=>l.label),t.insert(v,t.createComponent(i.Show,{get when(){return!M()},get fallback(){return t.createComponent(r.ui.Loader,{size:"small"})},get children(){return t.createComponent(i.Show,{get when(){return x()},get children(){var p=Ge();return t.insert(p,t.createComponent(r.ui.Icon,{name:"check-small",size:"small"})),p}})}}),null),t.effect(p=>{var L=x(),me=s()!==null;return L!==p.e&&t.setAttribute(v,"aria-pressed",p.e=L),me!==p.t&&(v.disabled=p.t=me),p},{e:void 0,t:void 0}),v})()}})),t.setAttribute(pe,"id",ce),t.insert(pe,()=>Me().detail),t.setAttribute(ve,"id",ge),t.insert(qe,se),t.setAttribute(re,"aria-labelledby",ge),A.$$click=()=>{de(!1)},t.setAttribute(A,"aria-describedby",ee),t.insert(A,t.createComponent(i.Show,{get when(){return t.memo(()=>!!u())()&&$()},get children(){return t.createComponent(r.ui.Loader,{size:"small"})}}),Te),_.$$click=()=>{de(!0)},t.setAttribute(_,"aria-describedby",ee),t.insert(_,t.createComponent(i.Show,{get when(){return t.memo(()=>!!u())()&&!$()},get children(){return t.createComponent(r.ui.Loader,{size:"small"})}}),Fe),t.setAttribute(ye,"id",ee),t.insert(ye,()=>$()?"Code Mode default: attaches only the single 'oc' Code Mode MCP server (zero prompt injection; switching reconnects with a plain-text handoff of conversation context).":"Pure ACP opt-out: mcpServers [], zero bridged MCPs, 100% native agy acp (switching reconnects with a plain-text handoff of conversation context)."),t.insert(Ne,t.createComponent(r.ui.Button,{size:"small",variant:"neutral",icon:"refresh",get busy(){return b()},class:"agy-action-btn",onClick:()=>{ze()},get children(){return`Models (${h()?.modelCount??9})`}})),t.effect(l=>{var x=Pe(),M=!$(),v=u(),w=$(),p=u();return x!==l.e&&t.setAttribute(E,"data-state",l.e=x),M!==l.t&&t.setAttribute(A,"aria-pressed",l.t=M),v!==l.a&&(A.disabled=l.a=v),w!==l.o&&t.setAttribute(_,"aria-pressed",l.o=w),p!==l.i&&(_.disabled=l.i=p),l},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),a})()}r.add(H.ComposerPill,{id:"controls",order:-10,show(e){if(e.screen.composer.model()?.providerID!==Ke)return;const s=e.session.id,g=e.session.directory,[u]=i.untrack(()=>P(s));we(s,g),i.untrack(()=>Ce(s,g));const d=u(),b=d?.mode??"auto",U=!!(d?.cooldownUntil&&d.cooldownUntil>Date.now());d?.starting&&i.untrack(()=>Z(s,g));let C=`ACP · ${J[b]}`,f;return d?.busy?(C=`ACP · ${J[b]} · Running`,f="success"):d?.starting?C=`ACP · ${J[b]} · Starting...`:U?(C="ACP · Cooldown",f="warning"):d?.lastError?(C=`ACP · ${J[b]} · Error`,f="danger"):d?.connected&&(C=`ACP · ${J[b]} · Connected`,f="success"),{icon:"brain",label:C,title:"Antigravity ACP",tone:f}},menu:e=>Se(e)});const oe=()=>{const e=r.sessions.current();if(!e)return;const n=e.directory??e.location?.directory;return{sessionID:e.id,directory:n}};return r.add(H.Command,()=>({id:"reset",title:"Antigravity ACP: Reset Session",section:"session",slash:{name:"agy-reset"},run:async()=>{const e=oe();if(!e)return;const n=T(e.sessionID),s=await m().resetSession({sessionID:e.sessionID},k(e.directory));F(e.sessionID,s,n),r.toast.show({title:"Antigravity ACP session reset",variant:"success"})}})),r.add(H.Command,()=>({id:"reload",title:"Antigravity ACP: Reload Models",section:"model",slash:{name:"agy-reload"},run:async()=>{const e=oe(),n=await m().reloadModels({},k(e?.directory));e&&N(e.sessionID,e.directory,!0),r.toast.show({title:"Antigravity models refreshed",description:`${n.modelCount} models available`,variant:"success"})}})),()=>{Y.clear(),K.clear(),z.clear(),j.clear(),S.clear(),V.clear(),Q.clear(),q.clear();for(const e of O.values())clearTimeout(e);O.clear(),R.clear()}}});t.delegateEvents(["click"]);exports.default=Qe;
