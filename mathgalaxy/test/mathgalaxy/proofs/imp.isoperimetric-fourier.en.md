# imp.isoperimetric-fourier · implication · draft translation

prop.integration-by-parts + cor.fourier-parseval-riemann + def.derivative + lem.planar-divergence-c1 + prop.unit-speed-parametrization ⇒ thm.isoperimetric-fourier

Apply Parseval's identity to the coordinate functions

Let $a_n,b_n$ be the Fourier coefficients of $x,y$. By `prop.integration-by-parts` periodicity cancels the endpoint terms, hence the coefficients of $x',y'$ are $ina_n,inb_n$. By `cor.fourier-parseval-riemann` and the arc length condition,
$$\sum_n n^2\bigl(|a_n|^2+|b_n|^2\bigr)=1.$$
By the polarized Parseval identity, i.e. subtracting Parseval applied to $f\pm g$ and $f\pm ig$, $A$ equals $\pi$ times $\bigl|i\sum_n n(a_n\overline{b_n}-b_n\overline{a_n})\bigr|$.

> continued in proofs/imp.isoperimetric-fourier.en.2.md
