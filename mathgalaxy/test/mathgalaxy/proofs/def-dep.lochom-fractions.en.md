# def-dep.lochom-fractions · implication · draft translation

prop.calculus-of-fractions + def.filtered-category + def.right-calculus-of-fractions ⇒ prop.localization-hom-colim

Fraction equivalence is identification in a filtered colimit, with upper bounds from Ore and equalization from cancellation

Fix $X$. Let $J$ be the following category: objects are $w:X'\to X$ ($w\in W$), and an arrow $w'\to w$ is $u:X''\to X'$ ($w':X''\to X$, satisfying $w u=w'$). Define a functor $F:J^{\mathrm{op}}\to\mathbf{Set}$, $F(w)=\operatorname{Hom}_{\mathcal C}(X',Y)$; on $u$ take precomposition $-\circ u$. The desired colimit is $\varinjlim_{J^{\mathrm{op}}}F$.

> continued in proofs/def-dep.lochom-fractions.en.2.md
