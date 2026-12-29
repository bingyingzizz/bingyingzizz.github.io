# Schwartz 空间　`def.schwartz-space`　·　说明
根 `../`

等价地：对每对 $n,k\in\mathbb N_0$ 存在常数 $C_{n,k}\ge0$（依赖于 $f,n,k$），使 $|f^{(n)}(x)|\le C_{n,k}(1+|x|)^{-k}$ 对一切 $x$ 成立。（$\implies$：$(1+|x|)^k\le 2^k(1+|x|^k)$，故 $(1+|x|)^k|f^{(n)}|\le 2^k(\sup|f^{(n)}|+\sup|x|^k|f^{(n)}|)$；反向用 $|x|^k\le(1+|x|)^k$。）

常数 $C_{n,k}$ **不能省**：不带常数的不等式 $|f^{(n)}(x)|\le(1+|x|)^{-k}$ 对 $f=10e^{-x^2}$ 在 $x=0$ 处失败（$10>1$），但 $10e^{-x^2}\in\mathcal S(\mathbb R)$。即使只考虑 $n,k\ge1$，也不能把所有常数都取成 $1$：$f=10x\,e^{-x^2}\in\mathcal S(\mathbb R)$，$f'(0)=10>1$。
