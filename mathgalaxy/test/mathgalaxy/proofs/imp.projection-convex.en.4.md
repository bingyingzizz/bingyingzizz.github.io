# imp.projection-convex · implication · draft translation

**(2) Variational characterization.** Let $y=P_C(x)$, so $y\in C$. For $z\in C$ and $t\in(0,1]$, we have $y+t(z-y)\in C$, so
$$d^2\le\|x-y-t(z-y)\|^2=d^2-2t\operatorname{Re}\langle x-y,z-y\rangle+t^2\|z-y\|^2 .$$
Dividing by $t>0$ gives $2\operatorname{Re}\langle x-y,z-y\rangle\le t\|z-y\|^2$; let $t\to0^+$. Conversely, suppose $y\in C$ satisfies the inequality. For $z\in C$,
$$\|x-z\|^2=\|x-y\|^2-2\operatorname{Re}\langle x-y,z-y\rangle+\|z-y\|^2\ge\|x-y\|^2,$$
so $y$ is a nearest point, and uniqueness gives $y=P_C(x)$.

> continued in proofs/imp.projection-convex.en.5.md
