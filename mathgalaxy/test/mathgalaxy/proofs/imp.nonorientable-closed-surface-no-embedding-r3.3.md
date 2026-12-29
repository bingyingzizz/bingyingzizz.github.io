# 上同调的二阶挠元与补集零次同调无挠矛盾
`imp.nonorientable-closed-surface-no-embedding-r3` · 推出 · strong 边 · 根 `../`

`thm.classification-surfaces` 闭曲面分类定理 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `thm.universal-coefficients-cohomology` 上同调万有系数定理 + `prop.ext-abelian-groups` 阿贝尔群的 Ext + `thm.alexander-duality` Alexander 对偶定理 + `prop.h0-components` H₀ 与分支 + `prop.reduced-homology-properties` 约化同调的函子性 → `prop.nonorientable-closed-surface-no-embedding-r3` 闭不可定向曲面不能嵌入三维空间

**上同调中有二阶挠元。** 由 `thm.classification-surfaces`，闭不可定向曲面是 $k\ge1$ 个实射影平面的连通和，属于 `prop.standard-polygon-homology` 的平方配边情形。于是
$$H_1(K;\mathbb Z)\cong\mathbb Z^{k-1}\oplus\mathbb Z/2,\qquad H_2(K;\mathbb Z)=0.$$
奇异链复形各项自由。将 `thm.universal-coefficients-cohomology` 用于它的整数系数上同调，取次数二，得到


> 续见 proofs/imp.nonorientable-closed-surface-no-embedding-r3.4.md
