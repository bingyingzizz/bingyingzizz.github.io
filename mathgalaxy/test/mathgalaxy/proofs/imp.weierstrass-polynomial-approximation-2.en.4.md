# imp.weierstrass-polynomial-approximation-2 · implication (derived) · draft translation

For $d>0$ set $K_d(u)=d^{-1/2}e^{-\pi u^2/d}$, $F_d(x)=\int_{\mathbb R}g(x-u)K_d(u)\,\mathrm{d}u$. Given $\varepsilon>0$, choose $\delta>0$ so that when $|u|<\delta$, $|g(x-u)-g(x)|<\varepsilon/4$ for every $x$. The Gaussian kernel is nonnegative and has integral $1$. Express the difference as an integral, splitting estimates into $|u|<\delta$ and $|u|\ge\delta$:
$$|F_d(x)-g(x)|\le\varepsilon/4+2\sup|g|\int_{|u|\ge\delta}K_d(u)\,\mathrm{d}u.$$
When $d\downarrow0$, the tail integral tends to zero, so fix $d$ making the right-hand side less than $\varepsilon/2$.

> continued in proofs/imp.weierstrass-polynomial-approximation-2.en.5.md
