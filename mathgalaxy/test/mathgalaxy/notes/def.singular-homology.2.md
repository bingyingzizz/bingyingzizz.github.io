# 奇异同调群　`def.singular-homology`　·　说明
根 `../`

⚠️ **与 `def.singular-chain`（流形上的方块链）不是一回事**：那里的基是 $c : [0, 1]^{k} \to M$（方块），这里基是 $\sigma : \Delta^{p} \to X$（单纯形）。用方块模型计算通常的奇异同调，须先模去退化方块生成的子复形。例如在单点空间，若不取商，则各次都有一个常值方块，且所有边界映射为零。两种模型的**边界公式不同**，不能把两者的 $\partial$ 混用。

例如奇异二单形是从闭三角形到 $X$ 的连续映射，允许整条边甚至整个三角形映到同一点。奇异二链是这类映射的有限整数线性组合。

**绝对同调是相对同调的特例。** 在 `def.relative-homology` 中取空子空间，有 $S_*(\varnothing)=0$，故 $S_*(X,\varnothing)\cong S_*(X)$，从而 $H_p(X,\varnothing;\mathbb Z)\cong H_p(X)$。该比较针对同调群，仍由原奇异链构造定义相对链。另按 `def.cohomology` 的链复形约定，取 $L^j=S_{-j}(X)$ 及 $d^j=\partial_{-j}$，便有 $H_p(X)=H^{-p}(L)$。
