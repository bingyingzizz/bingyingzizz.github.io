# imp.linear-hom-operations · implication · draft translation

def.linear-map + def.vector-space ⇒ prop.linear-hom-operations

Checking linearity pointwise and then fixing each factor of the composition in turn

Take $a,b,c\in K$ and linear maps $S,T:V\to W$, and put $L=aS+bT$. For $x,y\in V$,
$$L(cx+y)=a(cS(x)+S(y))+b(cT(x)+T(y))=cL(x)+L(y).$$
Here we have used the commutativity of multiplication of scalars, so $L$ is again linear. The zero map is the additive identity, and $-T$ is the additive inverse of $T$. Each vector space axiom reduces pointwise to the corresponding identity in $W$.

> continued in proofs/imp.linear-hom-operations.en.2.md
