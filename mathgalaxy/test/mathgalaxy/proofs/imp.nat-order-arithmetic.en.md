# imp.nat-order-arithmetic · implication · draft translation

prop.nat-well-order + thm.nat-arith-laws + thm.induction ⇒ prop.nat-order-arithmetic

Constructing differences by induction and using them to compare sums and products

**Difference.** First use induction on $n$ to show that if $m\le n$, there is a $p$ with $m+p=n$. When $n=0$ necessarily $m=0$, so take $p=0$. Suppose the assertion holds for $n$ and $m\le S(n)$. If $m=S(n)$, take $p=0$. Otherwise $m\in S(n)=n\cup\{n\}$, meaning $m\le n$, so the inductive hypothesis supplies $m+p=n$ and then $m+S(p)=S(n)$.

> continued in proofs/imp.nat-order-arithmetic.en.2.md
