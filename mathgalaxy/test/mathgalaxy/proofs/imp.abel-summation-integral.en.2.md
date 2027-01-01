# imp.abel-summation-integral · implication · draft translation

If $N=0$, both sides vanish. For $N\ge1$, put $A_j=\sum_{k=1}^j c_k$ and $t_{N+1}=b$. On $(t_j,t_{j+1})$, $A(t)=A_j$; on the first interval $(a,t_1)$, $A(t)=0$. By `thm.ftc-riemann-part2` and additivity over intervals (`prop.integral-linear`) (apply to real and imaginary parts separately for complex values),
$$\int_a^b A(t)f'(t)\,\mathrm dt=\sum_{j=1}^{N}A_j\bigl(f(t_{j+1})-f(t_j)\bigr).$$
Using the weights $b_j=f(t_j)$ in `lem.abel-summation`,
$$\sum_{j=1}^{N}c_j f(t_j)=A_N f(t_N)-\sum_{j=1}^{N-1}A_j\bigl(f(t_{j+1})-f(t_j)\bigr).$$
Include the last interval integral $A_N(f(b)-f(t_N))$ in the sum on the right and replace the first term by $A_N f(b)=A(b)f(b)$, giving the result

> continued in proofs/imp.abel-summation-integral.en.3.md
