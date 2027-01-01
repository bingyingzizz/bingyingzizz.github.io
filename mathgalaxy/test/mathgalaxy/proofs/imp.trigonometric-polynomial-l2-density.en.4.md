# imp.trigonometric-polynomial-l2-density · implication · draft translation

**Approximation by continuous periodic functions.** Choose pairwise disjoint short arcs around each partition point, identifying $0$ and $2\pi$ as one partition point. Interpolate linearly along arc length between the two endpoint values of the step function on each arc, retaining $s$ outside the arcs, to obtain a continuous periodic function $g$. Since $|g|\le M$, if the total arc length is $\ell$, then $\|g-s\|^2\le4M^2\ell/(2\pi)$. Taking $\ell$ small enough and then using `thm.minkowski` makes $\|f-g\|$ arbitrarily small. In the complex case, approximate the real and imaginary parts separately and combine with the same inequality.

> continued in proofs/imp.trigonometric-polynomial-l2-density.en.5.md
