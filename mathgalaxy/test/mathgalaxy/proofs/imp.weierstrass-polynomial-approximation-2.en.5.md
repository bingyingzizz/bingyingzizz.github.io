# imp.weierstrass-polynomial-approximation-2 · implication (derived) · draft translation

The integrand vanishes outside $[x-M,x+M]$; changing variables $t=x-u$ on this interval yields $F_d(x)=\int_{-M}^M g(t)K_d(x-t)\,\mathrm{d}t$. When $x\in[a,b]$ and $|t|\le M$, $s=x-t\in[a-M,b+M]$, so $-\pi s^2/d$ lies in a bounded closed interval. The exponential series converges everywhere on the real line. Since a power series converges uniformly on closed intervals within its interval of convergence, choose a sufficiently long partial sum, substitute it into $-\pi s^2/d$ and multiply by $d^{-1/2}$ to obtain a real-coefficient polynomial $q(s)$ satisfying, over the specified range,
$$|q(s)-K_d(s)|<\frac{\varepsilon}{2+2\int_{-M}^M|g(t)|\,\mathrm{d}t}.$$

> continued in proofs/imp.weierstrass-polynomial-approximation-2.en.6.md
