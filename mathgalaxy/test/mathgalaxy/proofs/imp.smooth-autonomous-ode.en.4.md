# imp.smooth-autonomous-ode · implication · draft translation

**Dependence on initial values.** The operator is smooth on an open neighborhood in the curve space, since uniform Taylor estimates on compact balls give derivatives of all orders by pointwise differentiation followed by integration. Let $z_a$ be the fixed point; then $\|z_{a+h}-z_a\|_\infty\le\|h\|/(1-\varepsilon L)$. Subtract the two fixed-point equations and expand to first order, with remainder $o(\|h\|)$, obtaining
$$(I-D_z\Phi)(z_{a+h}-z_a)=D_a\Phi\,h+o(\|h\|),$$
where all derivatives are evaluated at $(a,z_a)$. Since $\|D_z\Phi\|\le\varepsilon L<1$, by `thm.neumann-series` we may multiply on the left by the bounded inverse to obtain $Dz_a=(I-D_z\Phi)^{-1}D_a\Phi$. To see that i

> continued in proofs/imp.smooth-autonomous-ode.en.5.md
