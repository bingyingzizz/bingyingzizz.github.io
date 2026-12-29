# imp.associated-sheaf-sections · implication · draft translation

By the adjunction isomorphism in `thm.sheafification` and `lem.yoneda`, for the inclusion functor $i$,
$$\operatorname{Hom}(X^\sharp,F)\cong\operatorname{Hom}(h_X,iF)\cong F(X).$$
Both steps are natural in $X,F$. For a finite diagram with limit in the site, at a test object $T$ apply `prop.representable-preserves-limits` to see that $\operatorname{Hom}(T,-)$ preserves that limit. By `thm.presheaf-limits-colimits`, presheaf limits are computed objectwise, so the Yoneda embedding preserves this limit. Then use left exactness of sheafification.

[Chinese original](./imp.associated-sheaf-sections.md)
