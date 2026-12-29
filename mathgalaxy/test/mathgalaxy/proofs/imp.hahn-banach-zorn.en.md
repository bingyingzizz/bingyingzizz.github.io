# imp.hahn-banach-zorn · implication · draft translation

lem.zorn + thm.real-ordered-field + def.norm + prop.operator-norm ⇒ thm.hahn-banach

Extending to the whole space by Zorn’s lemma

Suppose $x_0\notin M$. Uniqueness of the representation $m+tx_0$ allows a linear extension for any real number $c$. To make $g(m+tx_0)=f(m)+tc$ satisfy $g\le p$, use positive homogeneity to normalize separately for positive and negative $t$. It suffices to choose

$$\sup_{m\in M}(f(m)-p(m-x_0))\le c\le\inf_{m\in M}(p(m+x_0)-f(m)).$$

> continued in proofs/imp.hahn-banach-zorn.en.2.md
