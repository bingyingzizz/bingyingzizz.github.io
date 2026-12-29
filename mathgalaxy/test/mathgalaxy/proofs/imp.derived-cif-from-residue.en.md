# imp.derived-cif-from-residue · implication (derived) · reviewed translation

thm.residue + thm.riemann-removable + thm.cauchy-goursat + prop.winding-integral ⇒ thm.cauchy-integral-formula

Recovering both integral formulas from residues and holomorphic difference quotients

In both cases put $h(\zeta)=(f(\zeta)-f(z))/(\zeta-z)$. It has finite limit $f^\prime(z)$ at $z$ and hence extends holomorphically by the removable singularity theorem. Thus
$$\frac{f(\zeta)}{\zeta-z}=\frac{f(z)}{\zeta-z}+h(\zeta).$$
If $f(z)\ne0$ the left side has a simple pole at $z$ with residue $f(z)$. If $f(z)=0$ the singularity is removable and the residue is still $f(z)=0$.

> continued in proofs/imp.derived-cif-from-residue.en.2.md
