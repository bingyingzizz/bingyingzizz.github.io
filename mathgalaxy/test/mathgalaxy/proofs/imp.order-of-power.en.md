# imp.order-of-power · implication · reviewed translation

prop.cyclic-model + thm.bezout + def.euler-phi ⇒ prop.order-of-power

Cancel the greatest common divisor of the exponent and the order

Set $d=\gcd(n,k)$ and write $n=dn_0,\ k=dk_0$. By the relation between a cyclic subgroup and the order of its generator, $(g^k)^m=e$ if and only if $n\mid km$, or equivalently $n_0\mid k_0m$. Since $\gcd(n_0,k_0)=1$, Bézout’s identity for integers gives $u,v$ such that $un_0+vk_0=1$. Multiplying by $m$ shows that $n_0\mid k_0m$ implies $n_0\mid m$, and the converse is immediate. The least positive exponent is therefore $n_0$.

> continued in proofs/imp.order-of-power.en.2.md
