# imp.absolute-implies · implication · reviewed translation

**Complex case.** Write $a_n=x_n+iy_n$ with $x_n,y_n\in\mathbb{R}$. The modulus formula gives $|x_n|\le |a_n|$ and $|y_n|\le |a_n|$. By comparison $\sum |x_n|$ and $\sum |y_n|$ converge. By the real case proved above $\sum x_n$ and $\sum y_n$ converge to $x$ and $y$ respectively.
Put $X_N=\sum_{n=1}^{N}x_n$ and $Y_N=\sum_{n=1}^{N}y_n$. The complex partial sums $S_N=X_N+iY_N$ satisfy $|S_N-(x+iy)|\le |X_N-x|+|Y_N-y|\to0$, so $\sum a_n=x+iy$.
The finite triangle inequality for complex numbers gives $|S_N|\le\sum_{n=1}^{N}|a_n|$. Applying the triangle inequality in both orders gives $\big||S_N|-|x+iy|\big|\le |S_N-(x+iy)|$, proving continuity of the modulus. Taking limits in the fin

> continued in proofs/imp.absolute-implies.en.4.md
