# imp.inverse-function · implication · draft translation

**Step three: solve for each small $y$ the equation $f(x) = y$.** Let $\|y\| \le r/2$.
Define $\Psi_y(x) := y + \Phi(x)$.
If $\|x\| \le r$, then $\|\Psi_y(x)\| \le \|y\| + \|\Phi(x) - \Phi(0)\| + \|\Phi(0)\| \le \frac{r}{2} + \frac{r}{2} = r$ (note $\Phi(0) = 0$), so $\Psi_y$ maps the closed ball $\overline{B}(0, r)$ into itself and is also a contraction with constant $\frac{1}{2}$.
A Cauchy sequence in Euclidean space is real Cauchy in each coordinate; by `thm.real-complete-metric` each coordinate converges. There are only finitely many coordinates, hence convergence in Euclidean distance. Then by `prop.complete-subspace` the closed ball is complete. The contraction mapping principle gives 

> continued in proofs/imp.inverse-function.en.4.md
