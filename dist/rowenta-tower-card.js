/*! rowenta-tower-card v1.0.0 - Tower heater / purifier card for Rowenta & SEB Eclipse 3in1 */
var U=globalThis,H=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,j=Symbol(),ct=new WeakMap,N=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==j)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(H&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=ct.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&ct.set(e,t))}return t}toString(){return this.cssText}},lt=n=>new N(typeof n=="string"?n:n+"",void 0,j),F=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,s,i)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[i+1],n[0]);return new N(e,n,j)},dt=(n,t)=>{if(H)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),s=U.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=e.cssText,n.appendChild(r)}},V=H?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return lt(e)})(n):n;var{is:zt,defineProperty:Ut,getOwnPropertyDescriptor:Ht,getOwnPropertyNames:Dt,getOwnPropertySymbols:qt,getPrototypeOf:Bt}=Object,D=globalThis,pt=D.trustedTypes,It=pt?pt.emptyScript:"",jt=D.reactiveElementPolyfillSupport,P=(n,t)=>n,W={toAttribute(n,t){switch(t){case Boolean:n=n?It:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ut=(n,t)=>!zt(n,t),ht={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:ut};Symbol.metadata??=Symbol("metadata"),D.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ht){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(t,r,e);s!==void 0&&Ut(this.prototype,t,s)}}static getPropertyDescriptor(t,e,r){let{get:s,set:i}=Ht(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let c=s?.call(this);i?.call(this,o),this.requestUpdate(t,c,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ht}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=Bt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,r=[...Dt(e),...qt(e)];for(let s of r)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,s]of e)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let s=this._$Eu(e,r);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let s of r)e.unshift(V(s))}else t!==void 0&&e.push(V(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return dt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,r);if(s!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:W).toAttribute(e,r.type);this._$Em=t,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(t,e){let r=this.constructor,s=r._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let i=r.getPropertyOptions(s),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:W;this._$Em=s;let c=o.fromAttribute(e,i.type);this[s]=c??this._$Ej?.get(s)??c,this._$Em=null}}requestUpdate(t,e,r,s=!1,i){if(t!==void 0){let o=this.constructor;if(s===!1&&(i=this[t]),r??=o.getPropertyOptions(t),!((r.hasChanged??ut)(i,e)||r.useDefault&&r.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:s,wrapped:i},o){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),i!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,i]of r){let{wrapped:o}=i,c=this[s];o!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,i,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[P("elementProperties")]=new Map,x[P("finalized")]=new Map,jt?.({ReactiveElement:x}),(D.reactiveElementVersions??=[]).push("2.1.2");var Y=globalThis,ft=n=>n,q=Y.trustedTypes,mt=q?q.createPolicy("lit-html",{createHTML:n=>n}):void 0,$t="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,yt="?"+y,Ft=`<${yt}>`,k=document,O=()=>k.createComment(""),L=n=>n===null||typeof n!="object"&&typeof n!="function",tt=Array.isArray,Vt=n=>tt(n)||typeof n?.[Symbol.iterator]=="function",G=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,gt=/-->/g,_t=/>/g,w=RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),bt=/'/g,vt=/"/g,wt=/^(?:script|style|textarea|title)$/i,et=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),h=et(1),ie=et(2),ne=et(3),S=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),xt=new WeakMap,A=k.createTreeWalker(k,129);function At(n,t){if(!tt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return mt!==void 0?mt.createHTML(t):t}var Wt=(n,t)=>{let e=n.length-1,r=[],s,i=t===2?"<svg>":t===3?"<math>":"",o=R;for(let c=0;c<e;c++){let a=n[c],l,p,d=-1,g=0;for(;g<a.length&&(o.lastIndex=g,p=o.exec(a),p!==null);)g=o.lastIndex,o===R?p[1]==="!--"?o=gt:p[1]!==void 0?o=_t:p[2]!==void 0?(wt.test(p[2])&&(s=RegExp("</"+p[2],"g")),o=w):p[3]!==void 0&&(o=w):o===w?p[0]===">"?(o=s??R,d=-1):p[1]===void 0?d=-2:(d=o.lastIndex-p[2].length,l=p[1],o=p[3]===void 0?w:p[3]==='"'?vt:bt):o===vt||o===bt?o=w:o===gt||o===_t?o=R:(o=w,s=void 0);let m=o===w&&n[c+1].startsWith("/>")?" ":"";i+=o===R?a+Ft:d>=0?(r.push(l),a.slice(0,d)+$t+a.slice(d)+y+m):a+y+(d===-2?c:m)}return[At(n,i+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},T=class n{constructor({strings:t,_$litType$:e},r){let s;this.parts=[];let i=0,o=0,c=t.length-1,a=this.parts,[l,p]=Wt(t,e);if(this.el=n.createElement(l,r),A.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=A.nextNode())!==null&&a.length<c;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith($t)){let g=p[o++],m=s.getAttribute(d).split(y),_=/([.?@])?(.*)/.exec(g);a.push({type:1,index:i,name:_[2],strings:m,ctor:_[1]==="."?J:_[1]==="?"?X:_[1]==="@"?Q:M}),s.removeAttribute(d)}else d.startsWith(y)&&(a.push({type:6,index:i}),s.removeAttribute(d));if(wt.test(s.tagName)){let d=s.textContent.split(y),g=d.length-1;if(g>0){s.textContent=q?q.emptyScript:"";for(let m=0;m<g;m++)s.append(d[m],O()),A.nextNode(),a.push({type:2,index:++i});s.append(d[g],O())}}}else if(s.nodeType===8)if(s.data===yt)a.push({type:2,index:i});else{let d=-1;for(;(d=s.data.indexOf(y,d+1))!==-1;)a.push({type:7,index:i}),d+=y.length-1}i++}}static createElement(t,e){let r=k.createElement("template");return r.innerHTML=t,r}};function C(n,t,e=n,r){if(t===S)return t;let s=r!==void 0?e._$Co?.[r]:e._$Cl,i=L(t)?void 0:t._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(n),s._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=s:e._$Cl=s),s!==void 0&&(t=C(n,s._$AS(n,t.values),s,r)),t}var K=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,s=(t?.creationScope??k).importNode(e,!0);A.currentNode=s;let i=A.nextNode(),o=0,c=0,a=r[0];for(;a!==void 0;){if(o===a.index){let l;a.type===2?l=new z(i,i.nextSibling,this,t):a.type===1?l=new a.ctor(i,a.name,a.strings,this,t):a.type===6&&(l=new Z(i,this,t)),this._$AV.push(l),a=r[++c]}o!==a?.index&&(i=A.nextNode(),o++)}return A.currentNode=k,s}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},z=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=C(this,t,e),L(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==S&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Vt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,s=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=T.createElement(At(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(e);else{let i=new K(s,this),o=i.u(this.options);i.p(e),this.T(o),this._$AH=i}}_$AC(t){let e=xt.get(t.strings);return e===void 0&&xt.set(t.strings,e=new T(t)),e}k(t){tt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,s=0;for(let i of t)s===e.length?e.push(r=new n(this.O(O()),this.O(O()),this,this.options)):r=e[s],r._$AI(i),s++;s<e.length&&(this._$AR(r&&r._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=ft(t).nextSibling;ft(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},M=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,s,i){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=u}_$AI(t,e=this,r,s){let i=this.strings,o=!1;if(i===void 0)t=C(this,t,e,0),o=!L(t)||t!==this._$AH&&t!==S,o&&(this._$AH=t);else{let c=t,a,l;for(t=i[0],a=0;a<i.length-1;a++)l=C(this,c[r+a],e,a),l===S&&(l=this._$AH[a]),o||=!L(l)||l!==this._$AH[a],l===u?t=u:t!==u&&(t+=(l??"")+i[a+1]),this._$AH[a]=l}o&&!s&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},J=class extends M{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},X=class extends M{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},Q=class extends M{constructor(t,e,r,s,i){super(t,e,r,s,i),this.type=5}_$AI(t,e=this){if((t=C(this,t,e,0)??u)===S)return;let r=this._$AH,s=t===u&&r!==u||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,i=t!==u&&(r===u||s);s&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){C(this,t)}};var Gt=Y.litHtmlPolyfillSupport;Gt?.(T,z),(Y.litHtmlVersions??=[]).push("3.3.3");var kt=(n,t,e)=>{let r=e?.renderBefore??t,s=r._$litPart$;if(s===void 0){let i=e?.renderBefore??null;r._$litPart$=s=new z(t.insertBefore(O(),i),i,void 0,e??{})}return s._$AI(n),s};var rt=globalThis,v=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=kt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};v._$litElement$=!0,v.finalized=!0,rt.litElementHydrateSupport?.({LitElement:v});var Kt=rt.litElementPolyfillSupport;Kt?.({LitElement:v});(rt.litElementVersions??=[]).push("4.2.2");var St=F`
  :host {
    --rtc-accent: #ffb347;
    --rtc-accent-2: #ffd48a;
    --rtc-dial: 178px;
    --rtc-pad: 18px;
    --rtc-text: var(--primary-text-color, #e9ecf1);
    --rtc-muted: var(--secondary-text-color, #98a0ab);
    --rtc-surface: color-mix(in srgb, var(--rtc-text) 5%, transparent);
    --rtc-hairline: color-mix(in srgb, var(--rtc-text) 12%, transparent);
    --rtc-soft: color-mix(in srgb, var(--rtc-accent) 15%, transparent);
    --rtc-soft-line: color-mix(in srgb, var(--rtc-accent) 55%, transparent);
    --rtc-accent-ink: color-mix(in srgb, var(--rtc-accent) 58%, var(--rtc-text));
    display: block;
    color: var(--rtc-text);
    font-family: var(--paper-font-body1_-_font-family, var(--ha-font-family-body, inherit));
  }

  :host([cool]) {
    --rtc-accent: #3fd0ea;
    --rtc-accent-2: #9be8f6;
  }

  :host([off]) {
    --rtc-accent: #8b95a5;
    --rtc-accent-2: #c3cad4;
  }

  ha-card {
    border-radius: var(--rtc-radius, 24px);
    overflow: hidden;
    border: none;
    background: var(--rtc-card-bg, transparent);
    color: var(--rtc-text);
  }

  ha-card.theme-glass {
    background:
      radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--rtc-accent) 10%, transparent) 0%, transparent 60%),
      linear-gradient(165deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%),
      var(--ha-card-background, var(--card-background-color, #14181f));
    backdrop-filter: blur(22px) saturate(160%);
    -webkit-backdrop-filter: blur(22px) saturate(160%);
    border: 1px solid var(--rtc-hairline);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  }

  ha-card.theme-ha {
    background: var(--ha-card-background, var(--card-background-color));
    border: 1px solid var(--divider-color, var(--rtc-hairline));
    box-shadow: var(--ha-card-box-shadow, none);
  }

  .wrap {
    padding: var(--rtc-pad) var(--rtc-pad) calc(var(--rtc-pad) - 2px);
  }

  .wrap.compact {
    --rtc-dial: 148px;
    --rtc-pad: 14px;
  }

  /* ── header ───────────────────────────────────────────── */
  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .kicker {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-accent-ink);
    transition: color 0.3s ease;
  }

  .title {
    margin: 5px 0 0;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--rtc-text);
  }

  .status {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 7px;
    font-size: 13px;
    color: var(--rtc-muted);
  }

  .status b {
    color: var(--rtc-text);
    font-weight: 600;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--rtc-text) 26%, transparent);
    flex: none;
  }

  .wrap.on .dot {
    background: var(--rtc-accent);
    box-shadow: 0 0 0 4px var(--rtc-soft), 0 0 14px var(--rtc-accent);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 11px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    font-size: 12px;
    font-weight: 600;
    color: var(--rtc-text);
    white-space: nowrap;
  }

  .badge ha-icon {
    --mdc-icon-size: 15px;
    color: var(--rtc-muted);
  }

  /* ── hero dial ────────────────────────────────────────── */
  .hero {
    display: grid;
    place-items: center;
    padding-top: 12px;
  }

  .dial-wrap {
    position: relative;
    width: var(--rtc-dial);
    height: var(--rtc-dial);
  }

  .dial {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }

  .dial .track {
    fill: none;
    stroke: color-mix(in srgb, var(--rtc-text) 16%, transparent);
    stroke-width: 11;
    stroke-linecap: round;
  }

  .dial .progress {
    fill: none;
    stroke: url(#rtc-grad);
    stroke-width: 11;
    stroke-linecap: round;
    filter: drop-shadow(0 0 6px color-mix(in srgb, var(--rtc-accent) 45%, transparent));
    transition: stroke-dasharray 0.55s cubic-bezier(0.22, 0.8, 0.25, 1);
  }

  :host([off]) .dial .progress {
    filter: none;
    opacity: 0.85;
  }

  :host([off]) .seg.on {
    background: color-mix(in srgb, var(--rtc-text) 30%, transparent);
    box-shadow: none;
  }

  :host([off]) .seg.on.here {
    background: color-mix(in srgb, var(--rtc-text) 42%, transparent);
    box-shadow: none;
  }

  :host([off]) .mode.active {
    border-color: var(--rtc-hairline);
    background: var(--rtc-surface);
    color: color-mix(in srgb, var(--rtc-text) 78%, transparent);
  }

  .dial .tick {
    fill: color-mix(in srgb, var(--rtc-text) 22%, transparent);
  }

  .dial .scale-text {
    fill: color-mix(in srgb, var(--rtc-text) 60%, transparent);
    font-size: 13px;
    font-weight: 600;
    font-family: inherit;
    letter-spacing: 0.02em;
  }

  .dial .tick.here {
    fill: var(--rtc-accent);
  }

  .hub {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    text-align: center;
  }

  .setpoint {
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 0.95;
    color: var(--rtc-text);
    font-variant-numeric: tabular-nums;
  }

  .wrap.compact .setpoint {
    font-size: 40px;
  }

  .setpoint .deg {
    font-size: 0.5em;
    vertical-align: 0.24em;
    margin-left: 1px;
    color: var(--rtc-accent-ink);
    font-weight: 600;
  }

  .hub-label {
    margin-top: 7px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: color-mix(in srgb, var(--rtc-text) 62%, transparent);
  }

  .hub-now {
    margin-top: 8px;
    font-size: 12.5px;
    color: var(--rtc-muted);
  }

  .hub-now b {
    color: var(--rtc-text);
    font-weight: 600;
  }

  /* ── power row ────────────────────────────────────────── */
  .power-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 10px 0 2px;
  }

  .round {
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-text);
    border-radius: 50%;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.12s ease, border-color 0.2s ease, box-shadow 0.25s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .round.step {
    width: 46px;
    height: 46px;
    font-size: 22px;
    line-height: 1;
    border-color: color-mix(in srgb, var(--rtc-text) 22%, transparent);
    color: color-mix(in srgb, var(--rtc-text) 78%, transparent);
  }

  .round.step:hover {
    background: var(--rtc-surface);
    color: var(--rtc-text);
  }

  .round.power {
    width: 58px;
    height: 58px;
    background: var(--rtc-surface);
  }

  .round.power ha-icon {
    --mdc-icon-size: 26px;
  }

  .wrap.on .round.power {
    background: var(--rtc-accent);
    border-color: transparent;
    color: #0f141a;
    box-shadow: 0 0 0 5px var(--rtc-soft), 0 6px 16px color-mix(in srgb, var(--rtc-accent) 32%, transparent);
  }

  .round:active {
    transform: scale(0.94);
  }

  .round:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  /* ── modes ────────────────────────────────────────────── */
  .modes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding-top: 12px;
  }

  .mode {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    height: 52px;
    border-radius: 16px;
    border: 1px solid var(--rtc-hairline);
    background: var(--rtc-surface);
    color: color-mix(in srgb, var(--rtc-text) 68%, transparent);
    font-size: 13.5px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .mode ha-icon {
    --mdc-icon-size: 20px;
  }

  .mode.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  /* ── chips ────────────────────────────────────────────── */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 14px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 11px;
    border-radius: 999px;
    background: var(--rtc-surface);
    color: var(--rtc-muted);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  .chip ha-icon {
    --mdc-icon-size: 15px;
  }

  .chip.accented {
    color: var(--rtc-accent-ink);
    background: var(--rtc-soft);
  }

  /* ── panels ───────────────────────────────────────────── */
  .panel {
    margin-top: 14px;
    padding: 14px;
    border-radius: 18px;
    background: var(--rtc-surface);
    border: 1px solid var(--rtc-hairline);
  }

  .panel-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }

  .panel-title {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-muted);
  }

  .panel-value {
    font-size: 12.5px;
    color: var(--rtc-muted);
    white-space: nowrap;
  }

  .panel-value b {
    color: var(--rtc-text);
    font-size: 15px;
    font-weight: 700;
  }

  /* speed segments */
  .segs {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    gap: 3px;
    height: 30px;
    touch-action: none;
    cursor: pointer;
    user-select: none;
  }

  .seg {
    border-radius: 6px;
    background: color-mix(in srgb, var(--rtc-text) 25%, transparent);
    transition: background 0.12s ease, box-shadow 0.12s ease;
  }

  .seg.on {
    background: color-mix(in srgb, var(--rtc-accent) 82%, transparent);
  }

  .seg.on.here {
    background: var(--rtc-accent);
    box-shadow: 0 0 10px color-mix(in srgb, var(--rtc-accent) 60%, transparent);
  }

  .segs:focus-visible {
    outline: none;
  }

  .segs:focus-visible .seg {
    box-shadow: inset 0 0 0 1px var(--rtc-muted);
  }

  .ticks {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--rtc-text) 58%, transparent);
  }

  /* air + filter */
  .split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .split > div + div {
    border-left: 1px solid var(--rtc-hairline);
    padding-left: 14px;
  }

  .stat-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-muted);
  }

  .stat-value {
    margin-top: 6px;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--rtc-text);
    font-variant-numeric: tabular-nums;
  }

  .stat-value small {
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0;
    color: var(--rtc-muted);
    margin-left: 4px;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    height: 26px;
    padding: 0 9px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    background: color-mix(in srgb, var(--rtc-text) 10%, transparent);
    color: var(--rtc-text);
  }

  .pill.good {
    background: color-mix(in srgb, #46d39a 20%, transparent);
    color: color-mix(in srgb, #46d39a 45%, var(--rtc-text));
    color: #6be0ad;
  }

  .pill.ok {
    background: color-mix(in srgb, #9bd356 20%, transparent);
    color: color-mix(in srgb, #9bd356 45%, var(--rtc-text));
    color: #b4e070;
  }

  .pill.warn {
    background: color-mix(in srgb, #ffb347 20%, transparent);
    color: color-mix(in srgb, #ffb347 45%, var(--rtc-text));
    color: #ffc470;
  }

  .pill.bad {
    background: color-mix(in srgb, #ff5c5c 20%, transparent);
    color: color-mix(in srgb, #ff5c5c 45%, var(--rtc-text));
    color: #ff8f8f;
  }

  .mini-bar {
    margin-top: 10px;
    height: 5px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rtc-text) 10%, transparent);
    overflow: hidden;
  }

  .mini-bar i {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #46d39a, #9bd356 45%, #ffb347 75%, #ff5c5c);
    background-size: 200% 100%;
    transition: width 0.4s ease;
  }

  .filter-bar i {
    background: linear-gradient(90deg, #3fbf9b, #74dfbe);
  }

  .filter-bar.low i {
    background: linear-gradient(90deg, #ffb347, #ff6b6b);
  }

  .mini-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 10px;
  }

  .link-btn {
    height: 26px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid color-mix(in srgb, var(--rtc-text) 30%, transparent);
    background: color-mix(in srgb, var(--rtc-text) 6%, transparent);
    color: var(--rtc-text);
    font-size: 11.5px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .link-btn:hover {
    color: var(--rtc-text);
  }

  .link-btn.confirm {
    color: #ff8f8f;
    border-color: color-mix(in srgb, #ff5c5c 55%, transparent);
    background: color-mix(in srgb, #ff5c5c 14%, transparent);
  }

  /* tiles */
  .tiles {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    padding: 11px 6px 10px;
    border-radius: 14px;
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-muted);
    font-family: inherit;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  }

  .tile ha-icon {
    --mdc-icon-size: 20px;
  }

  .tile .tv {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0;
    color: var(--rtc-text);
  }

  .tile.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  .tile.active .tv {
    color: var(--rtc-accent-ink);
  }

  .options {
    display: flex;
    gap: 6px;
    margin-top: 10px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }

  .options::-webkit-scrollbar {
    display: none;
  }

  .opt {
    flex: none;
    height: 30px;
    padding: 0 13px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-muted);
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.18s ease;
  }

  .opt.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  /* banner */
  .banner {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 14px;
    padding: 11px 13px;
    border-radius: 14px;
    font-size: 12.5px;
    font-weight: 600;
    background: color-mix(in srgb, #ff5c5c 15%, transparent);
    border: 1px solid color-mix(in srgb, #ff5c5c 40%, transparent);
    color: #ff9d9d;
  }

  .banner.warn {
    background: color-mix(in srgb, #ffb347 14%, transparent);
    border-color: color-mix(in srgb, #ffb347 40%, transparent);
    color: #ffc470;
  }

  .banner ha-icon {
    --mdc-icon-size: 18px;
  }

  .muted {
    color: var(--rtc-muted);
  }

  button:focus-visible {
    outline: 2px solid var(--rtc-accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
    }
  }

  @media (max-width: 330px) {
    :host {
      --rtc-dial: 150px;
      --rtc-pad: 14px;
    }

    .setpoint {
      font-size: 40px;
    }
  }
`;var $="rowenta-tower-card",st="Rowenta Tower Card",Jt={temperature:[12],setpoint:[24],speed:[102],swing:[101],timer:[18],timer_left:[19],pm25:[2],air_quality:[21],filter_days:[16],filter_alarm:[104],filter_reset:[11],fault:[22],real_speed:[103],led:[8]};var Xt={kicker:"Rowenta Eclipse 3in1",setpoint:"Definido",now:"Agora",idle:"Em espera",off:"Desligado",heating:"A aquecer",cooling:"A ventilar",level:"n\xEDvel",mode:"Modo",heat:"Aquecer",cool:"Arrefecer",speed:"Velocidade",actual:"Efetiva",air:"Qualidade do ar",filter:"Filtro",days_left:"dias",filter_reset:"Repor",filter_confirm:"Confirmar?",filter_done:"Filtro reposto",swing:"Oscila\xE7\xE3o",swing_chip:"Oscilar",timer:"Temporizador",timer_off:"Desligado",led:"Luz",on:"Ligado",off_txt:"Desligado",fault:"Falha do aparelho",filter_alarm:"Filtro saturado \u2014 substituir",warm:"Aquecimento",cool_mode:"Ventila\xE7\xE3o",min:"m\xEDn",max:"m\xE1x",aq:{great:"Excelente",good:"Boa",moderate:"Razo\xE1vel",poor:"Fraca",bad:"M\xE1",very_bad:"Muito m\xE1"}},Qt={kicker:"Rowenta Eclipse 3in1",setpoint:"Setpoint",now:"Now",idle:"Standby",off:"Off",heating:"Heating",cooling:"Cooling",level:"level",mode:"Mode",heat:"Heat",cool:"Cool",speed:"Speed",actual:"Actual",air:"Air quality",filter:"Filter",days_left:"days left",filter_reset:"Reset",filter_confirm:"Confirm?",filter_done:"Filter reset",swing:"Swing",swing_chip:"Oscillate",timer:"Timer",timer_off:"Off",led:"Light",on:"On",off_txt:"Off",fault:"Device fault",filter_alarm:"Filter saturated \u2014 replace it",warm:"Heating",cool_mode:"Ventilation",min:"min",max:"max",aq:{great:"Great",good:"Good",moderate:"Moderate",poor:"Poor",bad:"Bad",very_bad:"Very bad"}},Et={pt:Xt,en:Qt};function Ct(n,t){if(t==="pt"||t==="en")return Et[t];let e=(n?.language||n?.config?.language||"en").toLowerCase();return Et[e.startsWith("pt")?"pt":"en"]}function Mt(n,t,e={}){let r={},s=n?.entities?.[t],i=s?.device_id,o=s?.unique_id||"",c=/^local_(.+)_(\d+)$/.exec(o),a=c?c[1]:null;if(i&&n?.entities)for(let[l,p]of Object.entries(n.entities)){if(p.device_id!==i||!n.states?.[l])continue;let d=/_(\d+)$/.exec(p.unique_id||"");if(!d)continue;let g=Number(d[1]);for(let[m,_]of Object.entries(Jt))r[m]||_.includes(g)&&(r[m]=l)}for(let[l,p]of Object.entries(e||{}))typeof p=="string"&&p.trim()&&n?.states?.[p.trim()]&&(r[l]=p.trim());return r.fan=t,{roles:r,tuyaId:a,deviceId:i}}function b(n){return n!=null&&n!==""&&!Number.isNaN(Number(n))}function Nt(n){if(!b(n))return{tone:"neutral",key:null};let t=Number(n);return t<=12?{tone:"good",key:"great"}:t<=35?{tone:"ok",key:"good"}:t<=55?{tone:"warn",key:"moderate"}:t<=150?{tone:"bad",key:"poor"}:{tone:"bad",key:"very_bad"}}function it(n){if(n==="cancel")return{hours:0,fromCancel:!0};let t=/^(\d+)\s*h/i.exec(String(n));return t?{hours:Number(t[1])}:null}function B(n){return n===1?"1h":`${n}h`}var I="manual_warm",Pt="manual_cool",E=(n,t,e)=>Math.min(e,Math.max(t,n)),nt=class extends v{static styles=St;static properties={_config:{state:!0},_modeWarm:{state:!0},_panel:{state:!0},_confirmReset:{state:!0},_resetDone:{state:!0}};constructor(){super(),this._config={},this._hass=null,this._roles={},this._tuyaId=null,this._watched=[],this._entitiesRef=null,this._modeWarm=!0,this._panel=null,this._confirmReset=!1,this._resetDone=!1,this._resetTimer=null}setConfig(t){if(!t||!t.entity)throw new Error('rowenta-tower-card: "entity" (a fan entity) is required');this._config={...t},this._roles={},this._entitiesRef=null}getConfig(){return this._config}set hass(t){let e=this._hass;if(this._hass=t,!e||this._entitiesRef!==t?.entities){this.requestUpdate();return}let r=this._watched;for(let s of r)if(e.states[s]!==t.states[s]){this.requestUpdate();return}}get hass(){return this._hass}shouldUpdate(){return!!(this._hass&&this._config?.entity)}willUpdate(){this._resolve()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._resetTimer&&clearTimeout(this._resetTimer)}_resolve(){let t=this._hass;if(!t)return;let e=this._config.entity;if(this._entitiesRef===t.entities&&this._resolvedFor===e)return;this._entitiesRef=t.entities,this._resolvedFor=e;let{roles:r,tuyaId:s}=Mt(t,e,this._config.entities);if(this._config.mode_entity&&t.states[this._config.mode_entity]&&(r.mode=this._config.mode_entity),this._roles=r,this._tuyaId=s,this._watched=[...new Set(Object.values(r))],s)try{let i=window.localStorage.getItem(`rowenta-tower-card:mode:${s}`);(i===I||i===Pt)&&(this._modeWarm=i===I)}catch{}}get _t(){return Ct(this._hass,this._config.language)}_state(t){let e=this._roles[t];return e?this._hass.states[e]:void 0}_call(t,e,r){this._hass?.callService&&Promise.resolve(this._hass.callService(t,e,r)).catch(s=>{console.error(`rowenta-tower-card: ${t}.${e} failed`,s)})}_hasService(t,e){return!!this._hass?.services?.[t]?.[e]}_togglePower(){let t=this._state("fan");t&&(t.state==="on"?this._call("fan","turn_off",{entity_id:this._roles.fan}):this._call("fan","turn_on",{entity_id:this._roles.fan}))}_stepSetpoint(t){let e=this._state("setpoint");if(!e||!b(e.state))return;let r=Number(e.attributes.min??7),s=Number(e.attributes.max??35),i=Number(e.attributes.step??1)||1,o=E(Number(e.state)+t*i,r,s);this._call("number","set_value",{entity_id:this._roles.setpoint,value:o})}_setSpeed(t){let e=this._state("fan");if(!e||e.state!=="on")return;let r=this._speedCount(e),s=E(Math.round(t),1,r),i=Math.floor(s*100/r);this._call("fan","set_percentage",{entity_id:this._roles.fan,percentage:i})}_setMode(t){let e=this._t,r=t?I:Pt;if(this._roles.mode){let i=this._state("mode")?.attributes?.options?.find(o=>o.toLowerCase()===r)||r;this._call("select","select_option",{entity_id:this._roles.mode,option:i});return}if(!(!this._tuyaId||!this._hasService("localtuya","set_dp"))){this._call("localtuya","set_dp",{device_id:this._tuyaId,value:{3:r}}),this._modeWarm=t;try{window.localStorage.setItem(`rowenta-tower-card:mode:${this._tuyaId}`,r)}catch{}}}_selectOption(t,e){this._roles[t]&&(this._call("select","select_option",{entity_id:this._roles[t],option:e}),this._panel=null)}_toggleLight(){let t=this._state("led");t&&this._call("light",t.state==="on"?"turn_off":"turn_on",{entity_id:this._roles.led})}_resetFilter(){if(!this._roles.filter_reset)return;if(!this._confirmReset){this._confirmReset=!0,this._resetTimer=setTimeout(()=>{this._confirmReset=!1},4e3);return}this._confirmReset=!1,this._resetTimer&&clearTimeout(this._resetTimer);let t=this._roles.filter_reset.split(".")[0];this._call(t,"turn_on",{entity_id:this._roles.filter_reset}),this._resetDone=!0,setTimeout(()=>{this._resetDone=!1},4e3)}_togglePanel(t){this._panel=this._panel===t?null:t}_speedCount(t){let e=Number(t?.attributes?.percentage_step)||8.333333333333334;return Math.max(2,Math.round(100/e))}_modeIsWarm(){if(this._roles.mode){let t=this._state("mode");if(t&&!["unknown","unavailable"].includes(t.state))return t.state.toLowerCase()===I}return this._modeWarm}_dialFraction(t,e,r){if(!b(t))return 0;let s=r-e||1;return E((Number(t)-e)/s,0,1)}_swingLabel(t,e){if(!t)return"\u2014";let r=t.state;return r==="swing"?e.swing_chip:r==="cancel swing"||r==="cancel"?e.off_txt:["unknown","unavailable"].includes(r)?"\u2014":`${r}\xB0`}_timerLabel(t,e,r){let s=b(e?.state)?Number(e.state):0;if(t&&t.state&&!["cancel","unknown","unavailable"].includes(t.state)){let i=it(t.state);return i?B(i.hours):t.state}return s>0?B(Math.round(s)):r.timer_off}render(){if(!this._hass)return h``;let e=this._t,r=this._roles,s=this._state("fan");if(!s)return h`<ha-card class="theme-glass"><div class="wrap">${e.fault}: ${this._config.entity}</div></ha-card>`;let i=s.state==="on",o=this._speedCount(s),c=Number(s.attributes?.percentage),a=Number.isFinite(c)?Math.round(c/(100/o)):null,l=this._state("setpoint"),p=Number(l?.attributes?.min??7),d=Number(l?.attributes?.max??35),g=b(l?.state)?Number(l.state):null,m=this._state("temperature"),_=b(m?.state)?Number(m.state):null,f=this._modeIsWarm(),Rt={accent:i&&f?"warm":i?"cool":"off",frac:this._dialFraction(g,p,d)};this.toggleAttribute("off",!i),this.toggleAttribute("cool",i&&!f);let Ot=this._config.name||this._stripName(s.attributes?.friendly_name)||"Rowenta",Lt=this._config.kicker||e.kicker,Tt=i?h`${f?e.heating:e.cooling}${a?h` · ${e.level} <b>${a}</b>`:u}`:h`${s.state==="unavailable"?"unavailable":e.off}`;return h`
      <ha-card class="theme-${this._config.layout?.theme==="ha"?"ha":"glass"}">
        <div class="wrap ${i?"on":""} ${this._config.layout?.density==="compact"?"compact":""}">
          ${this._renderHeader(e,Lt,Ot,Tt,_)}
          ${this._renderDial(e,Rt,g,_,p,d)} ${this._renderPowerRow(e)}
          ${this._renderModes(e,f,i)} ${this._renderSpeed(e,s,a,o,i)}
          ${this._renderAir(e)} ${this._renderControls(e)} ${this._renderBanners(e)}
        </div>
      </ha-card>
    `}_stripName(t){return t?String(t).replace(/\s+(fan|ventilador|fan\s*\d*)$/i,"").trim():""}_renderHeader(t,e,r,s,i){return h`
      <div class="header">
        <div>
          <div class="kicker">${e}</div>
          <h1 class="title">${r}</h1>
          <div class="status"><span class="dot"></span><span>${s}</span></div>
        </div>
        ${i!==null?h`<div class="badge"><ha-icon icon="mdi:thermometer"></ha-icon>${i.toFixed(1)} °C</div>`:u}
      </div>
    `}_renderDial(t,e,r,s,i,o){let a=2*Math.PI*78,p=a*.75,d=p*e.frac,g=[0,.25,.5,.75,1].map(m=>{let _=(135+270*m)*(Math.PI/180),f=60;return{x:100+f*Math.cos(_),y:100+f*Math.sin(_),here:Math.abs(m-e.frac)<.06}});return h`
      <div class="hero">
        <div class="dial-wrap">
          <svg class="dial" viewBox="0 0 200 200" role="img" aria-label=${t.setpoint}>
            <defs>
              <linearGradient id="rtc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--rtc-accent)" />
                <stop offset="100%" stop-color="var(--rtc-accent-2)" />
              </linearGradient>
            </defs>
            <text class="scale-text" x="24" y="172" text-anchor="middle">${i}°</text>
            <text class="scale-text" x="176" y="172" text-anchor="middle">${o}°</text>
            <circle
              class="track"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${p} ${a}`}
            ></circle>
            <circle
              class="progress"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${d} ${a}`}
            ></circle>
            ${g.map(m=>h`<circle class="tick ${m.here?"here":""}" cx=${m.x} cy=${m.y} r="2.2"></circle>`)}
          </svg>
          <div class="hub">
            <div class="setpoint">${r!==null?Math.round(r):"--"}<span class="deg">°</span></div>
            <div class="hub-label">${t.setpoint}</div>
          </div>
        </div>
      </div>
    `}_renderPowerRow(t){let r=this._state("fan")?.state==="on",s=this._state("setpoint"),i=b(s?.state)?Number(s.state):null,o=Number(s?.attributes?.min??7),c=Number(s?.attributes?.max??35),a=i!==null&&this._hass?.services?.number?.set_value!==void 0&&!!this._roles.setpoint;return h`
      <div class="power-row">
        <button
          class="round step"
          aria-label="${t.setpoint} −"
          ?disabled=${!a||i<=o}
          @click=${()=>this._stepSetpoint(-1)}
        >
          −
        </button>
        <button
          class="round power"
          aria-label="${t.on} / ${t.off_txt}"
          aria-pressed=${r?"true":"false"}
          @click=${()=>this._togglePower()}
        >
          <ha-icon icon="mdi:power"></ha-icon>
        </button>
        <button
          class="round step"
          aria-label="${t.setpoint} +"
          ?disabled=${!a||i>=c}
          @click=${()=>this._stepSetpoint(1)}
        >
          +
        </button>
      </div>
    `}_renderModes(t,e,r){return!!this._roles.mode||this._tuyaId&&this._hasService("localtuya","set_dp")?h`
      <div class="modes">
        <button
          class="mode ${e?"active":""}"
          aria-pressed=${e?"true":"false"}
          @click=${()=>this._setMode(!0)}
        >
          <ha-icon icon="mdi:fire"></ha-icon>${t.heat}
        </button>
        <button
          class="mode ${e?"":"active"}"
          aria-pressed=${e?"false":"true"}
          @click=${()=>this._setMode(!1)}
        >
          <ha-icon icon="mdi:snowflake"></ha-icon>${t.cool}
        </button>
      </div>
    `:u}_renderSpeed(t,e,r,s,i){if(!e.attributes?.percentage_step&&r===null)return u;let o=this._state("real_speed"),c=b(o?.state)?Number(o.state):null,a=Array.from({length:s},(l,p)=>p+1);return h`
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">${t.speed}</span>
          <span class="panel-value">
            ${r!==null?h`<b>${r}</b> / ${s}`:"\u2014"}
            ${i&&c!==null?h` · ${t.actual} <b>${c}</b>`:u}
          </span>
        </div>
        <div
          class="segs"
          role="slider"
          tabindex="0"
          aria-label=${t.speed}
          aria-valuemin="1"
          aria-valuemax=${s}
          aria-valuenow=${r??0}
          aria-disabled=${i?"false":"true"}
          @keydown=${l=>this._segKey(l,r??1,s)}
        >
          ${a.map(l=>{let p=r!==null&&l<=r;return h`<div
                class="seg ${p?"on":""} ${r===l?"here":""}"
                data-level=${l}
                @pointerdown=${d=>this._segPointer(d,s,i)}
              ></div>`})}
        </div>
        <div class="ticks"><span>1</span><span>${s}</span></div>
      </section>
    `}_levelFromPointer(t,e){let r=e.querySelectorAll(".seg"),s=1,i=1/0;for(let o of r){let c=o.getBoundingClientRect(),a=Math.abs(t-(c.left+c.width/2));a<i&&(i=a,s=Number(o.dataset.level))}return s}_segPointer(t,e,r){if(!r)return;t.preventDefault();let s=t.currentTarget.parentElement||t.currentTarget,i=c=>this._setSpeed(this._levelFromPointer(c.clientX,s)),o=()=>{window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",o)};window.addEventListener("pointermove",i),window.addEventListener("pointerup",o),this._setSpeed(this._levelFromPointer(t.clientX,s))}_segKey(t,e,r){let s=null;(t.key==="ArrowRight"||t.key==="ArrowUp")&&(s=E(e+1,1,r)),(t.key==="ArrowLeft"||t.key==="ArrowDown")&&(s=E(e-1,1,r)),s!==null&&(t.preventDefault(),this._setSpeed(s))}_renderAir(t){let e=this._state("pm25"),r=this._state("air_quality"),s=this._state("filter_days"),i=Number(this._config.filter_life??90)||90;if(!e&&!s)return u;let o=b(e?.state)?Number(e.state):null,c=Nt(o),a=r?.state?.toLowerCase?.(),l=t.aq[a]||(a&&!["unknown","unavailable"].includes(a)?r.state:null),p=o===null?0:E(100-o/100*100,4,100),d=b(s?.state)?Number(s.state):null,g=d===null?0:E(d/i*100,2,100);return h`
      <section class="panel">
        <div class="split">
          <div>
            <div class="stat-label">${t.air}</div>
            <div class="stat-value">${o!==null?Math.round(o):"\u2014"}<small>µg/m³</small></div>
            <div class="mini-row">
              ${l?h`<span class="pill ${c.tone}">${l}</span>`:h`<span></span>`}
            </div>
            <div class="mini-bar"><i style=${`width:${p}%`}></i></div>
          </div>
          <div>
            <div class="stat-label">${t.filter}</div>
            <div class="stat-value">${d!==null?Math.round(d):"\u2014"}<small>${t.days_left}</small></div>
            <div class="mini-row">
              ${this._roles.filter_reset?h`<button
                    class="link-btn ${this._confirmReset?"confirm":""}"
                    @click=${()=>this._resetFilter()}
                  >
                    ${this._resetDone?t.filter_done:this._confirmReset?t.filter_confirm:t.filter_reset}
                  </button>`:h`<span></span>`}
            </div>
            <div class="mini-bar filter-bar ${g<20?"low":""}">
              <i style=${`width:${g}%`}></i>
            </div>
          </div>
        </div>
      </section>
    `}_renderControls(t){let e=this._state("swing"),r=this._state("timer"),s=this._state("timer_left"),i=this._state("led"),o=!!e,c=!!r,a=!!i;if(!o&&!c&&!a)return u;let l=this._swingLabel(e,t),p=this._timerLabel(r,s,t),d=p!==t.timer_off,g=i?.state==="on",m=(e?.attributes?.options||[]).filter(f=>["30","60","90","swing"].includes(f)),_=(r?.attributes?.options||[]).map(f=>({option:f,parsed:it(f)})).filter(f=>f.parsed).sort((f,at)=>f.parsed.hours-at.parsed.hours);return h`
      <section class="panel">
        <div class="tiles">
          ${o?h`<button
                class="tile ${this._panel==="swing"||e.state==="swing"?"active":""}"
                aria-expanded=${this._panel==="swing"?"true":"false"}
                @click=${()=>this._togglePanel("swing")}
              >
                <ha-icon icon="mdi:arrow-left-right"></ha-icon>
                <span>${t.swing}</span>
                <span class="tv">${l}</span>
              </button>`:u}
          ${c?h`<button
                class="tile ${this._panel==="timer"||d?"active":""}"
                aria-expanded=${this._panel==="timer"?"true":"false"}
                @click=${()=>this._togglePanel("timer")}
              >
                <ha-icon icon="mdi:timer-outline"></ha-icon>
                <span>${t.timer}</span>
                <span class="tv">${p}</span>
              </button>`:u}
          ${a?h`<button
                class="tile ${g?"active":""}"
                aria-pressed=${g?"true":"false"}
                @click=${()=>this._toggleLight()}
              >
                <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
                <span>${t.led}</span>
                <span class="tv">${g?t.on:t.off_txt}</span>
              </button>`:u}
        </div>
        ${this._panel==="swing"&&m.length?h`<div class="options">
              ${m.map(f=>h`<button
                  class="opt ${e.state===f?"active":""}"
                  @click=${()=>this._selectOption("swing",f)}
                >
                  ${f==="swing"?t.swing_chip:`${f}\xB0`}
                </button>`)}
            </div>`:u}
        ${this._panel==="timer"&&_.length?h`<div class="options">
              ${_.map(f=>h`<button
                  class="opt ${r.state===f.option?"active":""}"
                  @click=${()=>this._selectOption("timer",f.option)}
                >
                  ${f.parsed.fromCancel?t.timer_off:B(f.parsed.hours)}
                </button>`)}
            </div>`:u}
      </section>
    `}_renderBanners(t){let e=this._state("fault"),r=this._state("filter_alarm"),s=[];return e&&b(e.state)&&Number(e.state)!==0&&s.push(h`<div class="banner"><ha-icon icon="mdi:alert"></ha-icon>${t.fault} · ${e.state}</div>`),r&&!["close_filter_alarm","unknown","unavailable","0",""].includes(r.state)&&s.push(h`<div class="banner warn"><ha-icon icon="mdi:air-filter"></ha-icon>${t.filter_alarm}</div>`),s.length?h`${s}`:u}static getStubConfig(t){let e=Object.keys(t.states).filter(s=>s.startsWith("fan.")&&t.states[s].attributes?.percentage_step);return{entity:e.find(s=>t.entities?.[s]?.platform==="localtuya")||e[0]||"fan.rowenta",layout:{theme:"glass",density:"comfortable"}}}static getConfigElement(){return document.createElement(`${$}-editor`)}getCardSize(){return this._config?.layout?.density==="compact"?8:10}};customElements.get($)||customElements.define($,nt);window.customCards=window.customCards||[];window.customCards.some(n=>n.type===$)||window.customCards.push({type:$,name:st,preview:!0,description:"Tower heater / fan / purifier card for the Rowenta & SEB Eclipse 3in1 (LocalTuya).",documentationURL:"https://github.com/duartececilio/rowenta-tower-card"});console.info(`%c ${st} %c loaded`,"background:#ffb347;color:#0f141a;font-weight:700;border-radius:4px","");var Zt={entity:"Fan entity",name:"Card title",kicker:"Kicker",theme:"Theme",density:"Density",language:"Language",filter_life:"Filter life (days)"},Yt=[{name:"entity",required:!0,selector:{entity:{domain:["fan"]}}},{name:"name",selector:{text:{}}},{name:"kicker",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"glass",label:"Glass"},{value:"ha",label:"Home Assistant theme"}]}}},{name:"density",selector:{select:{mode:"dropdown",options:[{value:"comfortable",label:"Comfortable"},{value:"compact",label:"Compact"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (Home Assistant)"},{value:"en",label:"English"},{value:"pt",label:"Portugu\xEAs"}]}}},{name:"filter_life",selector:{number:{min:1,max:365,step:1,mode:"box"}}}],ot=class extends v{static properties={hass:{attribute:!1},lovelace:{attribute:!1},_config:{state:!0}};setConfig(t){this._config={...t}}get _data(){return{entity:this._config.entity||"",name:this._config.name||"",kicker:this._config.kicker||"",theme:this._config.layout?.theme||"glass",density:this._config.layout?.density||"comfortable",language:this._config.language||"auto",filter_life:this._config.filter_life??90}}render(){return h`
      <ha-form
        .hass=${this.hass}
        .data=${this._data}
        .schema=${Yt}
        .computeLabel=${t=>Zt[t.name]||t.name}
        @value-changed=${this._changed}
      ></ha-form>
    `}_changed(t){t.stopPropagation();let e=t.detail.value,r={...this._config,entity:e.entity};e.name?r.name=e.name:delete r.name,e.kicker?r.kicker=e.kicker:delete r.kicker,r.layout={theme:e.theme,density:e.density},e.language&&e.language!=="auto"?r.language=e.language:delete r.language,e.filter_life?r.filter_life=Number(e.filter_life):delete r.filter_life,this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}};customElements.get(`${$}-editor`)||customElements.define(`${$}-editor`,ot);
