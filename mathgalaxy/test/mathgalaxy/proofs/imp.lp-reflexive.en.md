# imp.lp-reflexive · implication · draft translation

thm.riesz-representation-lp + thm.riesz-perfect-pairing ⇒ cor.lp-reflexive

Representation on both sides of the integral pairing and the natural evaluation map

Take $1<p<\infty$ and set $q=p/(p-1)$. Then $1<q<\infty$, and the conjugate exponent of $q$ is again $p$. Consider the bilinear pairing
$$B(f,g)=\int fg\,d\mu,\qquad f\in L^p,\quad g\in L^q.$$
By `thm.riesz-representation-lp`, the map $g\mapsto B(\cdot,g)$ is an isometric surjection from $L^q$ to $(L^p)^*$. Apply the same theorem to $q$; since $gf=fg$, the map $f\mapsto B(f,\cdot)$ is also an isometric surjection from $L^p$ to $(L^q)^*$. Isometry gives norming on both sides, so the pairing is nondegenerate and bounded.

> continued in proofs/imp.lp-reflexive.en.2.md
