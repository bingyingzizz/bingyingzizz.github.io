# imp.nonnegative-integral-linearity · implication · reviewed translation

thm.simple-approximation + prop.simple-integral-props + thm.mct + prop.measurable-closure ⇒ prop.nonnegative-integral-linearity

Pass the arithmetic of simple function integrals to nonnegative integrals by monotone convergence

Take nonnegative simple function sequences $\varphi_n\uparrow f$ and $\psi_n\uparrow g$. Then $\varphi_n+\psi_n$ are also nonnegative simple functions increasing pointwise to $f+g$. By additivity for simple function integrals and monotone convergence,

$$\int(f+g)=\lim_n\int(\varphi_n+\psi_n)=\lim_n\left(\int\varphi_n+\int\psi_n\right)=\int f+\int g.$$

> continued in proofs/imp.nonnegative-integral-linearity.en.2.md
