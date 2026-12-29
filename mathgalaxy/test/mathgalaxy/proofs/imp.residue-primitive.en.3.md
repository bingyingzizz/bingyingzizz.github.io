# imp.residue-primitive · implication · draft translation

Conversely, if the residue is zero, then by `prop.residue-laurent-coefficient` the Laurent coefficient satisfies $c_{-1}=0$. Put
$$F(z)=\sum_{n\ge0}\frac{c_n(z-a)^{n+1}}{n+1}-\sum_{k\ge2}\frac{c_{-k}}{k-1}\left(\frac1{z-a}\right)^{k-1}.$$
Let $w=z-a$ and $u=1/w$. By the Laurent expansion theorem, the nonnegative-power part converges for $|w|<R$. The negative-power part converges at arbitrarily small nonzero $w$; dividing by $u^2$ gives convergence of $\sum_{k\ge2}c_{-k}u^{k-2}$ at arbitrarily large $|u|$. By the radius-of-convergence theorem the latter has infinite radius. Since termwise integration of a power series preserves its radius of convergence, the formal primitives of both parts converge in the indicat

> continued in proofs/imp.residue-primitive.en.4.md
