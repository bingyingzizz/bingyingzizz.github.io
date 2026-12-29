# Stolz–Cesàro theorem　`thm.stolz-cesaro`
English entry · root `../`
[in graph](../#n=thm.stolz-cesaro)　·　[Chinese page (authoritative)](./thm.stolz-cesaro.md)

Example: $x_n=H_n=1+1/2+\cdots+1/n$, $y_n=\log n$; then $\Delta x_n=1/(n+1)$, $\Delta y_n=\log((n+1)/n)\sim1/n$, so $H_n/\log n\to1$.

The theorem assumes convergence of the difference ratios; convergence of the quotient sequence does not imply it. Take $x_n=(-1)^n$ and $y_n=n$. Then $x_n/y_n\to0$ but the difference ratio alternates between $2$ and $-2$.

Monotonicity of $y_n$ cannot be omitted. For $k\ge2$ take

$$x_{2k}=k,\quad x_{2k+1}=0,\qquad y_{2k}=k,\quad y_{2k+1}=k^3.$$

Then $y_n\to+\infty$ and the even-step and odd-step difference ratios are

$$\frac{-k}{k^3-k}\to0,\qquad \frac{k+1}{k+1-k^3}\to0,$$

> continued in nodes/thm.stolz-cesaro.en.4.md
