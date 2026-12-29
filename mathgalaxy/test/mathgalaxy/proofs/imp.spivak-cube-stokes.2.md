# 逐项积完一元导数 $\implies$ 方块上的 Stokes 公式
`imp.spivak-cube-stokes` · 推出 · strong 边 · 根 `../`

`thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.integral-on-chain` 链上的积分 + `def.boundary-operator` 方块链边界算子 + `def.exterior-derivative` 外微分（欧氏开集） → `lem.single-cube-stokes` 方块上的 Stokes 公式

**（2）左边。** 系数导数在紧方块上连续，故绝对可积。用 `thm.fubini-tonelli` 把 $x^{j}$ 那一层单独积完，再用 `thm.ftc-riemann-part2`：

$$\int_{I^{k}}\mathrm{d}\eta = \sum_{j=1}^{k}\Bigl[\int_{I^{k-1}}f_{j}\big|_{x^{j}=1}-\int_{I^{k-1}}f_{j}\big|_{x^{j}=0}\Bigr],$$

其中每个 $I^{k-1}$ 用剩下的 $k-1$ 个坐标的原次序。

**（3）右边。** 按 $\partial I^{k}$ 的定义逐面拉回。

在第 $(i,\alpha)$ 面上，$\mathrm{d}x^{i}$ 的拉回为零，所以只有 $j = i$ 的那一项活着；

> 续见 proofs/imp.spivak-cube-stokes.3.md
