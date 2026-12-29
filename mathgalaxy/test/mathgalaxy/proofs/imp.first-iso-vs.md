# 把陪域限制为像，再用商空间的万有性质
`imp.first-iso-vs` · 推出 · strong 边 · 根 `../`

`prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `thm.quotient-universal-vs` 商空间的万有性质 → `thm.first-iso-vs` 向量空间的第一同构定理

由 `prop.kernel-image-vs`，核与像都是子空间。将 $T$ 的陪域限制为其像，记所得满射为 $T_0:V\to\operatorname{im}T$，则 $\ker T_0=\ker T$。

由 `thm.quotient-universal-vs`，$T_0$ 唯一地经商投影分解，得到良定义的线性映射 $\overline T$，它把陪集 $v+\ker T$ 送到 $T(v)$。

若 $\overline T(v+\ker T)=0$，则 $T(v)=0$，故 $v\in\ker T$，这个陪集就是零向量。由核判据，$\overline T$ 是单射。另一方面，像中的每个元素都是某个 $T(v)$，所以 $\overline T$ 也是满射。故它是线性同构。

> 对线性映射 $T$，把陪集 $v+\ker T$ 送到 $T(v)$ 给出良定义的线性同构 $V/\ker T\cong\operatorname{im}T$。
