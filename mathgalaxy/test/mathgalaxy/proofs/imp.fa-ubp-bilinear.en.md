# imp.fa-ubp-bilinear · implication · draft translation

thm.ubp + prop.operator-norm + thm.linear-continuous-bounded + def.bilinear-map ⇒ thm.bilinear-jointly-continuous

Uniform boundedness principle $\implies$ joint continuity of separately continuous bilinear maps

Put $T_x=B(x,\cdot)\in B(F,G)$. Every $y\in F$ satisfies $\sup_{\|x\|\le1}\|T_xy\|=\|B(\cdot,y)\|<\infty$. Since $F$ is complete, the uniform boundedness principle gives $C=1+\sup_{\|x\|\le1}\|T_x\|<\infty$. Normalizing any nonzero $x$ yields $\|B(x,y)\|\le C\|x\|\|y\|$, which also holds when $x=0$.

> continued in proofs/imp.fa-ubp-bilinear.en.2.md
