# imp.q23-runge-domain-rational · implication · draft translation

thm.runge + prop.laurent-singularity + thm.taylor-complex ⇒ prop.runge-domain-rational-approximation

Replacing poles in the unbounded component with polynomial terms

Choose $R>0$ so that $K\subset B(0,R)$. In each bounded connected component of $\mathbb C\setminus K$ choose a point $s_i\in\mathbb C\setminus\Omega$. In the unique unbounded component, choose $s_0$ satisfying $|s_0|>R+1$ (this component contains $|z|>R$). By `thm.runge`, there exists a rational function $Q$ whose only possible finite poles are these points and such that $\sup_K|f-Q|<\varepsilon/2$.

> continued in proofs/imp.q23-runge-domain-rational.en.2.md
