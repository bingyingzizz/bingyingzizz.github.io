# imp.fa-bounded-inverse · implication · draft translation

thm.open-mapping-banach + def.bounded-operator ⇒ thm.bounded-inverse

Open mapping theorem $\implies$ boundedness of the inverse

The inverse of a bijective linear operator $u$ is again linear. By the open mapping theorem, $u$ is an open map, so for every open set $U\subseteq E$, $(u^{-1})^{-1}(U)=u(U)$ is open in $F$, and the inverse is continuous.

More explicitly, the same theorem gives $c>0$ such that $cB_F\subseteq u(B_E)$, using closed unit balls. For $y\ne0$, take $x\in B_E$ satisfying $u(x)=cy/\|y\|$. By injectivity and linearity, $u^{-1}y=(\|y\|/c)x$, so $\|u^{-1}y\|\le\|y\|/c$. The same bound holds when $y=0$, giving the conclusion by the definition of a bounded linear operator.

> continued in proofs/imp.fa-bounded-inverse.en.2.md
