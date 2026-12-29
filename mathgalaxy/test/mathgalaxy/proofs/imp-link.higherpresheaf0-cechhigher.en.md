# imp-link.higherpresheaf0-cechhigher · implication · draft translation

prop.higher-cohomology-presheaf-zero + prop.cech-properties + thm.sheafification + prop.left-exact-iff-R0 ⇒ prop.cech-higher-cohomology-presheaf

A presheaf with zero sheafification has zero separated reflection

Write $P = H^{n}(M)$. By `prop.higher-cohomology-presheaf-zero`, $P^{\sharp} = 0$. We have $P^{\sharp} = \widehat{H}\widehat{H}P$ by `thm.sheafification`, and $\widehat{H}P$ is separated, so the natural map $\widehat{H}P \to \widehat{H}\widehat{H}P$ is monic by `prop.cech-properties`. Thus $\widehat{H}P = 0$. Since the Čech functor is left exact, by `prop.left-exact-iff-R0`, for every $X$ we have $\check{H}^{0}(X, P) = (\widehat{H}P)(X) = 0$. $\blacksquare$

[Chinese original](./imp-link.higherpresheaf0-cechhigher.md)
