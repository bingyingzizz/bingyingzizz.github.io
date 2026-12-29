# imp.finite-power-set-count · implication · draft translation

prop.power-set-binary-functions + thm.induction + prop.nat-well-order + def.equinumerous + def.nat-arith ⇒ cor.finite-power-set-count

Fix an element and divide maps into two classes according to the value there

In the recursion part of `thm.induction`, take initial value $1$ and rule $m\mapsto m+m$; the equations $2^0=1$ and $2^{n+1}=2^n+2^n$ determine the unique function $n\mapsto2^n$.

By `prop.nat-well-order`, membership is a strict order on the natural numbers. Thus the natural numbers $n$ satisfy $n\notin n$, and the union $n+1=n\cup\{n\}$ is disjoint.

> continued in proofs/imp.finite-power-set-count.en.2.md
