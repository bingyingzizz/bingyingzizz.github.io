# imp.bounded-operators-banach-proof · implication · draft translation

def.bounded-operator + prop.operator-norm + def.banach-space + def.norm + def.complete ⇒ thm.bounded-operators-banach

Constructing the limit operator pointwise, then passing uniform estimates to the limit

Let $(u_k)$ be a Cauchy sequence in $B(E,F)$. For each $x\in E$,
$$\lVert u_kx-u_lx\rVert\le\lVert u_k-u_l\rVert\,\lVert x\rVert ,$$
so $(u_kx)$ is a Cauchy sequence in $F$. Since $F$ is complete, define $ux=\lim_k u_kx$.

Linearity of $u$: $u(\lambda x+\mu y)=\lim_k(\lambda u_kx+\mu u_ky)=\lambda ux+\mu uy$.

> continued in proofs/imp.bounded-operators-banach-proof.en.2.md
