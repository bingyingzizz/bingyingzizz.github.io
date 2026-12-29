# 五种收敛　`def.convergence-modes`　·　续页（第 2 页）
[在星图里打开](../#n=def.convergence-modes)　·　第 1 页 [nodes/def.convergence-modes.md](./def.convergence-modes.md)

## 陈述（续）
设 $f_n, f : X \to \mathbb{C}$ 可测，$X$ 带测度 $\mu$。常比较以下五种收敛。

- **一致收敛** $f_n \rightrightarrows  f$：任给误差界，都有对所有 $x\in X$ 同时适用的指标
- **几乎处处收敛** $f_n \to f$ a.e.：在某个可测零集之外逐点收敛
- **近一致收敛**：可去掉测度任意小的可测集，使余下部分上一致收敛
- **依测度收敛** $f_n \xrightarrow{\ \mu\ } f$：对每个固定的 $\delta>0$，误差大于 $\delta$ 的点集测度趋于零
- **$L^{1}$ 收敛**：$f_n,f\in L^1(\mu)$，且 $\int |f_n - f|\,d\mu \to 0$

> 续见 [nodes/def.convergence-modes.3.md](./def.convergence-modes.3.md)
