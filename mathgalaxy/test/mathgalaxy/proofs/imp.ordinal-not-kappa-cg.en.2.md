# imp.ordinal-not-kappa-cg · implication · draft translation

**Compact Hausdorffness.** Suppose $\alpha<\beta\le\lambda$. By `prop.ordinal-successor-limit`, $\alpha+1\le\beta$, so $[0,\alpha+1)=[0,\alpha]$ and $(\alpha,\lambda]$ are disjoint open sets separating the points. Given an open cover of $X$, suppose some $[0,a]$ cannot be covered by finitely many members, and take the least such $a$. A singleton $[0,0]$ is covered by one member, so $a>0$. Take a member containing $a$, say $V$. By `prop.order-topology-basis` there is $b<a$ with $(b,a]\subseteq V$. By minimality $[0,b]$ has a finite subcover; adding $V$ covers $[0,a]$, a contradiction. Take $a=\lambda$ to see $X$ is compact.

> continued in proofs/imp.ordinal-not-kappa-cg.en.3.md
