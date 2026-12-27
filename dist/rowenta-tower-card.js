/*! rowenta-tower-card v1.0.0 - Tower heater / purifier card for Rowenta & SEB Eclipse 3in1 */
var H=globalThis,q=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),dt=new WeakMap,M=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(q&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=dt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&dt.set(e,t))}return t}toString(){return this.cssText}},pt=s=>new M(typeof s=="string"?s:s+"",void 0,V),G=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((r,i,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[n+1],s[0]);return new M(e,s,V)},ht=(s,t)=>{if(q)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=H.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,s.appendChild(r)}},K=q?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return pt(e)})(s):s;var{is:Ht,defineProperty:qt,getOwnPropertyDescriptor:Bt,getOwnPropertyNames:It,getOwnPropertySymbols:jt,getPrototypeOf:Ft}=Object,B=globalThis,ut=B.trustedTypes,Wt=ut?ut.emptyScript:"",Vt=B.reactiveElementPolyfillSupport,N=(s,t)=>s,J={toAttribute(s,t){switch(t){case Boolean:s=s?Wt:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},mt=(s,t)=>!Ht(s,t),ft={attribute:!0,type:String,converter:J,reflect:!1,useDefault:!1,hasChanged:mt};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ft){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&qt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:n}=Bt(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let l=i?.call(this);n?.call(this,a),this.requestUpdate(t,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ft}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let t=Ft(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let e=this.properties,r=[...It(e),...jt(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(K(i))}else t!==void 0&&e.push(K(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ht(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:J).toAttribute(e,r.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=r.getPropertyOptions(i),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:J;this._$Em=i;let l=a.fromAttribute(e,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,r,i=!1,n){if(t!==void 0){let a=this.constructor;if(i===!1&&(n=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??mt)(n,e)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:n},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,n]of r){let{wrapped:a}=n,l=this[i];a!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[N("elementProperties")]=new Map,$[N("finalized")]=new Map,Vt?.({ReactiveElement:$}),(B.reactiveElementVersions??=[]).push("2.1.2");var rt=globalThis,gt=s=>s,I=rt.trustedTypes,_t=I?I.createPolicy("lit-html",{createHTML:s=>s}):void 0,wt="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,At="?"+A,Gt=`<${At}>`,E=document,O=()=>E.createComment(""),U=s=>s===null||typeof s!="object"&&typeof s!="function",it=Array.isArray,Kt=s=>it(s)||typeof s?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bt=/-->/g,vt=/>/g,k=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xt=/'/g,$t=/"/g,kt=/^(?:script|style|textarea|title)$/i,st=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),u=st(1),pe=st(2),he=st(3),C=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),yt=new WeakMap,S=E.createTreeWalker(E,129);function St(s,t){if(!it(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return _t!==void 0?_t.createHTML(t):t}var Jt=(s,t)=>{let e=s.length-1,r=[],i,n=t===2?"<svg>":t===3?"<math>":"",a=L;for(let l=0;l<e;l++){let o=s[l],d,h,p=-1,c=0;for(;c<o.length&&(a.lastIndex=c,h=a.exec(o),h!==null);)c=a.lastIndex,a===L?h[1]==="!--"?a=bt:h[1]!==void 0?a=vt:h[2]!==void 0?(kt.test(h[2])&&(i=RegExp("</"+h[2],"g")),a=k):h[3]!==void 0&&(a=k):a===k?h[0]===">"?(a=i??L,p=-1):h[1]===void 0?p=-2:(p=a.lastIndex-h[2].length,d=h[1],a=h[3]===void 0?k:h[3]==='"'?$t:xt):a===$t||a===xt?a=k:a===bt||a===vt?a=L:(a=k,i=void 0);let f=a===k&&s[l+1].startsWith("/>")?" ":"";n+=a===L?o+Gt:p>=0?(r.push(d),o.slice(0,p)+wt+o.slice(p)+A+f):o+A+(p===-2?l:f)}return[St(s,n+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},z=class s{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let n=0,a=0,l=t.length-1,o=this.parts,[d,h]=Jt(t,e);if(this.el=s.createElement(d,r),S.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=S.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(wt)){let c=h[a++],f=i.getAttribute(p).split(A),_=/([.?@])?(.*)/.exec(c);o.push({type:1,index:n,name:_[2],strings:f,ctor:_[1]==="."?Y:_[1]==="?"?Z:_[1]==="@"?tt:T}),i.removeAttribute(p)}else p.startsWith(A)&&(o.push({type:6,index:n}),i.removeAttribute(p));if(kt.test(i.tagName)){let p=i.textContent.split(A),c=p.length-1;if(c>0){i.textContent=I?I.emptyScript:"";for(let f=0;f<c;f++)i.append(p[f],O()),S.nextNode(),o.push({type:2,index:++n});i.append(p[c],O())}}}else if(i.nodeType===8)if(i.data===At)o.push({type:2,index:n});else{let p=-1;for(;(p=i.data.indexOf(A,p+1))!==-1;)o.push({type:7,index:n}),p+=A.length-1}n++}}static createElement(t,e){let r=E.createElement("template");return r.innerHTML=t,r}};function P(s,t,e=s,r){if(t===C)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,n=U(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(s),i._$AT(s,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=P(s,i._$AS(s,t.values),i,r)),t}var X=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??E).importNode(e,!0);S.currentNode=i;let n=S.nextNode(),a=0,l=0,o=r[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new D(n,n.nextSibling,this,t):o.type===1?d=new o.ctor(n,o.name,o.strings,this,t):o.type===6&&(d=new et(n,this,t)),this._$AV.push(d),o=r[++l]}a!==o?.index&&(n=S.nextNode(),a++)}return S.currentNode=E,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},D=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=P(this,t,e),U(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Kt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=z.createElement(St(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new X(i,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=yt.get(t.strings);return e===void 0&&yt.set(t.strings,e=new z(t)),e}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let n of t)i===e.length?e.push(r=new s(this.O(O()),this.O(O()),this,this.options)):r=e[i],r._$AI(n),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=gt(t).nextSibling;gt(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,n){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=m}_$AI(t,e=this,r,i){let n=this.strings,a=!1;if(n===void 0)t=P(this,t,e,0),a=!U(t)||t!==this._$AH&&t!==C,a&&(this._$AH=t);else{let l=t,o,d;for(t=n[0],o=0;o<n.length-1;o++)d=P(this,l[r+o],e,o),d===C&&(d=this._$AH[o]),a||=!U(d)||d!==this._$AH[o],d===m?t=m:t!==m&&(t+=(d??"")+n[o+1]),this._$AH[o]=d}a&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Y=class extends T{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},Z=class extends T{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},tt=class extends T{constructor(t,e,r,i,n){super(t,e,r,i,n),this.type=5}_$AI(t,e=this){if((t=P(this,t,e,0)??m)===C)return;let r=this._$AH,i=t===m&&r!==m||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==m&&(r===m||i);i&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},et=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){P(this,t)}};var Qt=rt.litHtmlPolyfillSupport;Qt?.(z,D),(rt.litHtmlVersions??=[]).push("3.3.3");var Et=(s,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let n=e?.renderBefore??null;r._$litPart$=i=new D(t.insertBefore(O(),n),n,void 0,e??{})}return i._$AI(s),i};var nt=globalThis,x=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Et(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};x._$litElement$=!0,x.finalized=!0,nt.litElementHydrateSupport?.({LitElement:x});var Xt=nt.litElementPolyfillSupport;Xt?.({LitElement:x});(nt.litElementVersions??=[]).push("4.2.2");var Ct=G`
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
`;var y="rowenta-tower-card",ot="Rowenta Tower Card",Yt={temperature:[12],setpoint:[24],speed:[102],swing:[101],timer:[18],timer_left:[19],pm25:[2],air_quality:[21],filter_days:[16],filter_alarm:[104],filter_reset:[11],fault:[22],real_speed:[103],led:[8]};var Zt={kicker:"Rowenta Eclipse 3in1",setpoint:"Definido",now:"Agora",idle:"Em espera",off:"Desligado",heating:"A aquecer",cooling:"A ventilar",level:"n\xEDvel",mode:"Modo",heat:"Aquecer",cool:"Arrefecer",speed:"Velocidade",speed_hint:"toque para ligar",actual:"Efetiva",air:"Qualidade do ar",filter:"Filtro",days_left:"dias",filter_reset:"Repor",filter_confirm:"Confirmar?",filter_done:"Filtro reposto",swing:"Oscila\xE7\xE3o",swing_chip:"Oscilar",timer:"Temporizador",timer_off:"Desligado",led:"Luz",on:"Ligado",off_txt:"Desligado",fault:"Falha do aparelho",filter_alarm:"Filtro saturado \u2014 substituir",warm:"Aquecimento",cool_mode:"Ventila\xE7\xE3o",min:"m\xEDn",max:"m\xE1x",aq:{great:"Excelente",good:"Boa",moderate:"Razo\xE1vel",poor:"Fraca",bad:"M\xE1",very_bad:"Muito m\xE1"}},te={kicker:"Rowenta Eclipse 3in1",setpoint:"Setpoint",now:"Now",idle:"Standby",off:"Off",heating:"Heating",cooling:"Cooling",level:"level",mode:"Mode",heat:"Heat",cool:"Cool",speed:"Speed",speed_hint:"tap to power on",actual:"Actual",air:"Air quality",filter:"Filter",days_left:"days left",filter_reset:"Reset",filter_confirm:"Confirm?",filter_done:"Filter reset",swing:"Swing",swing_chip:"Oscillate",timer:"Timer",timer_off:"Off",led:"Light",on:"On",off_txt:"Off",fault:"Device fault",filter_alarm:"Filter saturated \u2014 replace it",warm:"Heating",cool_mode:"Ventilation",min:"min",max:"max",aq:{great:"Great",good:"Good",moderate:"Moderate",poor:"Poor",bad:"Bad",very_bad:"Very bad"}},Rt={pt:Zt,en:te};function Pt(s,t){if(t==="pt"||t==="en")return Rt[t];let e=(s?.language||s?.config?.language||"en").toLowerCase();return Rt[e.startsWith("pt")?"pt":"en"]}var v={promise:null,data:null,at:0},ee=300*1e3;function j(){return v.data&&Date.now()-v.at<ee?v.data:null}function Tt(s){if(!s?.callWS)return Promise.resolve(j());let t=j();return t?Promise.resolve(t):(v.promise||(v.promise=s.callWS({type:"config/entity_registry/list"}).then(e=>(v.data=e,v.at=Date.now(),v.promise=null,e)).catch(()=>(v.promise=null,null))),v.promise)}var re=["great","good","moderate","poor","bad","very_bad","excellent","severe","unhealthy"];function ie(s,t,e){let r={},i=Object.entries(s?.entities||{}).filter(([,o])=>o.device_id===t).map(([o])=>o).filter(o=>s.states?.[o]),n=o=>s.states[o],a=o=>n(o).attributes||{},l=o=>`${o} ${a(o).friendly_name||""}`.toLowerCase();for(let o of i){if(o===e)continue;let d=o.split(".")[0],h=a(o);if(d==="light")r.led||(r.led=o);else if(d==="number")h.device_class==="temperature"||(h.unit_of_measurement||"").includes("C")?r.setpoint||(r.setpoint=o):r.speed||(r.speed=o);else if(d==="select"){let p=(h.options||[]).map(c=>String(c).toLowerCase());p.some(c=>c.includes("swing"))?r.swing||(r.swing=o):p.some(c=>c==="cancel"||/hour|^\d+h$/.test(c))&&(r.timer||(r.timer=o))}else d==="switch"?/reset|filter|filtro/.test(l(o))&&!r.filter_reset&&(r.filter_reset=o):d==="sensor"&&(h.device_class==="pm25"?r.pm25||(r.pm25=o):h.device_class==="temperature"?r.temperature||(r.temperature=o):/alarm|alarme/.test(l(o))?r.filter_alarm||(r.filter_alarm=o):/fault|falha|avaria/.test(l(o))?r.fault||(r.fault=o):/filter|filtro/.test(l(o))?r.filter_days||(r.filter_days=o):/countdown|time_left|timer/.test(l(o))?r.timer_left||(r.timer_left=o):/run_speed|real/.test(l(o))?r.real_speed||(r.real_speed=o):!h.unit_of_measurement&&re.includes(String(n(o).state).toLowerCase())&&(r.air_quality||(r.air_quality=o)))}return r}function Mt(s,t,e={},r=null){let i={},n=s?.entities?.[t],l=(Array.isArray(r)?r.find(c=>c.entity_id===t):null)?.device_id||n?.device_id,o=Array.isArray(r)?r.filter(c=>c.device_id===l&&s?.states?.[c.entity_id]):[],h=(s?.devices?.[l]?.identifiers||[]).map(c=>Array.isArray(c)?c[1]:c).find(c=>typeof c=="string"&&/^local_.+/.test(c)),p=h?h.replace(/^local_/,""):null;for(let c of o){let f=/_(\d+)$/.exec(c.unique_id||"");if(!f)continue;let _=Number(f[1]);for(let[g,w]of Object.entries(Yt))i[g]||w.includes(_)&&(i[g]=c.entity_id)}if(!p){let c=o.find(f=>/^local_(.+)_\d+$/.test(f.unique_id||""));c&&(p=/^local_(.+)_\d+$/.exec(c.unique_id)[1])}for(let[c,f]of Object.entries(ie(s,l,t)))i[c]||(i[c]=f);for(let[c,f]of Object.entries(e||{}))typeof f=="string"&&f.trim()&&s?.states?.[f.trim()]&&(i[c]=f.trim());return i.fan=t,{roles:i,tuyaId:p,deviceId:l}}function b(s){return s!=null&&s!==""&&!Number.isNaN(Number(s))}function Nt(s){if(!b(s))return{tone:"neutral",key:null};let t=Number(s);return t<=12?{tone:"good",key:"great"}:t<=35?{tone:"ok",key:"good"}:t<=55?{tone:"warn",key:"moderate"}:t<=150?{tone:"bad",key:"poor"}:{tone:"bad",key:"very_bad"}}function at(s){if(s==="cancel")return{hours:0,fromCancel:!0};let t=/^(\d+)\s*h/i.exec(String(s));return t?{hours:Number(t[1])}:null}function F(s){return s===1?"1h":`${s}h`}var W="manual_warm",Lt="manual_cool",R=(s,t,e)=>Math.min(e,Math.max(t,s)),lt=class extends x{static styles=Ct;static properties={_config:{state:!0},_modeWarm:{state:!0},_panel:{state:!0},_confirmReset:{state:!0},_resetDone:{state:!0},_pendingSpeed:{state:!0}};constructor(){super(),this._config={},this._hass=null,this._roles={},this._tuyaId=null,this._watched=[],this._entitiesRef=null,this._modeWarm=!0,this._panel=null,this._confirmReset=!1,this._resetDone=!1,this._pendingSpeed=null,this._speedTimer=null,this._resetTimer=null}setConfig(t){if(!t||!t.entity)throw new Error('rowenta-tower-card: "entity" (a fan entity) is required');this._config={...t},this._roles={},this._entitiesRef=null}getConfig(){return this._config}set hass(t){let e=this._hass;if(this._hass=t,!e||this._entitiesRef!==t?.entities){this.requestUpdate();return}let r=this._watched;for(let i of r)if(e.states[i]!==t.states[i]){this.requestUpdate();return}}get hass(){return this._hass}shouldUpdate(){return!!(this._hass&&this._config?.entity)}willUpdate(){this._resolve()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._resetTimer&&clearTimeout(this._resetTimer),this._speedTimer&&clearTimeout(this._speedTimer)}_resolve(){let t=this._hass;if(!t)return;let e=this._config.entity,r=this._registry||j();if(this._entitiesRef===t.entities&&this._resolvedFor===e&&this._registryRef===r)return;this._entitiesRef=t.entities,this._resolvedFor=e,this._registryRef=r,r||this._loadRegistry();let{roles:i,tuyaId:n}=Mt(t,e,this._config.entities,r);if(this._config.mode_entity&&t.states[this._config.mode_entity]&&(i.mode=this._config.mode_entity),this._roles=i,this._tuyaId=n,this._watched=[...new Set(Object.values(i))],n)try{let a=window.localStorage.getItem(`rowenta-tower-card:mode:${n}`);(a===W||a===Lt)&&(this._modeWarm=a===W)}catch{}}_loadRegistry(){this._registryPending||(this._registryPending=!0,Tt(this._hass).then(t=>{this._registryPending=!1,t&&this._registry!==t&&(this._registry=t,this._registryRef=void 0,this.requestUpdate())}).catch(()=>{this._registryPending=!1}))}get _t(){return Pt(this._hass,this._config.language)}_state(t){let e=this._roles[t];return e?this._hass.states[e]:void 0}_call(t,e,r){this._hass?.callService&&Promise.resolve(this._hass.callService(t,e,r)).catch(i=>{console.error(`rowenta-tower-card: ${t}.${e} failed`,i)})}_hasService(t,e){return!!this._hass?.services?.[t]?.[e]}_togglePower(){let t=this._state("fan");t&&(t.state==="on"?this._call("fan","turn_off",{entity_id:this._roles.fan}):this._call("fan","turn_on",{entity_id:this._roles.fan}))}_stepSetpoint(t){let e=this._state("setpoint");if(!e||!b(e.state))return;let r=Number(e.attributes.min??7),i=Number(e.attributes.max??35),n=Number(e.attributes.step??1)||1,a=R(Number(e.state)+t*n,r,i);this._call("number","set_value",{entity_id:this._roles.setpoint,value:a})}_setSpeed(t){let e=this._state("fan");if(!e)return;let r=this._speedCount(e),i=R(Math.round(t),1,r),n=Math.floor(i*100/r);this._pendingSpeed=i,this._speedTimer&&clearTimeout(this._speedTimer),this._speedTimer=setTimeout(()=>{this._pendingSpeed=null,this._speedTimer=null,this.requestUpdate()},8e3),this._call("fan","set_percentage",{entity_id:this._roles.fan,percentage:n})}_setMode(t){let e=this._t,r=t?W:Lt;if(this._roles.mode){let n=this._state("mode")?.attributes?.options?.find(a=>a.toLowerCase()===r)||r;this._call("select","select_option",{entity_id:this._roles.mode,option:n});return}if(!(!this._tuyaId||!this._hasService("localtuya","set_dp"))){this._call("localtuya","set_dp",{device_id:this._tuyaId,value:{3:r}}),this._modeWarm=t;try{window.localStorage.setItem(`rowenta-tower-card:mode:${this._tuyaId}`,r)}catch{}}}_selectOption(t,e){this._roles[t]&&(this._call("select","select_option",{entity_id:this._roles[t],option:e}),this._panel=null)}_toggleLight(){let t=this._state("led");t&&this._call("light",t.state==="on"?"turn_off":"turn_on",{entity_id:this._roles.led})}_resetFilter(){if(!this._roles.filter_reset)return;if(!this._confirmReset){this._confirmReset=!0,this._resetTimer=setTimeout(()=>{this._confirmReset=!1},4e3);return}this._confirmReset=!1,this._resetTimer&&clearTimeout(this._resetTimer);let t=this._roles.filter_reset.split(".")[0];this._call(t,"turn_on",{entity_id:this._roles.filter_reset}),this._resetDone=!0,setTimeout(()=>{this._resetDone=!1},4e3)}_togglePanel(t){this._panel=this._panel===t?null:t}_speedCount(t){let e=Number(t?.attributes?.percentage_step)||8.333333333333334;return Math.max(2,Math.round(100/e))}_modeIsWarm(){if(this._roles.mode){let t=this._state("mode");if(t&&!["unknown","unavailable"].includes(t.state))return t.state.toLowerCase()===W}return this._modeWarm}_dialFraction(t,e,r){if(!b(t))return 0;let i=r-e||1;return R((Number(t)-e)/i,0,1)}_swingLabel(t,e){if(!t)return"\u2014";let r=t.state;return r==="swing"?e.swing_chip:r==="cancel swing"||r==="cancel"?e.off_txt:["unknown","unavailable"].includes(r)?"\u2014":`${r}\xB0`}_timerLabel(t,e,r){let i=b(e?.state)?Number(e.state):0;if(t&&t.state&&!["cancel","unknown","unavailable"].includes(t.state)){let n=at(t.state);return n?F(n.hours):t.state}return i>0?F(Math.round(i)):r.timer_off}render(){if(!this._hass)return u``;let e=this._t,r=this._roles,i=this._state("fan");if(!i)return u`<ha-card class="theme-glass"><div class="wrap">${e.fault}: ${this._config.entity}</div></ha-card>`;let n=i.state==="on",a=this._speedCount(i),l=Number(i.attributes?.percentage),o=Number.isFinite(l)?Math.round(l/(100/a)):null;this._pendingSpeed!==null&&o===this._pendingSpeed&&(this._pendingSpeed=null,this._speedTimer&&clearTimeout(this._speedTimer),this._speedTimer=null);let d=this._pendingSpeed??o,h=this._state("setpoint"),p=Number(h?.attributes?.min??7),c=Number(h?.attributes?.max??35),f=b(h?.state)?Number(h.state):null,_=this._state("temperature"),g=b(_?.state)?Number(_.state):null,w=this._modeIsWarm(),Ot={accent:n&&w?"warm":n?"cool":"off",frac:this._dialFraction(f,p,c)};this.toggleAttribute("off",!n),this.toggleAttribute("cool",n&&!w);let Ut=this._config.name||this._stripName(i.attributes?.friendly_name)||"Rowenta",zt=this._config.kicker||e.kicker,Dt=n?u`${w?e.heating:e.cooling}${d?u` · ${e.level} <b>${d}</b>`:m}`:u`${i.state==="unavailable"?"unavailable":e.off}`;return u`
      <ha-card class="theme-${this._config.layout?.theme==="ha"?"ha":"glass"}">
        <div class="wrap ${n?"on":""} ${this._config.layout?.density==="compact"?"compact":""}">
          ${this._renderHeader(e,zt,Ut,Dt,g)}
          ${this._renderDial(e,Ot,f,g,p,c)} ${this._renderPowerRow(e)}
          ${this._renderModes(e,w,n)} ${this._renderSpeed(e,i,d,a,n)}
          ${this._renderAir(e)} ${this._renderControls(e)} ${this._renderBanners(e)}
        </div>
      </ha-card>
    `}_stripName(t){return t?String(t).replace(/\s+(fan|ventilador|fan\s*\d*)$/i,"").trim():""}_renderHeader(t,e,r,i,n){return u`
      <div class="header">
        <div>
          <div class="kicker">${e}</div>
          <h1 class="title">${r}</h1>
          <div class="status"><span class="dot"></span><span>${i}</span></div>
        </div>
        ${n!==null?u`<div class="badge"><ha-icon icon="mdi:thermometer"></ha-icon>${n.toFixed(1)} °C</div>`:m}
      </div>
    `}_renderDial(t,e,r,i,n,a){let o=2*Math.PI*78,h=o*.75,p=h*e.frac,c=[0,.25,.5,.75,1].map(f=>{let _=(135+270*f)*(Math.PI/180),g=60;return{x:100+g*Math.cos(_),y:100+g*Math.sin(_),here:Math.abs(f-e.frac)<.06}});return u`
      <div class="hero">
        <div class="dial-wrap">
          <svg class="dial" viewBox="0 0 200 200" role="img" aria-label=${t.setpoint}>
            <defs>
              <linearGradient id="rtc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--rtc-accent)" />
                <stop offset="100%" stop-color="var(--rtc-accent-2)" />
              </linearGradient>
            </defs>
            <text class="scale-text" x="24" y="172" text-anchor="middle">${n}°</text>
            <text class="scale-text" x="176" y="172" text-anchor="middle">${a}°</text>
            <circle
              class="track"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${h} ${o}`}
            ></circle>
            <circle
              class="progress"
              cx="100"
              cy="100"
              r=${78}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${p} ${o}`}
            ></circle>
            ${c.map(f=>u`<circle class="tick ${f.here?"here":""}" cx=${f.x} cy=${f.y} r="2.2"></circle>`)}
          </svg>
          <div class="hub">
            <div class="setpoint">${r!==null?Math.round(r):"--"}<span class="deg">°</span></div>
            <div class="hub-label">${t.setpoint}</div>
          </div>
        </div>
      </div>
    `}_renderPowerRow(t){let r=this._state("fan")?.state==="on",i=this._state("setpoint"),n=b(i?.state)?Number(i.state):null,a=Number(i?.attributes?.min??7),l=Number(i?.attributes?.max??35),o=n!==null&&this._hass?.services?.number?.set_value!==void 0&&!!this._roles.setpoint;return u`
      <div class="power-row">
        <button
          class="round step"
          aria-label="${t.setpoint} −"
          ?disabled=${!o||n<=a}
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
          ?disabled=${!o||n>=l}
          @click=${()=>this._stepSetpoint(1)}
        >
          +
        </button>
      </div>
    `}_renderModes(t,e,r){return!!this._roles.mode||this._tuyaId&&this._hasService("localtuya","set_dp")?u`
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
    `:m}_renderSpeed(t,e,r,i,n){if(!e.attributes?.percentage_step&&r===null)return m;let a=this._state("real_speed"),l=b(a?.state)?Number(a.state):null,o=Array.from({length:i},(d,h)=>h+1);return u`
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">${t.speed}</span>
          <span class="panel-value">
            ${r!==null?u`<b>${r}</b> / ${i}`:"\u2014"}
            ${n&&l!==null?u` · ${t.actual} <b>${l}</b>`:m}
          </span>
        </div>
        <div
          class="segs"
          role="slider"
          tabindex="0"
          aria-label=${t.speed}
          aria-valuemin="1"
          aria-valuemax=${i}
          aria-valuenow=${r??0}
          aria-valuetext=${r?`${r} / ${i}`:""}
          aria-disabled="false"
          title=${n?"":t.speed_hint}
          @keydown=${d=>this._segKey(d,r??1,i)}
        >
          ${o.map(d=>{let h=r!==null&&d<=r;return u`<div
                class="seg ${h?"on":""} ${r===d?"here":""}"
                data-level=${d}
                @pointerdown=${p=>this._segPointer(p,i)}
              ></div>`})}
        </div>
        <div class="ticks">
          <span>1</span>
          ${n||this._pendingSpeed!==null?m:u`<span class="hint">${t.speed_hint}</span>`}
          <span>${i}</span>
        </div>
      </section>
    `}_levelFromPointer(t,e){let r=e.querySelectorAll(".seg"),i=1,n=1/0;for(let a of r){let l=a.getBoundingClientRect(),o=Math.abs(t-(l.left+l.width/2));o<n&&(n=o,i=Number(a.dataset.level))}return i}_segPointer(t,e){t.preventDefault();let r=t.currentTarget.parentElement||t.currentTarget,i=0,n=o=>{let d=this._levelFromPointer(o,r);d!==i&&(i=d,this._setSpeed(d))},a=o=>n(o.clientX),l=()=>{window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",l)};window.addEventListener("pointermove",a),window.addEventListener("pointerup",l),n(t.clientX)}_segKey(t,e,r){let i=null;(t.key==="ArrowRight"||t.key==="ArrowUp")&&(i=R(e+1,1,r)),(t.key==="ArrowLeft"||t.key==="ArrowDown")&&(i=R(e-1,1,r)),i!==null&&(t.preventDefault(),this._setSpeed(i))}_renderAir(t){let e=this._state("pm25"),r=this._state("air_quality"),i=this._state("filter_days"),n=Number(this._config.filter_life??90)||90;if(!e&&!i)return m;let a=b(e?.state)?Number(e.state):null,l=Nt(a),o=r?.state?.toLowerCase?.(),d=t.aq[o]||(o&&!["unknown","unavailable"].includes(o)?r.state:null),h=a===null?0:R(100-a/100*100,4,100),p=b(i?.state)?Number(i.state):null,c=p===null?0:R(p/n*100,2,100);return u`
      <section class="panel">
        <div class="split">
          <div>
            <div class="stat-label">${t.air}</div>
            <div class="stat-value">${a!==null?Math.round(a):"\u2014"}<small>µg/m³</small></div>
            <div class="mini-row">
              ${d?u`<span class="pill ${l.tone}">${d}</span>`:u`<span></span>`}
            </div>
            <div class="mini-bar"><i style=${`width:${h}%`}></i></div>
          </div>
          <div>
            <div class="stat-label">${t.filter}</div>
            <div class="stat-value">${p!==null?Math.round(p):"\u2014"}<small>${t.days_left}</small></div>
            <div class="mini-row">
              ${this._roles.filter_reset?u`<button
                    class="link-btn ${this._confirmReset?"confirm":""}"
                    @click=${()=>this._resetFilter()}
                  >
                    ${this._resetDone?t.filter_done:this._confirmReset?t.filter_confirm:t.filter_reset}
                  </button>`:u`<span></span>`}
            </div>
            <div class="mini-bar filter-bar ${c<20?"low":""}">
              <i style=${`width:${c}%`}></i>
            </div>
          </div>
        </div>
      </section>
    `}_renderControls(t){let e=this._state("swing"),r=this._state("timer"),i=this._state("timer_left"),n=this._state("led"),a=!!e,l=!!r,o=!!n;if(!a&&!l&&!o)return m;let d=this._swingLabel(e,t),h=this._timerLabel(r,i,t),p=h!==t.timer_off,c=n?.state==="on",f=(e?.attributes?.options||[]).filter(g=>["30","60","90","swing"].includes(g)),_=(r?.attributes?.options||[]).map(g=>({option:g,parsed:at(g)})).filter(g=>g.parsed).sort((g,w)=>g.parsed.hours-w.parsed.hours);return u`
      <section class="panel">
        <div class="tiles">
          ${a?u`<button
                class="tile ${this._panel==="swing"||e.state==="swing"?"active":""}"
                aria-expanded=${this._panel==="swing"?"true":"false"}
                @click=${()=>this._togglePanel("swing")}
              >
                <ha-icon icon="mdi:arrow-left-right"></ha-icon>
                <span>${t.swing}</span>
                <span class="tv">${d}</span>
              </button>`:m}
          ${l?u`<button
                class="tile ${this._panel==="timer"||p?"active":""}"
                aria-expanded=${this._panel==="timer"?"true":"false"}
                @click=${()=>this._togglePanel("timer")}
              >
                <ha-icon icon="mdi:timer-outline"></ha-icon>
                <span>${t.timer}</span>
                <span class="tv">${h}</span>
              </button>`:m}
          ${o?u`<button
                class="tile ${c?"active":""}"
                aria-pressed=${c?"true":"false"}
                @click=${()=>this._toggleLight()}
              >
                <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
                <span>${t.led}</span>
                <span class="tv">${c?t.on:t.off_txt}</span>
              </button>`:m}
        </div>
        ${this._panel==="swing"&&f.length?u`<div class="options">
              ${f.map(g=>u`<button
                  class="opt ${e.state===g?"active":""}"
                  @click=${()=>this._selectOption("swing",g)}
                >
                  ${g==="swing"?t.swing_chip:`${g}\xB0`}
                </button>`)}
            </div>`:m}
        ${this._panel==="timer"&&_.length?u`<div class="options">
              ${_.map(g=>u`<button
                  class="opt ${r.state===g.option?"active":""}"
                  @click=${()=>this._selectOption("timer",g.option)}
                >
                  ${g.parsed.fromCancel?t.timer_off:F(g.parsed.hours)}
                </button>`)}
            </div>`:m}
      </section>
    `}_renderBanners(t){let e=this._state("fault"),r=this._state("filter_alarm"),i=[];return e&&b(e.state)&&Number(e.state)!==0&&i.push(u`<div class="banner"><ha-icon icon="mdi:alert"></ha-icon>${t.fault} · ${e.state}</div>`),r&&!["close_filter_alarm","unknown","unavailable","0",""].includes(r.state)&&i.push(u`<div class="banner warn"><ha-icon icon="mdi:air-filter"></ha-icon>${t.filter_alarm}</div>`),i.length?u`${i}`:m}static getStubConfig(t){let e=Object.keys(t.states).filter(i=>i.startsWith("fan.")&&t.states[i].attributes?.percentage_step);return{entity:e.find(i=>t.entities?.[i]?.platform==="localtuya")||e[0]||"fan.rowenta",layout:{theme:"glass",density:"comfortable"}}}static getConfigElement(){return document.createElement(`${y}-editor`)}getCardSize(){return this._config?.layout?.density==="compact"?8:10}};customElements.get(y)||customElements.define(y,lt);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===y)||window.customCards.push({type:y,name:ot,preview:!0,description:"Tower heater / fan / purifier card for the Rowenta & SEB Eclipse 3in1 (LocalTuya).",documentationURL:"https://github.com/duartececilio/rowenta-tower-card"});console.info(`%c ${ot} %c loaded`,"background:#ffb347;color:#0f141a;font-weight:700;border-radius:4px","");var se={entity:"Fan entity",name:"Card title",kicker:"Kicker",theme:"Theme",density:"Density",language:"Language",filter_life:"Filter life (days)"},ne=[{name:"entity",required:!0,selector:{entity:{domain:["fan"]}}},{name:"name",selector:{text:{}}},{name:"kicker",selector:{text:{}}},{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"glass",label:"Glass"},{value:"ha",label:"Home Assistant theme"}]}}},{name:"density",selector:{select:{mode:"dropdown",options:[{value:"comfortable",label:"Comfortable"},{value:"compact",label:"Compact"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (Home Assistant)"},{value:"en",label:"English"},{value:"pt",label:"Portugu\xEAs"}]}}},{name:"filter_life",selector:{number:{min:1,max:365,step:1,mode:"box"}}}],ct=class extends x{static properties={hass:{attribute:!1},lovelace:{attribute:!1},_config:{state:!0}};setConfig(t){this._config={...t}}get _data(){return{entity:this._config.entity||"",name:this._config.name||"",kicker:this._config.kicker||"",theme:this._config.layout?.theme||"glass",density:this._config.layout?.density||"comfortable",language:this._config.language||"auto",filter_life:this._config.filter_life??90}}render(){return u`
      <ha-form
        .hass=${this.hass}
        .data=${this._data}
        .schema=${ne}
        .computeLabel=${t=>se[t.name]||t.name}
        @value-changed=${this._changed}
      ></ha-form>
    `}_changed(t){t.stopPropagation();let e=t.detail.value,r={...this._config,entity:e.entity};e.name?r.name=e.name:delete r.name,e.kicker?r.kicker=e.kicker:delete r.kicker,r.layout={theme:e.theme,density:e.density},e.language&&e.language!=="auto"?r.language=e.language:delete r.language,e.filter_life?r.filter_life=Number(e.filter_life):delete r.filter_life,this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}};customElements.get(`${y}-editor`)||customElements.define(`${y}-editor`,ct);
