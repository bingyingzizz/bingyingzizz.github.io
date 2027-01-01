# 全纯函数列的导数收敛　`thm.holomorphic-derivative-convergence`　·　续页（第 2 页）
[在星图里打开](../#n=thm.holomorphic-derivative-convergence)　·　第 1 页 [nodes/thm.holomorphic-derivative-convergence.md](./thm.holomorphic-derivative-convergence.md)

## 陈述（续）
设 $f_k$ 在区域 $\Omega$ 上全纯，在每个紧集 $K\subset\Omega$ 上一致收敛于 $f$。则 $f$ 全纯，且对每个整数 $m\ge1$，$f_k^{(m)}\to f^{(m)}$ 在每个紧集上一致收敛。具体地，对非空紧集 $K$ 取 $r>0$ 使闭 $r$-邻域 $L=\{\zeta:\operatorname{dist}(\zeta,K)\le r\}$ 包含于 $\Omega$，则

$$\sup_{z\in K}|f_k^{(m)}(z)-f^{(m)}(z)|\le\frac{m!}{r^m}\sup_{\zeta\in L}|f_k(\zeta)-f(\zeta)|.$$

特别地，全纯函数级数若在每个紧集上一致收敛，则可逐项任意阶求导，所得导数级数也在每个紧集上一致收敛。

> 续见 [nodes/thm.holomorphic-derivative-convergence.3.md](./thm.holomorphic-derivative-convergence.3.md)
