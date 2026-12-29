# imp.godement-exact-direct · implication (derived) · draft translation

**Dimension shifting.** Apply `thm.derived-long-exact` to the short exact sequence above to obtain
$$\operatorname{coker}(\Gamma(X,C^q)\to\Gamma(X,Q^{q+1}))\cong H^1(X,Q^q),\qquad
H^i(X,Q^{q+1})\cong H^{i+1}(X,Q^q)\quad(i\ge1).$$
By `cor.section-functor-limits` the sections functor is left exact, so the degree-$q$ cocycles of the section complex are exactly $\Gamma(X,Q^q)$. Degree zero gives $\Gamma(X,\mathcal F)$. For $q>0$, quotienting by boundaries gives $H^1(X,Q^{q-1})$, and iterating the second isomorphism gives $H^q(X,\mathcal F)$.

This approach explicitly gives injective resolutions of each term, without using acyclicity of general flabby sheaves.

[Chinese original](./imp.godement-exact-direct.md)
