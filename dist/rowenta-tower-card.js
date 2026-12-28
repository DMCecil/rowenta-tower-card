/*! rowenta-tower-card v1.2.0 - Tower heater / purifier card for Rowenta & SEB Eclipse 3in1 */
var F=globalThis,j=F.ShadowRoot&&(F.ShadyCSS===void 0||F.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Q=Symbol(),mt=new WeakMap,L=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==Q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(j&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&mt.set(e,t))}return t}toString(){return this.cssText}},gt=n=>new L(typeof n=="string"?n:n+"",void 0,Q),X=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,i,s)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[s+1],n[0]);return new L(e,n,Q)},_t=(n,t)=>{if(j)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=F.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,n.appendChild(r)}},Y=j?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return gt(e)})(n):n;var{is:Gt,defineProperty:Jt,getOwnPropertyDescriptor:Qt,getOwnPropertyNames:Xt,getOwnPropertySymbols:Yt,getPrototypeOf:Zt}=Object,I=globalThis,bt=I.trustedTypes,te=bt?bt.emptyScript:"",ee=I.reactiveElementPolyfillSupport,N=(n,t)=>n,Z={toAttribute(n,t){switch(t){case Boolean:n=n?te:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},xt=(n,t)=>!Gt(n,t),vt={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:xt};Symbol.metadata??=Symbol("metadata"),I.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=vt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&Jt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:s}=Qt(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let l=i?.call(this);s?.call(this,a),this.requestUpdate(t,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??vt}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let t=Zt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let e=this.properties,r=[...Xt(e),...Yt(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(Y(i))}else t!==void 0&&e.push(Y(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:Z).toAttribute(e,r.type);this._$Em=t,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let s=r.getPropertyOptions(i),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Z;this._$Em=i;let l=a.fromAttribute(e,s.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,r,i=!1,s){if(t!==void 0){let a=this.constructor;if(i===!1&&(s=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??xt)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:s},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,s]of r){let{wrapped:a}=s,l=this[i];a!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,s,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[N("elementProperties")]=new Map,$[N("finalized")]=new Map,ee?.({ReactiveElement:$}),(I.reactiveElementVersions??=[]).push("2.1.2");var ot=globalThis,$t=n=>n,W=ot.trustedTypes,yt=W?W.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ct="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,Mt="?"+w,re=`<${Mt}>`,C=document,z=()=>C.createComment(""),U=n=>n===null||typeof n!="object"&&typeof n!="function",at=Array.isArray,ie=n=>at(n)||typeof n?.[Symbol.iterator]=="function",tt=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wt=/-->/g,At=/>/g,S=RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),kt=/'/g,St=/"/g,Tt=/^(?:script|style|textarea|title)$/i,lt=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),f=lt(1),$e=lt(2),ye=lt(3),M=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Et=new WeakMap,E=C.createTreeWalker(C,129);function Rt(n,t){if(!at(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return yt!==void 0?yt.createHTML(t):t}var se=(n,t)=>{let e=n.length-1,r=[],i,s=t===2?"<svg>":t===3?"<math>":"",a=O;for(let l=0;l<e;l++){let o=n[l],d,p,h=-1,c=0;for(;c<o.length&&(a.lastIndex=c,p=a.exec(o),p!==null);)c=a.lastIndex,a===O?p[1]==="!--"?a=wt:p[1]!==void 0?a=At:p[2]!==void 0?(Tt.test(p[2])&&(i=RegExp("</"+p[2],"g")),a=S):p[3]!==void 0&&(a=S):a===S?p[0]===">"?(a=i??O,h=-1):p[1]===void 0?h=-2:(h=a.lastIndex-p[2].length,d=p[1],a=p[3]===void 0?S:p[3]==='"'?St:kt):a===St||a===kt?a=S:a===wt||a===At?a=O:(a=S,i=void 0);let u=a===S&&n[l+1].startsWith("/>")?" ":"";s+=a===O?o+re:h>=0?(r.push(d),o.slice(0,h)+Ct+o.slice(h)+w+u):o+w+(h===-2?l:u)}return[Rt(n,s+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},D=class n{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let s=0,a=0,l=t.length-1,o=this.parts,[d,p]=se(t,e);if(this.el=n.createElement(d,r),E.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=E.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ct)){let c=p[a++],u=i.getAttribute(h).split(w),g=/([.?@])?(.*)/.exec(c);o.push({type:1,index:s,name:g[2],strings:u,ctor:g[1]==="."?rt:g[1]==="?"?it:g[1]==="@"?st:R}),i.removeAttribute(h)}else h.startsWith(w)&&(o.push({type:6,index:s}),i.removeAttribute(h));if(Tt.test(i.tagName)){let h=i.textContent.split(w),c=h.length-1;if(c>0){i.textContent=W?W.emptyScript:"";for(let u=0;u<c;u++)i.append(h[u],z()),E.nextNode(),o.push({type:2,index:++s});i.append(h[c],z())}}}else if(i.nodeType===8)if(i.data===Mt)o.push({type:2,index:s});else{let h=-1;for(;(h=i.data.indexOf(w,h+1))!==-1;)o.push({type:7,index:s}),h+=w.length-1}s++}}static createElement(t,e){let r=C.createElement("template");return r.innerHTML=t,r}};function T(n,t,e=n,r){if(t===M)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,s=U(t)?void 0:t._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(n),i._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=T(n,i._$AS(n,t.values),i,r)),t}var et=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??C).importNode(e,!0);E.currentNode=i;let s=E.nextNode(),a=0,l=0,o=r[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new H(s,s.nextSibling,this,t):o.type===1?d=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(d=new nt(s,this,t)),this._$AV.push(d),o=r[++l]}a!==o?.index&&(s=E.nextNode(),a++)}return E.currentNode=C,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},H=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=T(this,t,e),U(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ie(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=D.createElement(Rt(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new et(i,this),a=s.u(this.options);s.p(e),this.T(a),this._$AH=s}}_$AC(t){let e=Et.get(t.strings);return e===void 0&&Et.set(t.strings,e=new D(t)),e}k(t){at(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let s of t)i===e.length?e.push(r=new n(this.O(z()),this.O(z()),this,this.options)):r=e[i],r._$AI(s),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=$t(t).nextSibling;$t(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=m}_$AI(t,e=this,r,i){let s=this.strings,a=!1;if(s===void 0)t=T(this,t,e,0),a=!U(t)||t!==this._$AH&&t!==M,a&&(this._$AH=t);else{let l=t,o,d;for(t=s[0],o=0;o<s.length-1;o++)d=T(this,l[r+o],e,o),d===M&&(d=this._$AH[o]),a||=!U(d)||d!==this._$AH[o],d===m?t=m:t!==m&&(t+=(d??"")+s[o+1]),this._$AH[o]=d}a&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},rt=class extends R{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},it=class extends R{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},st=class extends R{constructor(t,e,r,i,s){super(t,e,r,i,s),this.type=5}_$AI(t,e=this){if((t=T(this,t,e,0)??m)===M)return;let r=this._$AH,i=t===m&&r!==m||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,s=t!==m&&(r===m||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},nt=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){T(this,t)}};var ne=ot.litHtmlPolyfillSupport;ne?.(D,H),(ot.litHtmlVersions??=[]).push("3.3.3");var Pt=(n,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let s=e?.renderBefore??null;r._$litPart$=i=new H(t.insertBefore(z(),s),s,void 0,e??{})}return i._$AI(n),i};var ct=globalThis,x=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};x._$litElement$=!0,x.finalized=!0,ct.litElementHydrateSupport?.({LitElement:x});var oe=ct.litElementPolyfillSupport;oe?.({LitElement:x});(ct.litElementVersions??=[]).push("4.2.2");var Lt=X`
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

  :host([off]) .seg {
    background: color-mix(in srgb, var(--rtc-text) 13%, transparent);
  }

  :host([off]) .seg.on {
    background: color-mix(in srgb, var(--rtc-text) 42%, transparent);
    box-shadow: none;
  }

  :host([off]) .seg.on.here {
    background: color-mix(in srgb, var(--rtc-text) 42%, transparent);
    box-shadow: none;
  }

  :host([off]) .mode.active {
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
    color: color-mix(in srgb, var(--rtc-text) 74%, transparent);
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

  .profile-pill {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3px;
    margin-top: 10px;
    padding: 3px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    background: var(--rtc-surface);
  }

  .profile-pill button {
    height: 32px;
    border: none;
    border-radius: 999px;
    background: transparent;
    color: color-mix(in srgb, var(--rtc-text) 68%, transparent);
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .profile-pill button.active {
    background: var(--rtc-soft);
    color: var(--rtc-accent-ink);
    box-shadow: inset 0 0 0 1px var(--rtc-soft-line);
  }

  .profile-pill button:focus-visible {
    outline: 2px solid var(--rtc-soft-line);
    outline-offset: 1px;
  }

  .hint-line {
    margin-top: 6px;
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: color-mix(in srgb, var(--rtc-text) 52%, transparent);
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

  .segs.disabled {
    cursor: default;
  }

  .segs.disabled .seg {
    opacity: 0.6;
  }

  .segs.disabled .seg.on,
  .segs.disabled .seg.on.here {
    background: color-mix(in srgb, var(--rtc-text) 46%, transparent);
    box-shadow: none;
  }

  .segs:focus-visible {
    outline: none;
  }

  .segs:focus-visible .seg {
    box-shadow: inset 0 0 0 1px var(--rtc-muted);
  }

  .ticks .hint {
    text-transform: none;
    letter-spacing: 0.02em;
    font-weight: 600;
    opacity: 0.8;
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

  .tiny {
    font-size: 11px;
    font-weight: 600;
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
`;var y="rowenta-tower-card",dt="Rowenta Tower Card",ae={mode:[3],temperature:[12],setpoint:[24],speed:[102],swing:[101],timer:[18],timer_left:[19],pm25:[2],air_quality:[21],filter_days:[16],filter_alarm:[104],filter_reset:[11],fault:[22],real_speed:[103],led:[8]};var le={kicker:"Rowenta Eclipse 3in1",setpoint:"Definido",now:"Agora",idle:"Em espera",off:"Desligado",heating:"A aquecer",cooling:"A ventilar",level:"n\xEDvel",mode:"Modo",heat:"Aquecer",cool:"Arrefecer",speed:"Velocidade",speed_hint:"toque para ligar",actual:"Efetiva",air:"Qualidade do ar",filter:"Filtro",days_left:"dias",filter_reset:"Repor",filter_confirm:"Confirmar?",filter_done:"Filtro reposto",swing:"Oscila\xE7\xE3o",swing_chip:"Oscilar",timer:"Temporizador",timer_off:"Desligado",led:"Luz",on:"Ligado",off_txt:"Desligado",fault:"Falha do aparelho",filter_alarm:"Filtro saturado \u2014 substituir",warm:"Aquecimento",cool_mode:"Ventila\xE7\xE3o",min:"m\xEDn",max:"m\xE1x",aq:{great:"Excelente",good:"Boa",mild:"Ligeira",medium:"Moderada",severe:"Severa",moderate:"Razo\xE1vel",poor:"Fraca",bad:"M\xE1"},modes:{manual_warm:"Aquecer",day_warm:"Conforto",night_warm:"Silencioso",manual_cool:"Ventilar",day_cool:"Inteligente",night_cool:"Noturno"},profile_manual:"Manual",temp_hint:"Temperatura s\xF3 edit\xE1vel em Aquecer (manual)",speed_hint_mode:"Velocidade s\xF3 edit\xE1vel em Ventilar (manual)",filter_used:"usadas",filter_h:"h",filter_left:"restantes",filter_of:"de"},ce={kicker:"Rowenta Eclipse 3in1",setpoint:"Setpoint",now:"Now",idle:"Standby",off:"Off",heating:"Heating",cooling:"Cooling",level:"level",mode:"Mode",heat:"Warm",cool:"Cool",speed:"Speed",speed_hint:"tap to power on",actual:"Actual",air:"Air quality",filter:"Filter",days_left:"days left",filter_reset:"Reset",filter_confirm:"Confirm?",filter_done:"Filter reset",swing:"Swing",swing_chip:"Oscillate",timer:"Timer",timer_off:"Off",led:"Light",on:"On",off_txt:"Off",fault:"Device fault",filter_alarm:"Filter saturated \u2014 replace it",warm:"Heating",cool_mode:"Ventilation",min:"min",max:"max",aq:{great:"Great",good:"Good",mild:"Mild",medium:"Moderate",severe:"Severe",moderate:"Moderate",poor:"Poor",bad:"Bad"},modes:{manual_warm:"Warm",day_warm:"Comfort",night_warm:"Silent",manual_cool:"Cool",day_cool:"Smart",night_cool:"Sleep"},profile_manual:"Manual",temp_hint:"Setpoint is editable in Warm (manual) only",speed_hint_mode:"Speed is editable in Cool (manual) only",filter_used:"used",filter_h:"h",filter_left:"left",filter_of:"of"},Nt={pt:le,en:ce};function Ot(n,t){if(t==="pt"||t==="en")return Nt[t];let e=(n?.language||n?.config?.language||"en").toLowerCase();return Nt[e.startsWith("pt")?"pt":"en"]}var v={promise:null,data:null,at:0},de=300*1e3;function V(){return v.data&&Date.now()-v.at<de?v.data:null}function zt(n){if(!n?.callWS)return Promise.resolve(V());let t=V();return t?Promise.resolve(t):(v.promise||(v.promise=n.callWS({type:"config/entity_registry/list"}).then(e=>(v.data=e,v.at=Date.now(),v.promise=null,e)).catch(()=>(v.promise=null,null))),v.promise)}var pe=["great","good","mild","medium","severe","moderate","poor","bad","unhealthy"],q={manual_warm:{warm:!0,manual:!0},day_warm:{warm:!0,manual:!1},night_warm:{warm:!0,manual:!1},manual_cool:{warm:!1,manual:!0},day_cool:{warm:!1,manual:!1},night_cool:{warm:!1,manual:!1}};function K(n){let t=String(n??"").toLowerCase();if(t in q)return t;let e=t.replace(/[^a-z0-9]/g,"");if(e in q)return e;let r=null;return/warm|heat|aquec|calor/.test(t)?r="warm":/cool|fan|vent|arref|frio/.test(t)&&(r="cool"),r?/manual/.test(t)?`manual_${r}`:/comfort|confort|smart|intel|day|dia/.test(t)?`day_${r}`:/silent|sleep|night|noit|noturn/.test(t)?`night_${r}`:`manual_${r}`:null}var he=["E1","E2","FF","P4","Eu"];function Ut(n){if(n==null||n==="")return[];let t=Number(n);if(!Number.isFinite(t)||t===0)return[];let e=[];return he.forEach((r,i)=>{t&1<<i&&e.push(r)}),e.length?e:[String(t)]}function Dt(n){switch(String(n||"").toLowerCase()){case"great":return"good";case"good":return"ok";case"mild":return"warn";case"medium":case"severe":return"bad";default:return null}}function ue(n,t,e){let r={},i=Object.entries(n?.entities||{}).filter(([,o])=>o.device_id===t).map(([o])=>o).filter(o=>n.states?.[o]),s=o=>n.states[o],a=o=>s(o).attributes||{},l=o=>`${o} ${a(o).friendly_name||""}`.toLowerCase();for(let o of i){if(o===e)continue;let d=o.split(".")[0],p=a(o);if(d==="light")r.led||(r.led=o);else if(d==="number")p.device_class==="temperature"||(p.unit_of_measurement||"").includes("C")?r.setpoint||(r.setpoint=o):r.speed||(r.speed=o);else if(d==="select"){let h=(p.options||[]).map(g=>String(g)),c=h.map(g=>g.toLowerCase()),u=h.map(g=>K(g)).filter(Boolean);c.some(g=>g.includes("swing")||/^\d+\s*°/.test(g))?r.swing||(r.swing=o):u.length>=2&&/mode|modo/.test(o)||u.length>=2?r.mode||(r.mode=o):c.some(g=>g==="cancel"||/hour|^\d+h$/.test(g))&&(r.timer||(r.timer=o))}else d==="switch"?/reset|filter|filtro/.test(l(o))&&!r.filter_reset&&(r.filter_reset=o):d==="sensor"&&(p.device_class==="pm25"?r.pm25||(r.pm25=o):p.device_class==="temperature"?r.temperature||(r.temperature=o):/alarm|alarme/.test(l(o))?r.filter_alarm||(r.filter_alarm=o):/fault|falha|avaria/.test(l(o))?r.fault||(r.fault=o):/filter|filtro/.test(l(o))?r.filter_days||(r.filter_days=o):/countdown|time_left|timer/.test(l(o))?r.timer_left||(r.timer_left=o):/run_speed|real/.test(l(o))?r.real_speed||(r.real_speed=o):!p.unit_of_measurement&&pe.includes(String(s(o).state).toLowerCase())&&(r.air_quality||(r.air_quality=o)))}return r}function Ht(n,t,e={},r=null){let i={},s=n?.entities?.[t],l=(Array.isArray(r)?r.find(c=>c.entity_id===t):null)?.device_id||s?.device_id,o=Array.isArray(r)?r.filter(c=>c.device_id===l&&n?.states?.[c.entity_id]):[],p=(n?.devices?.[l]?.identifiers||[]).map(c=>Array.isArray(c)?c[1]:c).find(c=>typeof c=="string"&&/^local_.+/.test(c)),h=p?p.replace(/^local_/,""):null;for(let c of o){let u=/_(\d+)$/.exec(c.unique_id||"");if(!u)continue;let g=Number(u[1]);for(let[_,k]of Object.entries(ae))i[_]||k.includes(g)&&(i[_]=c.entity_id)}if(!h){let c=o.find(u=>/^local_(.+)_\d+$/.test(u.unique_id||""));c&&(h=/^local_(.+)_\d+$/.exec(c.unique_id)[1])}for(let[c,u]of Object.entries(ue(n,l,t)))i[c]||(i[c]=u);for(let[c,u]of Object.entries(e||{}))typeof u=="string"&&u.trim()&&n?.states?.[u.trim()]&&(i[c]=u.trim());return i.fan=t,{roles:i,tuyaId:h,deviceId:l}}function b(n){return n!=null&&n!==""&&!Number.isNaN(Number(n))}function qt(n){if(!b(n))return{tone:"neutral",key:null};let t=Number(n);return t<=12?{tone:"good",key:"great"}:t<=35?{tone:"ok",key:"good"}:t<=55?{tone:"warn",key:"moderate"}:t<=150?{tone:"bad",key:"poor"}:{tone:"bad",key:"very_bad"}}function pt(n){if(n==="cancel")return{hours:0,fromCancel:!0};let t=/^(\d+)\s*h/i.exec(String(n));return t?{hours:Number(t[1])}:null}function G(n){return n===1?"1h":`${n}h`}var B="manual_warm",ht="manual_cool",A=(n,t,e)=>Math.min(e,Math.max(t,n)),ut=class extends x{static styles=Lt;static properties={_config:{state:!0},_modeWarm:{state:!0},_panel:{state:!0},_confirmReset:{state:!0},_resetDone:{state:!0},_pendingSpeed:{state:!0}};constructor(){super(),this._config={},this._hass=null,this._roles={},this._tuyaId=null,this._watched=[],this._entitiesRef=null,this._modeWarm=!0,this._panel=null,this._confirmReset=!1,this._resetDone=!1,this._pendingSpeed=null,this._speedTimer=null,this._resetTimer=null}setConfig(t){if(!t||!t.entity)throw new Error('rowenta-tower-card: "entity" (a fan entity) is required');this._config={...t},this._roles={},this._entitiesRef=null}getConfig(){return this._config}set hass(t){let e=this._hass;if(this._hass=t,!e||this._entitiesRef!==t?.entities){this.requestUpdate();return}let r=this._watched;for(let i of r)if(e.states[i]!==t.states[i]){this.requestUpdate();return}}get hass(){return this._hass}shouldUpdate(){return!!(this._hass&&this._config?.entity)}willUpdate(){this._resolve()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._resetTimer&&clearTimeout(this._resetTimer),this._speedTimer&&clearTimeout(this._speedTimer)}_resolve(){let t=this._hass;if(!t)return;let e=this._config.entity,r=this._registry||V();if(this._entitiesRef===t.entities&&this._resolvedFor===e&&this._registryRef===r)return;this._entitiesRef=t.entities,this._resolvedFor=e,this._registryRef=r,r||this._loadRegistry();let{roles:i,tuyaId:s}=Ht(t,e,this._config.entities,r);if(this._config.mode_entity&&t.states[this._config.mode_entity]&&(i.mode=this._config.mode_entity),this._roles=i,this._tuyaId=s,this._watched=[...new Set(Object.values(i))],s)try{let a=window.localStorage.getItem(`rowenta-tower-card:mode:${s}`);(a===B||a===ht)&&(this._modeWarm=a===B)}catch{}}_loadRegistry(){this._registryPending||(this._registryPending=!0,zt(this._hass).then(t=>{this._registryPending=!1,t&&this._registry!==t&&(this._registry=t,this._registryRef=void 0,this.requestUpdate())}).catch(()=>{this._registryPending=!1}))}get _t(){return Ot(this._hass,this._config.language)}_state(t){let e=this._roles[t];return e?this._hass.states[e]:void 0}_call(t,e,r){this._hass?.callService&&Promise.resolve(this._hass.callService(t,e,r)).catch(i=>{console.error(`rowenta-tower-card: ${t}.${e} failed`,i)})}_hasService(t,e){return!!this._hass?.services?.[t]?.[e]}_togglePower(){let t=this._state("fan");t&&(t.state==="on"?this._call("fan","turn_off",{entity_id:this._roles.fan}):this._call("fan","turn_on",{entity_id:this._roles.fan}))}_stepSetpoint(t){let e=this._state("setpoint");if(!e||!b(e.state))return;let r=Number(e.attributes.min??7),i=Number(e.attributes.max??35),s=Number(e.attributes.step??1)||1,a=A(Number(e.state)+t*s,r,i);this._call("number","set_value",{entity_id:this._roles.setpoint,value:a})}_setSpeed(t){let e=this._state("fan");if(!e)return;let r=q[this._modeKey()]||{warm:!0,manual:!0};if(!(r.manual&&!r.warm))return;let i=this._speedCount(e),s=A(Math.round(t),1,i),a=Math.floor(s*100/i);this._pendingSpeed=s,this._speedTimer&&clearTimeout(this._speedTimer),this._speedTimer=setTimeout(()=>{this._pendingSpeed=null,this._speedTimer=null,this.requestUpdate()},8e3),this._call("fan","set_percentage",{entity_id:this._roles.fan,percentage:a})}_setMode(t){if(this._roles.mode){let r=this._state("mode")?.attributes?.options||[],i=r.find(s=>K(s)===t)||r.find(s=>String(s).toLowerCase()===t)||t;this._call("select","select_option",{entity_id:this._roles.mode,option:i});return}if(!(t!==B&&t!==ht)&&!(!this._tuyaId||!this._hasService("localtuya","set_dp"))){this._call("localtuya","set_dp",{device_id:this._tuyaId,value:{3:t}}),this._modeWarm=t===B;try{window.localStorage.setItem(`rowenta-tower-card:mode:${this._tuyaId}`,t)}catch{}}}_selectOption(t,e){this._roles[t]&&(this._call("select","select_option",{entity_id:this._roles[t],option:e}),this._panel=null)}_toggleLight(){let t=this._state("led");t&&this._call("light",t.state==="on"?"turn_off":"turn_on",{entity_id:this._roles.led})}_resetFilter(){if(!this._roles.filter_reset)return;if(!this._confirmReset){this._confirmReset=!0,this._resetTimer=setTimeout(()=>{this._confirmReset=!1},4e3);return}this._confirmReset=!1,this._resetTimer&&clearTimeout(this._resetTimer);let t=this._roles.filter_reset.split(".")[0];this._call(t,"turn_on",{entity_id:this._roles.filter_reset}),this._resetDone=!0,setTimeout(()=>{this._resetDone=!1},4e3)}_togglePanel(t){this._panel=this._panel===t?null:t}_speedCount(t){let e=Number(t?.attributes?.percentage_step)||8.333333333333334;return Math.max(2,Math.round(100/e))}_modeKey(){let t=this._state("mode");if(t&&!["unknown","unavailable"].includes(t.state)){let e=K(t.state);if(e)return e}return this._modeWarm?B:ht}_dialFraction(t,e,r){if(!b(t))return 0;let i=r-e||1;return A((Number(t)-e)/i,0,1)}_swingLabel(t,e){if(!t)return"\u2014";let r=String(t.state);if(["unknown","unavailable"].includes(r))return"\u2014";let i=r.toLowerCase();return i==="cancel"||i==="off"||i==="cancel swing"?e.off_txt:i==="swing"?e.swing_chip:r.includes("\xB0")?r:`${r}\xB0`}_swingOptionLabel(t,e){let r=String(t).toLowerCase();return r==="cancel"||r==="off"||r==="cancel swing"?e.off_txt:r==="swing"?e.swing_chip:String(t).includes("\xB0")?String(t):`${t}\xB0`}_timerLabel(t,e,r){let i=b(e?.state)?Number(e.state):0;if(t&&t.state&&!["cancel","unknown","unavailable"].includes(t.state)){let s=pt(t.state);return s?G(s.hours):t.state}return i>0?G(Math.round(i)):r.timer_off}render(){if(!this._hass)return f``;let e=this._t,r=this._roles,i=this._state("fan");if(!i)return f`<ha-card class="theme-glass"><div class="wrap">${e.fault}: ${this._config.entity}</div></ha-card>`;let s=i.state==="on",a=this._speedCount(i),l=Number(i.attributes?.percentage),o=Number.isFinite(l)?Math.round(l/(100/a)):null;this._pendingSpeed!==null&&o===this._pendingSpeed&&(this._pendingSpeed=null,this._speedTimer&&clearTimeout(this._speedTimer),this._speedTimer=null);let d=this._pendingSpeed??o,p=this._state("setpoint"),h=Number(p?.attributes?.min??7),c=Number(p?.attributes?.max??35),u=b(p?.state)?Number(p.state):null,g=this._state("temperature"),_=b(g?.state)?Number(g.state):null,k=this._modeKey(),J=q[k]||{warm:!0,manual:!0},P=J.warm,Bt=P&&J.manual,Ft=!P&&J.manual,jt={accent:s&&P?"warm":s?"cool":"off",frac:this._dialFraction(u,h,c)};this.toggleAttribute("off",!s),this.toggleAttribute("cool",s&&!P);let It=this._config.name||this._stripName(i.attributes?.friendly_name)||"Rowenta",Wt=this._config.kicker||e.kicker,Vt=e.modes&&e.modes[k]||(P?e.heating:e.cooling),Kt=s?f`${Vt}${d?f` · ${e.level} <b>${d}</b>`:m}`:f`${i.state==="unavailable"?"unavailable":e.off}`;return f`
      <ha-card class="theme-${this._config.layout?.theme==="ha"?"ha":"glass"}">
        <div class="wrap ${s?"on":""} ${this._config.layout?.density==="compact"?"compact":""}">
          ${this._renderHeader(e,Wt,It,Kt,_)}
          ${this._renderDial(e,jt,u,_,h,c)} ${this._renderPowerRow(e,Bt)}
          ${this._renderModes(e,k)} ${this._renderSpeed(e,i,d,a,s,Ft)}
          ${this._renderAir(e)} ${this._renderControls(e)} ${this._renderBanners(e)}
        </div>
      </ha-card>
    `}_stripName(t){return t?String(t).replace(/\s+(fan|ventilador|fan\s*\d*)$/i,"").trim():""}_renderHeader(t,e,r,i,s){return f`
      <div class="header">
        <div>
          <div class="kicker">${e}</div>
          <h1 class="title">${r}</h1>
          <div class="status"><span class="dot"></span><span>${i}</span></div>
        </div>
        ${s!==null?f`<div class="badge"><ha-icon icon="mdi:thermometer"></ha-icon>${s.toFixed(1)} °C</div>`:m}
      </div>
    `}_renderDial(t,e,r,i,s,a){let o=2*Math.PI*78,p=o*.75,h=p*e.frac,c=[0,.25,.5,.75,1].map(u=>{let g=(135+270*u)*(Math.PI/180),_=60;return{x:100+_*Math.cos(g),y:100+_*Math.sin(g),here:Math.abs(u-e.frac)<.06}});return f`
      <div class="hero">
        <div class="dial-wrap">
          <svg class="dial" viewBox="0 0 200 200" role="img" aria-label=${t.setpoint}>
            <defs>
              <linearGradient id="rtc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--rtc-accent)" />
                <stop offset="100%" stop-color="var(--rtc-accent-2)" />
              </linearGradient>
            </defs>
            <text class="scale-text" x="24" y="172" text-anchor="middle">${s}°</text>
            <text class="scale-text" x="176" y="172" text-anchor="middle">${a}°</text>
            <circle
              class="track"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${p} ${o}`}
            ></circle>
            <circle
              class="progress"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${h} ${o}`}
            ></circle>
            ${c.map(u=>f`<circle class="tick ${u.here?"here":""}" cx=${u.x} cy=${u.y} r="2.2"></circle>`)}
          </svg>
          <div class="hub">
            <div class="setpoint">${r!==null?Math.round(r):"--"}<span class="deg">°</span></div>
            <div class="hub-label">${t.setpoint}</div>
          </div>
        </div>
      </div>
    `}_renderPowerRow(t,e=!0){let i=this._state("fan")?.state==="on",s=this._state("setpoint"),a=b(s?.state)?Number(s.state):null,l=Number(s?.attributes?.min??7),o=Number(s?.attributes?.max??35),d=e&&a!==null&&this._hass?.services?.number?.set_value!==void 0&&!!this._roles.setpoint;return f`
      <div class="power-row">
        <button
          class="round step"
          aria-label="${t.setpoint} −"
          ?disabled=${!d||a<=l}
          @click=${()=>this._stepSetpoint(-1)}
        >
          −
        </button>
        <button
          class="round power"
          aria-label="${t.on} / ${t.off_txt}"
          aria-pressed=${i?"true":"false"}
          @click=${()=>this._togglePower()}
        >
          <ha-icon icon="mdi:power"></ha-icon>
        </button>
        <button
          class="round step"
          aria-label="${t.setpoint} +"
          ?disabled=${!d||a>=o}
          @click=${()=>this._stepSetpoint(1)}
        >
          +
        </button>
      </div>
      ${!e&&this._roles.setpoint?f`<div class="hint-line">${t.temp_hint}</div>`:m}
    `}_renderModes(t,e){let r=!!this._roles.mode;if(!(r||this._tuyaId&&this._hasService("localtuya","set_dp")))return m;let s=e.endsWith("_cool")?"cool":"warm",a=e.split("_")[0],l=[["manual",t.profile_manual],["day",t.modes[`day_${s}`]],["night",t.modes[`night_${s}`]]];return f`
      <div class="modes">
        <button
          class="mode ${s==="warm"?"active":""}"
          aria-pressed=${s==="warm"?"true":"false"}
          @click=${()=>this._setMode(`${a}_warm`)}
        >
          <ha-icon icon="mdi:fire"></ha-icon>${t.heat}
        </button>
        <button
          class="mode ${s==="cool"?"active":""}"
          aria-pressed=${s==="cool"?"true":"false"}
          @click=${()=>this._setMode(`${a}_cool`)}
        >
          <ha-icon icon="mdi:snowflake"></ha-icon>${t.cool}
        </button>
      </div>
      ${r?f`<div class="profile-pill" role="group" aria-label=${t.mode}>
            ${l.map(([o,d])=>f`<button
                class=${a===o?"active":""}
                aria-pressed=${a===o?"true":"false"}
                @click=${()=>this._setMode(`${o}_${s}`)}
              >
                ${d}
              </button>`)}
          </div>`:m}
    `}_renderSpeed(t,e,r,i,s,a=!0){if(!e.attributes?.percentage_step&&r===null)return m;let l=this._state("real_speed"),o=b(l?.state)?Number(l.state):null,d=Array.from({length:i},(p,h)=>h+1);return f`
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">${t.speed}</span>
          <span class="panel-value">
            ${r!==null?f`<b>${r}</b> / ${i}`:"\u2014"}
            ${s&&o!==null?f` · ${t.actual} <b>${o}</b>`:m}
          </span>
        </div>
        <div
          class="segs ${a?"":"disabled"}"
          role="slider"
          tabindex="0"
          aria-label=${t.speed}
          aria-valuemin="1"
          aria-valuemax=${i}
          aria-valuenow=${r??0}
          aria-valuetext=${r?`${r} / ${i}`:""}
          aria-disabled=${a?"false":"true"}
          title=${a?s?"":t.speed_hint:t.speed_hint_mode}
          @keydown=${p=>this._segKey(p,r??1,i)}
        >
          ${d.map(p=>{let h=r!==null&&p<=r;return f`<div
                class="seg ${h?"on":""} ${r===p?"here":""}"
                data-level=${p}
                @pointerdown=${c=>this._segPointer(c,i)}
              ></div>`})}
        </div>
        <div class="ticks">
          <span>1</span>
          ${a&&!s&&this._pendingSpeed===null?f`<span class="hint">${t.speed_hint}</span>`:m}
          <span>${i}</span>
        </div>
        ${a?m:f`<div class="hint-line">${t.speed_hint_mode}</div>`}
      </section>
    `}_levelFromPointer(t,e){let r=e.querySelectorAll(".seg"),i=1,s=1/0;for(let a of r){let l=a.getBoundingClientRect(),o=Math.abs(t-(l.left+l.width/2));o<s&&(s=o,i=Number(a.dataset.level))}return i}_segPointer(t,e){t.preventDefault();let r=t.currentTarget.parentElement||t.currentTarget,i=0,s=o=>{let d=this._levelFromPointer(o,r);d!==i&&(i=d,this._setSpeed(d))},a=o=>s(o.clientX),l=()=>{window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",l)};window.addEventListener("pointermove",a),window.addEventListener("pointerup",l),s(t.clientX)}_segKey(t,e,r){let i=null;(t.key==="ArrowRight"||t.key==="ArrowUp")&&(i=A(e+1,1,r)),(t.key==="ArrowLeft"||t.key==="ArrowDown")&&(i=A(e-1,1,r)),i!==null&&(t.preventDefault(),this._setSpeed(i))}_renderAir(t){let e=this._state("pm25"),r=this._state("air_quality"),i=this._state("filter_days"),s=Number(this._config.filter_life??1500)||1500;if(!e&&!i)return m;let a=b(e?.state)?Number(e.state):null,l=qt(a),o=r?.state?.toLowerCase?.(),d=t.aq[o]||(o&&!["unknown","unavailable"].includes(o)?r.state:null),p=Dt(o)||l.tone,h=a===null?0:A(100-a/100*100,4,100),c=b(i?.state)?Number(i.state):null,u=c===null?null:A(s-c,0,s),g=u===null?0:A(u/s*100,2,100);return f`
      <section class="panel">
        <div class="split">
          <div>
            <div class="stat-label">${t.air}</div>
            <div class="stat-value">${a!==null?Math.round(a):"\u2014"}<small>µg/m³</small></div>
            <div class="mini-row">
              ${d?f`<span class="pill ${p}">${d}</span>`:f`<span></span>`}
            </div>
            <div class="mini-bar"><i style=${`width:${h}%`}></i></div>
          </div>
          <div>
            <div class="stat-label">${t.filter}</div>
            <div class="stat-value">${u!==null?Math.round(u):"\u2014"}<small>${t.filter_h} ${t.filter_left}</small></div>
            <div class="mini-row">
              <span class="tiny">${c!==null?`${t.filter_used} ${Math.round(c)} ${t.filter_h}`:""}</span>
              ${this._roles.filter_reset?f`<button
                    class="link-btn ${this._confirmReset?"confirm":""}"
                    @click=${()=>this._resetFilter()}
                  >
                    ${this._resetDone?t.filter_done:this._confirmReset?t.filter_confirm:t.filter_reset}
                  </button>`:m}
            </div>
            <div class="mini-bar filter-bar ${g<20?"low":""}">
              <i style=${`width:${g}%`}></i>
            </div>
          </div>
        </div>
      </section>
    `}_renderControls(t){let e=this._state("swing"),r=this._state("timer"),i=this._state("timer_left"),s=this._state("led"),a=!!e,l=!!r,o=!!s;if(!a&&!l&&!o)return m;let d=this._swingLabel(e,t),p=this._timerLabel(r,i,t),h=p!==t.timer_off,c=s?.state==="on",u=e?.attributes?.options||[],g=(r?.attributes?.options||[]).map(_=>({option:_,parsed:pt(_)})).filter(_=>_.parsed).sort((_,k)=>_.parsed.hours-k.parsed.hours);return f`
      <section class="panel">
        <div class="tiles">
          ${a?f`<button
                class="tile ${this._panel==="swing"||e.state==="swing"?"active":""}"
                aria-expanded=${this._panel==="swing"?"true":"false"}
                @click=${()=>this._togglePanel("swing")}
              >
                <ha-icon icon="mdi:arrow-left-right"></ha-icon>
                <span>${t.swing}</span>
                <span class="tv">${d}</span>
              </button>`:m}
          ${l?f`<button
                class="tile ${this._panel==="timer"||h?"active":""}"
                aria-expanded=${this._panel==="timer"?"true":"false"}
                @click=${()=>this._togglePanel("timer")}
              >
                <ha-icon icon="mdi:timer-outline"></ha-icon>
                <span>${t.timer}</span>
                <span class="tv">${p}</span>
              </button>`:m}
          ${o?f`<button
                class="tile ${c?"active":""}"
                aria-pressed=${c?"true":"false"}
                @click=${()=>this._toggleLight()}
              >
                <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
                <span>${t.led}</span>
                <span class="tv">${c?t.on:t.off_txt}</span>
              </button>`:m}
        </div>
        ${this._panel==="swing"&&u.length?f`<div class="options">
              ${u.map(_=>f`<button
                  class="opt ${e.state===_?"active":""}"
                  @click=${()=>this._selectOption("swing",_)}
                >
                  ${this._swingOptionLabel(_,t)}
                </button>`)}
            </div>`:m}
        ${this._panel==="timer"&&g.length?f`<div class="options">
              ${g.map(_=>f`<button
                  class="opt ${r.state===_.option?"active":""}"
                  @click=${()=>this._selectOption("timer",_.option)}
                >
                  ${_.parsed.fromCancel?t.timer_off:G(_.parsed.hours)}
                </button>`)}
            </div>`:m}
      </section>
    `}_renderBanners(t){let e=this._state("fault"),r=this._state("filter_alarm"),i=[];if(e&&b(e.state)&&Number(e.state)!==0){let s=Ut(e.state);i.push(f`<div class="banner"><ha-icon icon="mdi:alert"></ha-icon>${t.fault} · ${s.join(", ")||e.state}</div>`)}return r&&!["close_filter_alarm","unknown","unavailable","0",""].includes(r.state)&&i.push(f`<div class="banner warn"><ha-icon icon="mdi:air-filter"></ha-icon>${t.filter_alarm}</div>`),i.length?f`${i}`:m}static getStubConfig(t){let e=Object.keys(t.states).filter(i=>i.startsWith("fan.")&&t.states[i].attributes?.percentage_step);return{entity:e.find(i=>t.entities?.[i]?.platform==="localtuya")||e[0]||"fan.rowenta",layout:{theme:"glass",density:"comfortable"}}}static getConfigElement(){return document.createElement(`${y}-editor`)}getCardSize(){return this._config?.layout?.density==="compact"?8:10}};customElements.get(y)||customElements.define(y,ut);window.customCards=window.customCards||[];window.customCards.some(n=>n.type===y)||window.customCards.push({type:y,name:dt,preview:!0,description:"Tower heater / fan / purifier card for the Rowenta & SEB Eclipse 3in1 (LocalTuya).",documentationURL:"https://github.com/DMCecil/rowenta-tower-card"});console.info(`%c ${dt} %c loaded`,"background:#ffb347;color:#0f141a;font-weight:700;border-radius:4px","");var fe={entity:"Fan entity",name:"Card title",kicker:"Kicker",theme:"Theme",density:"Density",language:"Language",filter_life:"Filter life (days)"},me=[{name:"entity",required:!0,selector:{entity:{domain:["fan"]}}},{name:"name",selector:{text:{}}},{name:"kicker",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"glass",label:"Glass"},{value:"ha",label:"Home Assistant theme"}]}}},{name:"density",selector:{select:{mode:"dropdown",options:[{value:"comfortable",label:"Comfortable"},{value:"compact",label:"Compact"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (Home Assistant)"},{value:"en",label:"English"},{value:"pt",label:"Portugu\xEAs"}]}}},{name:"filter_life",selector:{number:{min:1,max:365,step:1,mode:"box"}}}],ft=class extends x{static properties={hass:{attribute:!1},lovelace:{attribute:!1},_config:{state:!0}};setConfig(t){this._config={...t}}get _data(){return{entity:this._config.entity||"",name:this._config.name||"",kicker:this._config.kicker||"",theme:this._config.layout?.theme||"glass",density:this._config.layout?.density||"comfortable",language:this._config.language||"auto",filter_life:this._config.filter_life??90}}render(){return f`
      <ha-form
        .hass=${this.hass}
        .data=${this._data}
        .schema=${me}
        .computeLabel=${t=>fe[t.name]||t.name}
        @value-changed=${this._changed}
      ></ha-form>
    `}_changed(t){t.stopPropagation();let e=t.detail.value,r={...this._config,entity:e.entity};e.name?r.name=e.name:delete r.name,e.kicker?r.kicker=e.kicker:delete r.kicker,r.layout={theme:e.theme,density:e.density},e.language&&e.language!=="auto"?r.language=e.language:delete r.language,e.filter_life?r.filter_life=Number(e.filter_life):delete r.filter_life,this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}};customElements.get(`${y}-editor`)||customElements.define(`${y}-editor`,ft);
