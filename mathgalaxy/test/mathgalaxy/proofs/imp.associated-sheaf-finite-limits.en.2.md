# imp.associated-sheaf-finite-limits · implication · draft translation

The associated-sheaf functor is the composite of the Yoneda embedding $h$ and the sheafification functor $a$. Let a finite diagram $D:I\to\mathcal C$ have limit $X$. At any test object $T$, `prop.representable-preserves-limits` gives preservation of that limit by $\operatorname{Hom}(T,-)$. By `thm.presheaf-limits-colimits`, limits of presheaves are computed objectwise, so $h_X\cong\lim_I h_{D(i)}$. This comparison is induced by the limit cone. By preservation of finite limits by sheafification in `thm.sheafification`,

$$X^\sharp=a(h_X)\cong a(\lim_I h_{D(i)})\cong\lim_I a(h_{D(i)})=\lim_I D^\sharp.$$

> continued in proofs/imp.associated-sheaf-finite-limits.en.3.md
