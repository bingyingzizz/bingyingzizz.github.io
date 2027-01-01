# imp.q20-prufer-realizations-divisible · implication · reviewed translation

For a given element and $n = p^{s} u$ ($p \nmid u$), the element comes from some stage $\mathbb{Z}/p^{k}$. If $x=a/p^k+\mathbb Z$, at stage $k+s$ take $z=a/p^{k+s}+\mathbb Z$, so that $p^s z=x$; by `thm.bezout`, $u$ is invertible modulo $p^{k+s}$, and multiplying $z$ by this inverse gives the required preimage under multiplication by $n$.

By `thm.pid-injective-divisible`, it is an injective module over the integers.

[Chinese original](./imp.q20-prufer-realizations-divisible.md)
