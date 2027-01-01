# imp.fubini-integrable · implication · draft translation

Write $f$ as $u_1-u_2+i(u_3-u_4)$, where the four terms are respectively the positive and negative parts of the real and imaginary parts. Each $u_j\le |f|$, so by `prop.integrable-domination`, all are integrable. For each $u_j$, apply `thm.tonelli` and set the inner-integral function to zero on the common set $Z$, giving everywhere finite measurable functions $G_j$. By `prop.nonnegative-integral-order` these changes do not affect the integral, so $\int_XG_j\,d\mu=\int u_j\,dm<\infty$.

> continued in proofs/imp.fubini-integrable.en.3.md
