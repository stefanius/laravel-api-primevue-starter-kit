import{s as N,c as A,o as p,a,m as h,B as M,f as q,g as E,q as R,k as U,r as g,h as D,i as y,j as H,n as W,d as K,l as Z,p as J,t as Q,v as X,x as Y,y as ee,z as ne,w as l,u as s,b as d,e as te,A as oe,C as re,D as ie}from"./index-W6lA4Gaq.js";import{s as ae,a as ce,_ as P}from"./InputErrors.vue_vue_type_script_setup_true_lang-C7NSHWJn.js";import{s as se}from"./index-DI250TCV.js";import{s as de}from"./index-Cp_8S3hD.js";import{s as le}from"./index-B3zIA_Eh.js";import{_ as ue}from"./GuestAuthLayout.vue_vue_type_script_setup_true_lang-DFF8EefR.js";import"./index-B0krCl1S.js";import"./index-CTutxSZo.js";import"./ApplicationLogo-BEpY20Mw.js";import"./Container.vue_vue_type_script_setup_true_lang-Dhsfk_j0.js";var B={name:"MinusIcon",extends:N};function he(e){return fe(e)||me(e)||pe(e)||be()}function be(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function pe(e,n){if(e){if(typeof e=="string")return v(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?v(e,n):void 0}}function me(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function fe(e){if(Array.isArray(e))return v(e)}function v(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function ke(e,n,t,r,c,o){return p(),A("svg",h({width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg"},e.pti()),he(n[0]||(n[0]=[a("path",{d:"M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z",fill:"currentColor"},null,-1)])),16)}B.render=ke;var xe=`
    .p-checkbox {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('checkbox.width');
        height: dt('checkbox.height');
    }

    .p-checkbox-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: dt('checkbox.border.radius');
    }

    .p-checkbox-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: dt('checkbox.border.radius');
        border: 1px solid dt('checkbox.border.color');
        background: dt('checkbox.background');
        width: dt('checkbox.width');
        height: dt('checkbox.height');
        transition:
            background dt('checkbox.transition.duration'),
            color dt('checkbox.transition.duration'),
            border-color dt('checkbox.transition.duration'),
            box-shadow dt('checkbox.transition.duration'),
            outline-color dt('checkbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('checkbox.shadow');
    }

    .p-checkbox-icon {
        transition-duration: dt('checkbox.transition.duration');
        color: dt('checkbox.icon.color');
        font-size: dt('checkbox.icon.size');
        width: dt('checkbox.icon.size');
        height: dt('checkbox.icon.size');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        border-color: dt('checkbox.hover.border.color');
    }

    .p-checkbox-checked .p-checkbox-box {
        border-color: dt('checkbox.checked.border.color');
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked .p-checkbox-icon {
        color: dt('checkbox.icon.checked.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
        border-color: dt('checkbox.checked.hover.border.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-icon {
        color: dt('checkbox.icon.checked.hover.color');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.focus.border.color');
        box-shadow: dt('checkbox.focus.ring.shadow');
        outline: dt('checkbox.focus.ring.width') dt('checkbox.focus.ring.style') dt('checkbox.focus.ring.color');
        outline-offset: dt('checkbox.focus.ring.offset');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.checked.focus.border.color');
    }

    .p-checkbox.p-invalid > .p-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }

    .p-checkbox.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.filled.background');
    }

    .p-checkbox-checked.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked.p-variant-filled:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
    }

    .p-checkbox.p-disabled {
        opacity: 1;
    }

    .p-checkbox.p-disabled .p-checkbox-box {
        background: dt('checkbox.disabled.background');
        border-color: dt('checkbox.checked.disabled.border.color');
    }

    .p-checkbox.p-disabled .p-checkbox-box .p-checkbox-icon {
        color: dt('checkbox.icon.disabled.color');
    }

    .p-checkbox-sm,
    .p-checkbox-sm .p-checkbox-box {
        width: dt('checkbox.sm.width');
        height: dt('checkbox.sm.height');
    }

    .p-checkbox-sm .p-checkbox-icon {
        font-size: dt('checkbox.icon.sm.size');
        width: dt('checkbox.icon.sm.size');
        height: dt('checkbox.icon.sm.size');
    }

    .p-checkbox-lg,
    .p-checkbox-lg .p-checkbox-box {
        width: dt('checkbox.lg.width');
        height: dt('checkbox.lg.height');
    }

    .p-checkbox-lg .p-checkbox-icon {
        font-size: dt('checkbox.icon.lg.size');
        width: dt('checkbox.icon.lg.size');
        height: dt('checkbox.icon.lg.size');
    }
`,ge={root:function(n){var t=n.instance,r=n.props;return["p-checkbox p-component",{"p-checkbox-checked":t.checked,"p-disabled":r.disabled,"p-invalid":t.$pcCheckboxGroup?t.$pcCheckboxGroup.$invalid:t.$invalid,"p-variant-filled":t.$variant==="filled","p-checkbox-sm p-inputfield-sm":r.size==="small","p-checkbox-lg p-inputfield-lg":r.size==="large"}]},box:"p-checkbox-box",input:"p-checkbox-input",icon:"p-checkbox-icon"},ye=M.extend({name:"checkbox",style:xe,classes:ge}),ve={name:"BaseCheckbox",extends:ae,props:{value:null,binary:Boolean,indeterminate:{type:Boolean,default:!1},trueValue:{type:null,default:!0},falseValue:{type:null,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},tabindex:{type:Number,default:null},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:ye,provide:function(){return{$pcCheckbox:this,$parentInstance:this}}};function m(e){"@babel/helpers - typeof";return m=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},m(e)}function we(e,n,t){return(n=Ce(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Ce(e){var n=_e(e,"string");return m(n)=="symbol"?n:n+""}function _e(e,n){if(m(e)!="object"||!e)return e;var t=e[Symbol.toPrimitive];if(t!==void 0){var r=t.call(e,n);if(m(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Se(e){return Ae(e)||Pe(e)||Ie(e)||$e()}function $e(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ie(e,n){if(e){if(typeof e=="string")return w(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?w(e,n):void 0}}function Pe(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ae(e){if(Array.isArray(e))return w(e)}function w(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}var z={name:"Checkbox",extends:ve,inheritAttrs:!1,emits:["change","focus","blur","update:indeterminate"],inject:{$pcCheckboxGroup:{default:void 0}},data:function(){return{d_indeterminate:this.indeterminate}},watch:{indeterminate:function(n){this.d_indeterminate=n,this.updateIndeterminate()}},mounted:function(){this.updateIndeterminate()},updated:function(){this.updateIndeterminate()},methods:{getPTOptions:function(n){var t=n==="root"?this.ptmi:this.ptm;return t(n,{context:{checked:this.checked,indeterminate:this.d_indeterminate,disabled:this.disabled}})},onChange:function(n){var t=this;if(!this.disabled&&!this.readonly){var r=this.$pcCheckboxGroup?this.$pcCheckboxGroup.d_value:this.d_value,c;this.binary?c=this.d_indeterminate?this.trueValue:this.checked?this.falseValue:this.trueValue:this.checked||this.d_indeterminate?c=r.filter(function(o){return!U(o,t.value)}):c=r?[].concat(Se(r),[this.value]):[this.value],this.d_indeterminate&&(this.d_indeterminate=!1,this.$emit("update:indeterminate",this.d_indeterminate)),this.$pcCheckboxGroup?this.$pcCheckboxGroup.writeValue(c,n):this.writeValue(c,n),this.$emit("change",n)}},onFocus:function(n){this.$emit("focus",n)},onBlur:function(n){var t,r;this.$emit("blur",n),(t=(r=this.formField).onBlur)===null||t===void 0||t.call(r,n)},updateIndeterminate:function(){this.$refs.input&&(this.$refs.input.indeterminate=this.d_indeterminate)}},computed:{groupName:function(){return this.$pcCheckboxGroup?this.$pcCheckboxGroup.groupName:this.$formName},checked:function(){var n=this.$pcCheckboxGroup?this.$pcCheckboxGroup.d_value:this.d_value;return this.d_indeterminate?!1:this.binary?n===this.trueValue:R(this.value,n)},dataP:function(){return E(we({invalid:this.$invalid,checked:this.checked,disabled:this.disabled,filled:this.$variant==="filled"},this.size,this.size))}},components:{CheckIcon:q,MinusIcon:B}},Be=["data-p-checked","data-p-indeterminate","data-p-disabled","data-p"],ze=["id","value","name","checked","tabindex","disabled","readonly","required","aria-labelledby","aria-label","aria-invalid"],Te=["data-p"];function Ve(e,n,t,r,c,o){var u=g("CheckIcon"),f=g("MinusIcon");return p(),A("div",h({class:e.cx("root")},o.getPTOptions("root"),{"data-p-checked":o.checked,"data-p-indeterminate":c.d_indeterminate||void 0,"data-p-disabled":e.disabled,"data-p":o.dataP}),[a("input",h({ref:"input",id:e.inputId,type:"checkbox",class:[e.cx("input"),e.inputClass],style:e.inputStyle,value:e.value,name:o.groupName,checked:o.checked,tabindex:e.tabindex,disabled:e.disabled,readonly:e.readonly,required:e.required,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-invalid":e.invalid||void 0,onFocus:n[0]||(n[0]=function(){return o.onFocus&&o.onFocus.apply(o,arguments)}),onBlur:n[1]||(n[1]=function(){return o.onBlur&&o.onBlur.apply(o,arguments)}),onChange:n[2]||(n[2]=function(){return o.onChange&&o.onChange.apply(o,arguments)})},o.getPTOptions("input")),null,16,ze),a("div",h({class:e.cx("box")},o.getPTOptions("box"),{"data-p":o.dataP}),[D(e.$slots,"icon",{checked:o.checked,indeterminate:c.d_indeterminate,class:W(e.cx("icon")),dataP:o.dataP},function(){return[o.checked?(p(),y(u,h({key:0,class:e.cx("icon")},o.getPTOptions("icon"),{"data-p":o.dataP}),null,16,["class","data-p"])):c.d_indeterminate?(p(),y(f,h({key:1,class:e.cx("icon")},o.getPTOptions("icon"),{"data-p":o.dataP}),null,16,["class","data-p"])):H("",!0)]})],16,Te)],16,Be)}z.render=Ve;const je={class:"flex flex-col gap-2"},Fe={class:"flex flex-col gap-2"},Oe={class:"flex items-center justify-between"},Ge={class:"flex items-center justify-between"},Le={class:"flex items-center"},Ne={class:"text-center"},Je=K({__name:"Login",setup(e){const n=ie(),t=Z(),{flashMessages:r}=J(),c=Q("email-input"),{data:o,validationErrors:u,processing:f,post:T,reset:V}=X({email:"",password:"",remember:!1}),j=()=>{t.fetchCsrfCookie().then(()=>{T("/login",{onSuccess:()=>{var i;const k=(i=n.currentRoute.value.query)==null?void 0:i.redirect;k?n.push({path:k}):n.push({name:"dashboard"})},onFinish:()=>{V("password")}})})},F=Y(()=>f.value||t.fetchingCsrfToken||t.fetchingUser);return ee(()=>{c.value&&c.value.$el.focus()}),(k,i)=>{const O=le,x=de,C=g("RouterLink"),G=se,L=z;return p(),y(ue,null,ne({title:l(()=>[i[3]||(i[3]=a("div",{class:"text-center"}," Log in to your account ",-1))]),subtitle:l(()=>[i[4]||(i[4]=a("div",{class:"text-center"}," Enter your email and password below to log in ",-1))]),default:l(()=>{var _,S,$,I;return[a("form",{class:"space-y-6 sm:space-y-8",onSubmit:re(j,["prevent"])},[a("div",je,[i[5]||(i[5]=a("label",{for:"email"},"Email address",-1)),d(s(ce),{id:"email",ref:"email-input",modelValue:s(o).email,"onUpdate:modelValue":i[0]||(i[0]=b=>s(o).email=b),invalid:!!((_=s(u))!=null&&_.email),type:"email",autocomplete:"username",required:"",fluid:""},null,8,["modelValue","invalid"]),d(P,{errors:(S=s(u))==null?void 0:S.email},null,8,["errors"])]),a("div",Fe,[a("div",Oe,[i[6]||(i[6]=a("label",{for:"password"},"Password",-1)),d(C,{to:{name:"forgotPassword"}},{default:l(()=>[d(x,{class:"p-0",variant:"link",label:"Forgot your password?"})]),_:1})]),d(G,{modelValue:s(o).password,"onUpdate:modelValue":i[1]||(i[1]=b=>s(o).password=b),invalid:!!(($=s(u))!=null&&$.password),feedback:!1,inputProps:{autocomplete:"current-password"},inputId:"password",toggleMask:"",required:"",fluid:""},null,8,["modelValue","invalid"]),d(P,{errors:(I=s(u))==null?void 0:I.password},null,8,["errors"])]),a("div",null,[a("div",Ge,[a("div",Le,[d(L,{modelValue:s(o).remember,"onUpdate:modelValue":i[2]||(i[2]=b=>s(o).remember=b),class:"mr-2",inputId:"remember",binary:!0},null,8,["modelValue"]),i[7]||(i[7]=a("label",{for:"remember"},"Remember me",-1))])])]),a("div",null,[d(x,{loading:F.value,type:"submit",label:"Log in",fluid:""},null,8,["loading"])]),a("div",Ne,[i[8]||(i[8]=a("span",{class:"text-muted-color mr-1"},"Don't have an account?",-1)),d(C,{to:{name:"register"}},{default:l(()=>[d(x,{class:"p-0",variant:"link",label:"Sign up"})]),_:1})])],32)]}),_:2},[s(r).success?{name:"message",fn:l(()=>[d(O,{severity:"success",closable:!1,class:"shadow-sm"},{default:l(()=>[te(oe(s(r).success),1)]),_:1})]),key:"0"}:void 0]),1024)}}});export{Je as default};
