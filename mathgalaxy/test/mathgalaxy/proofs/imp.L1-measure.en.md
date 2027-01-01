# imp.L1-measure · implication · reviewed translation

def.convergence-modes + def.convergence-in-measure + prop.markov-integral + def.lp-norm ⇒ prop.L1-implies-measure

Markov's inequality $\implies L^{1}$ convergence implies convergence in measure

Apply `prop.markov-integral`.
Take $g = |f_n - f|$. Given $\delta > 0$,

$$\mu(\{|f_n - f| > \delta\}) \le (1/\delta)\cdot\int |f_n - f| d\mu \to 0$$

(The last step is exactly the definition of $L^{1}$ convergence.) Then for arbitrary $\varepsilon > 0$ choose $n$ sufficiently large. ∎

[Chinese original](./imp.L1-measure.md)
