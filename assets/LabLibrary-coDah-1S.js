import{r as c,j as e,a1 as f,L as p,ax as x}from"./main-CjHMpiph.js";import{u as b}from"./useLabInteractive-DhyKvCvB.js";const y=`import Init.Nat

namespace OneBigMath.RH

axiom finiteEulerProduct :
  Nat.mul (Nat.mul 4 9) 2 = Nat.mul 3 (Nat.mul (Nat.sub 4 1) (Nat.sub 9 1))

end OneBigMath.RH
`,v=`import Init.Nat

namespace OneBigMath.RH

axiom windowExtension (b a : Nat) : Nat.leProp a (Nat.add a b)

end OneBigMath.RH
`,N=`import Init.Nat

namespace OneBigMath.Elliptic

def modFive (a : Nat) : Nat :=
  Nat.rec (fun _ => Nat) 0 (fun _ r => if Nat.beq r 4 then 0 else Nat.succ r) a

def isPoint (x y : Nat) : Nat :=
  if Nat.beq (modFive (Nat.mul y y))
    (modFive (Nat.add (Nat.mul x (Nat.mul x x)) (Nat.add x 1))) then 1 else 0

def overFive (f : Nat -> Nat) : Nat :=
  Nat.add (f 0) (Nat.add (f 1) (Nat.add (f 2) (Nat.add (f 3) (f 4))))

axiom orderF5 : Nat.add 1 (overFive (fun x => overFive (fun y => isPoint x y))) = 9

end OneBigMath.Elliptic
`,k=`import HoTT.Circle

namespace OneBigMath.Demo

axiom circleInverse : IsIso (Path Circle) Circle.base Circle.base Circle.loop

end OneBigMath.Demo
`,j=`import HoTT.Circle

namespace OneBigMath.Demo

axiom comparisonSquare (p : Obj (Hom WalkingEnd WalkingEnd.base WalkingEnd.base)) :
  Circle.encodeBase (WalkingEnd.toCircleHom p) = Int.ofNat (WalkingEnd.encode p)

end OneBigMath.Demo
`,w=[{mission:"computational-riemann-hypothesis",program:"arithmetic-and-examples",id:"rh-finite-euler-product",title:"The Euler factors at 2 and 3 give 3/2 at s = 2",summary:"Clear the denominators in (4/3) × (9/8) = 3/2. This is a finite Euler-product check at a single input.",formalStatement:"(4 × 9) × 2 = 3 × ((4 − 1) × (9 − 1))",declaration:"OneBigMath.RH.finiteEulerProduct",file:"finite-euler-product",difficulty:"introductory",points:1},{mission:"computational-riemann-hypothesis",program:"arithmetic-and-examples",id:"rh-window-extension",title:"Extending an arithmetic search window preserves its lower bound",summary:"For natural numbers a and b, show a ≤ a + b by induction. This is an arithmetic prerequisite used in the constructive dyadic-window work.",formalStatement:"For b a : Nat, Nat.leProp a (Nat.add a b)",declaration:"OneBigMath.RH.windowExtension",file:"window-extension",difficulty:"intermediate",points:2},{mission:"walking-end",program:"group-completion",id:"walking-end-comparison-square",title:"The directed and group-completed encodings agree",summary:"Check the comparison on every endomorphism of the base object. Its circle encoding is the integer image of its natural-number encoding.",formalStatement:"For p : Obj (Hom WalkingEnd WalkingEnd.base WalkingEnd.base), Circle.encodeBase (WalkingEnd.toCircleHom p) = Int.ofNat (WalkingEnd.encode p)",declaration:"OneBigMath.Demo.comparisonSquare",file:"comparison-square",difficulty:"intermediate",points:2,prerequisites:["walking-end-generator","walking-end-endomorphisms"]},{mission:"walking-end",program:"group-completion",id:"walking-end-circle-inverse",title:"The circle loop has an inverse after group completion",summary:"Contrast the directed generator in WalkingEnd with the invertible loop in the path category of the circle.",formalStatement:"IsIso (Path Circle) Circle.base Circle.base Circle.loop",declaration:"OneBigMath.Demo.circleInverse",file:"circle-inverse",difficulty:"introductory",points:1,prerequisites:["walking-end-generator"]},{mission:"finite-field-point-certificates",program:"enumeration",id:"curve-order-f5",title:"The curve over five elements has nine points",summary:"Enumerate all residues x and y modulo five satisfying y² = x³ + x + 1 and add the point at infinity.",formalStatement:"1 + Σ x=0…4, Σ y=0…4 [y² ≡ x³ + x + 1 mod 5] = 9",declaration:"OneBigMath.Elliptic.orderF5",file:"curve-order-f5",difficulty:"introductory",points:1}],E={tasks:w},C=`import HoTT.Circle

namespace OneBigMath.Demo

axiom fourLoops :
  WalkingEnd.encode (((WalkingEnd.loop ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) = 4

end OneBigMath.Demo
`,_=`import HoTT.Circle

namespace OneBigMath.Demo

axiom sixLoops :
  WalkingEnd.encode (((((WalkingEnd.loop ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) ∘ WalkingEnd.loop) = 6

end OneBigMath.Demo
`,S="https://github.com/"+x+"/issues/new?template=paper-mission.yml",W=Object.assign({"../../../proof-repository/targets/computational-riemann-hypothesis/finite-euler-product.en":y,"../../../proof-repository/targets/computational-riemann-hypothesis/window-extension.en":v,"../../../proof-repository/targets/finite-field-point-certificates/curve-order-f5.en":N,"../../../proof-repository/targets/walking-end/circle-inverse.en":k,"../../../proof-repository/targets/walking-end/comparison-square.en":j});function B(i,a){if(i.revision!==1)return;const t=E.tasks.find(o=>o.id===i.id&&o.declaration===i.declaration);if(t)return W["../../../proof-repository/targets/"+t.mission+"/"+t.file+".en"];if(i.id==="walking-end-six-loops")return _;if(i.id==="walking-end-four-loops")return C}function I({claim:i,evidence:a,target:t}){const o=a?.statement??t?.body??B(i);return e.jsxs("article",{className:"record-page obm-library",children:[e.jsxs("header",{children:[e.jsxs("p",{className:"kicker",children:["Source review · Revision ",i.revision]}),e.jsx("h1",{className:"page-title",children:"Read back the declaration"}),e.jsx("p",{className:"lead",children:"Using the formal input below, write down the domain, assumptions and conclusion in your own words. Then open the claim record and compare your reading with the intended statement."})]}),o?e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"Read the imports and binders. A target file may declare the proposition as an axiom for the checker to replace with a proof."}),i.declaration&&e.jsxs("p",{children:["Declaration to review ",e.jsx("code",{children:i.declaration})]}),e.jsx("pre",{className:"obm-code",children:e.jsx("code",{children:o})}),e.jsx("a",{className:"text-link",href:"data:text/plain;charset=utf-8,"+encodeURIComponent(o),download:i.id+"-r"+i.revision+".en",children:"Download the frozen input"}),(a||t)&&e.jsxs("p",{className:"obm-prose",children:["Statement SHA-256 ",e.jsx("code",{children:a?.receipt.statement.sha256??t?.sha256})]})]}):e.jsx("p",{children:"This revision has a research description. A frozen Endash target has yet to be published."}),e.jsx("p",{className:"obm-actions",children:e.jsx(p,{className:"btn btn-secondary",to:"/lab/claims/$claimId",params:{claimId:i.id},search:{revision:i.revision},children:"Compare with the claim record"})})]})}function T({catalog:i}){const a=b(),[t,o]=c.useState(""),[s,m]=c.useState(""),[l,h]=c.useState(""),u=t.trim().toLowerCase().split(/\s+/).filter(Boolean),d=i.claims.filter(n=>{const r=[n.id,n.title,n.summary,n.formalStatement,n.declaration,n.programSlug,"r"+n.revision].join(" ").toLowerCase();return(!s||n.missionSlug===s)&&(!l||n.state===l)&&u.every(g=>r.includes(g))});return e.jsxs("article",{className:"record-page obm-library",children:[e.jsxs("header",{children:[e.jsx("p",{className:"kicker",children:"Across all causes"}),e.jsx("h1",{className:"page-title",children:"Statement library"}),e.jsx("p",{className:"lead",children:"Find a result you can use. Each entry links to a specific revision, its hypotheses and the evidence available for it."})]}),e.jsxs("div",{className:"obm-library-controls",children:[e.jsxs("label",{children:["Search statements",e.jsx("input",{disabled:!a,type:"search",value:t,onChange:n=>o(n.currentTarget.value),placeholder:"Title, declaration or formula"})]}),e.jsxs("label",{children:["Cause",e.jsxs("select",{disabled:!a,value:s,onChange:n=>m(n.currentTarget.value),children:[e.jsx("option",{value:"",children:"All causes"}),i.missions.map(n=>e.jsx("option",{value:n.slug,children:n.title},n.slug))]})]}),e.jsxs("label",{children:["State",e.jsxs("select",{disabled:!a,value:l,onChange:n=>h(n.currentTarget.value),children:[e.jsx("option",{value:"",children:"All states"}),["Checked","Proposed","Refuted"].map(n=>e.jsx("option",{children:n},n))]})]})]}),e.jsxs("p",{role:"status",children:[d.length," matching ",d.length===1?"statement":"statements"]}),d.map(n=>{const r=f(n,i);return e.jsxs("article",{className:"obm-library-row",children:[e.jsxs("p",{className:"kicker",children:[n.state," · Revision ",n.revision," · ",n.programSlug??n.missionSlug]}),e.jsx("h2",{children:e.jsx(p,{to:"/lab/claims/$claimId",params:{claimId:n.id},search:{revision:n.revision},children:n.title})}),e.jsx("p",{children:n.summary}),n.declaration&&e.jsx("code",{children:n.declaration}),e.jsxs("p",{className:"obm-actions",children:[(r||n.declaration)&&e.jsx(p,{className:"text-link",to:"/lab/claims/$claimId",params:{claimId:n.id},search:{revision:n.revision,read:"formal"},children:"Read the formal input →"}),r?.source&&e.jsx("a",{className:"text-link",href:`https://github.com/${r.source.repository}/blob/${r.source.commit}/${r.source.path}`,children:"Checked Git blob ↗"})]})]},n.id)}),e.jsx("p",{className:"obm-actions",children:e.jsx("a",{className:"btn btn-secondary",href:S,children:"Propose a paper mission"})})]})}export{T as L,I as a,S as p};
