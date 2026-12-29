# imp.polynomial-residue-pd · implication · draft translation

**Construct the resolution.** Define $i(c)=(-yc,xc)$ and $d(a,b)=xa+yb$, and consider

$$0\longrightarrow R\xrightarrow{i} R^2\xrightarrow{d}R\xrightarrow{q}K\longrightarrow0.$$

Clearly $d i=0$, the image of $d$ is $\ker q=\mathfrak m$, and $i$ is injective because $xc=0$ implies $c=0$. If $xa+yb=0$, substitute $x=0$ to get $yb(0,y)=0$, hence $b(0,y)=0$. Expanding in powers of $x$ allows us to write $b=xc$. Substituting and cancelling $x$ gives $a=-yc$, so $\ker d=\operatorname{im}i$. This is a free resolution. By `prop.projective-module-summand`, free modules are projective, so by the definition of projective dimension, $\operatorname{pd}_R K\le2$.

> continued in proofs/imp.polynomial-residue-pd.en.3.md
