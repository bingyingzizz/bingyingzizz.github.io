# imp.squeeze · implication · draft translation

def.sequence-limit + def.function-limit ⇒ thm.squeeze

Choose a common tail and control both bounds simultaneously

**Sequence version.** Suppose $a_n \to L$ and $b_n \to L$, and $a_n \le x_n \le b_n$ whenever $n \ge N_0$. Given $\varepsilon > 0$:

1. By $a_n \to L$ there exists $N_1$ such that $|a_n - L| < \varepsilon$ whenever $n \ge N_1$; in particular $a_n > L - \varepsilon$.
2. By $b_n \to L$ there exists $N_2$ such that $b_n < L + \varepsilon$ whenever $n \ge N_2$.
3. Take $N = \max\{N_0, N_1, N_2\}$. When $n \ge N$,

$$L - \varepsilon < a_n \le x_n \le b_n < L + \varepsilon$$

that is $|x_n - L| < \varepsilon$. Hence $x_n \to L$.

> continued in proofs/imp.squeeze.en.2.md
