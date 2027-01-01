# imp.riemann-lebesgue-l1 · implication · draft translation

Thus transforms of finite linear combinations of indicators of bounded intervals tend to zero. By `thm.approximation-L1`, for Lebesgue measure one can approximate in $L^1$ by simple functions whose sets are finite unions of bounded open intervals. Decompose each finite union into disjoint intervals except for finitely many endpoints; almost everywhere its indicator is a linear combination of the indicated kind.

Given $\varepsilon>0$, choose such $s$ with $\|f-s\|_1<\varepsilon/2$. By `prop.integral-abs-ineq`, for every $\xi$,

$$|\hat f(\xi)-\hat s(\xi)|\le\|f-s\|_1<\varepsilon/2.$$

For sufficiently large $|\xi|$ we have $|\hat s(\xi)|<\varepsilon/2$, hence $|\hat f(\xi)|<\varepsilon$.

[Chinese original](./imp.riemann-lebesgue-l1.md)
