# imp.rearrangement-2 · implication (derived) · reviewed translation

By `def.complex`, for either $u_j=\operatorname{Re}a_j$ or $u_j=\operatorname{Im}a_j$ set $u_j^\pm=\max\{\pm u_j,0\}$, so $0\le u_j^\pm\le |a_j|$. By `thm.comparison-test`, both nonnegative series $\sum u_j^\pm$ converge, and by the preceding paragraph their respective sums are unchanged by rearrangement. Subtracting them via `thm.series-linearity` yields $\sum u_{\sigma(j)}=\sum u_j$.

Thus the real parts of the original and rearranged partial sums tend to the same number, and so do the imaginary parts. By the modulus formula $|x+iy|=\sqrt{x^2+y^2}$ both sequences of partial sums tend to the same complex number. Real sequences are the case of identically zero imaginary part.

[Chinese original](./imp.rearrangement-2.md)
