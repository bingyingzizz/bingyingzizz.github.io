# imp.rational-gap · implication · draft translation

prop.nat-well-order + def.bound + thm.rat-ordered-field + prop.order-rules ⇒ ex.rational-gap

Improving a rational upper bound and ruling out equality by a least-denominator argument

We have $1\in A$, and $2$ is an upper bound. If $A$ had a supremum in $\mathbb Q$, say $s$ (see `def.bound`), then $1\le s\le 2$. Set
$$t=\frac{2s+2}{s+2},\qquad t-s=\frac{2-s^2}{s+2},\qquad t^2-2=\frac{2(s^2-2)}{(s+2)^2}.$$
If $s^2<2$, then $t>s$ and $t\in A$, contradicting the upper-bound property. If $s^2>2$, then $0<t<s$ and $t^2>2$. By `prop.order-rules`, every $q\ge t$ satisfies $q^2\ge t^2>2$, so $t$ is a smaller upper bound.

> continued in proofs/imp.rational-gap.en.2.md
