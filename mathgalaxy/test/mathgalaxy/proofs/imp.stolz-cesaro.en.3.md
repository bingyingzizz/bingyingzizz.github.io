# imp.stolz-cesaro · implication · draft translation

- $L$ is finite: for $\varepsilon>0$ take $N$ such that $\alpha=L-\varepsilon$ and $\beta=L+\varepsilon$ can be used when $k\ge N$. Hence $|x_n/y_n-L|\le\varepsilon$ whenever $n\ge N$, so $x_n/y_n\to L$.
- $L=+\infty$: for any real number $M$ take $N$ so the lower bound $\alpha=M+1$ holds when $k\ge N$. Thus $x_n/y_n\ge M+1>M$ whenever $n\ge N$.
- $L=-\infty$: replace $x_n$ by $-x_n$ to reduce to the preceding case.

**$*/\infty$ form.** Fix $n=N$ and take $m$ sufficiently large that $y_m>0$. Divide (1) by $y_m$ and rearrange:

$$\alpha\Bigl(1-\frac{y_N}{y_m}\Bigr)+\frac{x_N}{y_m}\le\frac{x_m}{y_m}\le\beta\Bigl(1-\frac{y_N}{y_m}\Bigr)+\frac{x_N}{y_m}.$$

> continued in proofs/imp.stolz-cesaro.en.4.md
