# imp.convolution-l1-well-defined · implication · draft translation

The inner integral is finite for almost every $x$. By `thm.fubini-tonelli`, the complex integral defines a measurable function almost everywhere; after setting it to zero on exceptional points, use `prop.integral-abs-ineq` to take absolute values and integrate, obtaining $\|f*g\|_1\le\|f\|_1\|g\|_1$.

For fixed $x$, if another pair of representatives differs only on null sets $N_f,N_g$, the integrand can change only on $N_f\cup(x-N_g)$. Reflection and translation preserve null sets, so absolute integrability and finite integral values are independent of representatives. This makes the convolution equivalence class in $L^1$ well-defined.

[Chinese original](./imp.convolution-l1-well-defined.md)
