# imp.spivak-divergence-theorem · implication · draft translation

In dimension zero both the vector field and divergence are zero, and the boundary is empty. Now suppose $n\ge1$. Put $\omega=\iota_X\mathrm dV_g$. By the characterization of divergence using exterior differentiation,
$$\mathrm d\omega=(\operatorname{div}_g X)\,\mathrm dV_g.$$
This is a globally smooth $(n-1)$-form; $M$ is compact and oriented, so the compact-support and boundary assumptions of `thm.stokes` are satisfied. Thus
$$\int_M(\operatorname{div}_gX)\mathrm dV_g=\int_M\mathrm d\omega=\int_{\partial M}i^*\omega,$$
where $i:\partial M\hookrightarrow M$ is the inclusion.

> continued in proofs/imp.spivak-divergence-theorem.en.3.md
