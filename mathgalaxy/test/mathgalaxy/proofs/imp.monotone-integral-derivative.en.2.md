# imp.monotone-integral-derivative · implication · draft translation

Choose $a < b' < b$. For $n$ sufficiently large that $b'+\frac1n \le b$, a change of variables gives

$$\int_a^{b'} f_n = n\int_{b'}^{b'+1/n} F - n\int_a^{a+1/n} F \le F(b) - F(a),$$

since $F$ is increasing: on $[b', b'+1/n]$ we have $F \le F(b)$, and on $[a,a+1/n]$ we have $F \ge F(a)$. By Fatou's lemma,

$$\int_a^{b'} F' \le \liminf_n \int_a^{b'} f_n \le F(b) - F(a).$$

Finally let $b' \uparrow b$. By the monotone convergence theorem (`thm.mct`, using $F'\ge0$), we obtain $\int_a^b F' \le F(b)-F(a)$. $\blacksquare$

[Chinese original](./imp.monotone-integral-derivative.md)
