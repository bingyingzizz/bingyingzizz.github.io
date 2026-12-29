# imp.dirichlet-kernel-partial-sum · implication · draft translation

By `prop.riemann-product` the product in the coefficient integral is integrable. Substitute and interchange the finite sum and integral:
$$S_Nf(x)=\frac1{2\pi}\int_0^{2\pi} f(s)D_N(x-s)\,ds.$$
Put $t=x-s$. Reflection and translation preserve subinterval lengths and reverse the order of a partition, so tagged Riemann sums correspond and the integral becomes that of $f(x-t)D_N(t)$ on $[x-2\pi,x]$. The integrand has period $2\pi$. Translate the interval by whole periods, then translate the portion extending beyond $[-\pi,\pi]$ back to the other end, preserving the integral. Finally subtract $f(x)$ times the kernel's average.

[Chinese original](./imp.dirichlet-kernel-partial-sum.md)
