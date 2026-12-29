# 提取全部零极点因子，用留数定理求对数导数的积分
`imp.argument-principle` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.residue` 留数定理 + `def.winding-number` 绕数 + `prop.zero-isolated` 零点的孤立性与阶 → `thm.argument-principle` 辐角原理

由 Cauchy 高阶导数公式，$g'$ 仍全纯，故 $g'/g$ 在闭区域的邻域上全纯，各点留数均为零。

由留数定理

$$\frac{1}{2\pi i}\oint_{\gamma} \frac{f'(z)}{f(z)}\,\mathrm{d}z = \sum_{k} m_k - \sum_{j} n_j = Z - P.$$

**第四步：左边也是绕数。** 令 $w = f(z)$，则 $\mathrm{d}w = f'(z)\,\mathrm{d}z$，$f \circ \gamma$ 是避开 $0$ 的分段 $C^1$ 闭曲线，即使导数在某些点为零也可逐段代入绕数积分：

$$n(f \circ \gamma, 0) = \frac{1}{2\pi i}\oint_{f \circ \gamma} \frac{\mathrm{d}w}{w} = \frac{1}{2\pi i}\oint_{\gamma} \frac{f'(z)}{f(z)}\,\mathrm{d}z.$$

两式相合即得 $Z - P = n(f \circ \gamma, 0)$。∎
