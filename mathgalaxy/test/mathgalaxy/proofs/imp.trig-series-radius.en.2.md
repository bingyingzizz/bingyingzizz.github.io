# imp.trig-series-radius · implication · draft translation

We write the argument only for $\cos$; the odd-degree coefficients of $\sin$ are $(-1)^k/(2k+1)!$, and the even-degree coefficients are zero, so the estimate is exactly analogous.
The coefficients of $\cos z$ are $a_{2k} = (-1)^{k}/(2k)!$, with the remaining $a_n = 0$. For $n = 2k$, by $(2k)! = \prod_{j=1}^{2k} j \ge (k+1)^{k}$ (each of the last $k$ factors is at least $k+1$), we have
$$|a_{2k}|^{1/(2k)} = ((2k)!)^{-1/(2k)} \le (k+1)^{-1/2} \to 0.$$
Hence $\limsup_{n} |a_n|^{1/n} = 0$, and the Cauchy–Hadamard formula in `thm.convergence-radius` gives $R = 1/0 = +\infty$. For $\sin$, use $(2k+1)! \ge (k+1)^{k+1}$ analogously. Both series therefore converge absolutely throughout the complex plane. ∎

> continued in proofs/imp.trig-series-radius.en.3.md
