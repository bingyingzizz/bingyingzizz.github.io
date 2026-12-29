# imp.cond-slice-topos-morphism · implication · draft translation

**Adjunction.** For a sheaf $Y$, $\operatorname{Hom}(c^*F,Y)=\operatorname{Hom}(PF,Y)$. Presheaf morphisms $\alpha:PF\to Y$ correspond bijectively to sheaf morphisms $\beta:F\to c_*Y$: $\beta_U(s)$ is the element whose components are the $\alpha_g[s]$ (for $g:S\to U$),
$$\beta_U(s)\in\operatorname{Hom}_{/X}(\underline{U},Y)=\varprojlim_{g:S\to U}Y(g),$$
Conversely, $\alpha_g[U,s]=\beta_U(s)_g$. Both directions are well-defined by naturality and mutually inverse. Hence $c^*\dashv c_*$. By `lem.yoneda`, for a representable sheaf we have $\operatorname{Hom}(c^*h_U,Y)=\operatorname{Hom}_{/X}(\underline{U},Y)$, i.e. $c^*h_U=\underline{U}$. By `thm.density`, $F$ as a pre

> continued in proofs/imp.cond-slice-topos-morphism.en.4.md
