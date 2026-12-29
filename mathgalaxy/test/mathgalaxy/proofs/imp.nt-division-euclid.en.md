# imp.nt-division-euclid · implication · reviewed translation

thm.int-division + prop.integer-divisibility-laws + prop.nat-well-order + prop.wellorder-descent + thm.induction ⇒ thm.euclid-algorithm

The Euclidean algorithm by repeated division with strictly decreasing remainders

**$b=0$.** Here $\gcd(a,0)=|a|$ since $a\ne0$, and the algorithm returns immediately.

**$b\ne0$.** Put $r_{-1}=|a|$ and $r_0=|b|>0$. Repeated division with remainder (`thm.int-division`) gives $r_{i-1}=q_ir_i+r_{i+1}$ with $0\le r_{i+1}<r_i$ until we reach $0$.

**Termination.** The strictly decreasing sequence $r_0>r_1>\cdots\ge0$ of nonnegative integers cannot continue indefinitely by well-ordering of $\mathbb{N}$. Thus for some $n$ we have $r_{n+1}=0$ and $r_n>0$.

> continued in proofs/imp.nt-division-euclid.en.2.md
