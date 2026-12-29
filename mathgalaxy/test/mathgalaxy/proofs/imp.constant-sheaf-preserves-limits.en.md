# imp.constant-sheaf-preserves-limits · implication · draft translation

thm.presheaf-limits-colimits + prop.constant-sheaf-top + thm.sheafification + def.constant-presheaf + def.constant-sheaf ⇒ prop.constant-sheaf-preserves-limits

Pointwise calculation and comparison in presheaves

For any small diagram $(E_i)$, by `thm.presheaf-limits-colimits`, presheaf limits are computed objectwise, so $(\varprojlim_i\Delta E_i)(U)=\varprojlim_i E_i$, with identity restrictions. This gives the natural isomorphism $\Delta(\varprojlim_i E_i)\cong\varprojlim_i\Delta E_i$. If the diagram is finite, left exactness of sheafification gives $a\Delta(\varprojlim_i E_i)\cong a(\varprojlim_i\Delta E_i)\cong\varprojlim_i a\Delta E_i$.

> continued in proofs/imp.constant-sheaf-preserves-limits.en.2.md
