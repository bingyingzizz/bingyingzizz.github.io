# 上同调的二阶挠元与补集零次同调无挠矛盾
`imp.nonorientable-closed-surface-no-embedding-r3` · 推出 · strong 边 · 根 `../`

`thm.classification-surfaces` 闭曲面分类定理 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `thm.universal-coefficients-cohomology` 上同调万有系数定理 + `prop.ext-abelian-groups` 阿贝尔群的 Ext + `thm.alexander-duality` Alexander 对偶定理 + `prop.h0-components` H₀ 与分支 + `prop.reduced-homology-properties` 约化同调的函子性 → `prop.nonorientable-closed-surface-no-embedding-r3` 闭不可定向曲面不能嵌入三维空间

$$0\to\operatorname{Ext}^1_{\mathbb Z}(H_1(K;\mathbb Z),\mathbb Z)\to H^2(K;\mathbb Z)\to\operatorname{Hom}_{\mathbb Z}(H_2(K;\mathbb Z),\mathbb Z)\to0.$$
第一同调中的 $\mathbb Z/2$ 是直和因子，包含和投影的复合是恒等。Ext 关于第一变量反变，因而 `prop.ext-abelian-groups` 给出的 $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z)\cong\mathbb Z/2$ 作为直和因子嵌入第一项，也嵌入 

> 续见 proofs/imp.nonorientable-closed-surface-no-embedding-r3.5.md
