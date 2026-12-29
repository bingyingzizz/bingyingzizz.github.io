# imp.sheaf-filtered-colimits-exact · implication · draft translation

prop.site-properties + thm.sheafification + prop.cech-properties + prop.filtered-exact + thm.presheaf-limits-colimits ⇒ prop.sheaf-filtered-colimits-exact

Commuting filtered colimits with finite limits in sets and then sheafifying

Write $a$ for sheafification and $\iota$ for the inclusion of sheaves into presheaves. By `thm.sheafification`, $a$ is left adjoint to $\iota$, preserves finite limits, and satisfies $a\iota\cong\mathrm{id}$. Preservation of finite limits also follows by applying the left exact Čech construction twice (see `prop.cech-properties`, part 1).

By `prop.site-properties`, limits of sheaves are computed pointwise, and colimits are obtained by sheafifying presheaf colimits.

> continued in proofs/imp.sheaf-filtered-colimits-exact.en.2.md
