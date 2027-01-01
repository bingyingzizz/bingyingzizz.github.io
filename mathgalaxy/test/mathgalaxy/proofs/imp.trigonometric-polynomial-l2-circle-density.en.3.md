# imp.trigonometric-polynomial-l2-circle-density · implication · draft translation

$$\|\chi_E-u\|_2^2\le\frac1{2\pi}\int_0^{2\pi}|\chi_E-u|\,dx\le\frac1{2\pi}\int_{\mathbb R}|\chi_E-h|\,dx.$$

The function $u$ need not be continuous across the seam of the circle. For $0<\delta<\pi$ choose a continuous function $\theta_\delta:[0,2\pi]\to[0,1]$ equal to one on $[\delta,2\pi-\delta]$ and zero at the two endpoints (interpolate linearly at the ends). Then $v=\theta_\delta u$ extends to a continuous periodic function. It differs from $u$ only on the two end intervals of total length at most $2\delta$, with absolute difference at most one, so

$$\|u-v\|_2^2\le\frac{2\delta}{2\pi}.$$

> continued in proofs/imp.trigonometric-polynomial-l2-circle-density.en.4.md
