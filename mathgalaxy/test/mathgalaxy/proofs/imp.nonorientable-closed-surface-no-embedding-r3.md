# 上同调的二阶挠元与补集零次同调无挠矛盾
`imp.nonorientable-closed-surface-no-embedding-r3` · 推出 · strong 边 · 根 `../`

`thm.classification-surfaces` 闭曲面分类定理 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `thm.universal-coefficients-cohomology` 上同调万有系数定理 + `prop.ext-abelian-groups` 阿贝尔群的 Ext + `thm.alexander-duality` Alexander 对偶定理 + `prop.h0-components` H₀ 与分支 + `prop.reduced-homology-properties` 约化同调的函子性 → `prop.nonorientable-closed-surface-no-embedding-r3` 闭不可定向曲面不能嵌入三维空间

**假设有嵌入。** 把 $M$ 与其像 $K$ 认同。在 $\mathbb R^3$ 的一点紧化中，球极投影的逆把 $x\in\mathbb R^3$ 送到
$$\left(\frac{2x}{1+\|x\|^2},\frac{\|x\|^2-1}{1+\|x\|^2}\right)\in S^3,$$
无穷远点送到北极。此映射及逆 $x=y/(1-t)$ 在有限点连续，且 $\|x\|\to\infty$ 当且仅当像趋于北极，故给出同胚。由此把 $K$ 看成 $S^3$ 的非空紧真子空间（不含北极）。$K$ 本身同胚于二维流形

> 续见 proofs/imp.nonorientable-closed-surface-no-embedding-r3.2.md
