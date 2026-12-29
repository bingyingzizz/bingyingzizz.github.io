# imp.torsion-submodule-quotient · implication · draft translation

def.torsion-submodule + def.torsion-free-module + def.int-domain + def.submodule + def.module-hom + prop.quotient-module-universal ⇒ prop.torsion-submodule-quotient

Multiplying the nonzero scalars that annihilate the individual elements

Write $T=M_{\mathrm{tors}}$.

**Submodule.** $1\cdot0=0$, so $0\in T$. Let $m,n\in T$, and choose nonzero $r,s\in R$ with $rm=0$ and $sn=0$. Since $R$ is an integral domain, $rs\ne0$, and
$$rs(m+n)=s(rm)+r(sn)=0.$$
Thus $m+n\in T$. For any $a\in R$ we have $r(am)=a(rm)=0$, so $am\in T$. Taking $a=-1$ shows that $T$ is closed under negation, so $T$ is a submodule.

> continued in proofs/imp.torsion-submodule-quotient.en.2.md
