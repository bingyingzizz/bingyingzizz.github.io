# imp-link.higherpresheaf0-cechhigher · implication · reviewed translation

prop.higher-cohomology-presheaf-zero + prop.cech-properties + thm.sheafification + prop.left-exact-iff-R0 ⇒ prop.cech-higher-cohomology-presheaf

A presheaf with zero sheafification has zero separated reflection

Write $P = H^{n}(M)$. By `prop.higher-cohomology-presheaf-zero`, $P^{\sharp} = 0$. Now $P^{\sharp} = \widehat{H}\widehat{H}P$ (`thm.sheafification`), and $\widehat{H}P$ is separated, so the natural map $\widehat{H}P \to \widehat{H}\widehat{H}P$ is a monomorphism (`prop.cech-properties`). Hence $\widehat{H}P = 0$; since the Čech functor is left exact, by `prop.left-exact-iff-R0` we have, for every $X$, $\check{H}^{0}(X, P) = (\widehat{H}P)(X) = 0$. $\blacksquare$

[Chinese original](./imp-link.higherpresheaf0-cechhigher.md)
